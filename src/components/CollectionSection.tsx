import Image from 'next/image';

export default function CollectionSection() {
  return (
    <section className="bg-white relative overflow-hidden px-10 py-20">
      {/* Decorative watermark vector — right side */}
      <div className="absolute right-0 top-0 h-full w-[480px] pointer-events-none select-none">
        <img src="/images/collect-vector.svg" alt="" aria-hidden="true" className="w-full h-full object-cover object-left" />
      </div>

      <div className="max-w-[1440px] mx-auto flex flex-col gap-12 relative z-10">
        {/* Header with left accent border */}
        <div className="border-l-4 border-[#1B3A6B] pl-5 max-w-[680px]">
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
        </div>

        {/* Image grid: large left + two stacked right */}
        <div className="grid gap-3" style={{ gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto' }}>
          {/* Left — large feature card, top-left angled corner */}
          <article className="relative overflow-hidden" style={{ minHeight: '540px', clipPath: 'polygon(40px 0%, 100% 0%, 100% 100%, 0% 100%, 0% 40px)' }}>
            <Image
              src="/images/shop-hoodie.png"
              alt="The Signature Hoodie"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 flex flex-col gap-3">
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
                className="mt-2 w-fit inline-block bg-[#E8001C] text-white text-xs font-bold tracking-[0.12em] uppercase px-5 py-3 hover:bg-[#c0001a] transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Explore Official Merchandise
              </a>
            </div>
          </article>

          {/* Right — two stacked cards */}
          <div className="flex flex-col gap-3">
            {/* Heritage Accessories, bottom-right angled corner */}
            <article className="relative overflow-hidden flex-1" style={{ minHeight: '265px', clipPath: 'polygon(0% 0%, 100% 0%, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0% 100%)' }}>
              <Image
                src="/images/shop-accessories.png"
                alt="Heritage Accessories"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
                loading="lazy"
              />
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
                  className="mt-1 flex items-center gap-2 text-[#E8001C] text-xs font-bold tracking-[0.1em] uppercase hover:gap-3 transition-all"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  View <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            {/* Champions Collection, bottom-right angled corner */}
            <article className="relative overflow-hidden flex-1" style={{ minHeight: '265px', clipPath: 'polygon(0% 0%, 100% 0%, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0% 100%)' }}>
              <Image
                src="/images/shop-champions.png"
                alt="Champions Collection"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover object-top"
                style={{ transform: 'translateY(-10px)' }}
                loading="lazy"
              />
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
                  className="mt-1 flex items-center gap-2 text-[#E8001C] text-xs font-bold tracking-[0.1em] uppercase hover:gap-3 transition-all"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  View <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
