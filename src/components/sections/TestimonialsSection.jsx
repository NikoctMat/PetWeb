import React from 'react';
import { Quote } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';
import { Reveal } from '../ui/Reveal';

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mb-10 text-center">
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl"
          >
            What pet parents appreciate most
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonialsData.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.05}>
            <figure className="group flex h-full flex-col justify-between rounded-3xl border border-[#E8E0D3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D0C4B0] hover:shadow-lg hover:shadow-[#171717]/5">
              <div>
                <div className="mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FAF7EF] text-[#F07816] transition-colors group-hover:bg-[#F07816] group-hover:text-white">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <blockquote className="text-sm leading-relaxed text-[#171717] sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#E8E0D3]/70 pt-4">
                <img
                  src={item.avatar}
                  alt={item.avatarAlt}
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-full border-[2.5px] border-[#DFD2BE] object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#171717]">{item.author}</p>
                  <p className="text-xs text-[#71685E]">{item.pet}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
