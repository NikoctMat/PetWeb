import React, { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { journalData } from '../../data/journal';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';

export function JournalSection() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section id="journal" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
            Practical guides for everyday pet health
          </h2>
          <p className="mt-3 text-base text-[#71685E]">
            Evidence-based tips from our care team to help you feel confident between clinic visits.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {journalData.map((article, idx) => (
          <Reveal key={article.id} delay={idx * 0.05}>
            <article
              onClick={() => setActiveArticle(article)}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border-2 border-[#DFD2BE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#CBBBA2] hover:shadow-lg hover:shadow-[#171717]/5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b-[3px] border-[#DFD2BE] bg-[#F5EFE2]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-xs font-medium text-[#71685E]">{article.readTime}</span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#F07816]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#71685E]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E8E0D3]/70 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F07816] transition-transform duration-200 group-hover:translate-x-0.5">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Modal
        open={!!activeArticle}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ''}
        subtitle={
          activeArticle ? `${activeArticle.category} • ${activeArticle.readTime}` : ''
        }
      >
        {activeArticle && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border-[3px] border-[#DFD2BE]">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="h-52 w-full object-cover"
              />
            </div>
            {activeArticle.content.map((para, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-[#171717]">
                {para}
              </p>
            ))}
            <div className="flex justify-end pt-3">
              <Button variant="secondary" onClick={() => setActiveArticle(null)}>
                Close Article
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
