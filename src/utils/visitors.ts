import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { Language } from '../types/content';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const VALID_VISITOR_ID_REGEX = /^v_[a-zA-Z0-9_-]{16,62}$/;
const DEBOUNCE_WINDOW_MS = 10_000;

const ANON_VISITOR_ID_KEY = 'bhatkanti_anon_visitor_id';
const ANON_VISITOR_SYNCED_KEY = 'bhatkanti_anon_visitor_synced_v1';

export interface WebsiteVisitSnapshot {
  monthly: number | null;
  total: number | null;
  uniqueVisitors: number | null;
  monthlyLoaded: boolean;
  totalLoaded: boolean;
  uniqueVisitorsLoaded: boolean;
  loaded: boolean;
}

export interface BusinessVisitSnapshot {
  views: number | null;
  loaded: boolean;
}

export function getMonthLabel(lang: Language, date: Date = new Date()): string {
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  try {
    return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date);
  } catch {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  }
}

export function getCurrentMonthlyStatId(date: Date = new Date()): string {
  return `monthly_${date.getFullYear()}_${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function isValidStatId(id: string, maxLen: number): boolean {
  return id.length >= 1 && id.length <= maxLen && VALID_ID_REGEX.test(id);
}

function reportFirestoreErrorSafely(
  error: unknown,
  operationType: OperationType,
  path: string,
): void {
  try {
    handleFirestoreError(error, operationType, path);
  } catch {
    // Structured diagnostic already logged by handleFirestoreError; keep UI resilient.
  }
}

function generateAnonymousVisitorId(): string {
  if (typeof crypto !== 'undefined') {
    if (typeof crypto.randomUUID === 'function') {
      return `v_${crypto.randomUUID().replace(/-/g, '')}`;
    }
    if (typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      return `v_${hex}`;
    }
  }
  const fallback = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}${Math.random().toString(36).slice(2, 10)}`;
  return `v_${fallback.replace(/[^a-zA-Z0-9]/g, '').slice(0, 32)}`;
}

function getOrCreateAnonymousVisitorId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const existing = window.localStorage.getItem(ANON_VISITOR_ID_KEY);
    if (existing && VALID_VISITOR_ID_REGEX.test(existing)) {
      return existing;
    }
    const created = generateAnonymousVisitorId();
    if (!VALID_VISITOR_ID_REGEX.test(created)) return null;
    window.localStorage.setItem(ANON_VISITOR_ID_KEY, created);
    return created;
  } catch {
    // Storage unavailable (private browsing restrictions); skip unique counting rather than inflating.
    return null;
  }
}

