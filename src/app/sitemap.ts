// 検索エンジン向けのサイトマップ（/sitemap.xml）。ギバ通信は public: true の号だけを載せる。
import type { MetadataRoute } from 'next';
import { ISSUES } from '@/tsushin/issues';

const BASE = 'https://www.jcs-giba.com';
const LANGS = ['ja', 'zh', 'en'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/kaitori', '/crescent', '/tsushin'];
  const fixed = LANGS.flatMap((l) => pages.map((p) => ({ url: `${BASE}/${l}${p}` })));
  const issues = ISSUES.filter((i) => i.public).flatMap((i) =>
    LANGS.filter((l) => l === 'ja' || i[l]).map((l) => ({ url: `${BASE}/${l}/tsushin/${i.slug}`, lastModified: i.date })),
  );
  return [...fixed, ...issues];
}
