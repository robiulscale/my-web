// Security rules specification test cases for /site_content, /pi_phone_images, and /admins
// Mirrors the 12 adversarial payloads defined in security_spec.md.

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated write to /site_content/main', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Non-admin authenticated write to /site_content/main', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Unverified admin email spoof write', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Shadow field injection on /site_content/main', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Forged updatedBy mismatching request.auth.uid', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Client-forged updatedAt timestamp', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Mutation of immutable createdAt on update', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Missing required translations/constants keys', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Write to non-main site_content doc or invalid ID', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Unauthenticated list query on /site_content or unpublished pi_phone_images', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Unauthorized or malformed write/delete on /pi_phone_images/{imageId}', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Self-assigned admin creation in /admins/{uid} or cross-user read', expected: 'PERMISSION_DENIED' },
  { id: 13, name: 'Visitor inflating or resetting /site_stats/visitors counts', expected: 'PERMISSION_DENIED' },
] as const;
