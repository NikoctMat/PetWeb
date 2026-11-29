import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Stethoscope, Syringe, Sparkles, Microscope, Shield, Heart } from 'lucide-react';
import { servicesData } from '../../data/services';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';

const SERVICE_ICONS = {
  'wellness-exams': Stethoscope,
  vaccinations: Syringe,
  'dental-care': Sparkles,
  diagnostics: Microscope,
  'preventive-care': Shield,
  'senior-pet-care': Heart,
};

const FILTER_TABS = ['All', 'Primary Care', 'Preventive', 'Specialty'];

export function ServicesSection({ onBookService }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeService, setActiveService] = useState(null);

  const visibleServices =
    activeFilter === 'All'
      ? servicesData
      : servicesData.filter((s) => s.filterGroup === activeFilter);

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mb-10 flex flex-col items-center gap-6 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Thoughtful care for every stage of life
            </h2>
            <p className="mt-3 text-base text-[#71685E]">
              From first puppy and kitten checkups to gentle senior support, every visit is tailored to your companion.
            </p>
          </div>

          {/* Clean text-highlighted category tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8"
            role="tablist"
            aria-label="Filter veterinary services"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative cursor-pointer pb-1.5 text-sm font-semibold transition-colors sm:text-[15px] ${
                    active ? 'text-[#F07816]' : 'text-[#71685E] hover:text-[#171717]'
                  }`}
                >
                  <span>{tab}</span>
                  {active && (
                    <motion.span
                      layoutId="services-filter-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F07816]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, idx) => {
          const Icon = SERVICE_ICONS[service.id] || Stethoscope;
          return (
            <Reveal key={service.id} delay={idx * 0.04}>
              <article
                onClick={() => setActiveService(service)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border-2 border-[#DFD2BE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#CBBBA2] hover:shadow-lg hover:shadow-[#171717]/5"
              >
                {/* Photo Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-[3px] border-[#DFD2BE] bg-[#F5EFE2]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/30 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                  <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 text-[#F07816] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#171717] transition-colors group-hover:text-[#F07816]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#71685E]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E8E0D3]/70 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#71685E]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#F07816] transition-transform duration-200 group-hover:translate-x-0.5">
                      Learn More
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Modal
        open={!!activeService}
        onClose={() => setActiveService(null)}
        title={activeService?.title || ''}
        subtitle={activeService ? `${activeService.category} • Typical visit: ${activeService.duration}` : ''}
      >
        {activeService && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-[3px] border-[#DFD2BE]">
              <img
                src={activeService.image}
                alt={activeService.imageAlt}
                className="h-52 w-full object-cover"
              />
            </div>

            <p className="text-base leading-relaxed text-[#171717]">
              {activeService.fullDescription}
            </p>
            <div className="rounded-2xl border border-[#E8E0D3] bg-white p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71685E]">
                What’s Included
              </p>
              <ul className="space-y-2.5">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#171717]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF0DF] text-[#171717]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Button variant="secondary" onClick={() => setActiveService(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  const chosen = activeService.title;
                  setActiveService(null);
                  onBookService(chosen);
                }}
              >
                Request {activeService.title}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