async function incrementCounterDocument(
  collectionName: 'siteStats' | 'businessStats',
  docId: string,
): Promise<void> {
  const maxLen = collectionName === 'siteStats' ? 64 : 128;
  if (!isValidStatId(docId, maxLen)) return;

  const path = `${collectionName}/${docId}`;
  const docRef = doc(db, collectionName, docId);
  const idField = collectionName === 'siteStats' ? 'statId' : 'businessSlug';

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists()) {
        tx.set(docRef, {
          [idField]: docId,
          views: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = snap.data();
        const currentViews =
          typeof data?.views === 'number' && Number.isInteger(data.views) && data.views >= 1
            ? data.views
            : 1;
        tx.update(docRef, {
          views: currentViews + 1,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    reportFirestoreErrorSafely(error, OperationType.WRITE, path);
  }
}

// =============================================================================
// SITE-WIDE PAGE VIEW & LIFETIME UNIQUE VISITOR RECORDING
// =============================================================================

let lastRecordedRouteKey: string | null = null;
let lastRecordedRouteAt = 0;
let uniqueVisitorSyncPromise: Promise<void> | null = null;

function normalizeRouteKey(routePath: string): string {
  const trimmed = routePath.trim();
  if (!trimmed) return '/';
  const clean = trimmed.split('#')[0].replace(/\/+$/, '');
  return clean || '/';
}

/**
 * Counts this anonymous browser/device at most once over its entire lifetime
 * using a persistent anonymous ID + atomic Firestore deduplication transaction.
 */
function ensureUniqueVisitorRecorded(): void {
  if (typeof window === 'undefined' || uniqueVisitorSyncPromise) return;

  const visitorId = getOrCreateAnonymousVisitorId();
  if (!visitorId) return;

  try {
    if (window.localStorage.getItem(ANON_VISITOR_SYNCED_KEY) === visitorId) {
      return;
    }
  } catch {
    return;
  }

  const visitorRef = doc(db, 'siteVisitors', visitorId);
  const uniqueStatRef = doc(db, 'siteStats', 'unique_visitors');

  uniqueVisitorSyncPromise = runTransaction(db, async (tx) => {
    const visitorSnap = await tx.get(visitorRef);
    if (visitorSnap.exists()) {
      return;
    }

    const uniqueSnap = await tx.get(uniqueStatRef);

    tx.set(visitorRef, {
      visitorId,
      createdAt: serverTimestamp(),
    });

    if (!uniqueSnap.exists()) {
      tx.set(uniqueStatRef, {
        statId: 'unique_visitors',
        views: 1,
        lastVisitorId: visitorId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const data = uniqueSnap.data();
      const currentViews =
        typeof data?.views === 'number' && Number.isInteger(data.views) && data.views >= 1
          ? data.views
          : 1;
      tx.update(uniqueStatRef, {
        views: currentViews + 1,
        lastVisitorId: visitorId,
        updatedAt: serverTimestamp(),
      });
    }
  })
    .then(() => {
      try {
        window.localStorage.setItem(ANON_VISITOR_SYNCED_KEY, visitorId);
      } catch {
        // Ignore storage errors after Firestore commit
      }
    })
    .catch((error) => {
      // Allow retry on next navigation if transient network failure occurred
      uniqueVisitorSyncPromise = null;
      reportFirestoreErrorSafely(error, OperationType.WRITE, `siteVisitors/${visitorId}`);
    });
}

/**
 * Records a site-wide website visit (Total Website Visits + Monthly Website Visits)
 * across all public SPA routes and languages, plus lifetime unique visitor deduplication.
 * Guards against React StrictMode double-invocations, component remounts, and internal re-renders.
 */
export function recordWebsitePageView(routePath: string): void {
  if (typeof window === 'undefined') return;

  const routeKey = normalizeRouteKey(routePath);
  const now = Date.now();

  // Ignore duplicate invocations for the exact same active route (StrictMode / re-renders / remounts)
  if (routeKey === lastRecordedRouteKey) {
    return;
  }

  // Guard against ultra-rapid duplicate firing within 1.5s
  if (now - lastRecordedRouteAt < 1_500 && routeKey === lastRecordedRouteKey) {
    return;
  }

  lastRecordedRouteKey = routeKey;
  lastRecordedRouteAt = now;

  const monthlyId = getCurrentMonthlyStatId();
  void incrementCounterDocument('siteStats', monthlyId);
  void incrementCounterDocument('siteStats', 'total_visits');
  ensureUniqueVisitorRecorded();
}

// =============================================================================
// SHARED READ-ONLY LIVE WEBSITE TRAFFIC SUBSCRIPTION
// (Monthly + All-Time Total + Lifetime Unique Visitors)
// =============================================================================

let websiteSnapshotState: WebsiteVisitSnapshot = {
  monthly: null,
  total: null,
  uniqueVisitors: null,
  monthlyLoaded: false,
  totalLoaded: false,
  uniqueVisitorsLoaded: false,
  loaded: false,
};

const websiteSubscribers = new Set<(snapshot: WebsiteVisitSnapshot) => void>();
let activeMonthlyListenerId: string | null = null;
let unsubMonthlyDoc: Unsubscribe | null = null;
let unsubTotalDoc: Unsubscribe | null = null;
let unsubUniqueDoc: Unsubscribe | null = null;

function broadcastWebsiteSnapshot(): void {
  const current = { ...websiteSnapshotState };
  websiteSubscribers.forEach((cb) => cb(current));
}

function updateWebsiteSnapshot(patch: Partial<WebsiteVisitSnapshot>): void {
  const next: WebsiteVisitSnapshot = {
    ...websiteSnapshotState,
    ...patch,
  };
  next.loaded = next.monthlyLoaded && next.totalLoaded && next.uniqueVisitorsLoaded;
  websiteSnapshotState = next;
  broadcastWebsiteSnapshot();
}

function ensureWebsiteListeners(): void {
  const monthlyId = getCurrentMonthlyStatId();
  const totalId = 'total_visits';
  const uniqueId = 'unique_visitors';

  // Roll over monthly listener cleanly if the calendar month changed while open
  if (unsubMonthlyDoc && activeMonthlyListenerId !== monthlyId) {
    unsubMonthlyDoc();
    unsubMonthlyDoc = null;
    activeMonthlyListenerId = null;
  }

  if (!unsubMonthlyDoc) {
    activeMonthlyListenerId = monthlyId;
    const monthlyPath = `siteStats/${monthlyId}`;
    unsubMonthlyDoc = onSnapshot(
      doc(db, 'siteStats', monthlyId),
      (snap) => {
        const data = snap.data();
        const views = typeof data?.views === 'number' ? data.views : 0;
        updateWebsiteSnapshot({ monthly: views, monthlyLoaded: true });
      },
      (error) => {
        reportFirestoreErrorSafely(error, OperationType.GET, monthlyPath);
      },
    );
  }

  if (!unsubTotalDoc) {
    const totalPath = `siteStats/${totalId}`;
    unsubTotalDoc = onSnapshot(
      doc(db, 'siteStats', totalId),
      (snap) => {
        const data = snap.data();
        const views = typeof data?.views === 'number' ? data.views : 0;
        updateWebsiteSnapshot({ total: views, totalLoaded: true });
      },
      (error) => {
        reportFirestoreErrorSafely(error, OperationType.GET, totalPath);
      },
    );
  }

  if (!unsubUniqueDoc) {
    const uniquePath = `siteStats/${uniqueId}`;
    unsubUniqueDoc = onSnapshot(
      doc(db, 'siteStats', uniqueId),
      (snap) => {
        const data = snap.data();
        const views = typeof data?.views === 'number' ? data.views : 0;
        updateWebsiteSnapshot({ uniqueVisitors: views, uniqueVisitorsLoaded: true });
      },
      (error) => {
        reportFirestoreErrorSafely(error, OperationType.GET, uniquePath);
      },
    );
  }
}

/**
 * Read-only shared real-time Firestore subscription for monthly visits,
 * all-time total visits, and lifetime unique website visitors.
 * Does NOT trigger write side effects when components mount or remount.
 */
export function subscribeWebsiteVisits(
  onUpdate: (snapshot: WebsiteVisitSnapshot) => void,
): () => void {
  websiteSubscribers.add(onUpdate);
  ensureWebsiteListeners();

  if (
    websiteSnapshotState.monthlyLoaded ||
    websiteSnapshotState.totalLoaded ||
    websiteSnapshotState.uniqueVisitorsLoaded
  ) {
    onUpdate({ ...websiteSnapshotState });
  }

  return () => {
    websiteSubscribers.delete(onUpdate);
    if (websiteSubscribers.size === 0) {
      if (unsubMonthlyDoc) {
        unsubMonthlyDoc();
        unsubMonthlyDoc = null;
        activeMonthlyListenerId = null;
      }
      if (unsubTotalDoc) {
        unsubTotalDoc();
        unsubTotalDoc = null;
      }
      if (unsubUniqueDoc) {
        unsubUniqueDoc();
        unsubUniqueDoc = null;
      }
    }
  };
}

// =============================================================================
// PER-BUSINESS PROFILE LIVE TRAFFIC TRACKING
// =============================================================================

const lastBusinessRecordAt = new Map<string, number>();

/**
 * Atomically records a real visit for a specific business profile in Firestore
 * (debounced across StrictMode double-mounts) and subscribes to live updates.
 */
export function recordAndSubscribeBusinessVisits(
  businessSlug: string,
  onUpdate: (snapshot: BusinessVisitSnapshot) => void,
): () => void {
  if (!isValidStatId(businessSlug, 128)) {
    onUpdate({ views: 0, loaded: true });
    return () => {};
  }

  const now = Date.now();
  const lastAt = lastBusinessRecordAt.get(businessSlug) ?? 0;
  if (now - lastAt > DEBOUNCE_WINDOW_MS) {
    lastBusinessRecordAt.set(businessSlug, now);
    void incrementCounterDocument('businessStats', businessSlug);
  }

  const path = `businessStats/${businessSlug}`;
  const unsubscribe = onSnapshot(
    doc(db, 'businessStats', businessSlug),
    (snap) => {
      const data = snap.data();
      const views = typeof data?.views === 'number' ? data.views : 0;
      onUpdate({ views, loaded: true });
    },
    (error) => {
      reportFirestoreErrorSafely(error, OperationType.GET, path);
    },
  );

  return unsubscribe;
}
