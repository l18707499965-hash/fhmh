import type { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Users, BookOpen, Award } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}关于我们 - 品牌故事`,
  description: `了解${siteConfig.name}：我们是一支热爱漫画的团队，专注于为漫画爱好者打造更沉浸、更流畅、更护眼的高清漫画阅读App。`,
  alternates: { canonical: '/about' },
};

const values = [
  { icon: Heart, title: '热爱驱动', desc: '真正懂漫友需要什么，每个功能都为阅读体验服务。' },
  { icon: Users, title: '用户至上', desc: '认真倾听每一位用户的反馈，不断让体验变得更好。' },
  { icon: Award, title: '长期主义', desc: '稳定更新、持续打磨，做一款经得起时间考验的漫画App。' },
];

const milestones = [
  { year: '启程', title: '繁花漫画诞生', desc: '一群热爱漫画的工程师聚在一起，立志打造更懂漫友的阅读 App。' },
  { year: '成长', title: '阅读引擎升级', desc: '自研高清渲染管线落地，画质与翻页流畅度大幅提升。' },
  { year: '完善', title: '云同步与离线缓存', desc: '书签云同步、整部离线缓存上线，多设备追漫无缝衔接。' },
  { year: '现在', title: '500万漫迷同行', desc: '资源与用户持续增长，我们仍在为更好的阅读体验而打磨。' },
];

const facts = [
  { icon: BookOpen, num: '10000+', label: '收录漫画作品' },
  { icon: Users, num: '500万+', label: '注册用户' },
  { icon: Award, num: '4.9分', label: '用户好评' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  description: siteConfig.description,
};

export default function About() {
  return (
    <main className="pb-10">
      <JsonLd data={jsonLd} />
      <Breadcrumb items={[{ name: '关于我们' }]} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">
              关于<span className="text-flower text-glow-flower">繁花漫画</span>
            </h1>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              {siteConfig.name}
              由一群资深漫画爱好者与工程师共同打造。我们坚信，看漫画不该被繁琐的操作、模糊的画质和恼人的同步问题干扰。
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              所以，我们把对漫画的热爱做进了每一个细节：更清晰的渲染、更流畅的分屏、更贴心的夜间模式、更可靠的书签同步。
              名字里的"繁花"，是希望每一部作品最动人的画面，都能在你屏幕前如繁花般尽情绽放。
            </p>

            <div className="mt-8 flex">
              <DownloadButton />
            </div>
          </div>

          <div className="comic-panel flex items-center justify-center p-10">
            <Image
              src="/logo.png"
              alt="繁花漫画品牌 Logo"
              width={260}
              height={260}
              className="h-auto w-64 rounded-xl object-contain"
            />
          </div>
        </div>

        {/* 品牌数据 */}
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-border bg-white/[0.03] p-7 text-center">
              <f.icon className="mx-auto h-7 w-7 text-flower" />
              <p className="mt-4 text-2xl font-bold text-comic">{f.num}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.label}</p>
            </div>
          ))}
        </div>

        {/* 价值观 */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold">
            我们的<span className="text-flower">理念</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="comic-panel p-7 text-center">
                <span className="mx-auto inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-flower/12 p-3 text-flower">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-comic">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 发展历程 */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold">
            成长<span className="text-flower">足迹</span>
          </h2>
          <div className="mt-10 space-y-0">
            {milestones.map((m, i) => (
              <div key={m.title} className="relative flex gap-6 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-flower/15 text-xs font-bold text-flower">
                    {i + 1}
                  </span>
                  {i < milestones.length - 1 && <span className="mt-2 w-px flex-1 bg-border" />}
                </div>
                <div className="-mt-1">
                  <p className="text-xs font-semibold text-gold">{m.year}</p>
                  <h3 className="mt-1 text-lg font-bold text-comic">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-8 py-12 text-center">
          <h2 className="text-2xl font-bold">和我们一起，把热爱装进口袋</h2>
          <div className="mt-6 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>
    </main>
  );
}
