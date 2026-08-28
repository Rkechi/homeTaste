import { BoxIcon, CardIcon, ChatIcon, CrateIcon } from "./Icons";

const VALUES = [
  {
    icon: CrateIcon,
    title: "Same-day sourcing",
    body: "Ingredients bought fresh each morning — nothing sits in a freezer waiting for an order.",
  },
  {
    icon: BoxIcon,
    title: "Insulated delivery",
    body: "Sealed, insulated packs mean your soup is still hot when the rider hands it over.",
  },
  {
    icon: ChatIcon,
    title: "A real human on WhatsApp",
    body: "No app to download, no call centre — confirm your order with an actual person.",
  },
  {
    icon: CardIcon,
    title: "Pay however suits you",
    body: "Transfer, cash on delivery, or card on the rider's POS — settled on WhatsApp before dispatch.",
  },
];

export default function ValueProps() {
  return (
    <section id="why" className="bg-char py-24 text-cream-2">
      <div className="mx-auto max-w-[1240px] px-7">
        <div className="mb-13 max-w-[640px]">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-gold-soft">Why ChopList</p>
          <h2 className="mt-3.5 mb-4 font-display text-[32px] font-semibold sm:text-[46px]">
            Built for people who take their food seriously.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-char px-6.5 py-8.5">
              <div className="mb-5.5 flex h-11.5 w-11.5 items-center justify-center rounded-xl bg-gold/14">
                <v.icon className="h-5.5 w-5.5 text-gold" />
              </div>
              <h4 className="mb-2.5 font-display text-[19px] font-semibold">{v.title}</h4>
              <p className="text-sm leading-relaxed text-cream-2/60">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
