# Firestore Security Specification

## 1. Data Invariants
- `/site_content/main` is publicly readable (`get`) so all visitors see live portfolio & Pi Phone updates, while `list` is restricted to verified admins.
- Only a verified admin (`request.auth.token.email_verified == true` and email matching `mdrobiulislamy75@gmail.com` or existing `/admins/$(request.auth.uid)`) may `create` or `update` `/site_content/main`.
- `updatedBy` must always equal `request.auth.uid`.
- `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
- All top-level keys on `SiteContent` are strictly allowlisted (`translations`, `constants`, `updatedBy`, `createdAt`, `updatedAt`) to prevent shadow field injection.
- All arrays inside `constants` (`THEME_COLORS`, `SOCIAL_CONNECTS`, `CONTACTS`, `IMAGES.gallery`, `PI_PHONE.features`, `PI_PHONE.securityPillars`, `PI_PHONE.faqs`, `PI_PHONE.installSteps`, `PI_PHONE.supportLinks`, `ROBIUL_DATA.skills`, etc.) are size-bounded, and `PI_PHONE.tutorialVideoUrl`/`tutorialVideoTitle`/`tutorialVideoSubtitle`/`tutorialVideoLabel` are type- and size-bounded.
- `/pi_phone_images/{imageId}` stores individual Pi Phone screenshots so admins can upload any number of images without overflowing `/site_content/main`. Public `get`/`list` is strictly restricted to `isPublished == true` documents (or admins); `create`, `update`, and `delete` are strictly restricted to verified admins with `createdBy == request.auth.uid` and server timestamps.
- `/admins/{userId}` cannot be created, updated, or deleted from client SDKs (preventing self-assigned privilege escalation).
- `/site_stats/visitors` is publicly readable (`get`), and public visitors may only create the initial doc with count `1` or increment `totalVisits` by `+1` (alongside `+1` on either `portfolioVisits` or `piPhoneVisits`) with server timestamp `request.time`. Arbitrary overwrites, decrements, or bulk inflation are denied.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/site_content/main`.
2. Authenticated non-admin user attempting to write `/site_content/main`.
3. Spoofed admin email with `email_verified: false` attempting to write `/site_content/main`.
4. Admin write with extra shadow field `{ isSuperAdmin: true }` in `/site_content/main`.
5. Admin write with forged `updatedBy` UID not matching `request.auth.uid`.
6. Admin write with client-forged `updatedAt` timestamp not equal to `request.time`.
7. Admin update attempting to mutate immutable `createdAt`.
8. Admin write with missing `translations` or `constants` keys.
9. Admin write to an invalid path `/site_content/otherDoc` or oversized ID (>128 chars).
10. Unauthenticated `list` query on `/site_content` collection or unpublished `pi_phone_images`.
11. Unauthenticated or non-admin user creating, updating, or deleting `/pi_phone_images/{imageId}`, or injecting oversized `url` (>750KB) / extra shadow field.
12. Authenticated user attempting to create `/admins/{uid}` to escalate privileges, or non-owner reading `/admins/{otherUid}`.
13. Visitor attempting to inflate `totalVisits` by >1, reset `totalVisits` to 0, or inject shadow fields on `/site_stats/visitors`.
