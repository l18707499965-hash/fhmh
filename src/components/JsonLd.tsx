/**
 * 注入 JSON-LD 结构化数据（SEO 友好，利于百度/必应/谷歌识别）。
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}