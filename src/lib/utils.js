/**
 * Utility helpers for class merging and URL formatting.
 */

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL from digits and message.
 */
export function buildWhatsAppUrl(phoneDigits, message) {
  const cleanDigits = String(phoneDigits || "").replace(/\D/g, "");
  if (!cleanDigits) return "";
  const encoded = encodeURIComponent(message || "");
  return `https://wa.me/${cleanDigits}${encoded ? `?text=${encoded}` : ""}`;
}

/**
 * Checks whether a profile/link value is still a placeholder so UI can render responsibly.
 */
export function isPlaceholderValue(value) {
  if (!value) return true;
  const normalized = String(value).toLowerCase();
  return (
    normalized.includes("your-") ||
    normalized.includes("example.com") ||
    normalized.includes("00000") ||
    normalized.includes("placeholder")
  );
}
