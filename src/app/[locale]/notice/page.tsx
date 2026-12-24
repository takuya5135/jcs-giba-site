import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getDictionary } from '../dictionaries';
import { formatNoticeDate, getSortedNotices } from '@/data/notices';

type Props = { params: { locale: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: 'ja' }];
}

export const metadata: Metadata = {
  alternates: { canonical: '/ja/notice' },
  title: 'お知らせ一覧 | 合同会社JCSギバ',
  description: '合同会社JCSギバからのお知らせ・公告一覧です。',
};

export default async function NoticeListPage({ params }: Props) {
  if (params.locale !== 'ja') notFound();

  const dict = await getDictionary('ja');
  const notices = getSortedNotices();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <div className="h-1.5 w-full bg-[#F09A26] fixed top-0 left-0 z-[60]"></div>
      <Header dict={dict} locale="ja" />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <nav className="text-xs text-gray-500 mb-6 flex items-center space-x-2">
            <Link href="/ja" className="hover:text-[#F09A26] transition-colors">
              トップページ
            </Link>
            <span>/</span>
            <span className="text-[#0B2046] font-semibold">お知らせ</span>
          </nav>

          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F09A26] block mb-2">
              NEWS &amp; NOTICE
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#0B2046]">
              お知らせ一覧
            </h1>
            <div className="h-1 w-12 bg-[#F09A26] rounded mt-4"></div>
          </div>

          {notices.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-sm text-gray-500 shadow-sm">
              現在、お知らせはありません。
            </div>
          ) : (
            <ul className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
              {notices.map((notice) => (
                <li key={notice.id}>
                  <Link
                    href={notice.href}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 hover:bg-slate-50/80 transition-colors group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`inline-block text-xs font-bold px-2.5 py-1 rounded ${
                            notice.category === '公告'
                              ? 'bg-[#0B2046] text-white'
                              : 'bg-[#F09A26]/10 text-[#F09A26]'
                          }`}
                        >
                          {notice.category}
                        </span>
                        <time
                          dateTime={notice.date}
                          className="text-xs sm:text-sm text-gray-500 font-medium tabular-nums"
                        >
                          {formatNoticeDate(notice.date)}
                        </time>
                      </div>
                      <span className="text-sm sm:text-base font-semibold text-[#0B2046] group-hover:text-[#F09A26] transition-colors break-words">
                        {notice.title}
                      </span>
                    </div>
                    <ChevronRight className="hidden sm:block h-4 w-4 text-gray-400 group-hover:text-[#F09A26] shrink-0 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      <Footer dict={dict} locale="ja" />
    </div>
  );
}
