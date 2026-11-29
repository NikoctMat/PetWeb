import React, { useEffect, useState } from 'react';
import { MapPin, Menu, PawPrint, X } from 'lucide-react';
import { clinicConfig } from '../../config/clinicConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Veterinarian', href: '#veterinarian' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E8E0D3] bg-[#FAF7EF]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF7EF]'
      }`}
    >
      {/* Top Location & Credibility Bar */}
      <div className="border-b border-[#E8E0D3]/80 bg-[#F3ECE0]/70 px-5 py-1.5 text-center text-xs font-medium text-[#71685E]">
        <span className="inline-flex items-center justify-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-[#F07816]" aria-hidden="true" />
          <span>{clinicConfig.brand.topBarText}</span>
        </span>
      </div>

      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F07816] text-white">
            <PawPrint className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-[#171717]">
            {clinicConfig.brand.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-[#71685E] transition-colors hover:text-[#171717]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8E0D3] bg-white text-[#171717] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E8E0D3] bg-[#FAF7EF] px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#171717] transition hover:bg-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
