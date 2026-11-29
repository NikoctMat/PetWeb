import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function AppointmentCTA({ onBookClick }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E8E0D3] bg-[#171717] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to schedule your pet’s next visit?
            </h2>
            <p className="mt-3 text-base text-white/75">
              Share your preferred day and minimal pet details in under a minute. Our team will confirm your visit window promptly.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Button size="lg" onClick={onBookClick}>
              Request Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
