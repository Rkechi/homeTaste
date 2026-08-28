"use client";

import { useCart } from "@/context/CartContext";
import { buildOrderWhatsAppUrl, genericWhatsAppUrl } from "@/lib/whatsapp";
import dynamic from "next/dynamic";
import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  TruckIcon,
  WhatsAppIcon,
} from "./Icons";

// Canvas animation is client-only and never needs to render on the server.
const EmberCanvas = dynamic(() => import("./EmberCanvas"), { ssr: false });
const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

export default function Hero() {
  const { cart, cartCount, zoneId } = useCart();
  const waLink =
    cartCount > 0 ? buildOrderWhatsAppUrl(cart, zoneId) : genericWhatsAppUrl();

  return (
    <section id="top" className="relative overflow-hidden bg-char pt-22 pb-24">
      <EmberCanvas />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 18% 12%, rgba(198,67,43,0.30), transparent 60%), radial-gradient(ellipse 55% 60% at 88% 82%, rgba(212,162,76,0.22), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-7 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-soft">
            Lagos, Plated Properly
          </p>

          <h1 className="mt-4.5 mb-5.5 font-display text-[42px] font-semibold leading-[1.05] tracking-tight text-cream-2 sm:text-[54px] lg:text-[74px]">
            <span className="block overflow-hidden">
              <span className="animate-rise-in block translate-y-full">
                Order plenty.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="animate-rise-in block translate-y-full [animation-delay:0.12s]">
                Chop{" "}
                <em className="font-medium text-ember-light not-italic italic">
                  correctly.
                </em>
              </span>
            </span>
          </h1>

          <p className="animate-fade-up mb-8 max-w-[460px] text-lg leading-relaxed text-cream-2/78 opacity-0 [animation-delay:0.4s]">
            Real Nigerian food, cooked fresh and delivered across Lagos — jollof
            that&rsquo;s actually smoky, suya that&rsquo;s actually peppery.
            Build your order below, then send it straight to our WhatsApp.
          </p>

          <div className="animate-fade-up flex flex-wrap gap-3.5 opacity-0 [animation-delay:0.55s]">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-ember px-6.5 py-4 text-[14.5px] font-bold text-cream-2 shadow-[0_14px_30px_-12px_rgba(198,67,43,0.65)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-ember-light"
            >
              View the menu
              <ArrowRightIcon className="h-[17px] w-[17px]" />
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-dark px-6.5 py-4 text-[14.5px] font-bold text-cream-2 transition-all duration-250 hover:-translate-y-0.5 hover:border-gold"
            >
              <WhatsAppIcon className="h-[17px] w-[17px]" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="animate-fade-up mt-11 flex flex-wrap gap-7 opacity-0 [animation-delay:0.7s]">
            <div className="flex items-center gap-2 font-mono text-[13px] text-cream-2/65">
              <ClockIcon className="h-4 w-4 text-gold" /> 20&ndash;35 min avg.
              prep
            </div>
            <div className="flex items-center gap-2 font-mono text-[13px] text-cream-2/65">
              <ChatIcon className="h-4 w-4 text-gold" /> Order &amp; pay via
              WhatsApp
            </div>
            <div className="flex items-center gap-2 font-mono text-[13px] text-cream-2/65">
              <TruckIcon className="h-4 w-4 text-gold" /> Delivered island-wide
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line-dark bg-gradient-to-br from-char-3 to-char-2 shadow-[0_20px_50px_-20px_rgba(27,18,13,0.35)]">
            <HeroVideo />

            {/* <div className="animate-kenburns absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 200 200" fill="none" className="h-[78%] w-[78%]">
                <circle cx="100" cy="100" r="88" stroke="#D4A24C" strokeWidth="1.4" strokeDasharray="3 6" opacity="0.5" />
                <circle cx="100" cy="100" r="70" fill="#2E2015" />
                <ellipse cx="100" cy="94" rx="52" ry="30" fill="#C6432B" opacity="0.85" />
                <path d="M56 96c8-14 30-20 44-16 16 5 32 2 44-10" stroke="#D4A24C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <circle cx="78" cy="88" r="4" fill="#F4E9D8" />
                <circle cx="112" cy="82" r="3.5" fill="#F4E9D8" />
                <circle cx="128" cy="96" r="4" fill="#F4E9D8" />
                <path d="M70 130c10 8 50 8 60 0" stroke="#E8C98A" strokeWidth="1.6" opacity="0.7" />
              </svg>
            </div> */}

            <div className="absolute inset-x-4.5 backdrop-blur-md bg-gradient-to-r from-char-3/30 via-char-3/20 to-gold/20 top-4.5 flex items-center justify-between font-mono text-[11px] tracking-wide text-cream-2/90 px-3 rounded-full">
              <span className="flex items-center gap-1.5">
                <span className="animate-pulse-dot inline-block h-[7px] w-[7px] rounded-full bg-ember" />
                Freshly plated, daily
              </span>
              <span>Lagos HQ</span>
            </div>
          </div>

          <div className="absolute -bottom-2.5 -left-6.5 hidden items-center gap-3 rounded-2xl border border-line bg-cream-2 px-4.5 py-4 shadow-[0_10px_30px_-14px_rgba(27,18,13,0.28)] sm:flex">
            <div className="flex h-9.5 w-9.5 flex-none items-center justify-center rounded-full bg-leaf text-white">
              <CheckIcon className="h-[19px] w-[19px]" />
            </div>
            <div>
              <b className="block font-display text-[15px]">500+ orders</b>
              <span className="block font-mono text-xs text-ink-soft">
                served this month
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
