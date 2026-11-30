import React from 'react';
import { Star } from 'lucide-react';
import { reviewsData } from '../../data/reviewsData';
import { Reveal } from '../ui/Reveal';

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"
      />
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
      />
      <path
        fill="#FBBC05"
        d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
      />
      <path
        fill="#34A853"
        d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
      />
    </svg>
  );
}

export function ReviewsMarquee() {
  // Duplicate for seamless infinite marquee scroll
  const marqueeItems = [...reviewsData, ...reviewsData];

  return (
    <section aria-labelledby="reviews-heading" className="py-16 sm:py-20 overflow-hidden">
      {/* Header with Title and Rating summary */}
      <Reveal>
        <div className="mx-auto mb-10 max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <h2
              id="reviews-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl text-center sm:text-left"
            >
              Meet Our Happy Pets &amp; Happier Pet Parents
            </h2>

            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#E8E0D3] bg-white px-4 py-2 shadow-xs shrink-0">
              <span className="font-display text-lg font-extrabold text-[#171717]">4.9</span>
              <div className="flex items-center text-[#F07816]">
                <Star className="h-4 w-4 fill-[#F07816]" />
              </div>
              <span className="text-xs font-semibold text-[#71685E]">72K+ Ratings</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Infinite scrolling track - moves right to left, pauses on hover */}
      <div className="group relative w-full overflow-hidden py-3">
        {/* Soft edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#FAF7EF] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#FAF7EF] to-transparent" />

        <div className="marquee-track flex gap-5 w-max">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex w-[320px] sm:w-[380px] shrink-0 flex-col justify-between rounded-3xl border-2 border-[#E8E0D3] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#D0C4B0] hover:shadow-lg hover:-translate-y-1"
            >
              <div>
                {/* Reviewer Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full border-2 border-[#E8E0D3] object-cover"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#171717]">{item.name}</p>
                      <p className="text-xs text-[#71685E]">{item.pet}</p>
                    </div>
                  </div>

                  {/* Rating + Google Logo */}
                  <div className="flex flex-col items-end gap-1">
                    <GoogleIcon />
                    <div className="flex items-center gap-1 text-xs font-bold text-[#171717]">
                      <Star className="h-3.5 w-3.5 fill-[#F07816] text-[#F07816]" />
                      <span>{item.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                {/* Review text */}
                <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#71685E]">
                  {item.review}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
