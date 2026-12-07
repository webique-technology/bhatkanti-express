# Bhatkanti Express — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: All unmatched paths in Firestore are denied read and write access (`allow read, write: if false;`).
2. **PII Isolation**:
   - `siteStats/{statId}`, `businessStats/{businessSlug}`, and `businessEnquiryStats/{businessSlug}` contain strictly public aggregate counters and server timestamps—never customer emails, phone numbers, or personal messages.
   - `businessEnquiries/{enquiryId}` holds customer contact info (`customerName`, `customerPhone`, `customerEmail`, `summaryText`) and is strictly write-once (`allow create`) for visitors and readable/listable EXCLUSIVELY by the verified website owner admin (`request.auth.token.email == 'amolkate108@gmail.com' && request.auth.token.email_verified == true`).
3. **Path-Payload Parity**: Document IDs (`statId`, `businessSlug`, `enquiryId`) must match `^[a-zA-Z0-9_\-]+$`, stay within max length bounds, and equal the corresponding field inside the document payload.
4. **Monotonic +1 Increment Only**: Counter collections (`siteStats`, `businessStats`, `businessEnquiryStats`) only permit initializing with a single `+1` event on `create` and strictly `+1` on a single counter field per `update` using `affectedKeys().hasOnly(...)`. Decrements, jumps, resets, and deletions are impossible.
5. **Immutable Metadata & Strict Server Timestamps**: `createdAt` and identifier fields are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must strictly equal `request.time`.
6. **No Public Collection Scraping**: `allow list` is `false` on all public counter collections; `allow list` on `businessEnquiries` is strictly gated by `isAdmin()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Denied)
1. **Ghost/Shadow Field Injection (`create`)**: Adding `isVerified: true` or `role: "admin"` to `businessEnquiries` or `businessEnquiryStats` -> DENIED (`hasOnly`).
2. **Arbitrary Inflation on Create**: Creating `businessEnquiryStats/{slug}` with `formEnquiries: 500` -> DENIED (`formEnquiries + whatsappClicks + callClicks == 1`).
3. **Arbitrary Jump on Update**: Updating `businessEnquiryStats/{slug}` with `formEnquiries: existing + 10` -> DENIED (`== existing + 1`).
4. **Multi-Counter Tamper on Update**: Updating both `formEnquiries` and `whatsappClicks` in one write -> DENIED (`affectedKeys().hasOnly(['formEnquiries', 'updatedAt'])`).
5. **Type Poisoning**: Passing `discountPercent: "4"` or `formEnquiries: "1"` -> DENIED (`is int`).
6. **Client-Spoofed Timestamp**: Creating `businessEnquiries` with `createdAt: Timestamp(2020-01-01)` -> DENIED (`createdAt == request.time`).
7. **Non-Admin PII Read**: Any unauthenticated user or non-admin signed-in user calling `get` or `list` on `businessEnquiries` -> DENIED (`isAdmin()`).
8. **Admin Email Spoof (Unverified)**: Signed-in token with `email == 'amolkate108@gmail.com'` and `email_verified == false` -> DENIED (`email_verified == true`).
9. **Oversized String / Denial of Wallet**: Sending a 50KB `summaryText` or 300-char `enquiryId` -> DENIED (`size() <= 1000`, `isValidId`).
10. **Invalid Discount Tier Injection**: Sending `planTier: "basic"` with `discountPercent: 50` -> DENIED (strict tier-to-discount invariant: basic=2, standard=3, premium=4).
11. **Enquiry Modification or Deletion**: Attempting `updateDoc` or `deleteDoc` on `businessEnquiries/{id}` -> DENIED (`allow update, delete: if false`).
12. **Unmatched Collection Write**: Writing to `/users/fake` or `/admins/attacker` -> DENIED (global default-deny catch-all).
