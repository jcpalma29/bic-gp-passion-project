'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

const languages = [
  { code: 'EN', label: 'English' },
  { code: 'AR', label: 'العربية' },
];

export default function Navbar() {
  const [activeLang, setActiveLang] = useState('EN');
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-[1440px] mx-auto px-8 py-6 flex items-center justify-between">

        {/* Menu button */}
        <button
          className="flex items-center gap-2 text-white text-xs font-semibold tracking-[0.18em] uppercase px-1 py-1 hover:text-white/70 transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
          aria-label="Open menu"
        >
          Menu
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Image src="/images/bic-logo.svg" alt="Bahrain International Circuit" width={120} height={54} priority />
        </div>

        {/* Language selector */}
        <div ref={dropdownRef} className="relative shrink-0">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className="flex items-center gap-1.5 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:text-white/70 transition-colors focus:outline-none"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {activeLang}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            >
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {open && (
            <ul
              role="listbox"
              className="absolute right-0 mt-2 min-w-[110px] bg-black/80 backdrop-blur-md border border-white/10 overflow-hidden shadow-lg"
            >
              {languages.map(({ code, label }) => (
                <li key={code} role="option" aria-selected={activeLang === code}>
                  <button
                    onClick={() => { setActiveLang(code); setOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs tracking-widest uppercase transition-colors ${
                      activeLang === code
                        ? 'text-white bg-white/10'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {code} — {label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </nav>
  );
}
