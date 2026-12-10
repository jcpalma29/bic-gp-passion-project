import Image from 'next/image';
import Reveal from '@/components/Reveal';

const events = [
  {
    id: 1,
    image: '/images/event-drag-racing.png',
    date: 'APRIL 24, 2026',
    isMainEvent: false,
    title: 'Bahrain Drag Racing Championship',
    description: 'The sound of screeching tyres, the smell of burning rubber, and the sight of fine-tuned racing beasts p...',
  },
  {
    id: 2,
    image: '/images/event-f1-bahrain.png',
    date: 'APRIL 12, 2026',
    isMainEvent: true,
    title: 'F1 Gulf Air Bahrain Grand Prix',
    description: 'The 20th anniversary of the first-ever F1 race in the Middle East.',
  },
  {
    id: 3,
    image: '/images/event-touring-car.png',
    date: 'APRIL 24, 2026',
    isMainEvent: false,
    title: 'Bahrain Touring Car Challenge',
    description: 'Building on the success of the 2000cc Challenge, which has been a cornerstone of local racing in Ba...',
  },
];

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative bg-[#0B173A] py-16 overflow-hidden"
    >
      {/* Background vector watermark */}
      <div
        className="absolute inset-0 bg-no-repeat bg-left bg-contain pointer-events-none "
        style={{ backgroundImage: "url('/images/Vector.png')" }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div className="flex items-stretch gap-4">
            {/* Orange left accent bar */}
            <Reveal variant="line-y" className="w-1 bg-[#FE4F00] self-stretch rounded-sm" />
            <Reveal delay={150}>
              <span
                className="block text-[#FE4F00] text-xs font-semibold tracking-[0.18em] uppercase mb-1"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Schedule
              </span>
              <h2
                className="text-white uppercase leading-none tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(36px, 3.5vw, 56px)',
                  fontWeight: 700,
                }}
              >
                Discover Our Events
              </h2>
            </Reveal>
          </div>

          <Reveal variant="fade" delay={400}>
          <a
            href="#"
            className="shrink-0 inline-flex items-center gap-2 text-[#FE4F00] text-sm font-semibold tracking-[0.12em] uppercase hover:opacity-80 transition-opacity"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            View Calendar
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          </Reveal>
        </div>

        {/* Event cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <Reveal key={event.id} delay={200 + i * 150} className="flex">
            <article
                className="bg-black/20 flex flex-col flex-1 group transition-colors duration-700 ease-luxe hover:bg-black/40"
                style={{ clipPath: 'polygon(48px 0%, 100% 0%, 100% 100%, 0% 100%, 0% 48px)' }}
              >
              {/* Card image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0">
                <Reveal variant="zoom" delay={200 + i * 150} className="absolute inset-0">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                    loading="lazy"
                  />
                </Reveal>
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col gap-8 flex-1">
                {/* Date + Main Event badge */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-[#FE4F00] text-sm font-semibold tracking-[0.1em] uppercase"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {event.date}
                  </span>
                  {event.isMainEvent && (
                    <span
                      className="bg-[#F40016] text-white text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Main Event
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className="text-white uppercase leading-tight tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(22px, 2vw, 28px)',
                    fontWeight: 700,
                  }}
                >
                  {event.title}
                </h3>

                {/* Description */}
                <p
                  className="text-white/50 text-sm leading-relaxed flex-1"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {event.description}
                </p>

                {/* Learn more link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white text-xs font-semibold tracking-[0.14em] uppercase hover:text-[#FE4F00] hover:gap-3 transition-all duration-500 ease-luxe mt-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
