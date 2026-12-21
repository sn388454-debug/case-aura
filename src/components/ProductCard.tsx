import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { formatINR, getDiscountPercent } from '../utils/format';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { goToProduct, toggleWishlist, isWishlisted, addToCart } = useStore();
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.mrp, product.price);

  return (
    <article className="group flex flex-col h-full">
      <div className="relative rounded-md overflow-hidden bg-[#EFEAE0]">
        <button
          type="button"
          onClick={() => goToProduct(product.id)}
          className="block w-full text-left cursor-pointer"
          aria-label={`View ${product.name}`}
        >
          <MediaFrame
            crop={product.images[0]}
            className="aspect-[4/5] w-full"
            imgClassName="group-hover:brightness-[0.98]"
          />
        </button>

        {/* Quiet single top-left tag — no badge spam */}
        {product.tag && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#F8F5EF]/90 backdrop-blur-[2px] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#292929]">
            {product.tag}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
            saved
              ? 'bg-[#292929] text-[#F8F5EF]'
              : 'bg-[#F8F5EF]/90 text-[#292929] hover:bg-[#292929] hover:text-[#F8F5EF]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.6} />
        </button>

        {/* Quick Add hover overlay on desktop */}
        <div className="hidden md:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, product.colors[0]?.name, 1, true);
            }}
            className="w-full py-2.5 px-4 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-[#8B735B] transition-colors rounded-sm cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
            Quick Add to Bag
          </button>
        </div>
      </div>

      {/* Product Info — clean aligned baseline */}
      <div className="flex flex-col flex-1 pt-3.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6E655B] mb-1">
          <span className="truncate">{product.categoryLabel}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#292929]">
            <Star className="w-3 h-3 fill-[#8B735B] text-[#8B735B]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goToProduct(product.id)}
          className="text-left font-serif text-[19px] leading-snug text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer line-clamp-2 mb-2"
        >
          {product.name}
        </button>

        <div className="mt-auto pt-1 flex items-center justify-between gap-2">
          <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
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
        </div>

        {/* Touch-friendly mobile Add to Cart button */}
        <button
          type="button"
          onClick={() => addToCart(product.id, product.colors[0]?.name, 1, false)}
          className="mt-3 md:hidden w-full py-2.5 border border-[#292929]/25 text-[#292929] text-xs font-medium tracking-wide rounded-sm active:bg-[#292929] active:text-[#F8F5EF] transition-colors cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
