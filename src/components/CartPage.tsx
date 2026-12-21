import { FormEvent, useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONTACT } from '../data/catalog';
import { formatINR } from '../utils/format';
import { MediaFrame } from './MediaFrame';

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    cartSavings,
    shippingFee,
    promoCodeApplied,
    promoDiscount,
    cartTotal,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    navigate,
    goToProduct,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMessage({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput('');
  };

  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONTACT.freeShippingThreshold - (cartSubtotal - promoDiscount)
  );

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            Shopping Bag
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-tight text-[#292929]">
            Your Cart
          </h1>
          <p className="mt-2 text-sm text-[#6E655B] tabular-nums">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
        {cart.length === 0 ? (
          <div className="max-w-md mx-auto py-16 text-center">
            <ShoppingBag className="w-10 h-10 text-[#A69C8F] stroke-[1.3] mx-auto mb-4" />
            <h2 className="font-serif text-3xl text-[#292929] mb-2">Your bag is empty</h2>
            <p className="text-sm text-[#6E655B] mb-7">
              Discover warm, budget-friendly accents crafted for calm Indian living spaces.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8">
              <div className="mb-6 p-4 bg-[#F1ECE3] border border-[#E8DED0] rounded-sm text-xs text-[#292929]">
                {remainingForFreeShipping === 0 ? (
                  <span>You&apos;ve unlocked free standard shipping across India.</span>
                ) : (
                  <span className="tabular-nums">
                    Add {formatINR(remainingForFreeShipping)} more to enjoy free shipping across India.
                  </span>
                )}
              </div>

              <ul className="divide-y divide-[#E8DED0] border-t border-b border-[#E8DED0]">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.color}`}
                      className="py-6 flex gap-4 sm:gap-6 items-start"
                    >
                      <button
                        type="button"
                        onClick={() => goToProduct(product.id)}
                        className="w-24 sm:w-28 aspect-[4/5] rounded-sm overflow-hidden shrink-0 cursor-pointer"
                      >
                        <MediaFrame crop={product.images[0]} className="w-full h-full" />
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-[#8B735B] mb-0.5">{product.categoryLabel}</p>
                            <button
                              type="button"
                              onClick={() => goToProduct(product.id)}
                              className="text-left font-serif text-xl sm:text-2xl leading-snug text-[#292929] hover:text-[#8B735B] cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <p className="text-xs text-[#6E655B] mt-1">Finish: {item.color}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.color)}
                            aria-label={`Remove ${product.name}`}
                            className="p-2 text-[#877D72] hover:text-[#292929] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                          <div className="inline-flex items-center border border-[#CFC3B2] rounded-sm bg-[#FDFBF7]">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.color, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="w-9 h-9 flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-9 text-center text-sm font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.color, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="w-9 h-9 flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right tabular-nums">
                            <p className="text-base font-semibold text-[#292929]">
                              {formatINR(product.price * item.quantity)}
                            </p>
                            {product.mrp > product.price && (
                              <p className="text-xs text-[#877D72] line-through">
                                {formatINR(product.mrp * item.quantity)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-7 space-y-6 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl text-[#292929]">Order Summary</h2>

              {/* Promo Code */}
              <div className="space-y-2">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#8B735B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (AURA10)"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-xs text-[#292929] uppercase tracking-wide"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#EFEAE0] border border-[#D8CEBF] text-xs font-medium text-[#292929] rounded-sm hover:bg-[#E8DED0] cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {promoCodeApplied && (
                  <div className="flex items-center justify-between text-xs text-[#4F5A41] bg-[#F1F2EC] px-3 py-2 rounded-sm">
                    <span>Code {promoCodeApplied} applied (10% off)</span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      aria-label="Remove promo code"
                      className="hover:text-[#292929] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {promoMessage && !promoCodeApplied && (
                  <p className="text-xs text-[#8E352B]">{promoMessage.text}</p>
                )}
              </div>

              {/* Totals */}
              <dl className="space-y-3 text-sm pt-2 border-t border-[#E8DED0] tabular-nums">
                <div className="flex justify-between text-[#6E655B]">
                  <dt>Total MRP</dt>
                  <dd>{formatINR(cartMrpTotal)}</dd>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between text-[#6B7056]">
                    <dt>Discount on MRP</dt>
                    <dd>− {formatINR(cartSavings)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#292929]">
                  <dt>Subtotal</dt>
                  <dd>{formatINR(cartSubtotal)}</dd>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#6B7056]">
                    <dt>Promo ({promoCodeApplied})</dt>
                    <dd>− {formatINR(promoDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#6E655B]">
                  <dt>Shipping</dt>
                  <dd>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</dd>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#292929] pt-3 border-t border-[#E8DED0]">
                  <dt>Total</dt>
                  <dd>{formatINR(cartTotal)}</dd>
                </div>
              </dl>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="w-full py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="w-full py-3 border border-[#D8CEBF] text-[#292929] text-xs font-medium tracking-wide rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
              <p className="text-[11px] text-[#6E655B] text-center leading-relaxed">
                Inclusive of GST. Preview checkout uses local storage only—no live payments are charged.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
