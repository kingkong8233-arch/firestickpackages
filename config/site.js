// ============================================================
// CENTRAL SITE CONFIG — change the contact details HERE only.
// Replace the placeholders with the new number and email and
// every button/link on the site updates automatically.
// whatsappNumber: international format, digits only
// (for example "447700900123"). Leave "" until the new
// number is ready — WhatsApp buttons then show a notice.
// ============================================================
export const SITE_CONFIG = {
  phoneDisplay: "[NEW NUMBER]",
  whatsappNumber: "",
  email: "[NEW EMAIL]",
};

export function whatsappLink(message) {
  if (!SITE_CONFIG.whatsappNumber) return null;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
