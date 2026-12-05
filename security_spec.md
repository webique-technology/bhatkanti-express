# Bhatkanti Express — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: All unmatched paths in Firestore are denied read and write access (`allow read, write: if false;`).
2. **Zero PII**: `siteStats/{statId}` and `businessStats/{businessSlug}` contain strictly public aggregate visit counts and server timestamps—never emails, phone numbers, IP addresses, or user profiles.
3. **Path-Payload Parity**: Document IDs (`statId`, `businessSlug`) must match `^[a-zA-Z0-9_\-]+$`, stay within max length bounds (`64` and `128`), and equal the corresponding field inside the document payload.
4. **Monotonic +1 Increment Only**: Clients may only initialize a counter at `views == 1` on `create`, and may only increment `views == existing().views + 1` on `update`. Decrements, arbitrary jumps, resets, and deletions are mathematically impossible.
5. **Immutable Metadata & Strict Server Timestamps**: `createdAt` and the identifier field (`statId` / `businessSlug`) are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must strictly equal `request.time`.
6. **No Collection Scraping**: `allow list` is set to `false` on both collections; clients fetch only known single document IDs via `get`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Denied)
1. **Ghost/Shadow Field Injection (`create`)**: `{ statId: "monthly_2026_12", views: 1, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), isAdmin: true }` -> DENIED (`hasOnly`).
2. **Arbitrary Inflation on Create**: `{ statId: "monthly_2026_12", views: 999999, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }` -> DENIED (`views == 1`).
3. **Arbitrary Jump on Update**: `{ views: existing.views + 500, updatedAt: serverTimestamp() }` -> DENIED (`views == existing.views + 1`).
4. **Counter Reset / Decrement**: `{ views: 0, updatedAt: serverTimestamp() }` -> DENIED (`views == existing.views + 1`).
5. **Type Poisoning**: `{ views: "100", updatedAt: serverTimestamp() }` -> DENIED (`views is int`).
6. **Client-Spoofed Timestamp**: `{ statId: "monthly_2026_12", views: 1, createdAt: Timestamp(2020-01-01), updatedAt: serverTimestamp() }` -> DENIED (`createdAt == request.time`).
7. **Immutable `createdAt` Tampering on Update**: Updating `createdAt` alongside `views` -> DENIED (`affectedKeys().hasOnly(['views', 'updatedAt'])` and `incoming().createdAt == existing().createdAt`).
8. **ID Poisoning / Oversized Path Key**: Document ID with 300+ chars or invalid characters (`../admin`) -> DENIED (`isValidId`).
9. **Path-Field Mismatch**: Writing to `/businessStats/hotel-a` with `businessSlug: "hotel-b"` -> DENIED (`incoming().businessSlug == businessSlug`).
10. **Unauthorized Document Delete**: `deleteDoc(doc(db, 'siteStats', 'monthly_2026_12'))` -> DENIED (`allow delete: if false`).
11. **Collection Enumeration / Scraping**: `getDocs(collection(db, 'businessStats'))` -> DENIED (`allow list: if false`).
12. **Unmatched Collection Write**: Writing to `/users/fake` or `/admins/attacker` -> DENIED (global default-deny catch-all).
