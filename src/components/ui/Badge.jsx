import React from 'react';

const TONES = {
  sage: 'bg-[#DDF0DF] text-[#171717]',
  cream: 'bg-[#F3ECE0] text-[#71685E] border border-[#E8E0D3]',
  orange: 'bg-[#F07816]/12 text-[#B85305]',
  white: 'bg-white text-[#71685E] border border-[#E8E0D3]',
};

export function Badge({ children, tone = 'sage', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
