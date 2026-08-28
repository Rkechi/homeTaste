"use client";

import { DISH_ICONS } from "@/components/Icons";
import { useCart } from "@/context/CartContext";
import { useReveal } from "@/hooks/useReveal";
import type { MenuItem, IconKey } from "@/lib/types";
import { useState } from "react";
import { CheckIcon, PlusIcon } from "./Icons";

// Full literal class names so Tailwind's scanner can find them at build time.
const ACCENT_GRADIENTS: Record<string, string> = {
  ember: "from-ember to-char-3",
  gold: "from-gold to-char-3",
  leaf: "from-leaf to-char-3",
};

interface DishCardProps {
  item: MenuItem;
  icon: IconKey;
  accent: string;
}

export default function DishCard({ item, icon, accent }: DishCardProps) {
  const { addToCart, showToast } = useCart();
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const Icon = DISH_ICONS[icon];
  const gradient = ACCENT_GRADIENTS[accent] ?? ACCENT_GRADIENTS.ember;

  function handleAdd() {
    addToCart(item.id, qty);
    setQty(1);
    setJustAdded(true);
    showToast(`${item.name} added to your order`);
    setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <div
      ref={ref}
      className={`group flex flex-col overflow-hidden rounded-[18px] border border-line bg-cream-2 shadow-[0_10px_30px_-14px_rgba(27,18,13,0.28)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_50px_-20px_rgba(27,18,13,0.35)] ${
        isVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
      }`}
      style={{ transitionProperty: "transform, box-shadow, opacity" }}
    >
      <div
        className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br text-cream ${gradient} overflow-hidden`}
      >
        <div 
          className={`absolute inset-0 z-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${isVisible ? 'scale-100' : 'scale-125'}`}
        >
          {item.image ? (
            <img 
              src={item.image} 
              alt={item.name} 
              className="h-full w-full object-cover" 
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Icon className="h-[46%] w-[46%] opacity-90" />
              <span className="absolute right-3 bottom-2.5 font-mono text-[9.5px] tracking-wide text-ink/38">
                photo placeholder
              </span>
            </div>
          )}
        </div>
        {item.tag && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-char/55 px-2.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-wide text-cream-2 backdrop-blur-sm shadow-sm transition-transform duration-500 ease-out group-hover:scale-105">
            {item.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-5 pt-4.5 pb-5">
        <div className="flex items-start justify-between gap-2.5">
          <h4 className="font-display text-[19px] font-semibold leading-tight">
            {item.name}
          </h4>
          <span className="whitespace-nowrap font-mono text-[15px] font-semibold text-ember">
            ₦{item.price.toLocaleString()}
          </span>
        </div>
        <p className="flex-1 text-[13.5px] leading-relaxed text-ink-soft">
          {item.desc}
        </p>

        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex items-center overflow-hidden rounded-full border border-line">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-7.5 w-7.5 items-center justify-center text-[15px] font-bold transition-colors hover:bg-cream"
            >
              &minus;
            </button>
            <span className="w-6.5 text-center font-mono text-[13px] font-semibold">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="flex h-7.5 w-7.5 items-center justify-center text-[15px] font-bold transition-colors hover:bg-cream"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 font-mono text-xs font-bold tracking-wide uppercase transition-all duration-250 hover:-translate-y-0.5 ${
              justAdded
                ? "bg-leaf text-cream-2"
                : "bg-char text-cream-2 hover:bg-ember"
            }`}
          >
            {justAdded ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" /> Added
              </>
            ) : (
              <>
                <PlusIcon className="h-3.5 w-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
