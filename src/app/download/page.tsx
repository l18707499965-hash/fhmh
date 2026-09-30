import type { Metadata } from 'next';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}下载 - 安卓版漫画App免费下载`,
  description: `${siteConfig.name}下载页：免费安装安卓版高清漫画App，海量正版漫画资源、离线缓存、云同步书签，立即下载繁花漫画安卓客户端开始追漫。`,
  alternates: { canonical: '/download' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  operatingSystem: 'Android',
  applicationCategory: 'EntertainmentApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  description: siteConfig.description,
  downloadUrl: siteConfig.downloadUrl,
};

export default function Download() {
  return (
    <main className="pb-10">
      <JsonLd data={jsonLd} />
      <Breadcrumb items={[{ name: '下载' }]} />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-[2rem] border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-6 py-14 text-center sm:px-12">
          <p className="inline-flex items-center rounded-full border border-flower/40 bg-flower/10 px-3 py-1 text-xs font-semibold text-flower">
            Android · 免费下载
          </p>
          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
            下载<span className="text-flower text-glow-flower">繁花漫画</span>安卓版
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            海量高清漫画，离线也能看。点击下方按钮获取正规下载地址，安装后即可开始你的追漫之旅。
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <DownloadButton>立即获取下载地址</DownloadButton>
            <p className="text-xs text-muted-foreground">
              安卓安装包 · 免注册即用 · 持续更新维护
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 text-left sm:grid-cols-3">
            {['安装包轻巧', '启动速度快', '稳定不闪退', '资源每天更新', '离线缓存流畅', '客服响应及时'].map(
              (t) => (
                <div key={t} className="rounded-xl border border-border bg-white/5 p-4 text-center">
                  <p className="text-sm font-semibold text-comic">{t}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}