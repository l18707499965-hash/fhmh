import type { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}常见问题FAQ - 下载与使用帮助`,
  description: `${siteConfig.name}常见问题：如何下载安装安卓版、是否免费、如何离线缓存、书签同步与阅读设置等答疑，帮你快速上手看漫画。`,
  alternates: { canonical: '/faq' },
};

const faqs = [
  {
    q: '如何下载繁花漫画安卓版？',
    a: '点击官网任意位置的"立即下载繁花漫画"按钮，即可获取正规下载地址。安装包为官方渠道提供，安全稳定，安装后即可免费使用。',
  },
  {
    q: '繁花漫画收费吗？',
    a: '繁花漫画免费下载、免费使用。App 内部分高级内容或去广告功能可能需要开通会员，不影响基础的阅读与缓存体验。',
  },
  {
    q: '支持的阅读设备有哪些？',
    a: '目前提供 Android 版本，适配主流手机与平板。安装包体积小巧，兼容 Android 6.0 及以上系统，大部分设备均可流畅使用。',
  },
  {
    q: '可以离线缓存漫画吗？',
    a: '可以。在漫画详情页点击"下载/缓存"即可将当前话或整部作品保存到本地，离线状态下也能随时阅读，无需联网。',
  },
  {
    q: '阅读进度会同步吗？',
    a: '会。登录繁花漫画账号后，阅读进度会自动云端同步。更换设备后重新登录即可继续上次进度，不会丢失。',
  },
  {
    q: '阅读时如何开启夜间模式？',
    a: '在阅读页点击设置图标，即可在多种深色护眼主题与亮度档位间切换，夜间追更更加舒适。',
  },
  {
    q: '遇到问题如何联系客服？',
    a: '你可以通过"联系我们"页面提供的问题反馈渠道进行反馈，我们将及时为你解答与处理。',
  },
];

function FaqJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return <JsonLd data={data} />;
}

export default function Faq() {
  return (
    <main className="pb-10">
      <FaqJsonLd />
      <Breadcrumb items={[{ name: '常见问题' }]} />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-center text-3xl font-bold sm:text-4xl">
          繁花漫画<span className="text-flower">常见问题</span>
        </h1>
        <p className="mt-3 text-center text-muted-foreground">
          汇总了下载、安装与使用中的高频疑问，助你快手上手。
        </p>

        <Accordion type="single" collapsible className="mt-10 w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-base font-semibold text-comic">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-7 text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-8 py-10 text-center">
          <h2 className="text-xl font-bold">还没开始下载？</h2>
          <p className="mt-2 text-sm text-muted-foreground">现在就下载繁花漫画，开启沉浸式追漫之旅。</p>
          <div className="mt-6 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>
    </main>
  );
}