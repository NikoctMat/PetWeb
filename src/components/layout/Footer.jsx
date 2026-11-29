import React from 'react';
import { Clock, Mail, MapPin, PawPrint, Phone } from 'lucide-react';
import { clinicConfig } from '../../config/clinicConfig';

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#E8E0D3] bg-white">
      {/* Subtle decorative animal shadows behind footer content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Sitting cat silhouette (bottom-right) */}
        <svg
          viewBox="0 0 220 220"
          className="absolute -bottom-4 right-6 h-56 w-56 text-[#171717] opacity-[0.045] sm:h-72 sm:w-72"
          fill="currentColor"
        >
          <path d="M168 188c18-6 28-24 22-44-3-10-12-12-16-4-3 7 3 16-3 24-4 6-11 9-18 8 1-24-8-46-22-60 4-14 2-30-6-42l4-26-22 14c-7-2-15-2-22 0L63 44l4 26c-8 12-10 28-6 42-14 14-23 36-22 60-6 1-11 5-11 11 0 7 6 12 14 12h112c5 0 10-2 14-7z" />
        </svg>

        {/* Sitting dog silhouette (bottom-left) */}
        <svg
          viewBox="0 0 240 220"
          className="absolute -bottom-6 left-4 h-52 w-52 text-[#F07816] opacity-[0.05] sm:h-68 sm:w-68"
          fill="currentColor"
        >
          <path d="M58 196h98c10 0 18-6 18-14 0-6-4-11-10-13l-8-42c6-12 8-26 4-40l12-16c5-7 3-17-4-22l-16-10c-8-5-18-4-25 2l-10 8c-10-3-22-2-31 4l-14-8c-8-4-18-1-22 7l-6 12c-4 8-2 18 5 23l10 8c-4 14-2 29 4 41l-8 40c-6 2-10 7-10 13 0 6 6 11 13 11z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact & Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F07816] text-white">
                <PawPrint className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[#171717]">
                  {clinicConfig.brand.name}
                </p>
                <p className="text-xs text-[#71685E]">{clinicConfig.brand.tagline}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[#71685E]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F07816]" aria-hidden="true" />
                <span>
                  {clinicConfig.contact.addressLine1}
                  <br />
                  {clinicConfig.contact.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F07816]" aria-hidden="true" />
                <a href={clinicConfig.contact.phoneHref} className="hover:text-[#171717]">
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F07816]" aria-hidden="true" />
                <a href={`mailto:${clinicConfig.contact.email}`} className="hover:text-[#171717]">
                  {clinicConfig.contact.email}
                </a>
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E0D3] bg-[#FAF7EF]/90 p-4 backdrop-blur-[2px]">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171717]">
                <Clock className="h-3.5 w-3.5 text-[#F07816]" aria-hidden="true" />
                Opening Hours
              </div>
              <dl className="space-y-1.5 text-sm">
                {clinicConfig.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4">
                    <dt className="text-[#71685E]">{row.days}</dt>
                    <dd className="font-medium text-[#171717]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {clinicConfig.emergencyCare.enabled && (
              <div className="rounded-2xl border border-[#F07816]/30 bg-[#F07816]/10 p-4 text-sm text-[#171717]">
                {clinicConfig.emergencyCare.note}
              </div>
            )}
          </div>

          {/* Map Placeholder + Navigation */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-3xl border border-[#E8E0D3] bg-[#FAF7EF]/90 p-6 backdrop-blur-[2px]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  Easy Parking &amp; Calm Entry
                </h3>
                <p className="mt-1.5 text-sm text-[#71685E]">
                  Conveniently located in {clinicConfig.contact.addressLine2} with dedicated pet-friendly entry.
                </p>
              </div>
              <div className="mt-6 flex h-36 items-center justify-center rounded-2xl border border-dashed border-[#D5C9B8] bg-white/90 text-center text-xs font-medium text-[#71685E]">
                {clinicConfig.contact.addressLine1}, {clinicConfig.contact.addressLine2}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#171717]">
                  Clinic Navigation
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#71685E]">
                  <li><a href="#services" className="hover:text-[#171717]">Veterinary Services</a></li>
                  <li><a href="#about" className="hover:text-[#171717]">About Our Clinic</a></li>
                  <li><a href="#veterinarian" className="hover:text-[#171717]">Meet Our Veterinarian</a></li>
                  <li><a href="#journal" className="hover:text-[#171717]">Pet Care Journal</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#171717]">
                  Connect
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {clinicConfig.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      className="rounded-full border border-[#E8E0D3] bg-[#FAF7EF] px-4 py-2 text-xs font-semibold text-[#171717] transition hover:border-[#F07816]"
                    >
                      {s.name}
                    </a>
                  ))}
                  <a
                    href="/?poc=cat"
                    className="rounded-full border border-[#E8E0D3] bg-white px-4 py-2 text-xs font-medium text-[#71685E] transition hover:text-[#171717]"
                  >
                    3D Cat PoC
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E8E0D3] pt-6 text-xs text-[#71685E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {clinicConfig.brand.name} Veterinary Clinic. All rights reserved.</p>
          <p>Scheduling requests only; not for veterinary medical emergencies.</p>
        </div>
      </div>
    </footer>
  );
}
