import type { Metadata } from 'next';
import { Mail, MessageCircle } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}联系我们 - 意见反馈与客服`,
  description: `${siteConfig.name}联系我们：在使用过程中遇到任何问题，或想要反馈建议，欢迎通过网站联系我们，我们将及时跟进处理。`,
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <main className="pb-10">
      <Breadcrumb items={[{ name: '联系我们' }]} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            繁花漫画<span className="text-flower">联系我们</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            无论是使用反馈、资源建议还是商务合作，都欢迎通过以下方式与我们取得联系。
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="comic-panel p-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-flower/12 text-flower">
              <Mail className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-comic">问题反馈</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              在使用中遇到 BUG、闪退或内容建议，欢迎留言反馈。我们会认真阅读每一条意见，让繁花漫画越来越贴合你的需求。
            </p>
          </div>
          <div className="comic-panel p-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <MessageCircle className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-comic">商务合作</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              版权合作、内容授权、推广投放等商务事宜，欢迎与我们洽谈，期待与更多优质内容与伙伴携手。
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-gradient-to-br from-[#15151d] to-[#0e0e15] px-8 py-12 text-center">
          <h2 className="text-xl font-bold">先下载体验一下？</h2>
          <p className="mt-2 text-sm text-muted-foreground">下载繁花漫画安卓版，亲自感受它的魅力。</p>
          <div className="mt-6 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>
    </main>
  );
}