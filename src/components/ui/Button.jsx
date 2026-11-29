import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-[#F07816] text-white border border-[#D96508] shadow-[0_3px_0_0_#C25604] hover:-translate-y-0.5 hover:bg-[#F58222] hover:shadow-[0_6px_0_0_#C25604,0_12px_22px_-6px_rgba(240,120,22,0.45)] active:translate-y-0.5 active:shadow-[0_1px_0_0_#C25604]',
  secondary:
    'bg-white text-[#171717] border border-[#E8E0D3] shadow-[0_3px_0_0_#E8E0D3] hover:-translate-y-0.5 hover:border-[#D0C4B0] hover:bg-[#FAF7EF] hover:shadow-[0_5px_0_0_#D8CEBC,0_10px_18px_-6px_rgba(23,23,23,0.1)] active:translate-y-0.5 active:shadow-[0_1px_0_0_#D8CEBC]',
  ghost:
    'bg-transparent text-[#171717] hover:bg-[#E8E0D3]/40 active:scale-[0.98]',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm min-h-[38px]',
  md: 'px-6 py-3 text-[15px] min-h-[44px]',
  lg: 'px-7 py-3.5 text-base min-h-[48px]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
