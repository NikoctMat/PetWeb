import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { HeroCatMagnet } from './HeroCatMagnet';
import { clinicConfig } from '../../config/clinicConfig';

export function HeroSection({ onBookClick }) {
  const headlineLines = clinicConfig.brand.heroHeadline.split('\n');

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:pt-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Bold Headline, Concise Subcopy & Tactile CTAs */}
        <Reveal className="lg:col-span-6">
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-[#171717] sm:text-6xl lg:text-[4.4rem] xl:text-[4.85rem]">
            {headlineLines.map((line, i) => (
              <span key={line} className={i === 1 ? 'block text-[#F07816]' : 'block'}>
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#71685E] sm:text-[15px]">
            {clinicConfig.brand.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onBookClick}>
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E8E0D3] bg-white px-7 py-3.5 text-base font-semibold text-[#171717] shadow-[0_3px_0_0_#E8E0D3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0C4B0] hover:bg-[#FAF7EF] hover:shadow-[0_5px_0_0_#D8CEBC,0_10px_18px_-6px_rgba(23,23,23,0.1)] active:translate-y-0.5 active:shadow-[0_1px_0_0_#D8CEBC]"
            >
              Explore Services
            </a>
          </div>
        </Reveal>

        {/* Right column: Magnetic Kitten Portrait */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <HeroCatMagnet />
        </Reveal>
      </div>
    </section>
  );
}
