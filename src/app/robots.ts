// 検索エンジン向けの案内（/robots.txt）
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://www.jcs-giba.com/sitemap.xml' };
}
