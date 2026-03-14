import React from 'react';

const base =
  'inline-flex items-center justify-center rounded-xl border px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const variants: Record<'primary' | 'secondary' | 'ghost', string> = {
  primary:
    'border-brand bg-brand text-white hover:bg-[#285b4b] hover:border-[#285b4b]',
  secondary:
    'border-border bg-transparent text-text hover:bg-[#f4ede3]',
  ghost: 'border-transparent text-text hover:bg-[#f2eadf]',
};

export function buttonStyles(variant: 'primary' | 'secondary' | 'ghost' = 'primary') {
  return `${base} ${variants[variant]}`;
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={`${buttonStyles(variant)} ${className}`} {...props} />;
}
