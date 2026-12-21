import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR, getDiscountPercent } from '../utils/format';
import { MediaFrame } from './MediaFrame';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, goToProduct, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            Saved Favourites
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-tight text-[#292929]">
            Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#6E655B] tabular-nums">
            {savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'} saved locally in your browser
          </p>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
        {savedProducts.length === 0 ? (
          <div className="max-w-md mx-auto py-16 text-center">
            <Heart className="w-10 h-10 text-[#A69C8F] stroke-[1.3] mx-auto mb-4" />
            <h2 className="font-serif text-3xl text-[#292929] mb-2">Your wishlist is empty</h2>
            <p className="text-sm text-[#6E655B] leading-relaxed mb-7">
              Tap the heart icon on any vase, lamp, mirror, or cushion to keep your favourite finds together here.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {savedProducts.map((product) => {
              const discount = getDiscountPercent(product.mrp, product.price);
              return (
                <article key={product.id} className="flex flex-col h-full">
                  <div className="relative rounded-md overflow-hidden bg-[#EFEAE0]">
                    <button
                      type="button"
                      onClick={() => goToProduct(product.id)}
                      className="block w-full cursor-pointer"
                    >
                      <MediaFrame crop={product.images[0]} className="aspect-[4/5] w-full" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#F8F5EF]/90 text-[#292929] flex items-center justify-center hover:bg-[#292929] hover:text-[#F8F5EF] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="pt-3.5 flex flex-col flex-1">
                    <p className="text-xs text-[#6E655B] mb-1">{product.categoryLabel}</p>
                    <button
                      type="button"
                      onClick={() => goToProduct(product.id)}
                      className="text-left font-serif text-[19px] leading-snug text-[#292929] hover:text-[#8B735B] cursor-pointer mb-2"
                    >
                      {product.name}
                    </button>
                    <div className="flex items-baseline gap-2 tabular-nums mb-4">
                      <span className="text-[15px] font-semibold text-[#292929]">
                        {formatINR(product.price)}
                      </span>
                      {product.mrp > product.price && (
                        <>
                          <span className="text-xs text-[#877D72] line-through">
                            {formatINR(product.mrp)}
                          </span>
                          <span className="text-xs font-medium text-[#6B7056]">
                            {discount}% off
                          </span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product.id, product.colors[0]?.name, 1, true);
                        toggleWishlist(product.id);
                      }}
                      className="mt-auto w-full py-2.5 px-4 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                      Move to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
