/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 存在しないページへの古いリンク（検索エンジンが覚えているもの）を、正しいページへ恒久的に転送する
  async redirects() {
    return [
      // 買い取り・クレセント・お知らせは日本語ページだけ
      ...['zh', 'en'].flatMap((l) =>
        ['kaitori', 'crescent', 'notice'].map((p) => ({ source: `/${l}/${p}`, destination: `/ja/${p}`, permanent: true })),
      ),
      // 取り下げた公告（2026年12月）
      { source: '/ja/notice/crescent-founding-assembly', destination: '/ja/notice', permanent: true },
    ];
  },
};

module.exports = nextConfig;
