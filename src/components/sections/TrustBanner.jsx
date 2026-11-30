import React from 'react';
import { BadgeCheck, Heart, Sparkles, Star, Users } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const TRUST_FEATURES = [
  {
    id: 'f1',
    icon: BadgeCheck,
    title: '100% Certified',
    subtitle: 'Veterinary Care',
  },
  {
    id: 'f2',
    icon: Heart,
    title: '4k + Gentle',
    subtitle: 'Treatments Given',
  },
  {
    id: 'f3',
    icon: Users,
    title: '5,000 +',
    subtitle: 'Happy Pet Parents',
  },
  {
    id: 'f4',
    icon: Star,
    title: 'Recommended By',
    subtitle: 'Care Specialists',
  },
  {
    id: 'f5',
    icon: Sparkles,
    title: 'Everything',
    subtitle: 'Your Pet Needs',
  },
];

export function TrustBanner() {
  return (
    <section aria-label="Loved by pets trust banner" className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#DCE8F8] bg-gradient-to-r from-[#EAF2FC] via-[#F1F6FD] to-[#EAF2FC] px-4 py-8 sm:px-10 sm:py-10 shadow-sm">
          {/* Left Cat Image */}
          <div className="pointer-events-none absolute -bottom-2 -left-3 hidden w-28 select-none sm:block md:w-36 lg:w-44">
            <img
              src="/images/banner-cat.jpg"
              alt="Happy smiling cat"
              className="h-full w-full object-contain mix-blend-multiply drop-shadow-sm"
              loading="lazy"
            />
          </div>

          {/* Right Dog Image */}
          <div className="pointer-events-none absolute -bottom-2 -right-3 hidden w-28 select-none sm:block md:w-36 lg:w-44">
            <img
              src="/images/banner-dog.jpg"
              alt="Happy smiling golden retriever dog"
              className="h-full w-full object-contain mix-blend-multiply drop-shadow-sm"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#163866] sm:text-3xl lg:text-4xl">
              Loved By Pets. Trusted By Pet Parents.
            </h2>

            {/* Feature Cards Grid */}
            <div className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
              {TRUST_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/80 bg-white/95 p-4 shadow-sm backdrop-blur-xs transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E3EEFC] text-[#2563EB]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="mt-3 font-display text-sm font-bold text-[#163866]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-xs font-medium text-[#506A8F]">
                      {item.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
