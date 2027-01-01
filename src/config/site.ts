/**
 * ============================================================
 * CENTRAL SITE CONFIG — change the contact details HERE only.
 * Replace the placeholders with the new number and email and
 * every button/link on the site updates automatically.
 * whatsappNumber: international format, digits only (e.g. 447700900123)
 * ============================================================
 */
export const SITE_CONFIG = {
  name: 'IP TV Packages Amazon Firestick',
  url: 'https://firestickpackagesstore.co.uk',
  phoneDisplay: '+1 (442) 367-5565',
  whatsappNumber: '14423675565',
  email: 'stickpackages@gmail.com',
} as const;

/** Build a wa.me link, or null while the new number is still a placeholder. */
export function whatsappLink(message: string): string | null {
  if (!SITE_CONFIG.whatsappNumber) return null;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
