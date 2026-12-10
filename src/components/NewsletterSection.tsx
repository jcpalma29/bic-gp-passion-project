'use client';

import Image from 'next/image';
import Reveal from '@/components/Reveal';

export default function NewsletterSection() {
  return (
    <section className="relative overflow-hidden min-h-[280px] flex items-center">
      <Reveal variant="zoom" className="absolute inset-0">
        <Image src="/images/single-lap.png" alt="" fill sizes="100vw" className="object-cover object-right-center" loading="lazy" aria-hidden="true" />
      </Reveal>
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />

      <div className="relative z-10 w-full px-10 md:px-16 py-12 flex flex-col items-start gap-4 max-w-[760px]">
        <Reveal delay={200}>
        <h2 className="text-white uppercase leading-none tracking-wide" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 700 }}>
          Don&apos;t miss a single lap
        </h2>
        </Reveal>
        <Reveal delay={350}>
        <p className="text-white/70 text-sm leading-relaxed w-full" style={{ fontFamily: 'var(--font-body)' }}>
          Subscribe to our newsletter for exclusive offers, race results, and event announcements delivered straight to your inbox.
        </p>
        </Reveal>
        <Reveal delay={500} className="w-full max-w-[680px] mt-2">
        <form className="flex w-full" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="email" className="sr-only">Email address</label>
          <input
            id="email" type="email" placeholder="Your email address" required autoComplete="email"
            className="flex-1 h-12 px-5 bg-transparent border border-white/30 border-r-0 text-white placeholder-white/40 text-sm outline-none focus:border-white/60 transition-colors duration-500 ease-luxe"
            style={{ fontFamily: 'var(--font-body)' }}
          />
          <button type="submit" className="h-12 px-7 bg-white text-[#09122E] text-xs font-bold tracking-[0.15em] uppercase shrink-0 hover:bg-gray-100 transition-colors duration-500 ease-luxe" style={{ fontFamily: 'var(--font-body)' }}>
            Subscribe
          </button>
        </form>
        </Reveal>
      </div>
    </section>
  );
}
