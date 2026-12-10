import Image from 'next/image';
import Reveal from '@/components/Reveal';

const newsItems = [
  {
    id: 1,
    date: 'APRIL 11, 2026',
    title: 'Burnout Nights thrills continue Friday night with second edition this Ramadan at BIC',
    active: true,
  },
  {
    id: 2,
    date: 'APRIL 09, 2026',
    title: 'BIC and Al Salam Bank sign landmark new partnership',
    active: false,
  },
  {
    id: 3,
    date: 'APRIL 12, 2026',
    title: 'Kanoo Motors Rolling Drag Night set for exciting duels in Ramadan edition on Thursday at BIC',
    active: false,
  },
];

export default function NewsSection() {
  return (
    <section style={{ backgroundColor: '#0B173A' }} className="px-10 py-16">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="flex items-center gap-6">
          <Reveal>
          <h2
            className="text-white uppercase whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,2.5vw,36px)', fontWeight: 700 }}
          >
            Latest News
          </h2>
          </Reveal>
          <Reveal variant="line-x" delay={200} className="flex-1 h-px bg-white/15" />
          <Reveal variant="fade" delay={500}>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.06em] uppercase hover:opacity-70 transition-opacity whitespace-nowrap"
            style={{ fontFamily: 'var(--font-body)', color: '#FE4F00' }}
          >
            View all news{' '}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          </Reveal>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-0">

          {/* Left: news list */}
          <div className="flex flex-col">
            {newsItems.map((item, i) => (
              <Reveal key={item.id} variant="left" delay={200 + i * 150}>
              <article
                className="flex flex-col gap-2 py-8 pr-8 pl-5 cursor-pointer group transition-transform duration-700 ease-luxe hover:translate-x-1.5"
                style={{
                  borderLeft: item.active ? '3px solid #FE4F00' : '3px solid transparent',
                }}
              >
                <time
                  className="text-xs font-bold tracking-[0.12em] uppercase"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: item.active ? '#FE4F00' : 'rgba(255,255,255,0.35)',
                  }}
                >
                  {item.date}
                </time>
                <h3
                  className="text-sm font-bold leading-snug uppercase"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: item.active ? '#ffffff' : 'rgba(255,255,255,0.7)',
                  }}
                >
                  {item.title}
                </h3>
              </article>
              </Reveal>
            ))}
          </div>

          {/* Right: featured image */}
          <Reveal variant="scale" delay={300}>
          <article className="relative overflow-hidden group h-full min-h-[380px]" style={{ clipPath: 'polygon(50px 0%, 100% 0%, 100% calc(100% - 50px), calc(100% - 50px) 100%, 0% 100%, 0% 50px)' }}>
            <Reveal variant="zoom" delay={300} className="absolute inset-0">
              <Image
                src="/images/news-featured.png"
                alt="Burnout Nights thrills continue Friday night with second edition this Ramadan at BIC"
                fill
                sizes="(max-width:1024px) 100vw, 60vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                loading="lazy"
              />
            </Reveal>
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)' }}
            />
            <Reveal delay={700} className="absolute bottom-0 left-0 right-0 p-7 flex flex-col gap-3">
              <div className="flex items-center self-start gap-1">
                <span
                  className="text-white text-[10px] font-bold tracking-[0.14em] uppercase px-4 py-1.5 inline-block"
                  style={{ fontFamily: 'var(--font-body)', backgroundColor: '#F40016', transform: 'skewX(-10deg)' }}
                >
                  <span style={{ display: 'inline-block', transform: 'skewX(10deg)' }}>Featured Story</span>
                </span>
              </div>
              <h3
                className="text-white uppercase leading-tight font-bold"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px,2vw,28px)' }}
              >
                Burnout Nights thrills continue Friday night with second edition this Ramadan at BIC
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.6)' }}
              >
                Kanoo Motors Rolling Drag Night returns to light up the strip on Thursday (26 February) at Bahrain International Circuit (BIC)
              </p>
            </Reveal>
          </article>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
