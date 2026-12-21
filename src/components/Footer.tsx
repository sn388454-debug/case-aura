import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONTACT } from '../data/catalog';

export function Footer() {
  const { navigate, goHome, goToPolicy, goToCategory } = useStore();

  return (
    <footer className="bg-[#292929] text-[#E8DED0] pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F8F5EF]/15">
          {/* Brand & Business Contact Info */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={goHome}
              className="font-serif text-3xl text-[#F8F5EF] tracking-[-0.01em] cursor-pointer"
            >
              Casa Aura
            </button>
            <p className="text-sm leading-relaxed text-[#CFC6BA] max-w-sm">
              Minimal, warm, and thoughtfully priced home decor curated for modern Indian homes.
              Designed to help every corner feel calm, personal, and lived in.
            </p>

            {/* Required Business Contact Details */}
            <address className="not-italic space-y-2.5 pt-2 text-sm text-[#E8DED0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#A6AA91] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{STORE_CONTACT.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A6AA91] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <a
                  href={STORE_CONTACT.phoneHref}
                  className="hover:text-white underline-offset-4 hover:underline transition-colors tabular-nums"
                >
                  {STORE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#A6AA91] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <a
                  href={STORE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </address>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#F8F5EF]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6BA]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToCategory('wall-decor')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Wall Art & Frames
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToCategory('vases')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Decorative Vases
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToCategory('lighting')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Lamps & Lighting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToCategory('cushions')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Cushions & Throws
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToCategory('storage')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Storage & Organizers
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#F8F5EF]">
              Company & Help
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6BA]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToPolicy('faqs')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToPolicy('shipping')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToPolicy('returns')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Return & Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-wider text-[#F8F5EF]">
                Follow Us
              </h3>
              <div className="flex items-center gap-4 text-sm text-[#CFC6BA]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8F5EF] transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="opacity-30">·</span>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8F5EF] transition-colors"
                >
                  Pinterest
                </a>
                <span aria-hidden="true" className="opacity-30">·</span>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8F5EF] transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-sans text-xs font-semibold tracking-wider text-[#F8F5EF]">
                Legal
              </h3>
              <div className="flex flex-col items-start gap-2 text-sm text-[#CFC6BA]">
                <button
                  type="button"
                  onClick={() => goToPolicy('privacy')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => goToPolicy('terms')}
                  className="hover:text-[#F8F5EF] transition-colors cursor-pointer"
                >
                  Terms & Conditions
                </button>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs text-[#A59D92] mb-2">Accepted Payment Methods (Preview)</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#E8DED0]/90">
                <span>UPI</span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span>RuPay</span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span>Visa</span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span>Mastercard</span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span>NetBanking</span>
                <span aria-hidden="true" className="opacity-30">·</span>
                <span>Cash on Delivery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A59D92]">
          <p>© {new Date().getFullYear()} Casa Aura · Bandlaguda, Hyderabad, Telangana, India. All rights reserved.</p>
          <p>Sample storefront preview — cart and wishlist are saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
