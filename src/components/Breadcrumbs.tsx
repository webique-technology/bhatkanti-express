import { ChevronRight } from 'lucide-react';
import type { Language } from '../types/content';

export interface BreadcrumbItem {
  label: string;
  subpath?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  lang: Language;
  onNavigate: (subpath: string) => void;
  tone?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumbs({
  items,
  lang,
  onNavigate,
  tone = 'light',
  className = '',
}: BreadcrumbsProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs sm:text-[13px] ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-white/45' : 'text-ink-500/70'}`}
                  aria-hidden="true"
                />
              )}
              {!isLast && item.subpath ? (
                <a
                  href={`/${lang}${item.subpath === '/' ? '/' : item.subpath}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.subpath!);
                  }}
                  className={`transition-colors truncate max-w-[200px] sm:max-w-none ${
                    isDark
                      ? 'text-white/75 hover:text-ochre-400'
                      : 'text-ink-600 hover:text-sahyadri-800'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-medium truncate max-w-[240px] sm:max-w-none ${
                    isDark ? 'text-white' : 'text-ink-900'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  lang: Language,
  origin: string,
  currentSubpath: string
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const targetSubpath = item.subpath ?? currentSubpath;
      const normalized =
        targetSubpath === '/' || targetSubpath === ''
          ? `/${lang}/`
          : `/${lang}${targetSubpath.startsWith('/') ? targetSubpath : `/${targetSubpath}`}`;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: `${origin}${normalized}`,
      };
    }),
  };
}
