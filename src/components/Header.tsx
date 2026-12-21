import { FormEvent, useEffect, useState } from 'react';
import {
  Heart,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PRODUCTS, STORE_CONTACT } from '../data/catalog';
import { formatINR } from '../utils/format';

export function Header() {
  const {
    route,
    navigate,
    goHome,
    goToCategory,
    goToProduct,
    cartCount,
    wishlist,
    user,
    setCartDrawerOpen,
    isSearchOpen,
    setSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate({ page: 'shop', search: q || undefined });
    setSearchOpen(false);
  };

  const quickResults =
    searchTerm.trim().length >= 2
      ? PRODUCTS.filter((p) => {
          const q = searchTerm.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q)
          );
        }).slice(0, 4)
      : [];

  const navItems: Array<{ label: string; active: boolean; onClick: () => void }> = [
    { label: 'Home', active: route.page === 'home', onClick: goHome },
    {
      label: 'Shop All',
      active: route.page === 'shop' && !route.filter && !route.maxPrice,
      onClick: () => navigate({ page: 'shop' }),
    },
    {
      label: 'Wall Decor',
      active: route.page === 'category' && route.category === 'wall-decor',
      onClick: () => goToCategory('wall-decor'),
    },
    {
      label: 'Lighting',
      active: route.page === 'category' && route.category === 'lighting',
      onClick: () => goToCategory('lighting'),
    },
    {
      label: 'Table Decor',
      active: route.page === 'category' && route.category === 'table-decor',
      onClick: () => goToCategory('table-decor'),
    },
    {
      label: 'Planters',
      active: route.page === 'category' && route.category === 'planters',
      onClick: () => goToCategory('planters'),
    },
    {
      label: 'Storage',
      active: route.page === 'category' && route.category === 'storage',
      onClick: () => goToCategory('storage'),
    },
    {
      label: 'New Arrivals',
      active: route.page === 'shop' && route.filter === 'new-arrivals',
      onClick: () => navigate({ page: 'shop', filter: 'new-arrivals' }),
    },
  ];

  return (
    <>
      {/* Non-sticky Announcement Bar so mobile sticky header stays well below 15% */}
      <div className="bg-[#292929] text-[#F8F5EF] text-[12px] leading-tight">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap mx-auto lg:mx-0">
            <span>Free shipping on orders above ₹999</span>
            <span className="hidden sm:inline opacity-40" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Festive offer: 10% off with code AURA10</span>
            <span className="hidden md:inline opacity-40" aria-hidden="true">·</span>
            <span className="hidden md:inline">Easy 7-day returns</span>
          </div>
          <div className="hidden lg:flex items-center gap-4 shrink-0 whitespace-nowrap text-[#E8DED0]">
            <a
              href={STORE_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" strokeWidth={1.7} aria-hidden="true" />
              <span className="tabular-nums">{STORE_CONTACT.phoneDisplay}</span>
            </a>
            <span className="opacity-40" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-[64px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu button + Brand wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden w-10 h-10 -ml-2 flex items-center justify-center text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={goHome}
              className="font-serif text-[26px] md:text-[28px] font-medium tracking-[-0.01em] text-[#292929] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Casa Aura
            </button>
          </div>

          {/* Desktop Navigation — clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-[13.5px] font-normal text-[#4B453F]"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#292929] ${
                  item.active ? 'text-[#292929] font-medium' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#8B735B] transition-transform duration-200 origin-left ${
                    item.active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Compact desktop fallback links for lg/md */}
          <nav
            aria-label="Compact navigation"
            className="hidden md:flex xl:hidden items-center gap-5 text-[13.5px] text-[#4B453F]"
          >
            {navItems.slice(0, 5).map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#292929] ${
                  item.active ? 'text-[#292929] font-medium underline underline-offset-4 decoration-[#8B735B]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Functional Icon Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(!isSearchOpen)}
              aria-label="Search products"
              className="w-10 h-10 flex items-center justify-center text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer"
            >
              {isSearchOpen ? <X className="w-[19px] h-[19px]" strokeWidth={1.6} /> : <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#8B735B] text-[#F8F5EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#292929] text-[#F8F5EF] text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'auth' })}
              aria-label={user ? `Account (${user.name})` : 'Sign in or register'}
              className="w-10 h-10 flex items-center justify-center text-[#292929] hover:text-[#8B735B] transition-colors cursor-pointer"
            >
              <User className={`w-[19px] h-[19px] ${user ? 'text-[#8B735B]' : ''}`} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Slide-down Search Panel */}
        {isSearchOpen && (
          <div className="border-t border-[#E8DED0] bg-[#FDFBF7] animate-fade-in">
            <div className="max-w-[900px] mx-auto px-4 md:px-8 py-5">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#8B735B] shrink-0" strokeWidth={1.6} />
                <input
                  type="search"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ceramic vases, lamps, brass mirrors, sage cushions..."
                  className="w-full bg-transparent text-[15px] text-[#292929] placeholder:text-[#8C8277] py-2 border-b border-[#D8CEBF] focus:border-[#8B735B] outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#292929] text-[#F8F5EF] text-xs font-medium tracking-wide rounded-sm hover:bg-[#8B735B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {quickResults.length > 0 && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {quickResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        goToProduct(p.id);
                        setSearchTerm('');
                      }}
                      className="flex items-center gap-3 p-2 rounded-sm hover:bg-[#F1ECE3] transition-colors text-left cursor-pointer"
                    >
                      <img
                        src={p.images[0].src}
                        alt={p.name}
                        className="w-12 h-14 object-cover rounded-sm bg-[#E8DED0] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-[16px] text-[#292929] truncate">{p.name}</p>
                        <p className="text-xs text-[#6E655B] tabular-nums">
                          {p.categoryLabel} · {formatINR(p.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {searchTerm.trim().length < 2 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6E655B]">
                  <span>Popular searches:</span>
                  {['Vase', 'Lamp', 'Mirror', 'Sage', 'Basket', 'Brass'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchTerm(term);
                        navigate({ page: 'shop', search: term });
                      }}
                      className="text-[#292929] underline underline-offset-4 decoration-[#D8CEBF] hover:decoration-[#8B735B] cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="absolute inset-0 bg-[#292929]/45 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[min(86vw,340px)] bg-[#F8F5EF] shadow-xl flex flex-col animate-fade-in">
            <div className="flex items-center justify-between px-5 h-[64px] border-b border-[#E8DED0]">
              <span className="font-serif text-2xl font-medium text-[#292929]">Casa Aura</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center text-[#292929] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      item.onClick();
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left py-2.5 px-2 text-[15px] rounded-sm transition-colors cursor-pointer ${
                      item.active
                        ? 'text-[#292929] font-medium bg-[#EFEAE0]'
                        : 'text-[#4B453F] hover:text-[#292929]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E8DED0]">
                <p className="text-xs font-medium text-[#8B735B] mb-2.5 px-2">Shop by Category</p>
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        goToCategory(cat.slug);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left py-2 px-2 text-sm text-[#4B453F] hover:text-[#292929] cursor-pointer"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8DED0] space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'about' });
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 px-2 text-sm text-[#4B453F] hover:text-[#292929] cursor-pointer"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'contact' });
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 px-2 text-sm text-[#4B453F] hover:text-[#292929] cursor-pointer"
                >
                  Contact Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'wishlist' });
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 px-2 text-sm text-[#4B453F] hover:text-[#292929] cursor-pointer"
                >
                  Wishlist ({wishlist.length})
                </button>
              </div>
            </div>

            {/* Touch-friendly Phone & WhatsApp contact strip */}
            <div className="p-5 border-t border-[#E8DED0] bg-[#F1ECE3] space-y-2.5">
              <p className="text-xs text-[#6E655B]">{STORE_CONTACT.fullAddress}</p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={STORE_CONTACT.phoneHref}
                  className="min-h-[44px] flex items-center justify-center gap-2 bg-[#292929] text-[#F8F5EF] text-xs font-medium rounded-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Us
                </a>
                <a
                  href={STORE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center gap-2 bg-[#6B7056] text-[#F8F5EF] text-xs font-medium rounded-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
