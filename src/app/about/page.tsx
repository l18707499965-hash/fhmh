import type { Metadata } from 'next';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}关于我们 - 品牌故事`,
  description: `了解${siteConfig.name}：我们是一支热爱漫画的团队，专注于为漫画爱好者打造更沉浸、更流畅、更护眼的高清漫画阅读App。`,
  alternates: { canonical: '/about' },
};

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
          </div>

          <div className="comic-panel p-8">
            <h2 className="text-xl font-bold">我们的理念</h2>
            <ul className="mt-6 space-y-5">
              {[
                { t: '热爱驱动', d: '真正懂漫友需要什么，每个功能都为阅读体验服务。' },
                { t: '长期主义', d: '稳定更新、持续打磨，做一款经得起时间考验的漫画App。' },
                { t: '用户至上', d: '认真倾听每一位用户的反馈，不断让体验变得更好。' },
              ].map((m) => (
                <li key={m.t} className="border-l-2 border-flower pl-4">
                  <p className="font-bold text-comic">{m.t}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{m.d}</p>
                </li>
              ))}
            </ul>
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