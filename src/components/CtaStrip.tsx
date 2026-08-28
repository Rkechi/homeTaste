import { ArrowRightIcon } from "./Icons";

export default function CtaStrip() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="relative flex flex-wrap items-center justify-between gap-7.5 overflow-hidden rounded-3xl bg-gradient-to-br from-ember to-[#A8351F] px-8 py-14 text-cream-2 sm:px-12.5">
          <div className="pointer-events-none absolute -top-15 -right-15 h-65 w-65 rounded-full bg-white/8" />
          <h3 className="relative z-10 max-w-[440px] font-display text-[30px] font-semibold">
            Hungry already? Start your order and send it to WhatsApp in under a minute.
          </h3>
          <a
            href="#menu"
            className="relative z-10 inline-flex items-center gap-2 rounded-full bg-char px-6.5 py-4 text-[14.5px] font-bold text-cream-2 transition-all duration-250 hover:-translate-y-0.5 hover:bg-ember"
          >
            Start my order
            <ArrowRightIcon className="h-[17px] w-[17px]" />
          </a>
        </div>
      </div>
    </section>
  );
}
