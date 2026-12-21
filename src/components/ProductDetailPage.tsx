import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import {
  checkPinCodeDelivery,
  formatINR,
  getDiscountPercent,
  type DeliveryEstimate,
} from '../utils/format';
import { MediaFrame } from './MediaFrame';
import { ProductCard } from './ProductCard';

export function ProductDetailPage() {
  const {
    route,
    getProductById,
    goHome,
    goToCategory,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useStore();

  const product = useMemo(
    () => (route.productId ? getProductById(route.productId) : PRODUCTS[0]) ?? PRODUCTS[0],
    [route.productId, getProductById]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<DeliveryEstimate | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColor(product.colors[0]?.name ?? 'Standard');
    setQuantity(1);
    setDeliveryResult(null);
  }, [product]);

  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.mrp, product.price);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
        .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
        .slice(0, 4),
    [product]
  );

  const handlePinCheck = (e: FormEvent) => {
    e.preventDefault();
    setDeliveryResult(checkPinCodeDelivery(pinCode));
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedColor, quantity, false);
    navigate({ page: 'checkout' });
  };

  return (
    <div className="animate-fade-in pb-24 md:pb-16">
      {/* Breadcrumb */}
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="text-xs text-[#6E655B] flex flex-wrap items-center gap-2">
          <button type="button" onClick={goHome} className="hover:text-[#292929] cursor-pointer">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => goToCategory(product.category)}
            className="hover:text-[#292929] cursor-pointer"
          >
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#292929] truncate max-w-[260px]">{product.name}</span>
        </nav>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-4 md:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-md overflow-hidden bg-[#EFEAE0]">
              <MediaFrame
                crop={product.images[activeImageIdx] ?? product.images[0]}
                priority
                className="aspect-[4/4.6] w-full max-h-[680px]"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`rounded-sm overflow-hidden border transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#292929] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <MediaFrame crop={img} className="aspect-square w-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Purchase Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-xs text-[#8B735B] tracking-wide mb-2">
                {product.categoryLabel}
                {product.tag ? ` · ${product.tag}` : ''}
              </p>
              <h1 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] text-[#292929]">
                {product.name}
              </h1>

              {/* Star rating */}
              <div className="mt-3 flex items-center gap-2 text-xs text-[#6E655B]">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(product.rating)
                          ? 'fill-[#8B735B] text-[#8B735B]'
                          : 'text-[#CFC3B2]'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-[#292929] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.reviewCount} reviews</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="pt-4 border-t border-[#E8DED0]">
              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-semibold text-[#292929]">
                  {formatINR(product.price)}
                </span>
                {product.mrp > product.price && (
                  <>
                    <span className="text-base text-[#877D72] line-through">
                      MRP {formatINR(product.mrp)}
                    </span>
                    <span className="text-sm font-medium text-[#6B7056]">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[#6E655B] mt-1">
                Inclusive of all taxes. Free shipping on orders above ₹999.
              </p>
            </div>

            {/* Description */}
            <p className="text-[15px] leading-relaxed text-[#4B453F]">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6E655B]">Finish / Colour</span>
                <span className="font-medium text-[#292929]">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#292929] bg-[#F1ECE3] text-[#292929] font-medium'
                          : 'border-[#D8CEBF] text-[#4B453F] hover:border-[#8B735B]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#CFC3B2] bg-[#FDFBF7] rounded-sm h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#292929] hover:bg-[#EFEAE0] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, selectedColor, quantity, true)}
                  className="flex-1 h-12 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`w-12 h-12 rounded-sm border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    saved
                      ? 'border-[#292929] bg-[#292929] text-[#F8F5EF]'
                      : 'border-[#CFC3B2] text-[#292929] hover:border-[#292929]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.6} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 border border-[#292929] text-[#292929] text-sm font-medium tracking-wide rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                Buy Now — {formatINR(product.price * quantity)}
              </button>
            </div>

            {/* Delivery PIN code checker */}
            <div className="pt-5 border-t border-[#E8DED0] space-y-3">
              <p className="text-xs font-medium text-[#292929]">Check Delivery Estimate</p>
              <form onSubmit={handlePinCheck} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit PIN (e.g. 500030)"
                  className="flex-1 px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929] placeholder:text-[#8C8277] tabular-nums"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#EFEAE0] border border-[#D8CEBF] text-[#292929] text-xs font-medium rounded-sm hover:bg-[#E8DED0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Check
                </button>
              </form>
              {deliveryResult && (
                <div
                  className={`text-xs leading-relaxed p-3 rounded-sm border ${
                    deliveryResult.valid
                      ? 'bg-[#F1F2EC] border-[#C9CEB9] text-[#3B4230]'
                      : 'bg-[#FAF0EE] border-[#E4C2BC] text-[#8A3229]'
                  }`}
                >
                  {deliveryResult.valid ? (
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#6B7056]" />
                      <div>
                        <p className="font-medium text-[#292929]">{deliveryResult.window}</p>
                        <p className="mt-0.5">{deliveryResult.message}</p>
                        <p className="mt-0.5 text-[#4B453F]">
                          {deliveryResult.zone}
                          <span aria-hidden="true"> · </span>
                          {deliveryResult.codAvailable
                            ? 'Cash on Delivery available'
                            : 'Prepaid shipping only'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p>{deliveryResult.message}</p>
                  )}
                </div>
              )}
            </div>

            {/* Service promises */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E8DED0] text-center">
              <div className="space-y-1">
                <Truck className="w-4 h-4 mx-auto text-[#8B735B]" strokeWidth={1.6} />
                <p className="text-[11px] text-[#4B453F] leading-snug">Free delivery above ₹999</p>
              </div>
              <div className="space-y-1">
                <RotateCcw className="w-4 h-4 mx-auto text-[#8B735B]" strokeWidth={1.6} />
                <p className="text-[11px] text-[#4B453F] leading-snug">7-day easy returns</p>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="w-4 h-4 mx-auto text-[#8B735B]" strokeWidth={1.6} />
                <p className="text-[11px] text-[#4B453F] leading-snug">Transit-safe packing</p>
              </div>
            </div>

            {/* Specifications & Details */}
            <div className="pt-5 border-t border-[#E8DED0] space-y-4">
              <h2 className="font-serif text-2xl text-[#292929]">Details & Specifications</h2>
              <dl className="divide-y divide-[#E8DED0] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6E655B]">Material</dt>
                  <dd className="text-right text-[#292929]">{product.material}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6E655B]">Dimensions</dt>
                  <dd className="text-right text-[#292929] tabular-nums">{product.dimensions}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6E655B]">Weight</dt>
                  <dd className="text-right text-[#292929] tabular-nums">{product.weight}</dd>
                </div>
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6E655B]">{spec.label}</dt>
                    <dd className="text-right text-[#292929] max-w-[60%]">{spec.value}</dd>
                  </div>
                ))}
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6E655B]">Care</dt>
                  <dd className="text-right text-[#292929] max-w-[60%]">
                    {product.careInstructions}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 mt-16 md:mt-24 pt-12 border-t border-[#E8DED0]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="font-serif text-3xl text-[#292929]">Customer Reviews</h2>
            <p className="text-xs text-[#6E655B] mt-1">
              Clearly identified sample reviews · {product.rating.toFixed(1)} average rating
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {product.reviews.map((review) => (
            <div key={review.id} className="border-t border-[#D8CEBF] pt-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(review.rating)
                          ? 'fill-[#8B735B] text-[#8B735B]'
                          : 'text-[#CFC3B2]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#6E655B]">{review.date}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#292929]">{review.comment}</p>
              <p className="text-xs text-[#6E655B] mt-3">
                <span className="font-medium text-[#292929]">{review.author}</span> · {review.city}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 mt-16 md:mt-24 pt-12 border-t border-[#E8DED0]">
        <h2 className="font-serif text-3xl text-[#292929] mb-8">Pairs Well With</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-[#F8F5EF]/95 backdrop-blur-md border-t border-[#E8DED0] px-4 py-3 flex items-center justify-between gap-3">
        <div className="tabular-nums">
          <p className="text-base font-semibold text-[#292929] leading-none">
            {formatINR(product.price)}
          </p>
          <p className="text-[11px] text-[#6E655B] mt-0.5 truncate max-w-[150px]">
            {selectedColor}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, selectedColor, quantity, true)}
          className="flex-1 max-w-[200px] h-11 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
