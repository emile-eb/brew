'use client';

import Link from 'next/link';
import { useState } from 'react';
import { buttonStyles } from './Button';

const navLinks = [
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/visit', label: 'Visit' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-xl tracking-wide">
          Brewlyn
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted hover:text-text">
              {link.label}
            </Link>
          ))}
          <Link href="tel:13473652864" className={`${buttonStyles('primary')} px-4 py-1.5`}>
            Call
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="flex flex-col gap-1">
            <span className="h-0.5 w-5 bg-text" />
            <span className="h-0.5 w-5 bg-text" />
          </span>
          <span className="sr-only">Open menu</span>
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-espresso text-white">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-xl">Brewlyn</span>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/30"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <span className="text-xl">×</span>
              </button>
            </div>
            <div className="flex flex-1 flex-col gap-6 px-6 pt-10 text-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/20 pb-3"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="tel:13473652864"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-base"
              >
                Call
              </Link>
            </div>
            <div className="px-6 pb-8 text-sm text-white/70">
              Crown Heights • 833 Franklin Ave
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
