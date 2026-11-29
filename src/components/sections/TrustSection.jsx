import React from 'react';
import { CalendarCheck2, HeartHandshake, Microscope, ShieldPlus } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const TRUST_PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Fear-Free Handling',
    description: 'Unhurried visits with quiet exam rooms designed to lower stress for dogs and cats.',
  },
  {
    icon: ShieldPlus,
    title: 'Transparent Care Plans',
    description: 'Clear explanations and upfront estimates before any test or treatment begins.',
  },
  {
    icon: Microscope,
    title: 'Modern In-House Lab',
    description: 'Timely bloodwork and imaging so you are never left waiting unnecessarily.',
  },
  {
    icon: CalendarCheck2,
    title: 'Simple Visit Requests',
    description: 'Request an appointment online or continue directly via WhatsApp or Messenger.',
  },
];

export function TrustSection() {
  return (
    <section aria-label="Clinic trust indicators" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
      <Reveal>
        <div className="grid gap-4 rounded-3xl border border-[#E8E0D3] bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4 lg:gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DDF0DF] text-[#171717]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-base font-bold text-[#171717]">{pillar.title}</h2>
                <p className="text-sm leading-relaxed text-[#71685E]">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
