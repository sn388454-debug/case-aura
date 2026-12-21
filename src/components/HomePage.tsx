import { FormEvent, useMemo, useState } from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  ASSETS,
  CATEGORIES,
  COLLECTIONS,
  FEATURED_REVIEWS,
  INSPIRATION_GALLERY,
  PRODUCTS,
} from '../data/catalog';
import { formatINR } from '../utils/format';
import { CinematicHero } from './CinematicHero';
import { MediaFrame } from './MediaFrame';
import { ProductCard } from './ProductCard';

const BUDGET_TIERS = [
  { label: 'Under ₹299', short: '₹299', max: 299, note: 'Small decor accents' },
  { label: 'Under ₹499', short: '₹499', max: 499, note: 'Cushions, trays & buds' },
  { label: 'Under ₹999', short: '₹999', max: 999, note: 'Vases, prints & throws' },
  { label: 'Under ₹1,499', short: '₹1,499', max: 1499, note: 'Lamps & statement pieces' },
  { label: 'Premium Picks Under ₹2,499', short: '₹2,499', max: 2499, note: 'Full collection picks' },
];

export function HomePage() {
  const { navigate, goToCategory, goToCollection, goToBudget, goToProduct, showToast } = useStore();
  const [activeBudget, setActiveBudget] = useState<number>(999);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const bestSellers = useMemo(
    () => PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8),
    []
  );

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4),
    []
  );

  const budgetPreview = useMemo(
    () => PRODUCTS.filter((p) => p.price <= activeBudget).slice(0, 4),
    [activeBudget]
  );

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterMsg('Welcome to Casa Aura. Use code AURA10 for 10% off your preview bag.');
    setNewsletterEmail('');
    showToast('Subscribed to Casa Aura updates', 'success');
  };

  return (
    <div className="animate-fade-in">
      {/* 1. Seamless Looping Cinematic Hero */}
      <CinematicHero />

      {/* 2. Shop by Category */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
              Curated Essentials
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="text-sm text-[#292929] border-b border-[#8B735B] pb-0.5 hover:text-[#8B735B] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            View all 24 pieces
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => goToCategory(cat.slug)}
              className="group text-left cursor-pointer flex flex-col"
            >
              <div className="rounded-md overflow-hidden bg-[#EFEAE0]">
                <MediaFrame
                  crop={cat.image}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:brightness-[0.96]"
                />
              </div>
              <h3 className="font-serif text-[20px] md:text-[22px] text-[#292929] group-hover:text-[#8B735B] transition-colors mt-3">
                {cat.name}
              </h3>
              <p className="text-xs text-[#6E655B] tabular-nums mt-0.5">
                From {formatINR(cat.startingPrice)}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="bg-[#FDFBF7] border-y border-[#E8DED0] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
                Most Loved Across India
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
                Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', filter: 'best-sellers' })}
              className="text-sm text-[#292929] border-b border-[#8B735B] pb-0.5 hover:text-[#8B735B] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              Shop all best sellers
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Shop by Budget */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-lg">
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
              Affordable Luxury
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
              Shop by Budget
            </h2>
            <p className="text-sm text-[#6E655B] mt-2 leading-relaxed">
              Elevate your space one thoughtful piece at a time—whether it&apos;s a ₹189 brass dish or a sculptural bedside lamp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => goToBudget(activeBudget)}
            className="text-sm text-[#292929] border-b border-[#8B735B] pb-0.5 hover:text-[#8B735B] transition-colors self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            View all under {formatINR(activeBudget)}
          </button>
        </div>

        {/* Budget tier selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {BUDGET_TIERS.map((tier) => {
            const count = PRODUCTS.filter((p) => p.price <= tier.max).length;
            const active = activeBudget === tier.max;
            return (
              <button
                key={tier.max}
                type="button"
                onClick={() => setActiveBudget(tier.max)}
                className={`p-4 md:p-5 text-left rounded-md transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#292929] text-[#F8F5EF] border-[#292929]'
                    : 'bg-[#F1ECE3] text-[#292929] border-[#E8DED0] hover:border-[#8B735B]'
                }`}
              >
                <p className="font-serif text-xl md:text-2xl leading-tight tabular-nums">
                  {tier.max === 2499 ? 'Under ₹2,499' : tier.label}
                </p>
                <p
                  className={`text-xs mt-1.5 ${
                    active ? 'text-[#E8DED0]' : 'text-[#6E655B]'
                  }`}
                >
                  {tier.max === 2499 ? 'Premium picks' : tier.note}
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{count} items</span>
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {budgetPreview.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Trending Collections */}
      <section className="bg-[#EFEAE0] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
              Curated Moods
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
              Trending Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => goToCollection(col.slug)}
                className="group relative aspect-[4/3] rounded-md overflow-hidden text-left cursor-pointer"
              >
                <MediaFrame
                  crop={col.image}
                  className="absolute inset-0 w-full h-full"
                  imgClassName="group-hover:brightness-95"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1C18]/78 via-[#1F1C18]/25 to-transparent"
                />
                <div className="relative z-10 h-full p-6 flex flex-col justify-end text-[#F8F5EF]">
                  <p className="text-xs text-[#E8DED0] mb-1">{col.subtitle}</p>
                  <h3 className="font-serif text-2xl md:text-[26px] leading-tight">
                    {col.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#F8F5EF] group-hover:translate-x-1 transition-transform">
                    Explore mood
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
              Fresh From the Studio
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
              New Arrivals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'new-arrivals' })}
            className="text-sm text-[#292929] border-b border-[#8B735B] pb-0.5 hover:text-[#8B735B] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            See all new arrivals
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. Promotional Editorial Banner */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-md overflow-hidden bg-[#E8DED0] items-stretch">
          <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center">
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-3">
              Seasonal Edit
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.1rem)] leading-[1.1] text-[#292929]">
              A Little Style Goes a Long Way.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4B453F] max-w-md">
              Refresh your home without refreshing your budget. Discover warm stoneware, brushed brass accents, and soft handloom textiles thoughtfully priced for everyday living.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Shop the Collection
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <MediaFrame
            crop={{
              src: ASSETS.lighting,
              position: '50% 50%',
              scale: 1.02,
              alt: 'Warm glowing table lamps on travertine console table',
            }}
            className="min-h-[300px] lg:min-h-[420px] w-full h-full"
          />
        </div>
      </section>

      {/* 8. Customer Reviews (clearly marked sample content) */}
      <section className="bg-[#FDFBF7] border-y border-[#E8DED0] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-12">
            <div>
              <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
                In Indian Homes
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
                Customer Stories
              </h2>
            </div>
            <p className="text-xs text-[#6E655B]">
              Clearly identified sample reviews for preview
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="border-t border-[#D8CEBF] pt-6 flex flex-col h-full"
              >
                <div className="flex items-center gap-1 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#8B735B] text-[#8B735B]"
                    />
                  ))}
                </div>
                <blockquote className="text-[15px] leading-relaxed text-[#292929] flex-1">
                  &ldquo;{review.comment}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between text-xs text-[#6E655B]">
                  <span className="font-medium text-[#292929]">
                    {review.author} <span className="font-normal text-[#6E655B]">· {review.city}</span>
                  </span>
                  <span>Sample review</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Instagram-inspired Gallery */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="text-center max-w-lg mx-auto mb-10">
          <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
            @casaaurahome
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-[#292929]">
            Get Inspired by Beautiful Spaces.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {INSPIRATION_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToProduct(item.featuredProductId)}
              className="group relative aspect-[4/5] rounded-sm overflow-hidden text-left cursor-pointer"
              aria-label={`Shop the look: ${item.roomLabel}`}
            >
              <MediaFrame
                crop={item.image}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-[#1F1C18]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3.5 flex flex-col justify-end text-[#F8F5EF]">
                <span className="text-[11px] text-[#E8DED0]">{item.roomLabel}</span>
                <p className="text-xs leading-snug mt-0.5 line-clamp-2">{item.caption}</p>
                <span className="text-[11px] underline underline-offset-2 mt-2">Shop piece</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 10. Newsletter Subscription */}
      <section className="bg-[#E8DED0] py-16 md:py-20">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="text-xs tracking-[0.12em] uppercase text-[#6F5B47] mb-2">
            The Casa Aura Journal
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-[#292929]">
            A Little More Beauty in Your Inbox.
          </h2>
          <p className="mt-3 text-sm text-[#4B453F] leading-relaxed">
            Small-space styling notes, early access to new collections, and seasonal festive edits.
          </p>

          <form
            onSubmit={handleNewsletter}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            noValidate
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 px-4 py-3 bg-[#F8F5EF] border border-[#CFC3B2] rounded-sm text-sm text-[#292929] placeholder:text-[#7D746A] focus:border-[#292929]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#292929] text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          {newsletterStatus === 'error' && (
            <p className="mt-3 text-xs text-[#8E352B]" role="alert">
              {newsletterMsg}
            </p>
          )}
          {newsletterStatus === 'success' && (
            <p className="mt-3 text-xs text-[#3C4B36] inline-flex items-center gap-1.5" role="status">
              <Check className="w-3.5 h-3.5" />
              {newsletterMsg}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
