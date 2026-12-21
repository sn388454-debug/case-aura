import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, COLLECTIONS, PRODUCTS } from '../data/catalog';
import type { CategorySlug, CollectionSlug } from '../types';
import { formatINR } from '../utils/format';
import { ProductCard } from './ProductCard';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';

const BUDGET_FILTERS = [
  { label: 'All prices', max: null as number | null },
  { label: 'Under ₹299', max: 299 },
  { label: 'Under ₹499', max: 499 },
  { label: 'Under ₹999', max: 999 },
  { label: 'Under ₹1,499', max: 1499 },
  { label: 'Under ₹2,499', max: 2499 },
];

export function ShopPage() {
  const { route, navigate } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    route.category ?? 'all'
  );
  const [selectedCollection, setSelectedCollection] = useState<CollectionSlug | 'all'>(
    route.collection ?? 'all'
  );
  const [selectedMaxPrice, setSelectedMaxPrice] = useState<number | null>(
    route.maxPrice ?? null
  );
  const [searchQuery, setSearchQuery] = useState<string>(route.search ?? '');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [specialFilter, setSpecialFilter] = useState<'best-sellers' | 'new-arrivals' | null>(
    route.filter ?? null
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync local filter state when route changes via nav/footer
  useEffect(() => {
    setSelectedCategory(route.category ?? 'all');
    setSelectedCollection(route.collection ?? 'all');
    setSelectedMaxPrice(route.maxPrice ?? null);
    setSearchQuery(route.search ?? '');
    setSpecialFilter(route.filter ?? null);
  }, [route.page, route.category, route.collection, route.maxPrice, route.search, route.filter]);

  const activeCategoryInfo =
    selectedCategory !== 'all' ? CATEGORIES.find((c) => c.slug === selectedCategory) : undefined;
  const activeCollectionInfo =
    selectedCollection !== 'all'
      ? COLLECTIONS.find((c) => c.slug === selectedCollection)
      : undefined;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedCollection !== 'all' && !p.collections.includes(selectedCollection)) return false;
      if (selectedMaxPrice !== null && p.price > selectedMaxPrice) return false;
      if (specialFilter === 'best-sellers' && !p.isBestSeller) return false;
      if (specialFilter === 'new-arrivals' && !p.isNewArrival) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryLabel} ${p.description} ${p.material}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        sorted.sort(
          (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
        );
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }
    return sorted;
  }, [selectedCategory, selectedCollection, selectedMaxPrice, searchQuery, sortBy, specialFilter]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSelectedMaxPrice(null);
    setSearchQuery('');
    setSpecialFilter(null);
    setSortBy('featured');
    navigate({ page: 'shop' });
  };

  const hasFilters =
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    selectedMaxPrice !== null ||
    Boolean(searchQuery.trim()) ||
    specialFilter !== null;

  const pageTitle = activeCategoryInfo
    ? activeCategoryInfo.name
    : activeCollectionInfo
    ? activeCollectionInfo.name
    : specialFilter === 'new-arrivals'
    ? 'New Arrivals'
    : specialFilter === 'best-sellers'
    ? 'Best Sellers'
    : selectedMaxPrice
    ? `Curated Picks Under ${formatINR(selectedMaxPrice)}`
    : searchQuery.trim()
    ? `Results for "${searchQuery.trim()}"`
    : 'Shop All Decor';

  const pageSubtitle = activeCategoryInfo
    ? activeCategoryInfo.description
    : activeCollectionInfo
    ? activeCollectionInfo.description
    : 'Warm ceramics, lighting, wall art, mirrors, cushions, and everyday organizers designed for Indian homes.';

  const FilterControls = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#8B735B] mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSpecialFilter(null);
            }}
            className={`w-full text-left py-1.5 text-sm flex items-center justify-between cursor-pointer transition-colors ${
              selectedCategory === 'all' && !specialFilter
                ? 'text-[#292929] font-medium'
                : 'text-[#6E655B] hover:text-[#292929]'
            }`}
          >
            <span>All Decor</span>
            <span className="text-xs tabular-nums">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setSpecialFilter(null);
                  setMobileFilterOpen(false);
                }}
                className={`w-full text-left py-1.5 text-sm flex items-center justify-between cursor-pointer transition-colors ${
                  active
                    ? 'text-[#292929] font-medium underline underline-offset-4 decoration-[#8B735B]'
                    : 'text-[#6E655B] hover:text-[#292929]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget */}
      <div className="pt-6 border-t border-[#E8DED0]">
        <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#8B735B] mb-3">
          Budget
        </h3>
        <div className="space-y-1.5">
          {BUDGET_FILTERS.map((b) => {
            const active = selectedMaxPrice === b.max;
            return (
              <button
                key={b.label}
                type="button"
                onClick={() => {
                  setSelectedMaxPrice(b.max);
                  setMobileFilterOpen(false);
                }}
                className={`w-full text-left py-1.5 text-sm cursor-pointer transition-colors ${
                  active
                    ? 'text-[#292929] font-medium underline underline-offset-4 decoration-[#8B735B]'
                    : 'text-[#6E655B] hover:text-[#292929]'
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mood / Collection */}
      <div className="pt-6 border-t border-[#E8DED0]">
        <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#8B735B] mb-3">
          Collection
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCollection('all')}
            className={`w-full text-left py-1.5 text-sm cursor-pointer ${
              selectedCollection === 'all'
                ? 'text-[#292929] font-medium'
                : 'text-[#6E655B] hover:text-[#292929]'
            }`}
          >
            All Collections
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => {
                setSelectedCollection(col.slug);
                setMobileFilterOpen(false);
              }}
              className={`w-full text-left py-1.5 text-sm cursor-pointer ${
                selectedCollection === col.slug
                  ? 'text-[#292929] font-medium underline underline-offset-4 decoration-[#8B735B]'
                  : 'text-[#6E655B] hover:text-[#292929]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={() => {
            resetFilters();
            setMobileFilterOpen(false);
          }}
          className="w-full py-2.5 border border-[#292929]/25 text-xs font-medium text-[#292929] rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="animate-fade-in">
      {/* Header band */}
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6E655B] mb-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="hover:text-[#292929] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#292929]">{pageTitle}</span>
          </nav>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-tight text-[#292929]">
            {pageTitle}
          </h1>
          <p className="mt-2.5 text-[15px] text-[#4B453F] max-w-2xl leading-relaxed">
            {pageSubtitle}
          </p>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24">
              <FilterControls />
            </div>
          </aside>

          {/* Main Product Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8DED0]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#D8CEBF] bg-[#FDFBF7] text-xs font-medium text-[#292929] rounded-sm cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters
                </button>
                <p className="text-sm text-[#6E655B] tabular-nums">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                </p>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1 text-xs text-[#8B735B] hover:text-[#292929] cursor-pointer"
                  >
                    &ldquo;{searchQuery.trim()}&rdquo;
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-select" className="text-xs text-[#6E655B] whitespace-nowrap">
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="bg-[#FDFBF7] border border-[#D8CEBF] text-sm text-[#292929] rounded-sm px-3 py-2 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Highest Discount</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Active quick search input on catalog */}
            <div className="mb-8 flex items-center gap-3 max-w-md">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by product name or material..."
                className="w-full px-3.5 py-2.5 bg-[#FDFBF7] border border-[#D8CEBF] rounded-sm text-sm text-[#292929] placeholder:text-[#8C8277] focus:border-[#8B735B]"
              />
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-[#FDFBF7] border border-[#E8DED0] rounded-md px-6">
                <h2 className="font-serif text-3xl text-[#292929] mb-2">
                  No pieces matched your filters
                </h2>
                <p className="text-sm text-[#6E655B] mb-6">
                  Try widening your budget range or clearing your search term.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div
            className="absolute inset-0 bg-[#292929]/45"
            onClick={() => setMobileFilterOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[min(86vw,320px)] bg-[#F8F5EF] p-6 overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E8DED0]">
              <h2 className="font-serif text-2xl text-[#292929]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 flex items-center justify-center text-[#292929] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterControls />
          </aside>
        </div>
      )}
    </div>
  );
}
