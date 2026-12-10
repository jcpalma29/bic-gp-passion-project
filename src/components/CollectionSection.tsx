import Image from 'next/image';
import Reveal from '@/components/Reveal';

export default function CollectionSection() {
  return (
    <section className="bg-white relative overflow-hidden px-10 py-20">
      {/* Decorative watermark vector — right side */}
      <Reveal variant="right" className="absolute right-0 top-0 h-full w-[480px] pointer-events-none select-none">
        <img src="/images/collect-vector.svg" alt="" aria-hidden="true" className="w-full h-full object-cover object-left" />
      </Reveal>

      <div className="max-w-[1440px] mx-auto flex flex-col gap-12 relative z-10">
        {/* Header with left accent border */}
        <Reveal variant="left" className="border-l-4 border-[#1B3A6B] pl-5 max-w-[680px]">
          <h2
            className="text-[#0D1B3E] uppercase leading-tight font-bold"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 700 }}
          >
            The Official BIC Collection
          </h2>
          <p
            className="text-[#100C0A]/60 text-base leading-relaxed mt-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Elevate your race weekend style. From the iconic red polo to our technical performance wear,
            discover the gear worn by legends and fans alike at the Home of Motorsport.
          </p>
        </Reveal>

        {/* Image grid: large left + two stacked right */}
        <div className="grid gap-3" style={{ gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto' }}>
          {/* Left — large feature card, top-left angled corner */}
          <Reveal variant="scale" delay={200}>
          <article className="relative overflow-hidden group h-full" style={{ minHeight: '540px', clipPath: 'polygon(40px 0%, 100% 0%, 100% 100%, 0% 100%, 0% 40px)' }}>
            <Reveal variant="zoom" delay={200} className="absolute inset-0">
              <Image
                src="/images/shop-hoodie.png"
                alt="The Signature Hoodie"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                loading="lazy"
              />
            </Reveal>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <Reveal delay={600} className="absolute bottom-0 left-0 p-8 flex flex-col gap-3">
              <h3
                className="text-white uppercase font-bold"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2vw, 30px)', fontWeight: 700 }}
              >
                The Signature Hoodie
              </h3>
              <p
                className="text-white/80 text-sm leading-relaxed max-w-[320px]"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Crafted for performance and style, our signature scarlet red hoodie is a staple for every circuit regular.
              </p>
              <a
                href="#"
                className="mt-2 w-fit inline-block bg-[#E8001C] text-white text-xs font-bold tracking-[0.12em] uppercase px-5 py-3 hover:bg-[#c0001a] hover:-translate-y-0.5 transition duration-500 ease-luxe"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Explore Official Merchandise
              </a>
            </Reveal>
          </article>
          </Reveal>

          {/* Right — two stacked cards */}
          <div className="flex flex-col gap-3">
            {/* Heritage Accessories, bottom-right angled corner */}
            <Reveal variant="right" delay={400} className="flex-1 flex">
            <article className="relative overflow-hidden flex-1 group" style={{ minHeight: '265px', clipPath: 'polygon(0% 0%, 100% 0%, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0% 100%)' }}>
              <Reveal variant="zoom" delay={400} className="absolute inset-0">
                <Image
                  src="/images/shop-accessories.png"
                  alt="Heritage Accessories"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                  loading="lazy"
                />
              </Reveal>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 flex flex-col gap-2">
                <h3
                  className="text-white uppercase font-bold"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 1.6vw, 22px)', fontWeight: 700 }}
                >
                  Heritage Accessories
                </h3>
                <p
                  className="text-white/80 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Timeless designs, inspired by two decades of racing history in the desert.
                </p>
                <a
                  href="#"
                  className="mt-1 flex items-center gap-2 text-[#E8001C] text-xs font-bold tracking-[0.1em] uppercase hover:gap-3 transition-all duration-500 ease-luxe"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  View <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
            </Reveal>

            {/* Champions Collection, bottom-right angled corner */}
            <Reveal variant="right" delay={550} className="flex-1 flex">
            <article className="relative overflow-hidden flex-1 group" style={{ minHeight: '265px', clipPath: 'polygon(0% 0%, 100% 0%, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0% 100%)' }}>
              <Reveal variant="zoom" delay={550} className="absolute inset-0">
                <Image
                  src="/images/shop-champions.png"
                  alt="Champions Collection"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover object-top -translate-y-2.5 group-hover:scale-105 transition-transform duration-1000 ease-luxe"
                  loading="lazy"
                />
              </Reveal>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 flex flex-col gap-2">
                <h3
                  className="text-white uppercase font-bold"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 1.6vw, 22px)', fontWeight: 700 }}
                >
                  Champions Collection
                </h3>
                <p
                  className="text-white/80 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  McLaren&apos;s championship-winning legacy and the spirit of Formula 1.
                </p>
                <a
                  href="#"
                  className="mt-1 flex items-center gap-2 text-[#E8001C] text-xs font-bold tracking-[0.1em] uppercase hover:gap-3 transition-all duration-500 ease-luxe"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  View <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
