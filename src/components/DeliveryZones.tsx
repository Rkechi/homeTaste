"use client";

import { useCart } from "@/context/CartContext";
import { DELIVERY_ZONES } from "@/lib/data";
import { buildOrderWhatsAppUrl, genericWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, ClockIcon, WhatsAppIcon } from "./Icons";

// Full literal class names so Tailwind's scanner can find them at build time.
const SWATCH_CLASSES: Record<string, string> = {
  leaf: "bg-leaf",
  gold: "bg-gold",
  ember: "bg-ember",
  "ember-light": "bg-ember-light",
  "char-3": "bg-char-3",
};

const STEPS = [
  "Add dishes to your order ticket",
  "Choose your delivery zone — the fee updates instantly",
  'Tap "Send order on WhatsApp" — your full order and total go straight to our chat',
  "Share your exact address and confirm payment with us there",
];

export default function DeliveryZones() {
  const { cart, cartCount, zoneId } = useCart();
  const waLink = cartCount > 0 ? buildOrderWhatsAppUrl(cart, zoneId) : genericWhatsAppUrl();

  return (
    <section id="zones" className="bg-cream py-24">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ember">Coverage &amp; Fees</p>
            <h2 className="mt-3.5 mb-5.5 font-display text-[34px] font-semibold">
              Delivery, zoned for Lagos traffic reality.
            </h2>

            <div className="overflow-hidden rounded-[18px] border border-line bg-cream-2">
              {DELIVERY_ZONES.map((z, i) => (
                <div
                  key={z.id}
                  className={`grid grid-cols-[auto_1fr_auto] items-center gap-4.5 px-6 py-5 ${
                    i !== DELIVERY_ZONES.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${SWATCH_CLASSES[z.swatch] ?? "bg-ember"}`} />
                  <div>
                    <h5 className="mb-0.5 font-display text-[16.5px] font-semibold">{z.name}</h5>
                    <span className="text-[12.5px] text-ink-soft">{z.areas}</span>
                  </div>
                  <span className="whitespace-nowrap font-mono text-[15px] font-bold text-ember">
                    ₦{z.fee.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4.5 rounded-r-[10px] border-l-2 border-gold bg-cream-2 px-4.5 py-4 text-[12.5px] leading-relaxed text-ink-soft">
              Fees above are estimates per zone, not per exact address — for locations far outside these
              areas, our rider will confirm the final fee with you directly on WhatsApp before your
              order is dispatched.
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[18px] bg-char px-9 py-10 text-cream-2">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: "radial-gradient(ellipse 70% 60% at 90% 0%, rgba(198,67,43,0.28), transparent 60%)",
              }}
            />
            <div className="relative z-10">
              <h3 className="mb-4 font-display text-[26px] font-semibold">How checkout works</h3>
              <p className="mb-6.5 text-[14.5px] leading-relaxed text-cream-2/70">
                No card forms, no account to create. Build your order, pick your zone, and we take it
                from there.
              </p>
              <ul className="mb-7.5 flex flex-col gap-3.5">
                {STEPS.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-[13.5px] text-cream-2/85">
                    <ClockIcon className="mt-0.5 h-4.5 w-4.5 flex-none text-gold" />
                    {step}
                  </li>
                ))}
              </ul>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ember px-6.5 py-4 text-[14.5px] font-bold text-cream-2 shadow-[0_14px_30px_-12px_rgba(198,67,43,0.65)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-ember-light"
              >
                <WhatsAppIcon className="h-[17px] w-[17px]" />
                Message us on WhatsApp
                <ArrowRightIcon className="h-[17px] w-[17px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
