import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONTACT } from '../data/catalog';
import { formatINR } from '../utils/format';
import { MediaFrame } from './MediaFrame';

export function CartDrawer() {
  const {
    isCartDrawerOpen,
    setCartDrawerOpen,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    navigate,
    goToProduct,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, STORE_CONTACT.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / STORE_CONTACT.freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="absolute inset-0 bg-[#292929]/45 backdrop-blur-[1px]"
        onClick={() => setCartDrawerOpen(false)}
      />
      <aside className="absolute inset-y-0 right-0 w-[min(92vw,420px)] bg-[#F8F5EF] shadow-2xl flex flex-col animate-drawer-in">
        <div className="px-6 h-[64px] border-b border-[#E8DED0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="font-serif text-2xl text-[#292929]">Your Bag</h2>
            <span className="text-xs text-[#6E655B] tabular-nums">({cartCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-[#292929] hover:text-[#8B735B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F1ECE3] border-b border-[#E8DED0]">
            <p className="text-xs text-[#292929] mb-2 tabular-nums">
              {remainingForFreeShipping === 0
                ? 'Your order qualifies for free standard shipping across India.'
                : `Add ${formatINR(remainingForFreeShipping)} more for free shipping.`}
            </p>
            <div className="h-1 w-full bg-[#DDD3C4] overflow-hidden rounded-full">
              <div
                className="h-full bg-[#8B735B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#A69C8F] stroke-[1.3] mb-4" />
              <p className="font-serif text-2xl text-[#292929] mb-1">Your bag is empty</p>
              <p className="text-sm text-[#6E655B] max-w-[240px] mb-6">
                Explore warm, minimalist accents crafted to suit every corner of your home.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate({ page: 'shop' });
                }}
                className="px-6 py-3 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8DED0]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.color}`} className="py-4 first:pt-0 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        goToProduct(product.id);
                      }}
                      className="w-20 h-24 rounded-sm overflow-hidden shrink-0 cursor-pointer"
                    >
                      <MediaFrame crop={product.images[0]} className="w-full h-full" />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCartDrawerOpen(false);
                            goToProduct(product.id);
                          }}
                          className="text-left font-serif text-[17px] leading-snug text-[#292929] hover:text-[#8B735B] line-clamp-2 cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.color)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#877D72] hover:text-[#292929] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-[#6E655B] mt-0.5">{item.color}</p>
                      <div className="mt-auto pt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D8CEBF] rounded-sm">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.color, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.color, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#292929] tabular-nums">
                          {formatINR(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E8DED0] bg-[#FDFBF7] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6E655B]">Subtotal</span>
              <span className="font-semibold text-[#292929] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#6E655B]">
              <span>Shipping</span>
              <span className="tabular-nums">
                {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'cart' })}
                className="py-3 px-4 border border-[#292929] text-[#292929] text-xs font-medium tracking-wide rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                View Full Bag
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'checkout' })}
                className="py-3 px-4 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
