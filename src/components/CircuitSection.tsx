import Image from 'next/image';
import Reveal from '@/components/Reveal';

const stats = [
  { label: 'First Grand Prix', value: '2004' },
  { label: 'Number of Laps', value: '57' },
  { label: 'Fastest lap time', value: '1:31.447 (Pedro de la Rosa (2005))' },
  { label: 'Race Distance', value: '308.238km' },
];

export default function CircuitSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: '1920 / 1060' }}>
      <Reveal variant="zoom" className="absolute inset-0">
        <Image
          src="/images/circuit-night.png"
          alt="Bahrain International Circuit aerial night view"
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="lazy"
        />
      </Reveal>

      {/* Gradient: darken edges/corners without killing the image */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.45) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.6) 100%)' }} />

      <div className="absolute inset-0 flex flex-col justify-between" style={{ padding: 'clamp(34px, 3vw, 60px)' }}>

        {/* Top row */}
        <div className="flex justify-between items-start">

          {/* Title — top left */}
          <Reveal variant="left" delay={300}>
          <h2
            className="text-white uppercase leading-none tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(34px, 6.25vw, 40px)',
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: '-0.01em',
            }}
          >
            Bahrain<br />International Circuit
          </h2>
          </Reveal>

          {/* Description + CTA — top right */}
          <Reveal variant="right" delay={500}>
          <div
            className="flex flex-col items-end gap-4 text-right"
            style={{ maxWidth: 'clamp(240px, 22vw, 360px)', marginTop: '0.25em' }}
          >
            <p
              className="text-white leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(11px, 0.9vw, 15px)' }}
            >
              Since its historic opening in 2004, the Bahrain International Circuit (BIC) has stood
              as a crown jewel of global motorsport.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-white uppercase tracking-widest hover:opacity-70 transition-opacity duration-500 ease-luxe"
              style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(10px, 0.75vw, 13px)', letterSpacing: '0.15em' }}
            >
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          </Reveal>
        </div>

        {/* Bottom stats bar */}
        <div className="flex items-center w-full" style={{ gap: 0 }}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={700 + i * 120} className="flex-1">
            <div
              className="flex items-baseline gap-2"
              style={{ borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.15)' : 'none', paddingLeft: i > 0 ? 'clamp(16px, 2vw, 32px)' : 0 }}
            >
              <span
                className="text-white/60 whitespace-nowrap"
                style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(9px, 0.7vw, 12px)', letterSpacing: '0.04em' }}
              >
                {s.label}
              </span>
              <span
                className="text-white font-bold whitespace-nowrap"
                style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(9px, 0.7vw, 12px)', letterSpacing: '0.04em' }}
              >
                {s.value}
              </span>
            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
