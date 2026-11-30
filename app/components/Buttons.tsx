'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

export function ContactButton({
  children,
  href,
  onClick,
  target,
  rel,
  type = 'button',
  disabled = false,
  className = '',
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

  const buttonStyle: React.CSSProperties = {
    background: 'linear-gradient(123deg, #0A192F 8%, #1D4ED8 44%, #991B1B 78%, #DC2626 100%)',
    boxShadow: '0px 4px 14px rgba(37, 99, 235, 0.28), 4px 4px 12px rgba(220, 38, 38, 0.35) inset',
    outline: '2px solid #ffffff',
    outlineOffset: '-3px',
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        style={buttonStyle}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </button>
  );
}

export function LiveProjectButton({
  children,
  href,
  onClick,
  target,
  rel,
  className = '',
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer';

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
}
