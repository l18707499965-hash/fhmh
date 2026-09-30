import type { Metadata } from 'next';
import { LayoutGrid, CloudDownload, Monitor, Moon, BookmarkCheck, RefreshCw } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}功能介绍 - 高清漫画阅读App特色`,
  description: `${siteConfig.name}功能介绍：高清图片引擎、离线缓存下载、智能分屏、夜间护眼、书签云同步、每日新番更新等特色功能，让追漫更沉浸更流畅。`,
  alternates: { canonical: '/features' },
};

const featureList = [
  {
    icon: LayoutGrid,
    title: '高清图片引擎',
    desc: '自研渲染管线，最大化还原漫画线条与网点质感，放大查看细节依旧锐利清晰。',
  },
  {
    icon: CloudDownload,
    title: '离线缓存下载',
    desc: '一键缓存整部漫画，飞行模式下也能顺畅阅读，出差旅行全程无忧追漫。',
  },
  {
    icon: Monitor,
    title: '智能分屏阅读',
    desc: '横竖屏自适应，双页跨页、单页滚动自由切换，合理留白让翻页更舒服。',
  },
  {
    icon: Moon,
    title: '夜间护眼模式',
    desc: '多档深色主题与全局亮度调节，夜晚阅读柔和不刺眼，呵护每一双爱漫画的眼睛。',
  },
  {
    icon: BookmarkCheck,
    title: '书签云端同步',
    desc: '阅读进度实时云端保存，登录账号后换机不丢进度，多设备同步续读无缝衔接。',
  },
  {
    icon: RefreshCw,
    title: '每日新番更新',
    desc: '热门连载、冷门佳作每日上新，收藏追更自动提醒，新章节第一时间通知。',
  },
];

export default function Features() {
  return (
    <main className="pb-10">
      <Breadcrumb items={[{ name: '功能介绍' }]} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            繁花漫画<span className="text-flower">功能</span>一览
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            每一项功能都为"更沉浸地看漫画"而打磨。不止是看漫工具，更是你的随身漫画收藏馆。
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureList.map((f) => (
            <div key={f.title} className="comic-panel p-7 transition-transform duration-300 hover:-translate-y-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-flower/12 text-flower">
                <f.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-comic">{f.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-8 py-12 text-center">
          <h2 className="text-2xl font-bold">
            体验繁花漫画的全部<span className="text-flower">功能</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            免费下载安卓版，把这套好用的漫画工具装进口袋，解锁沉浸式追漫体验。
          </p>
          <div className="mt-7 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>
    </main>
  );
}