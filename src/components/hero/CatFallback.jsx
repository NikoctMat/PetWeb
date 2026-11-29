import React from 'react';

/**
 * Graceful fallback illustration shown while the rigged GLB loads,
 * when WebGL is unavailable, or before a licensed GLB is placed in /public/models/cat.glb.
 */
export function CatFallback({ statusLabel = '3D Cat Stage' }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#F5EFE2] to-[#EFE6D4] p-6 text-center"
      role="img"
      aria-label="Stylized orange and white cat illustration"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(240,120,22,0.12),transparent_65%)]" />

      <svg
        viewBox="0 0 280 280"
        className="relative z-10 h-56 w-56 drop-shadow-sm sm:h-64 sm:w-64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft shadow */}
        <ellipse cx="140" cy="244" rx="68" ry="12" fill="#D8CEBC" />

        {/* Tail */}
        <path
          d="M196 206C232 204 244 172 232 148C224 132 210 140 212 156C214 172 206 186 188 188"
          stroke="#F07816"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="229" cy="145" r="7" fill="#FFFDF9" />

        {/* Body */}
        <path
          d="M84 226C84 176 106 146 140 146C174 146 196 176 196 226C196 234 190 238 182 238H98C90 238 84 234 84 226Z"
          fill="#F07816"
        />
        {/* White chest bib */}
        <path
          d="M114 156C122 150 158 150 166 156C172 180 164 220 140 226C116 220 108 180 114 156Z"
          fill="#FFFDF9"
        />

        {/* Paws */}
        <ellipse cx="112" cy="234" rx="14" ry="9" fill="#FFFDF9" />
        <ellipse cx="168" cy="234" rx="14" ry="9" fill="#FFFDF9" />

        {/* Ears */}
        <path d="M84 96L74 44L118 72Z" fill="#F07816" stroke="#F07816" strokeWidth="6" strokeLinejoin="round" />
        <path d="M87 86L81 56L108 74Z" fill="#F7B385" />
        <path d="M196 96L206 44L162 72Z" fill="#F07816" stroke="#F07816" strokeWidth="6" strokeLinejoin="round" />
        <path d="M193 86L199 56L172 74Z" fill="#F7B385" />

        {/* Head */}
        <ellipse cx="140" cy="112" rx="60" ry="50" fill="#F07816" />
        {/* White muzzle/cheeks */}
        <path
          d="M94 122C94 106 114 104 140 108C166 104 186 106 186 122C186 144 166 158 140 158C114 158 94 144 94 122Z"
          fill="#FFFDF9"
        />
        {/* Forehead tabby stripes */}
        <path d="M140 66V80" stroke="#C85D0A" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M126 70L130 82" stroke="#C85D0A" strokeWidth="4" strokeLinecap="round" />
        <path d="M154 70L150 82" stroke="#C85D0A" strokeWidth="4" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="116" cy="108" r="8" fill="#171717" />
        <circle cx="113.5" cy="105.5" r="2.6" fill="#FFFFFF" />
        <circle cx="164" cy="108" r="8" fill="#171717" />
        <circle cx="161.5" cy="105.5" r="2.6" fill="#FFFFFF" />

        {/* Nose & gentle smile */}
        <path d="M135 122H145L140 128Z" fill="#E87A64" />
        <path
          d="M131 132C134 136 138 136 140 132C142 136 146 136 149 132"
          stroke="#71685E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Whiskers */}
        <path d="M88 122H68M88 130H70" stroke="#71685E" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M192 122H212M192 130H210" stroke="#71685E" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>

      {statusLabel && (
        <span className="relative z-10 mt-2 rounded-full border border-[#E8E0D3] bg-white/80 px-3 py-1 text-xs font-medium text-[#71685E]">
          {statusLabel}
        </span>
      )}
    </div>
  );
}
