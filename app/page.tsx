import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/Section';
import { buttonStyles } from '@/components/Button';
import { businessInfo, homepageGallery, quotes } from '@/lib/content';

export default function HomePage() {
  const galleryLayout = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-4',
    'md:col-span-5',
    'md:col-span-7',
  ];

  return (
    <div>
      <section className="relative min-h-[70vh]">
        {/* TODO: Replace placeholder image with real photography. */}
        <Image
          src="/placeholders/hero-cafe.png"
          alt="Coffee bar with warm light"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(42,29,22,0.65)_0%,rgba(42,29,22,0.35)_40%,rgba(42,29,22,0)_70%)]" />
        <div className="container relative z-10 flex min-h-[70vh] items-center">
          <div className="max-w-xl text-white">
            <p className="text-xs uppercase tracking-[0.28em] text-white/80">Seasonal</p>
            <div className="mt-3 h-px w-14 bg-gold" />
            <h1 className="mt-6 text-4xl leading-tight text-white md:text-6xl">
              Your neighborhood coffee ritual.
            </h1>
            <p className="mt-4 text-lg text-white/90 md:text-xl">
              Fresh coffee, house pastries, and a space to slow down.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/menu" className={buttonStyles('primary')}>
                View Menu
              </Link>
              <Link
                href="/visit"
                className="text-sm font-medium text-teal underline-offset-4 transition hover:underline"
              >
                Visit Us
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/80">Crown Heights • 833 Franklin Ave</p>
          </div>
        </div>
      </section>

      <Section>
        <div className="container">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl">Morning Moments</h2>
              <p className="mt-2 text-muted">A few favorites from the case and the bar.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-12">
            {homepageGallery.map((item, index) => {
              const isFeatured = index === 0;
              return (
                <figure
                  key={item.label}
                  className={`col-span-12 overflow-hidden rounded-2xl ${
                    isFeatured ? 'frame-border shadow-soft' : ''
                  } ${galleryLayout[index]}`}
                >
                  {/* TODO: Replace placeholder image with real photography. */}
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={900}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                  <figcaption
                    className={`px-4 py-3 text-xs leading-snug text-muted ${
                      isFeatured ? 'text-sm' : ''
                    }`}
                  >
                    <span className="text-text">{item.label}</span> — {item.caption}
                    {isFeatured ? <span className="block">A slow start, every day.</span> : null}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div className="image-frame">
            {/* TODO: Replace placeholder image with real photography. */}
            <Image
              src="/placeholders/interior-2.jpg"
              alt="Quiet seating area with warm light"
              width={900}
              height={650}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">A quiet corner for the day.</h2>
            <p className="mt-4 text-muted">
              Brewlyn is a cozy neighborhood café built for slow mornings and easy afternoons.
              Friendly baristas know the regulars, seasonal drinks rotate often, and the pastry
              case stays stocked with vegan and gluten-free picks. Pull up a chair, stay awhile,
              and enjoy a calm space to work or catch up.
            </p>
            <ul className="mt-6 space-y-2 border-l border-border pl-4 text-sm text-muted">
              {[
                'Seasonal drinks',
                'Vegan, vegetarian, and gluten-free options',
                'Work-friendly tables',
              ].map((item) => (
                <li key={item} className="text-text">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container">
          <h2 className="text-3xl md:text-4xl">Community Love</h2>
          <div className="mt-8 space-y-6">
            {quotes.map((quote, index) => {
              const isFeatured = index === 0;
              return (
                <div key={quote} className="border-b border-border pb-6">
                  <p className={`${isFeatured ? 'text-2xl italic' : 'text-lg italic'} text-text`}>
                    {isFeatured ? <span className="text-gold">“</span> : '“'}
                    {quote}”
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Visit Us</h2>
            <p className="mt-4 text-muted">{businessInfo.address}</p>
            <p className="text-muted">{businessInfo.phone}</p>
            <div className="mt-6 space-y-2 text-sm text-muted">
              {businessInfo.hours.map((row) => (
                <p key={row.day}>
                  <span className="text-text">{row.day}</span>: {row.hours}
                </p>
              ))}
              <p className="text-muted">Closed Mondays</p>
            </div>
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
    </div>
  );
}
