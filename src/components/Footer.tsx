"use client";

import { useCart } from "@/context/CartContext";
import { MENU_DATA, slugify } from "@/lib/data";
import { BRAND_NAME } from "@/lib/config";
import { buildOrderWhatsAppUrl, genericWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon, TiktokIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  const { cart, cartCount, zoneId } = useCart();
  const waLink = cartCount > 0 ? buildOrderWhatsAppUrl(cart, zoneId) : genericWhatsAppUrl();

  return (
    <footer className="bg-char pt-20 text-cream-2/70">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="grid grid-cols-1 gap-10 border-b border-line-dark pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="mb-4 flex items-baseline gap-2 font-display text-2xl font-bold text-cream-2">
              CHOP<span className="text-ember">LIST</span>
            </a>
            <p className="max-w-[280px] text-[13.5px] leading-relaxed text-cream-2/55">
              Nigerian food, cooked properly and delivered across Lagos — ordered straight through
              WhatsApp, no app required.
            </p>
          </div>

          <div>
            <h5 className="mb-4.5 font-mono text-[11.5px] font-medium tracking-[0.1em] text-gold-soft uppercase">
              Menu
            </h5>
            <ul className="flex flex-col gap-2.5">
              {MENU_DATA.map((c) => (
                <li key={c.cat}>
                  <a href={`#cat-${slugify(c.cat)}`} className="text-[13.5px] text-cream-2/65 hover:text-cream-2">
                    {c.cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-4.5 font-mono text-[11.5px] font-medium tracking-[0.1em] text-gold-soft uppercase">
              Company
            </h5>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#why" className="text-[13.5px] text-cream-2/65 hover:text-cream-2">Why {BRAND_NAME}</a></li>
              <li><a href="#zones" className="text-[13.5px] text-cream-2/65 hover:text-cream-2">Delivery zones</a></li>
              <li><a href="#reviews" className="text-[13.5px] text-cream-2/65 hover:text-cream-2">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4.5 font-mono text-[11.5px] font-medium tracking-[0.1em] text-gold-soft uppercase">
              Get in touch
            </h5>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-[13.5px] text-cream-2/65 hover:text-cream-2">
                  WhatsApp: 0903 834 6182
                </a>
              </li>
              <li><span className="text-[13.5px] text-cream-2/65">Lagos, Nigeria</span></li>
              <li><span className="text-[13.5px] text-cream-2/65">Open daily · 9am &ndash; 9pm</span></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 py-6.5 text-xs text-cream-2/40">
          <span>© {new Date().getFullYear()} {BRAND_NAME}. All prices in Nigerian Naira (₦).</span>
          <div className="flex gap-2.5">
            <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark hover:border-gold hover:text-gold">
              <InstagramIcon className="h-[15px] w-[15px]" />
            </a>
            <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark hover:border-gold hover:text-gold">
              <WhatsAppIcon className="h-[15px] w-[15px]" />
            </a>
            <a href="#" aria-label="TikTok" className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark hover:border-gold hover:text-gold">
              <TiktokIcon className="h-[15px] w-[15px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
