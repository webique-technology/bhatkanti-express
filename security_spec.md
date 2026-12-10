# Bhatkanti Express — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: All unmatched paths in Firestore are denied read and write access (`allow read, write: if false;`).
2. **PII Isolation**:
   - `siteStats/{statId}`, `siteVisitors/{visitorId}`, `businessStats/{businessSlug}`, and `businessEnquiryStats/{businessSlug}` contain strictly non-PII aggregate counters, opaque anonymous visitor IDs (`v_*`), and server timestamps—never customer emails, phone numbers, IP addresses, or personal messages.
   - `businessEnquiries/{enquiryId}`, `businessRegistrations/{registrationId}`, and `contactMessages/{messageId}` hold contact PII (`customerName`/`contactName`/`name`, phone, email, message/notes) and are strictly write-once (`allow create`, with `status == 'pending'` enforced on registrations so applicants cannot self-approve) for visitors and readable/listable EXCLUSIVELY by the verified website owner admin (`request.auth.token.email == 'amolkate108@gmail.com' && request.auth.token.email_verified == true`).
3. **Path-Payload Parity & Counter ID Allowlist**: Document IDs (`statId`, `visitorId`, `businessSlug`, `enquiryId`) must match strict format patterns, stay within max length bounds, and equal the corresponding field inside the document payload. `siteStats` only allows `total_visits`, `unique_visitors`, and `monthly_YYYY_MM`.
4. **Monotonic +1 Increment & Atomic Unique Visitor Deduplication**:
   - Counter collections (`siteStats`, `businessStats`, `businessEnquiryStats`) only permit initializing with a single `+1` event on `create` and strictly `+1` on a single counter field per `update` using `affectedKeys().hasOnly(...)`. Decrements, jumps, resets, and deletions are impossible.
   - `siteVisitors/{visitorId}` documents are strictly write-once (`allow update, delete: if false`).
   - Incrementing `siteStats/unique_visitors` atomically requires `!exists(/databases/$(database)/documents/siteVisitors/$(incoming().lastVisitorId)) && existsAfter(/databases/$(database)/documents/siteVisitors/$(incoming().lastVisitorId))`, preventing direct counter inflation without a brand-new immutable visitor marker.
5. **Immutable Metadata & Strict Server Timestamps**: `createdAt` and identifier fields are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must strictly equal `request.time`.
6. **No Public Collection Scraping**: `allow list` is `false` on all public counter collections and `siteVisitors`; `allow list` on `businessEnquiries` is strictly gated by `isAdmin()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Denied)
1. **Ghost/Shadow Field Injection (`create`)**: Adding `isVerified: true` or `role: "admin"` to `businessEnquiries`, `siteVisitors`, or `businessEnquiryStats` -> DENIED (`hasOnly`).
2. **Arbitrary Inflation on Create**: Creating `businessEnquiryStats/{slug}` with `formEnquiries: 500` or `siteStats/total_visits` with `views: 9999` -> DENIED (`== 1`).
3. **Arbitrary Jump on Update**: Updating `siteStats/total_visits` or `businessEnquiryStats/{slug}` with `+10` -> DENIED (`== existing + 1`).
4. **Unique Visitor Counter Inflation Without New Visitor Doc**: Updating `siteStats/unique_visitors` without atomically creating a brand-new `siteVisitors/{visitorId}` in the same transaction -> DENIED (`!exists && existsAfter`).
5. **Replay / Deletion of Visitor Marker**: Deleting or updating `siteVisitors/{visitorId}` to re-count the same device -> DENIED (`allow update, delete: if false`).
6. **Arbitrary SiteStat Garbage Document Creation**: Writing to `/siteStats/fake_counter` -> DENIED (`isAllowedSiteStatId`).
7. **Type Poisoning**: Passing `discountPercent: "4"` or `views: "1"` -> DENIED (`is int`).
8. **Client-Spoofed Timestamp**: Creating `siteVisitors` or `businessEnquiries` with `createdAt: Timestamp(2020-01-01)` -> DENIED (`createdAt == request.time`).
9. **Non-Admin PII Read**: Any unauthenticated user or non-admin signed-in user calling `get` or `list` on `businessEnquiries` -> DENIED (`isAdmin()`).
10. **Admin Email Spoof (Unverified)**: Signed-in token with `email == 'amolkate108@gmail.com'` and `email_verified == false` -> DENIED (`email_verified == true`).
11. **Oversized String / Denial of Wallet**: Sending a 50KB `summaryText` or 300-char `visitorId` -> DENIED (`size() <= 1000`, `isValidVisitorId`).
12. **Unmatched Collection Write & Scraping**: Writing to `/users/fake` or listing `/siteVisitors` -> DENIED (global default-deny catch-all & `allow list: if false`).
