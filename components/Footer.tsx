import Link from 'next/link';
import { businessInfo } from '@/lib/content';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-serif text-lg text-text">Brewlyn Coffee Shop</p>
          <p>{businessInfo.address}</p>
          <p>{businessInfo.phone}</p>
        </div>
        <div>
          <p className="text-text">Hours</p>
          {businessInfo.hours.map((row) => (
            <p key={row.day}>
              {row.day}: {row.hours}
            </p>
          ))}
        </div>
        <div>
          <p className="text-text">Elsewhere</p>
          <Link href="#" className="text-teal">
            Instagram
          </Link>
        </div>
      </div>
    </footer>
  );
}
