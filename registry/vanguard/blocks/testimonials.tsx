import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/avatar';

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

/** One quote large, the rest smaller beside it. Real words from real roles; no star ratings. */
export function Testimonials({ items, className }: { items: Testimonial[]; className?: string }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <section data-slot="testimonials" className={cn('@container', className)}>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 @4xl:grid-cols-[1.3fr_1fr]">
        <figure className="flex flex-col gap-6">
          <blockquote className="text-title-3 font-medium text-balance text-ink @2xl:text-title-2">“{lead.quote}”</blockquote>
          <figcaption className="flex items-center gap-3">
            <Avatar name={lead.name} size="lg" />
            <span className="flex flex-col">
              <span className="text-small font-medium text-ink">{lead.name}</span>
              <span className="text-small text-ink-2">{lead.role}</span>
            </span>
          </figcaption>
        </figure>
        <div className="flex flex-col">
          {rest.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 @4xl:first:pt-2"
            >
              <blockquote className="text-body text-ink">“{t.quote}”</blockquote>
              <figcaption className="text-small text-ink-2">
                <span className="text-ink">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
