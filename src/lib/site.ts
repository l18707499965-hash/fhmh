/**
 * 繁花漫画 站点全局配置
 * 阅读所有运行时域名与下载链接，禁止硬编码访问域名。
 */
export const siteConfig = {
  name: '繁花漫画',
  /** 站点对外访问地址（运行时从环境变量读取） */
  url:
    process.env.COZE_PROJECT_DOMAIN_DEFAULT ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'http://localhost:5000',
  /** 品牌下载链接（APK） */
  downloadUrl:
    'https://bos.liao-hai.chat/manhua/%e7%b9%81%e8%8a%b1%e6%bc%ab%e7%94%bb.apk',
  /** 百度统计 id */
  baiduStatId: '5030d5a84a7b8a0ec8a557d1895c9254',
  description:
    '繁花漫画是一款海量高清正版漫画阅读 App，支持全站离线缓存、智能分屏、书签同步与夜间护眼模式，每天都有新番更新，随时随地畅享漫画。',
  keywords: [
    '繁花漫画',
    '漫画',
    '漫画App',
    '看漫画',
    '免费漫画',
    '漫画阅读器',
    '高清漫画',
    '漫画下载',
    '漫画软件',
    '新番漫画',
    '漫画官网',
  ],
  ogImage: '/logo.png',
};