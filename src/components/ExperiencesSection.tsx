import Image from 'next/image';
import Reveal from '@/components/Reveal';

function GpCircuitIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="4" width="10" height="10" rx="1" stroke="#FE4F00" strokeWidth="1.4"/>
      <path d="M11 8h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4" stroke="#FE4F00" strokeWidth="1.4"/>
      <path d="M4 4V2M8 4V2" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M4 7h4M4 10h2" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function OffRoadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 13L6 6l3.5 5 2.5-3 4 5H2z" stroke="#FE4F00" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M3 13h12" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M13 5l2-2M13 5l-2-2M13 5v-3" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function SpeedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 13a7 7 0 1 1 11 0" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M9 13L12 7" stroke="#FE4F00" strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="9" cy="13" r="1.2" fill="#FE4F00"/>
      <path d="M6 5.5L5 4M12 5.5L13 4M4 9.5H3" stroke="#FE4F00" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

const experiences = [
  {
    id: 1,
    Icon: GpCircuitIcon,
    tag: 'Full GP Circuit',
    title: 'Open Track Days',
    desc: 'Bring your own machine and push it to the absolute limit on the same tarmac as F1 legends. Experience the thrill of the Grand Prix circuit under the iconic floodlights.',
    image: '/images/experience-open-track.png',
    buttons: ['book'] as const,
  },
  {
    id: 2,
    Icon: OffRoadIcon,
    tag: 'Off-Road Challenge',
    title: 'Y.K. Off-Road Experience',
    desc: "In partnership with Y.K. Almoayyed and Sons, BIC's all-new off-road experience allows you to harness the power and dynamism of a selection of exceptional 4X4 vehicles like never before.",
    image: '/images/experience-offroad.png',
    buttons: ['book', 'schedule'] as const,
  },
  {
    id: 3,
    Icon: SpeedIcon,
    tag: 'High-Speed Challenge',
    title: 'Dragster Experience',
    desc: 'One of the most powerful drag racing machines in the world and experience the thrill of a Big Block engine of 10,500cc roaring down the strip at 274kph.',
    image: '/images/experience-dragster.png',
    buttons: ['book', 'schedule'] as const,
  },
];

export default function ExperiencesSection() {
  return (
    <section className="bg-[#0B173A] px-6 md:px-10 py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <Reveal variant="line-y" className="w-[3px] bg-[#FE4F00] self-stretch" />
            <Reveal delay={150}>
              <span
                className="text-[#FE4F00] text-[11px] font-semibold tracking-[0.18em] uppercase block mb-1"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Adrenaline
              </span>
              <h2
                className="text-white uppercase leading-none"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,2.8vw,38px)', fontWeight: 700 }}
              >
                Featured Experience
              </h2>
            </Reveal>
          </div>
          <Reveal variant="fade" delay={400}>
          <a
            href="#"
            className="shrink-0 inline-flex items-center gap-2 text-[#FE4F00] text-sm font-semibold tracking-[0.1em] uppercase mt-1 hover:opacity-80 transition-opacity"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            View All
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="#FE4F00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-6">
          {experiences.map(({ id, Icon, tag, title, desc, image, buttons }, i) => (
            <Reveal key={id} variant={i % 2 === 0 ? 'left' : 'right'} delay={150 + i * 200}>
            <div
              className="flex flex-col md:flex-row overflow-hidden group"
              style={{ clipPath: 'polygon(39px 0%, 100% 0%, 100% calc(100% - 39px), calc(100% - 39px) 100%, 0% 100%, 0% 39px)' }}
            >

              {/* Image */}
              <div className="relative w-full md:w-[55%] shrink-0 aspect-[16/9] md:aspect-auto md:min-h-[280px]">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="flex-1 bg-white relative overflow-hidden flex flex-col justify-center gap-5 px-14 py-12">
                {/* Watermark */}
                <div
                  className="absolute inset-0 bg-no-repeat bg-right bg-contain pointer-events-none select-none"
                  style={{ backgroundImage: "url('/images/exp-vector.svg')" }}
                  aria-hidden="true"
                />

                <div className="relative flex flex-col gap-5">
                  {/* Tag */}
                  <div className="flex items-center gap-2">
                    <Icon />
                    <span
                      className="text-[#FE4F00] text-[11px] font-semibold tracking-[0.16em] uppercase"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-[#0B173A] uppercase leading-tight"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,1.8vw,26px)', fontWeight: 700 }}
                  >
                    {title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-[#555] text-sm leading-relaxed max-w-[600px]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {desc}
                  </p>

                  {/* Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href="#"
                      className="inline-flex items-center bg-[#F40016] text-white text-[11px] font-semibold tracking-[0.1em] uppercase px-6 py-3 hover:bg-red-700 hover:-translate-y-0.5 transition duration-500 ease-luxe"
                      style={{ fontFamily: 'var(--font-body)', borderLeft: '8px solid #A8000E' }}
                    >
                      Book Session
                    </a>
                    {buttons.includes('schedule') && (
                      <a
                        href="#"
                        className="inline-flex items-center bg-[#E8EAF2] text-[#6B728A] text-[11px] font-semibold tracking-[0.1em] uppercase px-6 py-3 hover:bg-[#D8DAE8] hover:-translate-y-0.5 transition duration-500 ease-luxe"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        Schedule
                      </a>
                    )}
                  </div>
                </div>
              </div>

            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
