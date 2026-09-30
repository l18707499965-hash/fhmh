import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

/**
 * SEO 友好的面包屑（含 BreadcrumbList 结构化数据）。
 */
export function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '繁花漫画首页', item: siteConfig.url },
      ...items.map((it, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: it.name,
        ...(it.href ? { item: new URL(it.href, siteConfig.url).toString() } : {}),
      })),
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="面包屑" className="mx-auto max-w-6xl px-4 pt-6 text-sm text-muted-foreground sm:px-6">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-flower">
              首页
            </Link>
          </li>
          {items.map((it, idx) => (
            <li key={idx} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              {it.href ? (
                <Link href={it.href} className="hover:text-flower">
                  {it.name}
                </Link>
              ) : (
                <span className="text-comic">{it.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}