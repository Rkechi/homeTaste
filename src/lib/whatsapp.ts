import { BRAND_NAME, FREE_DELIVERY_THRESHOLD, FREE_DELIVERY_ZONE_ID, WHATSAPP_NUMBER } from "./config";
import { findItem, findZone } from "./data";
import type { CartMap } from "./types";

/** Builds the wa.me link with a prefilled message for a generic "say hello" tap. */
export function genericWhatsAppUrl(message?: string): string {
  const text = message ?? `Hello ${BRAND_NAME}! I'd like to place an order.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Builds the wa.me link with the full itemized order, delivery zone, and total. */
export function buildOrderWhatsAppUrl(cart: CartMap, zoneId: string): string {
  const zone = findZone(zoneId);
  const lines: string[] = [];

  lines.push(`Hello ${BRAND_NAME}! I'd like to place an order:`, "");

  let subtotal = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const item = findItem(id);
    if (!item || qty <= 0) continue;
    const lineTotal = item.price * qty;
    subtotal += lineTotal;
    lines.push(`• ${qty}x ${item.name} — ₦${lineTotal.toLocaleString()}`);
  }

  const fee = zone ? deliveryFeeFor(subtotal, zone.id, zone.fee) : 0;
  const total = subtotal + fee;

  lines.push(
    "",
    `Subtotal: ₦${subtotal.toLocaleString()}`,
    `Delivery (${zone?.name ?? "unselected zone"}): ${fee === 0 ? "Free" : `₦${fee.toLocaleString()}`}`,
    `Total: ₦${total.toLocaleString()}`,
    "",
    "My delivery address: [please add your address here]",
    "",
    "Thank you!"
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function deliveryFeeFor(subtotal: number, zoneId: string, zoneFee: number): number {
  if (zoneId === FREE_DELIVERY_ZONE_ID && subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return zoneFee;
}
