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
const DEBOUNCE_WINDOW_MS = 10_000;

export interface WebsiteVisitSnapshot {
  monthly: number | null;
  total: number | null;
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
// SHARED LIVE WEBSITE TRAFFIC SUBSCRIPTION (Monthly + All-Time Total)
// =============================================================================

let websiteVisitRecorded = false;
let websiteSnapshotState: WebsiteVisitSnapshot = {
  monthly: null,
  total: null,
  loaded: false,
};
const websiteSubscribers = new Set<(snapshot: WebsiteVisitSnapshot) => void>();
let unsubMonthlyDoc: Unsubscribe | null = null;
let unsubTotalDoc: Unsubscribe | null = null;

function broadcastWebsiteSnapshot(): void {
  const current = { ...websiteSnapshotState };
  websiteSubscribers.forEach((cb) => cb(current));
}

function ensureWebsiteListeners(): void {
  const monthlyId = getCurrentMonthlyStatId();
  const totalId = 'total_visits';

  if (!websiteVisitRecorded) {
    websiteVisitRecorded = true;
    void incrementCounterDocument('siteStats', monthlyId);
    void incrementCounterDocument('siteStats', totalId);
  }

  if (!unsubMonthlyDoc) {
    const monthlyPath = `siteStats/${monthlyId}`;
    unsubMonthlyDoc = onSnapshot(
      doc(db, 'siteStats', monthlyId),
      (snap) => {
        const data = snap.data();
        const views = typeof data?.views === 'number' ? data.views : 0;
        websiteSnapshotState = {
          ...websiteSnapshotState,
          monthly: views,
          loaded: true,
        };
        broadcastWebsiteSnapshot();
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
        websiteSnapshotState = {
          ...websiteSnapshotState,
          total: views,
          loaded: true,
        };
        broadcastWebsiteSnapshot();
      },
      (error) => {
        reportFirestoreErrorSafely(error, OperationType.GET, totalPath);
      },
    );
  }
}

/**
 * Records a live website visit once per page load and subscribes to real-time
 * Firestore monthly & all-time traffic counts (shared between Hero and Footer).
 */
export function subscribeWebsiteVisits(
  onUpdate: (snapshot: WebsiteVisitSnapshot) => void,
): () => void {
  websiteSubscribers.add(onUpdate);
  ensureWebsiteListeners();

  if (websiteSnapshotState.loaded) {
    onUpdate({ ...websiteSnapshotState });
  }

  return () => {
    websiteSubscribers.delete(onUpdate);
    if (websiteSubscribers.size === 0) {
      if (unsubMonthlyDoc) {
        unsubMonthlyDoc();
        unsubMonthlyDoc = null;
      }
      if (unsubTotalDoc) {
        unsubTotalDoc();
        unsubTotalDoc = null;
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
