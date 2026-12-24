// 検索エンジン向けのサイトマップ（/sitemap.xml）。ギバ通信は public: true の号だけを載せる。
import type { MetadataRoute } from 'next';
import { ISSUES } from '@/tsushin/issues';
import { NOTICES } from '@/data/notices';

const BASE = 'https://www.jcs-giba.com';
const LANGS = ['ja', 'zh', 'en'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // 買い取り・クレセントは日本語ページだけ（中英は存在しない）
  const pages = ['', '/tsushin'];
  const fixed = [
    ...LANGS.flatMap((l) => pages.map((p) => ({ url: `${BASE}/${l}${p}` }))),
    { url: `${BASE}/ja/kaitori` },
    { url: `${BASE}/ja/crescent` },
  ];
  const issues = ISSUES.filter((i) => i.public).flatMap((i) =>
    LANGS.filter((l) => l === 'ja' || i[l]).map((l) => ({ url: `${BASE}/${l}/tsushin/${i.slug}`, lastModified: i.date })),
  );
  // お知らせ（日本語版のみ）。サイト内のページ（/ja/notice/...）だけを載せる。
  const notices = [
    { url: `${BASE}/ja/notice` },
    ...NOTICES.filter((n) => n.href.startsWith('/ja/notice/')).map((n) => ({ url: `${BASE}${n.href}`, lastModified: n.date })),
  ];
  return [...fixed, ...issues, ...notices];
}
