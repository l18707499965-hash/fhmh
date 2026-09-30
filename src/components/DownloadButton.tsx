import Link from 'next/link';
import { Download } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * 全站统一的「获取下载地址」按钮。
 * 使用真实跳转（可被搜索引擎识别抓取），union 主 CTA 仅此一处存在。
 */
export function DownloadButton({
  className,
  size = 'lg',
  children = '立即下载繁花漫画',
}: {
  className?: string;
  size?: 'default' | 'lg';
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={siteConfig.downloadUrl}
      rel="nofollow sponsored"
      aria-label="获取繁花漫画下载地址，立即下载安卓版"
      className={cn(
        'btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-flower font-bold text-white shadow-[0_10px_40px_-10px_rgba(255,77,141,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-flower/90 hover:shadow-[0_16px_50px_-8px_rgba(255,77,141,0.85)]',
        size === 'lg' ? 'px-8 py-4 text-base' : 'px-5 py-2.5 text-sm',
        className,
      )}
    >
      <Download className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      {children}
    </Link>
  );
}