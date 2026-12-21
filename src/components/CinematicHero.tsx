import { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/catalog';

export function CinematicHero() {
  const { navigate, goToBudget } = useStore();
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Casa Aura — A Home That Feels Like You"
      className="relative w-full min-h-[76svh] md:min-h-[82vh] max-h-[820px] flex items-end md:items-center overflow-hidden bg-[#292722]"
    >
      {/* Seamless 10-second slow dolly-in living room loop */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ backgroundColor: '#292722' }}
      >
        <img
          src={ASSETS.heroCinema}
          alt="Minimalist luxury living room with beige linen sofa, travertine coffee table, handcrafted ceramic vases, indoor olive tree, and sunlit black-framed glass windows"
          referrerPolicy="no-referrer"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center animate-hero-dolly"
        />

        {/* Subtle golden daylight breeze glow over curtains & travertine table */}
        <div
          aria-hidden="true"
          style={{
            animationPlayState: paused ? 'paused' : 'running',
            background:
              'radial-gradient(ellipse 46% 62% at 78% 42%, rgba(255, 241, 214, 0.36) 0%, rgba(216, 201, 181, 0.12) 48%, rgba(41, 39, 34, 0) 78%)',
          }}
          className="pointer-events-none absolute inset-0 animate-hero-sun mix-blend-screen"
        />
      </div>

      {/* Left 40% contrast scrim for crisp white headline & CTAs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#292722]/90 via-[#292722]/55 md:via-[#292722]/45 to-transparent md:to-[#292722]/5"
      />

      {/* Editorial Hero Content anchored cleanly on the left */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <div className="max-w-[460px] text-[#F8F5EF]">
          <p className="text-xs tracking-[0.16em] uppercase text-[#D8C9B5] mb-4">
            Casa Aura · A Home That Feels Like You
          </p>
          <h1 className="font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#F8F5EF]">
            Make Every Corner Feel Like Home.
          </h1>
          <p className="mt-5 text-[16px] md:text-[18px] leading-relaxed text-[#F8F5EF]/88 max-w-sm">
            Beautiful home decor that doesn&apos;t break the bank.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="px-7 py-3.5 bg-[#F8F5EF] text-[#292722] text-sm font-medium tracking-wide rounded-sm hover:bg-[#D8C9B5] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => goToBudget(999)}
              className="px-7 py-3.5 border border-[#F8F5EF]/70 text-[#F8F5EF] text-sm font-medium tracking-wide rounded-sm hover:bg-[#F8F5EF]/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              Shop Under ₹999
            </button>
          </div>
        </div>
      </div>

      {/* Subtle motion toggle control (bottom-right) */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play hero motion' : 'Pause hero motion'}
        className="absolute bottom-5 right-5 z-20 w-9 h-9 rounded-full bg-[#292722]/55 backdrop-blur-[2px] border border-[#F8F5EF]/30 text-[#F8F5EF] flex items-center justify-center hover:bg-[#292722]/80 transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}
