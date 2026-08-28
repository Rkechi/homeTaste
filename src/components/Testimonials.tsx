const TESTIMONIALS = [
  {
    quote:
      "Ordered the party jollof and asun for a small gathering — everything arrived hot and the portions were generous. Sorting it over WhatsApp was so much easier than a clunky app.",
    name: "Tolu A.",
    place: "Gbagada",
  },
  {
    quote:
      "The pounded yam and egusi tasted homemade, not like the usual delivery version. Rider called ahead too, which I appreciated.",
    name: "Chiamaka O.",
    place: "Lekki Phase 1",
  },
  {
    quote:
      "Their suya platter is now a standing Friday order for the office. Delivery fee was clear upfront, no surprise charges on WhatsApp.",
    name: "David E.",
    place: "Ikeja",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="mx-auto mb-13 max-w-[640px] text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ember">From the chats</p>
          <h2 className="mt-3.5 font-display text-[32px] font-semibold sm:text-[46px]">What Lagos is saying</h2>
        </div>

        <div className="grid grid-cols-1 gap-5.5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col gap-4.5 rounded-[18px] border border-line bg-cream-2 px-7 py-7.5 shadow-[0_10px_30px_-14px_rgba(27,18,13,0.28)]"
            >
              <div className="flex gap-0.5 text-gold">★★★★★</div>
              <p className="font-display text-[17px] leading-relaxed font-normal">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex h-9.5 w-9.5 items-center justify-center rounded-full bg-ember font-display text-sm font-bold text-white">
                  {t.name[0]}
                </div>
                <div>
                  <b className="block text-[13.5px]">{t.name}</b>
                  <span className="block font-mono text-xs text-ink-soft">{t.place}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
