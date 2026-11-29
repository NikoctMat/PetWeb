import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronDown } from 'lucide-react';
import { veterinariansData } from '../../data/veterinarians';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';

export function VetSection() {
  const vet = veterinariansData[0];
  const [openQnaIndex, setOpenQnaIndex] = useState(0);

  return (
    <section id="veterinarian" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
            Dedicated care from familiar faces
          </h2>
        </div>

        <div className="grid items-center gap-8 rounded-3xl border border-[#E8E0D3] bg-white p-6 sm:p-10 lg:grid-cols-12">
          {/* Real Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border-[3px] border-[#DFD2BE] bg-[#FAF7EF]">
              <img
                src={vet.image}
                alt={vet.imageAlt}
                loading="lazy"
                className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-display text-lg font-bold">{vet.name}</p>
                <p className="text-xs text-white/85">{vet.role}</p>
              </div>
            </div>
          </div>

          {/* Bio, Specialties & Interactive Q&A */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F07816]">
                {vet.role}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                {vet.name}
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#71685E]">
                <Award className="h-4 w-4 text-[#F07816]" aria-hidden="true" />
                {vet.experience} • {vet.education}
              </p>
            </div>

            <p className="text-base leading-relaxed text-[#71685E]">{vet.bio}</p>

            <div className="flex flex-wrap gap-2">
              {vet.specialties.map((spec) => (
                <Badge key={spec} tone="sage">
                  {spec}
                </Badge>
              ))}
            </div>

            {/* Interactive Q&A Accordion */}
            <div className="space-y-2.5 pt-2">
              {vet.qna.map((item, idx) => {
                const isOpen = openQnaIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#E8E0D3] bg-[#FAF7EF] transition-colors hover:border-[#D0C4B0]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQnaIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#171717]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#71685E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F07816]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                        >
                          <p className="border-t border-[#E8E0D3]/70 px-4 py-3 text-sm leading-relaxed text-[#71685E]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
