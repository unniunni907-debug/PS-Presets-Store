import React from 'react';
import { PLAY_STORE_URL } from '../data/presetsData';

interface GooglePlayButtonProps {
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'dark' | 'light' | 'compact';
  className?: string;
  label?: string;
}

export const GooglePlayIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z"
      fill="#32BBFF"
    />
    <path
      d="M17.211 8.581L13.792 12l3.419 3.419 3.868-2.203c.792-.451.792-1.981 0-2.432l-3.868-2.203z"
      fill="#FFCE00"
    />
    <path
      d="M17.211 15.419L13.792 12 3.609 22.186c.385.339.927.434 1.482.118l12.12-6.885z"
      fill="#F14336"
    />
    <path
      d="M17.211 8.581L5.091 1.696C4.536 1.38 3.994 1.475 3.609 1.814L13.792 12l3.419-3.419z"
      fill="#00F076"
    />
  </svg>
);

export const GooglePlayButton: React.FC<GooglePlayButtonProps> = ({
  onClick,
  href = PLAY_STORE_URL,
  variant = 'primary',
  className = '',
  label = 'Get it on Google Play',
}) => {
  if (variant === 'compact') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`group relative overflow-hidden inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer ${className}`}
      >
        <span className="btn-shimmer-layer" aria-hidden="true" />
        <GooglePlayIcon className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === 'light') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`group relative overflow-hidden inline-flex items-center gap-3.5 rounded-2xl bg-white px-6 py-3.5 text-left text-slate-900 shadow-lg shadow-slate-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer ${className}`}
      >
        <span className="btn-shimmer-layer" aria-hidden="true" />
        <GooglePlayIcon className="w-7 h-7 shrink-0" />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-medium text-slate-500">Available on Android</span>
          <span className="font-display text-base font-bold tracking-tight text-slate-900">
            {label}
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`group relative overflow-hidden inline-flex items-center gap-3.5 rounded-2xl px-6 py-3.5 text-left text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 cursor-pointer ${
        variant === 'dark'
          ? 'bg-slate-900 shadow-md shadow-slate-900/15 hover:bg-slate-800 hover:shadow-lg'
          : 'bg-gradient-to-r from-blue-600 via-teal-500 to-orange-500 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30'
      } ${className}`}
    >
      <span className="btn-shimmer-layer" aria-hidden="true" />
      <GooglePlayIcon className="w-7 h-7 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-medium text-white/85">Android Exclusive</span>
        <span className="font-display text-base font-bold tracking-tight">{label}</span>
      </span>
    </a>
  );
};
