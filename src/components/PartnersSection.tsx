import Image from 'next/image';
import Reveal from '@/components/Reveal';

const partners = [
  { id: 1, src: '/images/partner-1.png', alt: 'Bapco Energies' },
  { id: 2, src: '/images/partner-2.png', alt: 'EDB Bahrain' },
  { id: 3, src: '/images/partner-3.png', alt: 'Beyon' },
  { id: 4, src: '/images/partner-4.png', alt: 'Alba – Aluminium for the World' },
  { id: 5, src: '/images/partner-5.png', alt: 'GFH' },
  { id: 6, src: '/images/partner-6.png', alt: 'Y.K. Almoayyed & Sons' },
  { id: 7, src: '/images/partner-7.png', alt: 'DHL' },
  { id: 8, src: '/images/partner-8.svg', alt: 'Mumtalakat' },
];

export default function PartnersSection() {
  return (
    <section className="bg-[#0a122e] px-10 md:px-16 py-8">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-6">
        <Reveal variant="fade">
        <h2 className="text-white uppercase text-xs tracking-[0.2em]" style={{ fontFamily: 'var(--font-body)', fontWeight: 700 }}>
          Our Partners
        </h2>
        </Reveal>
        <div className="flex flex-wrap items-center justify-between gap-y-6 gap-x-8">
          {partners.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} className="relative h-[52px] w-[100px] shrink-0">
              <Image src={p.src} alt={p.alt} fill sizes="100px" className="object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity duration-700 ease-luxe" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
