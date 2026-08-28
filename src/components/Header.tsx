"use client";

import { useCart } from "@/context/CartContext";
import { genericWhatsAppUrl } from "@/lib/whatsapp";
import { CartIcon, WhatsAppIcon } from "./Icons";
import Image from "next/image";

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#why", label: "Why Us" },
  { href: "#zones", label: "Delivery" },
  { href: "#reviews", label: "Reviews" },
];

export default function Header() {
  const { cartCount, openDrawer } = useCart();

  return (
    <header className="sticky top-0 z-[60] border-b border-line bg-cream/86 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-7 py-4">
        <a
          href="#top"
          className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-tight"
        >
          <Image
            src="/media/logo.png"
            alt="Choplist Logo"
            width={100}
            height={90}
          />
        </a>

        <nav className="hidden gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 text-[14.5px] font-semibold text-ink"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-ember transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <a
            href={genericWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-char text-cream-2 transition-all duration-250 hover:-translate-y-0.5 hover:bg-ember sm:flex"
          >
            <WhatsAppIcon className="h-[19px] w-[19px]" />
          </a>

          <button
            onClick={openDrawer}
            aria-label="Open cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-char text-cream-2 transition-all duration-250 hover:-translate-y-0.5 hover:bg-ember"
          >
            <CartIcon className="h-[19px] w-[19px]" />
            <span className="absolute -top-1 -right-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-cream bg-gold px-[3px] font-mono text-[10.5px] font-bold text-char">
              {cartCount}
            </span>
          </button>

          <a
            href="#menu"
            aria-label="Browse menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-5 w-5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
