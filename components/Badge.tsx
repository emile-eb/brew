import React from 'react';

type BadgeProps = {
  children: React.ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center border-b border-gold pb-1 text-xs uppercase tracking-[0.18em] text-gold">
      {children}
    </span>
  );
}
