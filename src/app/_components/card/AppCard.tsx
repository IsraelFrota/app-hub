import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { type App } from '@/lib/link';
import { categoryMeta } from '@/lib/category-meta';

type AppCardProps = {
  item: App;
};

export function AppCard({ item }: AppCardProps) {
  const category = categoryMeta[item.category];
  const Icon = item.icon;
  const isInternal = item.url.startsWith('/');
  const Indicator = isInternal ? ChevronRight : ArrowUpRight;

  return (
    <Link
      href={item.url}
      {...(!isInternal && { target: '_blank', rel: 'noopener noreferrer' })}
      className="group flex h-full items-start gap-4 rounded-3xl border border-border/60 bg-card p-5 shadow-xs outline-none transition duration-100 ease-out hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring active:scale-[0.98] active:bg-muted motion-reduce:active:scale-100"
    >
      <span
        aria-hidden="true"
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-muted"
      >
        <Icon className="size-6" strokeWidth={1.75} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[17px] leading-snug font-semibold wrap-anywhere">
          {item.title}
        </span>
        {item.description && (
          <span className="mt-1 block text-sm leading-normal text-muted-foreground">
            {item.description}
          </span>
        )}
        <span
          className={cn(
            'mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium',
            category.badgeClass
          )}
        >
          {category.label}
        </span>
      </span>

      <Indicator
        aria-hidden="true"
        className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
      />
      {!isInternal && <span className="sr-only">(abre em nova aba)</span>}
    </Link>
  );
}
