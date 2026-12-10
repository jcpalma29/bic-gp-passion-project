import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

const cols = [
  { heading: 'Heading', links: ['Text', 'Text', 'Text'] },
  { heading: 'Heading', links: ['Text', 'Text', 'Text'] },
  { heading: 'Heading', links: ['Text', 'Text', 'Text'] },
];

const socials = [
  {
    label: 'Facebook',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 001.95-1.97A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a122e] px-10 pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto">

        {/* Top */}
        <div className="flex items-start justify-between gap-16 pb-16 border-b border-white/[0.08]">

          {/* Left: logo + socials */}
          <Reveal className="flex flex-col gap-8">
            <Link href="/" aria-label="BIC Home">
              <Image src="/images/bic-logo.svg" alt="Bahrain International Circuit" width={130} height={58} />
            </Link>
            <div className="flex items-center gap-3">
              {socials.map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-md bg-white/[0.05] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right: nav columns */}
          <div className="flex gap-20 flex-shrink-0">
            {cols.map((col, i) => (
              <Reveal key={i} delay={150 + i * 120} className="flex flex-col gap-5">
                <h3
                  className="text-white/90 text-sm font-medium"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3 list-none">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href="#"
                        className="text-white/35 text-sm hover:text-white/70 transition-colors"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <Reveal variant="fade" delay={300} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8">
          <p className="text-white/35 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
            © 2026. Bahrain International Circuit | All rights reserved
          </p>
          <div className="flex items-center">
            {['Terms & Conditions', 'Privacy Policy'].map((label) => (
              <span key={label} className="flex items-center">
                <span className="text-white/35 text-xs mx-2">•</span>
                <a
                  href="#"
                  className="text-white/80 text-xs underline underline-offset-2 hover:text-white transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {label}
                </a>
              </span>
            ))}
          </div>
        </Reveal>

      </div>
    </footer>
  );
}
