import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { businessInfo } from '@/lib/content';
import { buttonStyles } from '@/components/Button';

export default function VisitPage() {
  return (
    <div>
      <Section>
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div className="image-frame">
            {/* TODO: Replace placeholder image with real photography. */}
            <Image
              src="/placeholders/exterior-1.jpg"
              alt="Exterior of Brewlyn Coffee Shop"
              width={900}
              height={650}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl">Visit Brewlyn</h1>
            <p className="mt-4 text-muted">A calm café on Franklin Ave, ready for your next coffee.</p>
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Address & Hours</h2>
            <p className="mt-4 text-muted">{businessInfo.address}</p>
            <p className="text-muted">{businessInfo.phone}</p>
            <table className="mt-6 w-full text-sm text-muted">
              <tbody>
                {businessInfo.hours.map((row) => (
                  <tr key={row.day} className="border-b border-border/40">
                    <td className="py-2 text-text">{row.day}</td>
                    <td className="py-2 text-right">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href={businessInfo.phoneHref} className={`${buttonStyles('primary')} mt-8`}>
              Call now
            </Link>
          </div>
          <div className="flex min-h-[320px] flex-col justify-between border border-border bg-[#f3ede3] p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Map</p>
              <p className="mt-2 text-lg">Neighborhood map placeholder</p>
            </div>
            <Link href="#" className="text-sm text-teal">
              Open in Google Maps
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container text-sm uppercase tracking-[0.2em] text-muted">
          {businessInfo.neighborhood}
        </div>
      </Section>
    </div>
  );
}
