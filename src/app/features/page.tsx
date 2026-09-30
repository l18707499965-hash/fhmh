import type { Metadata } from 'next';
import {
  LayoutGrid,
  CloudDownload,
  Monitor,
  Moon,
  BookmarkCheck,
  RefreshCw,
  Check,
  X,
  Zap,
  SlidersHorizontal,
  Bell,
  ShieldCheck,
} from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}功能介绍 - 高清漫画阅读App特色`,
  description: `${siteConfig.name}功能介绍：高清图片引擎、离线缓存下载、智能分屏、夜间护眼、书签云同步、每日新番更新等特色功能，让追漫更沉浸更流畅。`,
  alternates: { canonical: '/features' },
};

const featureList = [
  { icon: LayoutGrid, title: '高清图片引擎', desc: '自研渲染管线，最大化还原漫画线条与网点质感，放大查看细节依旧锐利清晰。' },
  { icon: CloudDownload, title: '离线缓存下载', desc: '一键缓存整部漫画，飞行模式下也能顺畅阅读，出差旅行全程无忧追漫。' },
  { icon: Monitor, title: '智能分屏阅读', desc: '横竖屏自适应，双页跨页、单页滚动自由切换，合理留白让翻页更舒服。' },
  { icon: Moon, title: '夜间护眼模式', desc: '多档深色主题与全局亮度调节，夜晚阅读柔和不刺眼，呵护每一双爱漫画的眼睛。' },
  { icon: BookmarkCheck, title: '书签云端同步', desc: '阅读进度实时云端保存，登录账号后换机不丢进度，多设备同步续读无缝衔接。' },
  { icon: RefreshCw, title: '每日新番更新', desc: '热门连载、冷门佳作每日上新，收藏追更自动提醒，新章节第一时间通知。' },
];

const moreFeatures = [
  { icon: Zap, title: '极速预加载', desc: '自动预读下一话，翻页零等待。' },
  { icon: SlidersHorizontal, title: '个性阅读设置', desc: '亮度、方向、翻页方式随心调。' },
  { icon: Bell, title: '追更提醒', desc: '更新即时推送，不错过新章节。' },
  { icon: ShieldCheck, title: '安全无广告', desc: '界面清爽，阅读全程不被打扰。' },
];

const compare = {
  headers: ['对比项', '普通漫画App', '繁花漫画'],
  rows: [
    ['高清渲染', { a: false, b: true }],
    ['整部离线缓存', { a: false, b: true }],
    ['书签云端同步', { a: false, b: true }],
    ['多档护眼模式', { a: false, b: true }],
    ['极速零等待翻页', { a: false, b: true }],
    ['清爽无干扰界面', { a: false, b: true }],
  ] as [string, { a: boolean; b: boolean }][],
};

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

        {/* 更多贴心功能 */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {moreFeatures.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-white/[0.03] p-6">
              <f.icon className="h-6 w-6 text-gold" />
              <h3 className="mt-4 text-base font-bold text-comic">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* 对比表 */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold">
            繁花漫画 <span className="text-flower">好在哪里</span>
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="bg-white/[0.04] text-comic">
                  {compare.headers.map((h, i) => (
                    <th key={h} className={`px-6 py-4 font-semibold ${i === 2 ? 'text-flower' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map(([label, v]) => (
                  <tr key={label} className="border-t border-border">
                    <td className="px-6 py-3.5 font-medium text-comic">{label}</td>
                    <td className="px-6 py-3.5 text-center">
                      {v.a ? <Check className="mx-auto h-5 w-5 text-green-400" /> : <X className="mx-auto h-5 w-5 text-muted-foreground/50" />}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <Check className="mx-auto h-5 w-5 text-flower" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
