import Image from 'next/image';
import { Section } from '@/components/Section';
import { menu } from '@/lib/content';

export default function MenuPage() {
  return (
    <div>
      <Section className="bg-surface">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl">Menu</h1>
          <p className="mt-3 text-muted">
            Coffee, pastries, and breakfast favorites. Seasonal specials rotate.
          </p>
        </div>
      </Section>

      <Section>
        <div className="container">
          <h2 className="text-3xl md:text-4xl">Drinks</h2>
          <div className="mt-4 rule" />
          <div className="mt-8 image-frame frame-border">
            {/* TODO: Replace placeholder image with real photography. */}
            <Image
              src="/placeholders/latte-art.jpg"
              alt="Latte art on the bar"
              width={1200}
              height={520}
              className="h-64 w-full object-cover md:h-72"
            />
          </div>
          <div className="mt-10 space-y-10">
            {menu.drinks.map((category) => (
              <div key={category.category} className="border-t border-border pt-6">
                <h3 className="text-2xl">{category.category}</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {category.items.map((item) => (
                    <li key={item.name} className="menu-row">
                      <span className="text-text">{item.name}</span>
                      <span className="menu-dots" aria-hidden="true" />
                      <span>{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container">
          <h2 className="text-3xl md:text-4xl">Food & Pastries</h2>
          <div className="mt-4 rule" />
          <div className="mt-8 image-frame frame-border">
            {/* TODO: Replace placeholder image with real photography. */}
            <Image
              src="/placeholders/pastry-2.jpg"
              alt="Fresh pastry assortment"
              width={1200}
              height={520}
              className="h-64 w-full object-cover md:h-72"
            />
          </div>
          <div className="mt-10 space-y-10">
            {menu.food.map((category) => (
              <div key={category.category} className="border-t border-border pt-6">
                <h3 className="text-2xl">{category.category}</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className="menu-row">
                        <span className="text-text">{item.name}</span>
                        <span className="menu-dots" aria-hidden="true" />
                        <span>{item.price}</span>
                      </div>
                      {item.description ? (
                        <p className="mt-1 text-xs text-muted">{item.description}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 border border-border px-5 py-4 text-sm text-muted">
            Items rotate. Ask about today’s pastries and seasonal drinks.
          </div>
        </div>
      </Section>
    </div>
  );
}
