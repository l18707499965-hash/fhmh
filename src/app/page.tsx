import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}官网 - 海量高清漫画阅读App，免费下载安卓版`,
  description: `${siteConfig.name}：海量高清正版漫画，支持离线缓存、智能分屏、书签云端同步与夜间护眼模式。繁花漫画每天更新新番，快来免费下载安卓版，随时随地畅享漫画。`,
  alternates: { canonical: '/' },
};

const features = [
  {
    title: '高清图片引擎',
    desc: '全新渲染引擎，漫画页画面细腻清晰，放大细节不虚化，阅读体验丝滑。',
  },
  {
    title: '离线缓存下载',
    desc: '支持整部离线缓存，地铁、地下、弱网环境下也能顺畅离线追漫。',
  },
  {
    title: '智能分屏阅读',
    desc: '横屏双页、竖屏单页自由切换，自动留白避让，贴合双眼阅读习惯。',
  },
  {
    title: '夜间护眼模式',
    desc: '多档深色护眼方案，夜间追更柔和不刺眼，久看不视疲劳。',
  },
  {
    title: '书签云端同步',
    desc: '阅读进度自动云同步，换机不丢进度，账号多端随时续读。',
  },
  {
    title: '每日新番更新',
    desc: '热门榜单、新番连载每日上新，追漫提醒不错过任何一话更新。',
  },
];

const categories = [
  '热血冒险',
  '恋爱言情',
  '玄幻仙侠',
  '科幻赛博',
  '悬疑推理',
  '日常治愈',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
    },
    {
      '@type': 'SoftwareApplication',
      name: siteConfig.name,
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Android',
      description: siteConfig.description,
      url: siteConfig.url,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    },
    {
      '@type': 'WebSite',
      name: `${siteConfig.name}官网`,
      url: siteConfig.url,
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div className="rise">
              <p className="mb-4 inline-flex items-center rounded-full border border-flower/40 bg-flower/10 px-3 py-1 text-xs font-semibold text-flower">
                全新漫画阅读体验 · 免费下载
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                繁花<span className="text-flower text-glow-flower">漫画</span>
                <span className="mt-2 block text-xl font-semibold text-comic/90 sm:text-2xl">
                  让每一帧漫画，都像繁花般绽放
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
                {siteConfig.name}
                汇集海量高清正版漫画，冷门佳作与热门新番一网打尽。离线缓存、智能分屏、云同步书签、夜间护眼，一部 App
                满足所有追漫需求。
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <DownloadButton />
                <p className="text-xs text-muted-foreground">Android · 免费 · 安装即用</p>
              </div>

              <ul className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm text-comic/85 sm:grid-cols-2">
                {['海量高清资源', '整部离线缓存', '书签云端同步', '每日新番更新'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-flower/20 text-flower">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* 手机分镜示意 */}
            <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div className="floaty relative aspect-[3/4] w-full rounded-[2rem] border border-border bg-gradient-to-br from-[#1c1c26] to-[#0f0f16] p-4 shadow-[0_30px_80px_-20px_rgba(255,77,141,0.35)] comic-panel">
                <div className="flex items-center gap-3 border-b border-border pb-3">
                  <p className="text-lg font-bold text-flower">繁花漫画</p>
                  <span className="ml-auto rounded-full bg-flower/15 px-2.5 py-0.5 text-[10px] font-semibold text-flower">
                    高清 · 正版
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex gap-3 rounded-xl bg-white/5 p-3"
                      style={{ opacity: 1 - i * 0.08 }}
                    >
                      <div
                        className="h-20 w-14 shrink-0 rounded-lg bg-gradient-to-br"
                        style={{
                          background:
                            i === 0
                              ? 'linear-gradient(135deg,#ff4d8d,#7c5cff)'
                              : i === 1
                                ? 'linear-gradient(135deg,#7c5cff,#37d3c0)'
                                : 'linear-gradient(135deg,#ffc46b,#ff4d8d)',
                        }}
                      />
                      <div className="flex-1 space-y-2 pt-1">
                        <div className="h-3 w-3/4 rounded-full bg-white/25" />
                        <div className="h-2 w-full rounded-full bg-white/10" />
                        <div className="h-2 w-2/3 rounded-full bg-white/10" />
                        <div className="mt-2 inline-flex rounded-full bg-flower/15 px-2 py-0.5 text-[10px] font-semibold text-flower">
                          连载中 · 每周三更新
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 h-24 rounded-b-[2rem] bg-gradient-to-t from-[#0f0f16] to-transparent" />
              </div>
              <div
                className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-flower/30 blur-2xl breathe"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 功能优势 */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              为什么选择<span className="text-flower">繁花漫画</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              为真正爱看漫画的你而设计，专注更沉浸、更流畅、更护眼的阅读体验。
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="comic-panel p-6 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-lg font-bold text-comic">{f.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 热门分类 */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-6 py-12 sm:px-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  热门漫画分类<span className="text-flower">一网打尽</span>
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  从热血少年到治愈日常，繁花漫画覆盖全品类漫画，总有你的心头好。找到喜欢的类型，立即开始追更。
                </p>
              </div>
              <DownloadButton />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {categories.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-white/5 px-4 py-2 text-sm font-medium text-comic/90"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 底部 CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            现在就下载<span className="text-flower text-glow-flower">繁花漫画</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            免费安装安卓版，海量高清漫画即刻开读。把热爱装进口袋，随时随地尽情追漫。
          </p>
          <div className="mt-8 flex justify-center">
            <DownloadButton />
          </div>
        </section>
      </main>
    </>
  );
}