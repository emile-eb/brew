import Link from 'next/link';
import { Section } from '@/components/Section';
import { businessInfo } from '@/lib/content';
import { buttonStyles } from '@/components/Button';

export default function ContactPage() {
  return (
    <div>
      <Section>
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl">Contact</h1>
            <p className="mt-4 text-muted">For quick questions, call us.</p>
            <p className="mt-2 text-muted">{businessInfo.phone}</p>
            <p className="text-muted">{businessInfo.address}</p>
          </div>
          <form className="border border-border bg-surface p-6">
            <label className="block text-sm text-muted">
              Name
              <input
                type="text"
                name="name"
                className="mt-2 w-full rounded-md border border-border bg-bg px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="Your name"
              />
            </label>
            <label className="mt-4 block text-sm text-muted">
              Email
              <input
                type="email"
                name="email"
                className="mt-2 w-full rounded-md border border-border bg-bg px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="you@email.com"
              />
            </label>
            <label className="mt-4 block text-sm text-muted">
              Message
              <textarea
                name="message"
                rows={4}
                className="mt-2 w-full rounded-md border border-border bg-bg px-4 py-3 text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="How can we help?"
              />
            </label>
            <button type="submit" className={`${buttonStyles('primary')} mt-6 w-full`}>
              Send Message
            </button>
            <p className="mt-4 text-xs text-muted">
              Success state placeholder — hook this form up to your preferred email or form tool.
            </p>
          </form>
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="container flex flex-col gap-3 text-sm text-muted">
          <p>
            For quick questions, call us at{' '}
            <Link href={businessInfo.phoneHref} className="text-teal">
              {businessInfo.phone}
            </Link>
            .
          </p>
        </div>
      </Section>
    </div>
  );
}
