import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Check,
  Star,
  Search,
  Library,
  PlayCircle,
  Sparkles,
  Quote,
  ChevronRight,
} from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}官网 - 海量高清漫画阅读App，免费下载安卓版`,
  description: `${siteConfig.name}：海量高清正版漫画，支持离线缓存、智能分屏、书签云端同步与夜间护眼模式。繁花漫画每天更新新番，快来免费下载安卓版，随时随地畅享漫画。`,
  alternates: { canonical: '/' },
};

const features = [
  { title: '高清图片引擎', desc: '全新渲染引擎，漫画页画面细腻清晰，放大细节不虚化，阅读体验丝滑。' },
  { title: '离线缓存下载', desc: '支持整部离线缓存，地铁、地下、弱网环境下也能顺畅离线追漫。' },
  { title: '智能分屏阅读', desc: '横屏双页、竖屏单页自由切换，自动留白避让，贴合双眼阅读习惯。' },
  { title: '夜间护眼模式', desc: '多档深色护眼方案，夜间追更柔和不刺眼，久看不视疲劳。' },
  { title: '书签云端同步', desc: '阅读进度自动云同步，换机不丢进度，账号多端随时续读。' },
  { title: '每日新番更新', desc: '热门榜单、新番连载每日上新，追漫提醒不错过任何一话更新。' },
];

const stats = [
  { num: '10000+', label: '正版漫画资源' },
  { num: '500万+', label: '漫迷用户选择' },
  { num: '每天', label: '新番连载更新' },
  { num: '4.9分', label: '用户平均好评' },
];

const steps = [
  { icon: Search, title: '下载安装', desc: '点击下载按钮获取官方 APK，在安卓手机上一键安装，无需复杂设置。' },
  { icon: Library, title: '挑选漫画', desc: '打开 App，通过榜单、分类或搜索，快速找到你想看的作品并加入书架。' },
  { icon: PlayCircle, title: '沉浸阅读', desc: '点击封面即可开读，横竖屏自由切换，还可离线缓存，随时随地追漫。' },
];

const covers = [
  { src: '/covers/battle.jpeg', title: '烈焰少年', tag: '热血冒险', rating: '9.6' },
  { src: '/covers/romance.jpeg', title: '樱色约定', tag: '恋爱言情', rating: '9.2' },
  { src: '/covers/xianxia.jpeg', title: '剑破云霄', tag: '玄幻仙侠', rating: '9.4' },
  { src: '/covers/cyber.jpeg', title: '霓虹追猎者', tag: '科幻赛博', rating: '9.1' },
  { src: '/covers/mystery.jpeg', title: '雨夜侦探', tag: '悬疑推理', rating: '9.0' },
  { src: '/covers/healing.jpeg', title: '午后与猫', tag: '日常治愈', rating: '9.5' },
];

const highlights = [
  { title: '纯净清爽界面', desc: '无冗余干扰，打开即书架，专注阅读本身。' },
  { title: '极速加载翻页', desc: '图片预加载，翻页几乎零等待，畅快连贯。' },
  { title: '智能追更提醒', desc: '收藏作品更新自动推送，再也不怕错过。' },
  { title: '多格式完美适配', desc: '条漫、页漫均有专属阅读模式，体验更懂你。' },
];

const reviews = [
  {
    name: '漫画爱好者·阿泽',
    text: '画质真的惊艳，放大看分镜细节都很清楚。离线缓存功能太实用了，通勤路上全靠繁花漫画续命。',
  },
  {
    name: '追番少女·小满',
    text: '界面干净没有乱七八糟的广告，夜间模式很护眼。云同步书签换机也不丢进度，用着特别顺手。',
  },
  {
    name: '老书虫·山河',
    text: '资源很全，热门冷门都能找到，更新也及时。追更提醒一到点就推送，再也不怕忘记看最新一话。',
  },
];

const categories = ['热血冒险', '恋爱言情', '玄幻仙侠', '科幻赛博', '悬疑推理', '日常治愈'];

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
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        ratingCount: '128600',
        bestRating: '5',
      },
    },
    { '@type': 'WebSite', name: `${siteConfig.name}官网`, url: siteConfig.url },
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
                <div className="flex items-center gap-1.5 text-sm text-gold">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-gold" />
                  ))}
                  <span className="ml-1 text-muted-foreground">4.9 分 · 500万+ 用户</span>
                </div>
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
                    <div key={i} className="flex gap-3 rounded-xl bg-white/5 p-3" style={{ opacity: 1 - i * 0.08 }}>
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
              <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-flower/30 blur-2xl breathe" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* 数据统计条带 */}
        <section className="border-y border-border bg-[#0c0c13]/80">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-flower sm:text-3xl">{s.num}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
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

        {/* 精品漫画展示 */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                精品<span className="text-flower">漫画推荐</span>
              </h2>
              <p className="mt-3 text-muted-foreground">高分口碑佳作云集，点开繁花漫画，立刻开读。</p>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {covers.map((c) => (
              <figure key={c.title} className="group">
                <div className="relative aspect-[5/7] overflow-hidden rounded-xl border border-border">
                  <Image
                    src={c.src}
                    alt={`${c.title} - ${c.tag}漫画`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-1.5 top-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-bold text-gold">
                    {c.rating}
                  </span>
                </div>
                <figcaption className="mt-2.5">
                  <p className="truncate text-sm font-semibold text-comic">{c.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{c.tag}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 使用步骤 */}
        <section className="border-y border-border bg-[#0c0c13]/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold sm:text-3xl">
                三步开始<span className="text-flower">看漫画</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">操作简单，从下载到开读只需一分钟。</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <div key={s.title} className="relative rounded-2xl border border-border bg-white/[0.03] p-7 text-center">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-flower px-3 py-0.5 text-xs font-bold text-white">
                    STEP {i + 1}
                  </span>
                  <span className="mx-auto mt-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-flower/12 text-flower">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-comic">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 更新亮点 */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                <Sparkles className="h-3.5 w-3.5" /> 持续更新打磨
              </p>
              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                不止能看，更是<span className="text-flower">享受</span>
              </h2>
              <p className="mt-4 leading-8 text-muted-foreground">
                我们持续倾听用户反馈，不断优化阅读引擎与交互细节，让每一次打开繁花漫画都更顺手、更沉浸。
              </p>
              <div className="mt-8 flex">
                <DownloadButton />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <div key={h.title} className="comic-panel p-6">
                  <h3 className="text-base font-bold text-comic">{h.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{h.desc}</p>
                </div>
              ))}
            </div>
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
                <span key={c} className="rounded-full border border-border bg-white/5 px-4 py-2 text-sm font-medium text-comic/90">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 用户口碑 */}
        <section className="border-y border-border bg-[#0c0c13]/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold sm:text-3xl">
                用户<span className="text-flower">真实口碑</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">超过 500 万漫迷正在使用，听听他们怎么说。</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="comic-panel p-7">
                  <Quote className="h-7 w-7 text-flower/60" />
                  <blockquote className="mt-4 text-sm leading-7 text-comic/90">{r.text}</blockquote>
                  <figcaption className="mt-5 flex items-center gap-1 text-gold">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                    ))}
                    <span className="ml-1.5 text-xs text-muted-foreground">{r.name}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ 预览 */}
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              常见<span className="text-flower">问题</span>
            </h2>
            <p className="mt-3 text-muted-foreground">还有疑问？这里或许已有答案。</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              { q: '如何下载安装？', a: '点击下载按钮获取官方 APK，安卓手机一键安装即可免费使用。' },
              { q: '是否收费？', a: '基础阅读与缓存完全免费，部分高级内容可按需开通会员。' },
              { q: '可以离线看吗？', a: '支持整部离线缓存，弱网或飞行模式下也能顺畅阅读。' },
              { q: '进度会同步吗？', a: '登录账号后阅读进度自动云同步，换机不丢失。' },
            ].map((f) => (
              <div key={f.q} className="rounded-xl border border-border bg-white/[0.03] p-5">
                <h3 className="text-base font-semibold text-comic">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1 text-sm font-semibold text-flower hover:underline">
              查看全部常见问题 <ChevronRight className="h-4 w-4" />
            </Link>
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
