import React from 'react';
import { Reveal } from '../ui/Reveal';

const STEPS = [
  {
    step: '1',
    title: 'CHOOSE A SERVICE',
    description:
      'Explore our tailored pet care solutions and select the perfect service for your furry companion.',
    image: '/images/about-clinic.jpg',
    imageAlt: 'Caring couple holding cat with veterinarian',
  },
  {
    step: '2',
    title: 'SELECT DATE & TIME',
    description:
      'Schedule with ease — pick a convenient slot that seamlessly fits into your lifestyle.',
    image: '/images/service-senior.jpg',
    imageAlt: 'Smiling pet parent with happy dog',
  },
  {
    step: '3',
    title: 'CONFIRM & RELAX',
    description:
      'Enjoy clear pricing and instant booking. Relax while our trusted team pampers your pet.',
    image: '/images/service-wellness.jpg',
    imageAlt: 'Pet owner cuddling happy dog on couch',
  },
];

export function TrustSection() {
  return (
    <section aria-label="Smart steps to trusted care" className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#141414] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          {/* Top Pill & Headline */}
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center rounded-full bg-[#F07816] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
              Fast. Easy. Trusted Steps
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Smart Steps to Trusted Care
            </h2>
          </div>

          {/* 3 Step Cards with Images */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="group flex flex-col justify-between rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F07816] font-display text-xs font-bold text-white shadow-xs">
                    {item.step}
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 font-display text-base font-bold tracking-wider text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>

                {/* Photo Frame */}
                <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#2A2A2A] bg-[#1E1E1E]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
