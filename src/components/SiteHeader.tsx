import Link from 'next/link';
import Image from 'next/image';
import { DownloadButton } from '@/components/DownloadButton';
import { siteConfig } from '@/lib/site';

const nav = [
  { href: '/', label: '首页' },
  { href: '/features', label: '功能介绍' },
  { href: '/about', label: '关于我们' },
  { href: '/faq', label: '常见问题' },
  { href: '/contact', label: '联系我们' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-[#0a0a0f]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="繁花漫画首页">
          <Image
            src="/logo.png"
            alt="繁花漫画 Logo"
            width={96}
            height={32}
            className="h-9 w-auto rounded-md object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex" aria-label="主导航">
          {nav.map((item) =>
            item.href === '/' ? null : (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <DownloadButton size="default">获取下载地址</DownloadButton>
        </div>
      </div>
    </header>
  );
}