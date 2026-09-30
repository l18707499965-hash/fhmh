import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const groupIntro = [
  { href: '/', label: '首页' },
  { href: '/features', label: '功能介绍' },
];
const groupSupport = [
  { href: '/about', label: '关于我们' },
  { href: '/faq', label: '常见问题' },
  { href: '/contact', label: '联系我们' },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border/60 bg-[#0c0c13]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="繁花漫画"
              width={96}
              height={32}
              className="h-8 w-auto rounded-md object-contain"
            />
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
            {siteConfig.name}
            是一款清爽、高清、漫画资源丰富的阅读 App。全新画质引擎 + 离线缓存 + 书签云同步，让你在手机上看漫画也能像翻阅实体书一样沉浸。
          </p>
        </div>

        <nav className="text-sm" aria-label="页脚导航-栏目">
          <h3 className="mb-4 text-sm font-semibold text-foreground">栏目</h3>
          <ul className="space-y-2.5">
            {groupIntro.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="text-muted-foreground transition-colors hover:text-flower">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="text-sm" aria-label="页脚导航-支持">
          <h3 className="mb-4 text-sm font-semibold text-foreground">支持</h3>
          <ul className="space-y-2.5">
            {groupSupport.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="text-muted-foreground transition-colors hover:text-flower">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            Copyright © {year} {siteConfig.name} 官网 · 版权所有
          </p>
          <p>海量正版漫画，尽在{siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}