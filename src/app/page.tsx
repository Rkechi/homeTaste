import AnnouncementBar from "@/components/AnnouncementBar";
import CartDrawer from "@/components/CartDrawer";
import CategoryRail from "@/components/CategoryRail";
import CtaStrip from "@/components/CtaStrip";
import DeliveryZones from "@/components/DeliveryZones";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Testimonials from "@/components/Testimonials";
import Toast from "@/components/Toast";
import ValueProps from "@/components/ValueProps";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <Hero />
      <CategoryRail />

      <section id="menu" className="py-24">
        <div className="mx-auto max-w-[1240px] px-7">
          <div className="mb-13 max-w-[640px]">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ember">The Menu</p>
            <h2 className="mt-3.5 mb-4 font-display text-[32px] font-semibold sm:text-[46px]">
              Six sections. Zero shortcuts.
            </h2>
            <p className="text-[16.5px] leading-relaxed text-ink-soft">
              Every plate below can be tapped straight into your order. Prices include the food only —
              delivery is calculated by zone at checkout.
            </p>
          </div>
          <MenuSection />
        </div>
      </section>

      <ValueProps />
      <DeliveryZones />
      <Testimonials />
      <CtaStrip />
      <Footer />

      <FloatingWhatsAppButton />
      <CartDrawer />
      <Toast />
    </>
  );
}
