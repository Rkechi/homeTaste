"use client";

import { useCart } from "@/context/CartContext";
import { DELIVERY_ZONES, findItem } from "@/lib/data";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { CartIcon, CloseIcon, WhatsAppIcon } from "./Icons";

export default function CartDrawer() {
  const {
    cart,
    zoneId,
    setZoneId,
    incrementItem,
    decrementItem,
    removeFromCart,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  const entries = Object.entries(cart);
  const hasItems = entries.length > 0;

  return (
    <>
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 z-[80] bg-char/50 backdrop-blur-[2px] transition-opacity duration-350 ${
          isDrawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Your order"
        className={`fixed top-0 right-0 z-[90] flex h-full w-[440px] max-w-[92vw] flex-col bg-cream-2 shadow-[-20px_0_50px_-20px_rgba(0,0,0,0.4)] transition-transform duration-450 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-dashed border-line px-6.5 py-6">
          <h3 className="flex items-center gap-2.5 text-[21px] font-semibold">
            <CartIcon className="h-5 w-5" />
            Your order ticket
          </h3>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-cream transition-colors hover:bg-char hover:text-cream-2"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6.5 py-5.5 font-mono">
          {!hasItems ? (
            <div className="px-5 py-15 text-center text-ink-soft">
              <CartIcon className="mx-auto mb-4 h-12.5 w-12.5 opacity-40" />
              <p className="mx-auto max-w-[220px] font-sans text-sm">
                Your order ticket is empty. Add a dish from the menu to get started.
              </p>
            </div>
          ) : (
            entries.map(([id, qty]) => {
              const item = findItem(id);
              if (!item) return null;
              return (
                <div key={id} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3.5 gap-y-2.5 border-b border-dashed border-line py-3.5">
                  <span className="col-start-1 font-sans text-sm font-semibold">{item.name}</span>
                  <div className="flex items-center rounded-full border border-line">
                    <button onClick={() => decrementItem(id)} className="flex h-6 w-6 items-center justify-center text-[13px]">
                      &minus;
                    </button>
                    <span className="w-5 text-center text-xs">{qty}</span>
                    <button onClick={() => incrementItem(id)} className="flex h-6 w-6 items-center justify-center text-[13px]">
                      +
                    </button>
                  </div>
                  <span className="min-w-16.5 text-right text-[13.5px] font-bold">
                    ₦{(item.price * qty).toLocaleString()}
                  </span>
                  <span className="col-start-1 text-[12.5px] text-ink-soft">₦{item.price.toLocaleString()} each</span>
                  <button
                    onClick={() => removeFromCart(id)}
                    className="col-start-1 mt-0.5 justify-self-start text-[11px] text-ember underline"
                  >
                    remove
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t-[1.5px] border-dashed border-line bg-cream-2 px-6.5 pt-5 pb-6.5">
          <div className="mb-5.5">
            <label htmlFor="zoneSelect" className="mb-2 block font-sans text-[12.5px] font-bold">
              Delivery zone
            </label>
            <select
              id="zoneSelect"
              className="zone-select w-full rounded-[10px] border border-line bg-cream px-3.5 py-3.5 font-sans text-[13.5px]"
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
            >
              {DELIVERY_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.name} — ₦{z.fee.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2.5 flex justify-between text-[13.5px] text-ink-soft">
            <span>Subtotal</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>
          <div className="mb-2.5 flex justify-between text-[13.5px] text-ink-soft">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Free" : `₦${deliveryFee.toLocaleString()}`}</span>
          </div>
          {isFreeDelivery && (
            <div className="mb-1.5 font-sans text-[11px] text-leaf">
              🎉 Free delivery applied — you&rsquo;re above the Zone 1 threshold.
            </div>
          )}
          <div className="mt-3.5 flex justify-between border-t border-line pt-3.5 font-sans text-[19px] font-extrabold text-ink">
            <span>Total</span>
            <span>₦{grandTotal.toLocaleString()}</span>
          </div>

          <a
            href={hasItems ? buildOrderWhatsAppUrl(cart, zoneId) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!hasItems}
            onClick={(e) => {
              if (!hasItems) e.preventDefault();
            }}
            className={`mt-4.5 flex w-full items-center justify-center gap-2.5 rounded-[14px] bg-[#25D366] py-4 text-[15px] font-bold text-white shadow-[0_14px_26px_-12px_rgba(37,211,102,0.55)] transition-transform duration-200 ${
              hasItems ? "hover:-translate-y-0.5" : "pointer-events-none opacity-45"
            }`}
          >
            <WhatsAppIcon className="h-[19px] w-[19px]" />
            Send order on WhatsApp
          </a>
        </div>
      </aside>
    </>
  );
}
