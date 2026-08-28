"use client";

import { useCart } from "@/context/CartContext";
import { CheckIcon } from "./Icons";

export default function Toast() {
  const { toastMessage } = useCart();

  return (
    <div
      className={`fixed bottom-6.5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-char px-5.5 py-3.5 text-[13.5px] font-semibold text-cream-2 shadow-[0_20px_50px_-20px_rgba(27,18,13,0.35)] transition-all duration-350 ${
        toastMessage ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"
      }`}
    >
      <CheckIcon className="h-4 w-4 text-gold" />
      <span>{toastMessage}</span>
    </div>
  );
}
