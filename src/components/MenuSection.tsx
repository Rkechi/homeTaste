"use client";

import { useState } from "react";
import { MENU_DATA, slugify } from "@/lib/data";
import DishCard from "./DishCard";
import type { MenuCategory } from "@/lib/types";

const ITEMS_PER_PAGE = 6;

function CategorySection({ c }: { c: MenuCategory }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(c.items.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = c.items.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div id={`cat-${slugify(c.cat)}`} className="scroll-mt-[150px] pt-14 first:pt-0">
      <div className="mb-7 flex items-baseline gap-4">
        <h3 className="font-display text-[28px] font-semibold">{c.cat}</h3>
        <div className="h-px flex-1 bg-line" />
        <span className="font-mono text-xs text-ink-soft">{c.items.length} dishes</span>
      </div>
      <div className="grid grid-cols-1 gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
        {currentItems.map((item) => (
          <DishCard key={item.id} item={item} icon={c.icon} accent={c.accent} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream-2 text-char transition-colors hover:bg-cream disabled:opacity-50 disabled:hover:bg-cream-2"
            aria-label="Previous page"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="font-mono text-sm font-medium text-ink-soft">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream-2 text-char transition-colors hover:bg-cream disabled:opacity-50 disabled:hover:bg-cream-2"
            aria-label="Next page"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default function MenuSection() {
  return (
    <div>
      {MENU_DATA.map((c) => (
        <CategorySection key={c.cat} c={c} />
      ))}
    </div>
  );
}
