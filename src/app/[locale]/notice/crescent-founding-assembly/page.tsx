import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, FileText } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getDictionary } from '../../dictionaries';

type Props = { params: { locale: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: 'ja' }];
}

export const metadata: Metadata = {
  title: 'クレセント協同組合 創立総会開催公告 | 合同会社JCSギバ',
  description:
    '中小企業等協同組合法第27条第1項及び第2項の規定に基づく、クレセント協同組合 創立総会開催公告です。',
};

export default async function CrescentFoundingAssemblyNoticePage({ params }: Props) {
  if (params.locale !== 'ja') notFound();

  const dict = await getDictionary('ja');

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col print:bg-white">
      <div className="h-1.5 w-full bg-[#F09A26] fixed top-0 left-0 z-[60] print:hidden"></div>
      <div className="print:hidden">
        <Header dict={dict} locale="ja" />
      </div>

      <main className="flex-1 pt-28 pb-24 px-4 sm:px-6 md:px-12 print:pt-0 print:pb-0 print:px-0">
        <div className="max-w-3xl mx-auto print:max-w-none">
          <nav className="text-xs text-gray-500 mb-6 flex flex-wrap items-center gap-2 print:hidden">
            <Link href="/ja" className="hover:text-[#F09A26] transition-colors">
              トップページ
            </Link>
            <span>/</span>
            <Link href="/ja/notice" className="hover:text-[#F09A26] transition-colors">
              お知らせ
            </Link>
            <span>/</span>
            <span className="text-[#0B2046] font-semibold">クレセント協同組合 創立総会開催公告</span>
          </nav>

          <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 text-[#1E293B] leading-relaxed print:border-none print:shadow-none print:rounded-none print:p-4 print:text-black">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0B2046] text-center mb-8 pb-4 border-b border-slate-200 print:text-black print:border-black">
              クレセント協同組合 創立総会開催公告
            </h1>

            <p className="text-sm sm:text-base mb-8">
              中小企業等協同組合法第27条第1項及び第2項の規定に基づき、下記のとおりクレセント協同組合の創立総会を開催することを公告いたします。
            </p>

            <p className="text-center font-bold text-base mb-6">記</p>

            <div className="space-y-4 text-sm sm:text-base mb-8">
              <p>1. 日時：令和9年1月11日（月・祝）午前10時00分 開会</p>
              <p>2. 場所：大阪府大阪市北区梅田1-2-2 大阪駅前第2ビル ふれあい貸し会議室 梅田No118</p>
              <div>
                <p className="mb-2">3. 会議の目的たる事項</p>
                <ul className="list-disc pl-6 sm:pl-8 space-y-1.5">
                  <li>第1号議案 定款制定の件</li>
                  <li>第2号議案 初年度及び次年度事業計画設定の件</li>
                  <li>第3号議案 初年度及び次年度収支予算並びに経費の賦課徴収方法決定の件</li>
                  <li>第4号議案 初年度における借入金残高の最高限度額決定の件</li>
                  <li>第5号議案 取引金融機関決定の件</li>
                  <li>第6号議案 組合の負担に帰すべき設立費用及びその償却方法決定の件</li>
                  <li>第7号議案 役員選挙の件並びに設立当時の役員任期及び役員報酬決定の件</li>
                  <li>第8号議案 組合事務所設置場所決定の件</li>
                  <li>第9号議案 関係団体加入決定の件</li>
                  <li>第10号議案 字句の一部修正委任の件</li>
                </ul>
              </div>
            </div>

            <div className="my-8 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 print:bg-white print:border-slate-400">
              <a
                href="/files/crescent_teikan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#0B2046] hover:text-[#F09A26] underline underline-offset-4 transition-colors break-words print:text-black"
              >
                <FileText className="h-4 w-4 shrink-0 text-[#F09A26] print:hidden" />
                <span>【定款全文】クレセント協同組合 定款（案）（PDF）</span>
              </a>
              <p className="hidden print:block mt-1 text-xs break-all">https://www.jcs-giba.com/files/crescent_teikan.pdf</p>
            </div>

            <p className="text-sm sm:text-base mb-8">
              掲載期間：令和8年12月21日から令和9年1月11日まで
            </p>

            <div className="text-sm sm:text-base space-y-1 mb-8 text-left sm:text-right">
              <p>令和8年12月21日</p>
              <p>クレセント協同組合 発起人代表 山本健一朗</p>
              <p>発起人一同</p>
              <p>設立事務所：兵庫県尼崎市末広町1丁目8番1 株式会社龍嘻飯店内</p>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 pt-6 border-t border-slate-200 print:text-black print:border-slate-400">
              ※本公告は、発起人である合同会社JCSギバのウェブサイトにも掲載しています。
            </p>
          </article>

          <div className="mt-8 print:hidden">
            <Link
              href="/ja/notice"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2046] hover:text-[#F09A26] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>お知らせ一覧へ戻る</span>
            </Link>
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer dict={dict} locale="ja" />
      </div>
    </div>
  );
}
