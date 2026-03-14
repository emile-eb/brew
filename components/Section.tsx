import React from 'react';

type SectionProps = {
  children: React.ReactNode;
  className?: string;
};

export function Section({ children, className = '' }: SectionProps) {
  return <section className={`section-pad ${className}`}>{children}</section>;
}
