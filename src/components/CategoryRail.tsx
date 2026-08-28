"use client";

import { DISH_ICONS } from "@/components/Icons";
import { MENU_DATA, slugify } from "@/lib/data";
import { useEffect, useState } from "react";

export default function CategoryRail() {
  const [activeSlug, setActiveSlug] = useState(slugify(MENU_DATA[0].cat));

  useEffect(() => {
    const sections = MENU_DATA.map((c) =>
      document.getElementById(`cat-${slugify(c.cat)}`),
    ).filter((el): el is HTMLElement => Boolean(el));

    function onScroll() {
      let current = slugify(MENU_DATA[0].cat);
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top < 180) {
          current = sec.id.replace("cat-", "");
        }
      }
      setActiveSlug(current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-[97px] z-[50] border-b border-line bg-cream">
      <div className="no-scrollbar mx-auto flex max-w-[1240px] gap-2.5 overflow-x-auto px-7 py-4">
        {MENU_DATA.map((c) => {
          const s = slugify(c.cat);
          const Icon = DISH_ICONS[c.icon];
          const isActive = s === activeSlug;
          return (
            <a
              key={s}
              href={`#cat-${s}`}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4.5 py-2.5 font-mono text-[12.5px] font-medium transition-all duration-250 ${
                isActive
                  ? "border-char bg-char text-cream-2"
                  : "border-line bg-cream-2 hover:-translate-y-0.5 hover:border-ember"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {c.cat}
            </a>
          );
        })}
      </div>
    </div>
  );
}
