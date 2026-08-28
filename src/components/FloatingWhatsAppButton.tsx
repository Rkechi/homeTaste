"use client";

import { useCart } from "@/context/CartContext";
import { buildOrderWhatsAppUrl, genericWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsAppButton() {
  const { cart, cartCount, zoneId } = useCart();
  const waLink = cartCount > 0 ? buildOrderWhatsAppUrl(cart, zoneId) : genericWhatsAppUrl();

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-6.5 left-6.5 z-[70] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.6)] transition-transform duration-250 hover:scale-[1.08]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
