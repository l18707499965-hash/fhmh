import type { Metadata } from 'next';
import { Check, ShieldCheck, Smartphone, Cpu } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}下载 - 安卓版漫画App免费下载`,
  description: `${siteConfig.name}下载页：免费安装安卓版高清漫画App，海量正版漫画资源、离线缓存、云同步书签，立即下载繁花漫画安卓客户端开始追漫。`,
  alternates: { canonical: '/download' },
};

const installSteps = [
  { title: '获取安装包', desc: '点击下载按钮，下载繁花漫画官方 APK 文件。' },
  { title: '允许安装', desc: '如系统提示，进入设置允许"安装未知来源应用"。' },
  { title: '完成安装', desc: '点击安装，几秒钟即可完成，打开 App 开始看漫画。' },
];

const specs = [
  { icon: Smartphone, label: '系统要求', value: 'Android 6.0 及以上' },
  { icon: Cpu, label: '安装包大小', value: '轻巧省空间' },
  { icon: ShieldCheck, label: '安全认证', value: '官方安全渠道' },
];

const perks = ['海量高清正版资源', '整部离线缓存', '书签云端同步', '夜间护眼模式', '极速翻页加载', '持续更新维护'];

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
            <p className="text-xs text-muted-foreground">安卓安装包 · 免注册即用 · 持续更新维护</p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            {specs.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-white/5 p-5">
                <s.icon className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-3 text-xs text-muted-foreground">{s.label}</p>
                <p className="mt-1 text-sm font-semibold text-comic">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 安装步骤 */}
        <div className="mt-14">
          <h2 className="text-center text-2xl font-bold">
            安装<span className="text-flower">教程</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {installSteps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-border bg-white/[0.03] p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-flower text-base font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-comic">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 下载即享 */}
        <div className="mt-14 rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-8 py-12">
          <h2 className="text-center text-2xl font-bold">
            下载即享<span className="text-flower">这些权益</span>
          </h2>
          <ul className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-comic/90">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-flower/20 text-flower">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>
    </main>
  );
}
