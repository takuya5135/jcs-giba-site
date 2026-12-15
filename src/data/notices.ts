/**
 * お知らせ・公告データ（日本語版のみ）
 *
 * 【お知らせの追加方法】
 * 1. 下の `NOTICES` 配列に新しいオブジェクトを1件追加してください。
 *    - id:       一意の識別子（例: 'news-2027-01-15'）
 *    - date:     公開日（'YYYY-MM-DD' 形式。例: '2026-12-21'）
 *    - category: '公告' または 'お知らせ'
 *    - title:    一覧・トップページに表示するタイトル
 *    - href:     遷移先URL（例: '/ja/notice/crescent-founding-assembly'）
 * 2. 配列に追加すると、トップページの「お知らせ」枠（最新3件）と
 *    お知らせ一覧ページ（/ja/notice）の両方に日付の新しい順で自動反映されます。
 * 3. 記事ページを新規作成する場合は `src/app/[locale]/notice/<slug>/page.tsx` を作成してください。
 *
 * 【お知らせの削除（掲載終了）方法】
 * ※ 日付による自動非表示・自動削除の仕組みはありません。
 *    掲載を終了する場合は、`NOTICES` 配列から該当するオブジェクトを手動で削除してください。
 *    （必要に応じて対応するページファイルも削除してください）
 */

export type NoticeCategory = '公告' | 'お知らせ';

export type NoticeItem = {
  id: string;
  date: string; // YYYY-MM-DD
  category: NoticeCategory;
  title: string;
  href: string;
};

export const NOTICES: NoticeItem[] = [
  {
    id: 'crescent-founding-assembly-2026-12-21',
    date: '2026-12-21',
    category: '公告',
    title: 'クレセント協同組合 創立総会開催公告',
    href: '/ja/notice/crescent-founding-assembly',
  },
];

/**
 * 日付の新しい順に並べ替えたお知らせ一覧を返します。
 */
export function getSortedNotices(): NoticeItem[] {
  return [...NOTICES].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * 'YYYY-MM-DD' を 'YYYY年M月D日' 形式に整形します。
 */
export function formatNoticeDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return `${y}年${m}月${d}日`;
}
