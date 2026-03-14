import Image from 'next/image';
import { Section } from '@/components/Section';
import { aboutGallery } from '@/lib/content';

export default function AboutPage() {
  return (
    <div>
      <Section>
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div className="image-frame">
            {/* TODO: Replace placeholder image with real photography. */}
            <Image
              src="/placeholders/hero-cafe.jpg"
              alt="Coffee bar with warm light"
              width={900}
              height={650}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl">A café built for everyday moments.</h1>
            <p className="mt-4 text-muted">
              Slow mornings, friendly faces, and a little quiet in the middle of the city.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container">
          <h2 className="text-3xl md:text-4xl">Our Story</h2>
          <p className="mt-4 max-w-3xl text-muted">
            Brewlyn Coffee Shop opened with a simple goal: make a warm neighborhood spot where
            people can settle in with great coffee and a quiet sense of ease. We’re a small
            team that cares about every cup, from a bright espresso to a silky matcha, and we
            keep the menu seasonal so there’s always something new to discover. Pastries are
            baked fresh each morning, and you’ll always find vegan and gluten-free options in
            the case. The room is soft and sunlit, with enough space to work for a while or
            linger over conversation. Whether you’re stopping in before work or spending a slow
            afternoon catching up with friends, Brewlyn is here for your everyday ritual.
          </p>
        </div>
      </Section>

      <Section>
        <div className="container">
          <h2 className="text-3xl md:text-4xl">The Space</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {aboutGallery.map((item) => (
              <figure key={item.caption} className="image-frame">
                {/* TODO: Replace placeholder image with real photography. */}
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs leading-snug text-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container">
          <h2 className="text-3xl md:text-4xl">What We Care About</h2>
          <ul className="mt-6 space-y-2 border-l border-border pl-4 text-sm text-muted">
            {['Fresh ingredients', 'Friendly service', 'A place to stay awhile'].map((value) => (
              <li key={value} className="text-text">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
}
