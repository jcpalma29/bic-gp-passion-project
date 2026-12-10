import Image from 'next/image';
import Reveal from '@/components/Reveal';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#0F0F0F] flex items-end overflow-hidden">
      <Reveal variant="zoom" className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="F1 Gulf Air Bahrain Grand Prix"
          fill
          sizes="100vw"
          className="object-cover object-[center_30%]"
          priority
        />
      </Reveal>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 pb-16 pt-36 flex items-end justify-between">

        {/* Left: copy */}
        <div className="flex flex-col gap-5 max-w-[600px]">
          {/* Badge */}
          <Reveal delay={300} className="self-start">
          <span
            className="self-start bg-[#F40016] text-white text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            On Sale Now
          </span>
          </Reveal>

          {/* Heading */}
          <Reveal delay={450}>
          <h1
            className="text-white uppercase leading-[0.9] tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(45px, 6.5vw, 75px)',
              fontWeight: 700,
            }}
          >
            10-12 April<br />
            <span style={{ color: '#F40016' }}>Bahrain </span>Grand Prix
          </h1>
          </Reveal>

          {/* Subtext */}
          <Reveal delay={600}>
          <p
            className="text-white/70 text-base leading-relaxed max-w-[520px]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Witness the pinnacle of motorsport under the desert stars.<br />
            Secure your seat at the Sakhir circuit.
          </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={750} className="flex items-center gap-3 mt-1 flex-wrap">
            <a
              href="#"
              className="inline-flex items-center bg-[#F40016] text-white text-xs font-bold tracking-[0.14em] uppercase px-7 py-4 hover:bg-red-700 hover:-translate-y-0.5 transition duration-500 ease-luxe"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Buy Tickets
            </a>
            <a
              href="#"
              className="inline-flex items-center bg-white/10 text-white/80 text-xs font-semibold tracking-[0.14em] uppercase px-7 py-4 hover:bg-white/20 hover:-translate-y-0.5 transition duration-500 ease-luxe"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Explore Event
            </a>
          </Reveal>
        </div>

        {/* Right: slide counter + next arrow */}
        <div className="hidden md:flex flex-col items-end gap-6 pb-1 shrink-0">
          {/* Next slide arrow */}
          {/* <button
            aria-label="Next slide"
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button> */}

          {/* Pagination */}
          <Reveal variant="fade" delay={1000} className="flex items-center gap-3">
            <span
              className="text-white text-sm font-semibold tabular-nums"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              01
            </span>
            {/* Track */}
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-3 ${i === 0 ? 'w-6 bg-white' : 'w-1 bg-white/30'}`}
                />
              ))}
            </div>
            <span
              className="text-white/50 text-sm font-semibold tabular-nums"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              05
            </span>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
