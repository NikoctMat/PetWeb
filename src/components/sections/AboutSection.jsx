import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';

const EXPERIENCE_PILLARS = [
  {
    id: 'calm',
    label: 'Calm Environment',
    title: 'Quiet, separate spaces for dogs and cats',
    detail:
      'Soft acoustics, natural daylight, and dedicated feline rooms help minimize sensory stress before the exam even begins.',
  },
  {
    id: 'unhurried',
    label: 'Unhurried Visits',
    title: '30–45 minute appointments as standard',
    detail:
      'We schedule generous breathing room into every visit so your pet can settle in at their own pace and you never feel rushed.',
  },
  {
    id: 'clarity',
    label: 'Clear Guidance',
    title: 'Plain-language summaries after every checkup',
    detail:
      'You leave every appointment with transparent next steps, written care notes, and clear cost expectations upfront.',
  },
];

export function AboutSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCE_PILLARS[0].id);
  const current = EXPERIENCE_PILLARS.find((p) => p.id === selectedId) || EXPERIENCE_PILLARS[0];

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="grid items-center gap-10 rounded-3xl border border-[#E8E0D3] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Real editorial clinic photograph */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border-[3px] border-[#DFD2BE] bg-[#F5EFE2]">
              <img
                src="/images/about-clinic.jpg"
                alt="Veterinarian gently comforting a golden retriever in a sunlit clinic room"
                loading="lazy"
                className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Interactive philosophy & values */}
          <div className="text-center lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Veterinary care built around trust and comfort
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#71685E]">
              We believe a trip to the vet shouldn’t feel clinical or overwhelming—for your pet or for you. Our team pairs evidence-based medicine with gentle handling so pets build lasting comfort with care.
            </p>

            {/* Interactive Experience Switcher */}
            <div className="mt-7 text-left">
              <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Clinic experience pillars">
                {EXPERIENCE_PILLARS.map((pillar) => {
                  const isActive = pillar.id === selectedId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(pillar.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        isActive
                          ? 'border-[#F07816] bg-[#F07816] text-white shadow-sm'
                          : 'border-[#E8E0D3] bg-[#FAF7EF] text-[#171717] hover:border-[#D0C4B0]'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {pillar.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 min-h-[110px] rounded-2xl border border-[#E8E0D3] bg-[#FAF7EF] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-display text-base font-bold text-[#171717]">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#71685E]">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
