import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS, STORE_CONTACT } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F1ECE3] border-b border-[#E8DED0]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-3">
              Our Story · Hyderabad, India
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.5vw,3.75rem)] leading-[1.08] text-[#292929]">
              Thoughtful design shouldn&apos;t feel out of reach.
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#4B453F]">
              Casa Aura began with a simple belief: modern Indian homes deserve calm, timeless, tactile decor—at prices that welcome first apartments, student hostels, newlywed corners, and family living rooms alike.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <MediaFrame
            crop={{
              src: ASSETS.ceramics,
              position: '50% 55%',
              scale: 1.05,
              alt: 'Matte ceramic vases and fluted pitcher curated by Casa Aura',
            }}
            className="aspect-[4/3] rounded-md"
          />
          <div className="space-y-5">
            <h2 className="font-serif text-3xl md:text-4xl text-[#292929]">
              Warm materials, honest pricing.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4B453F]">
              Working directly with stoneware potters in Khurja, handloom weavers in Panipat, and brass artisans in Moradabad allows us to keep our silhouettes refined and our prices genuinely approachable.
            </p>
            <p className="text-[15px] leading-relaxed text-[#4B453F]">
              From our home base in {STORE_CONTACT.fullAddress}, we pack every fragile vase, lamp, and mirror in cushioned, recyclable materials designed to travel safely across India.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-[#E8DED0]">
          <div>
            <p className="font-serif text-4xl text-[#8B735B] tabular-nums mb-2">01</p>
            <h3 className="font-serif text-2xl text-[#292929] mb-2">Minimal & Warm</h3>
            <p className="text-sm leading-relaxed text-[#6E655B]">
              Restrained palettes of ivory, sand, earthy brown, charcoal, and muted sage blend effortlessly with Indian teak furniture and modern interiors.
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl text-[#8B735B] tabular-nums mb-2">02</p>
            <h3 className="font-serif text-2xl text-[#292929] mb-2">Everyday Affordability</h3>
            <p className="text-sm leading-relaxed text-[#6E655B]">
              Over half of our catalog sits comfortably under ₹999, with thoughtful tabletop accents starting at just ₹189.
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl text-[#8B735B] tabular-nums mb-2">03</p>
            <h3 className="font-serif text-2xl text-[#292929] mb-2">Personal Service</h3>
            <p className="text-sm leading-relaxed text-[#6E655B]">
              Real styling guidance and quick order support over phone or WhatsApp straight from our Hyderabad team.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="px-7 py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#8B735B] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            Explore Collection
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'contact' })}
            className="px-7 py-3.5 border border-[#292929] text-[#292929] text-sm font-medium rounded-sm hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
