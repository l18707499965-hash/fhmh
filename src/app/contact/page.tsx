import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MessageCircle, Send, FileText, Clock, Handshake, ChevronRight } from 'lucide-react';
import { DownloadButton } from '@/components/DownloadButton';
import { Breadcrumb } from '@/components/Breadcrumb';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: `${siteConfig.name}联系我们 - 意见反馈与客服`,
  description: `${siteConfig.name}联系我们：在使用过程中遇到任何问题，或想要反馈建议，欢迎通过网站联系我们，我们将及时跟进处理。`,
  alternates: { canonical: '/contact' },
};

const channels = [
  { icon: Mail, title: '问题反馈', desc: '遇到 BUG、闪退或内容建议，欢迎留言，我们逐条阅读。', tone: 'text-flower bg-flower/12' },
  { icon: MessageCircle, title: '商务合作', desc: '版权授权、内容合作、推广投放等事宜欢迎洽谈。', tone: 'text-gold bg-gold/15' },
];

const flow = [
  { icon: Send, title: '提交问题', desc: '通过反馈渠道描述你遇到的情况或建议。' },
  { icon: Clock, title: '等待跟进', desc: '我们会尽快阅读并安排专人处理。' },
  { icon: Handshake, title: '解决回复', desc: '处理结果将及时反馈给你，直到问题解决。' },
];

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
          {channels.map((c) => (
            <div key={c.title} className="comic-panel p-8">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${c.tone}`}>
                <c.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-comic">{c.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* 反馈流程 */}
        <div className="mt-14">
          <h2 className="text-center text-2xl font-bold">
            反馈<span className="text-flower">处理流程</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {flow.map((f, i) => (
              <div key={f.title} className="relative rounded-2xl border border-border bg-white/[0.03] p-7 text-center">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-flower px-3 py-0.5 text-xs font-bold text-white">
                  STEP {i + 1}
                </span>
                <f.icon className="mx-auto mt-3 h-7 w-7 text-flower" />
                <h3 className="mt-4 text-lg font-bold text-comic">{f.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 帮助快捷入口 */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          <Link
            href="/faq"
            className="group flex items-center justify-between rounded-2xl border border-border bg-white/[0.03] p-6"
          >
            <div className="flex items-center gap-4">
              <FileText className="h-7 w-7 text-gold" />
              <div>
                <h3 className="font-bold text-comic">先看看常见问题</h3>
                <p className="mt-1 text-sm text-muted-foreground">很多疑问在这里已有答案。</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="flex items-center justify-between rounded-2xl border border-border bg-white/[0.03] p-6">
            <div>
              <h3 className="font-bold text-comic">还没下载？</h3>
              <p className="mt-1 text-sm text-muted-foreground">先下载繁花漫画体验一下。</p>
            </div>
            <DownloadButton size="default" />
          </div>
        </div>
      </section>
    </main>
  );
}
