// ギバ通信 ミニ便（2027年1月4日）本文（ja）
import TeitenTable from '@/components/tsushin/TeitenTable';
import ZoomImage from '@/components/tsushin/ZoomImage';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  '農林水産省「食鳥市況情報」「食肉卸売市場調査（日別）」（東京市場）、財務省「貿易統計」',
  '日本冷蔵倉庫協会「主要12都市受寄物庫腹利用・品目別在庫」',
  'IMF一次産品価格・為替（米セントルイス連銀 FRED。12月は欧州中央銀行の参照レートから換算した速報）',
  '日本スーパーマーケット協会ほか「スーパーマーケット販売統計調査」、総務省「家計調査」',
  '出入国在留管理庁「特定技能制度の受入れ状況」',
];

export default function Content() {
  return (
    <>
      <Part>畑のつぶやき</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>謹んで新年のご挨拶を申し上げます。</P>
          <P>年の初めのつぶやきとして、以前からたびたびご質問をいただいております、社名の由来をお話しさせてください。</P>
          <P>「JCS」は、コンビニのSV時代にある研修で教わった言葉から取りました。ビジネスを行う上で、人を動かす上で、大切なのは「情熱（Jōnetsu）」「知性（Chisei）」「誠意（Seii）」の三つだ、という教えです。コンビニを離れてからも、ずっと心に留めてきたプリンシプルです。</P>
          <P>「ギバ」は会社のビジョンです。英語の「GIVER（与える人）」から取りました。ビジネスは「奪い合いではなく、与え合いで行きたいですよね」「お互いの良い面を出し合って、新しい価値を生み出していきたいですよね」という思いを込めています。</P>
          <P>一人で起業するにあたって、行動や考え方の芯を、自分の中にしっかり持っておきたくて、この二つを社名にしました。</P>
          <P>昨年、50歳を機に起業しました。これまでのご縁、これから新しく生まれるご縁に日々感謝しながら、お世話になった皆さまに恩返しをしていく一年にしたいと思います。</P>
          <P>本年もどうぞよろしくお願いいたします。</P>
          <div className="my-6 grid max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-[1fr_1.4fr] sm:items-start">
            <figure>
              <img src="/images/tsushin/2027-01-mini/logo.jpg" alt="合同会社JCSギバのロゴ" className="h-auto w-full rounded-xl border border-slate-100" />
              <figcaption className="mt-2 text-xs text-slate-500">合同会社JCSギバのロゴ</figcaption>
            </figure>
            <figure>
              <ZoomImage src="/images/tsushin/2027-01-mini/nenga-s.jpg" full="/images/tsushin/2027-01-mini/nenga.jpg" alt="2027年の年賀状" closeLabel="閉じる" />
            </figure>
          </div>
        </div>
      </section>

      <Part>定点観測</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">毎号、同じ数字を並べます。上がったものを赤、下がったものを緑で表示しています（庫腹占有率と達成率はポイント差）。統計ごとに公表の時期が違うため、「月」は項目ごとに異なります。輸入は通関時の単価、国産の牛豚は枝肉価格（税込）、国産の鶏は卸値（税別）です。</p>
        <TeitenTable rows={teiten} />
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">人手の達成率は、特定技能1号の在留者数を、いまの受入れ見込数（外食業5万人、飲食料品製造業13万3,500人）で割ったものです（半年ごと）。物流倉庫は2026年10月に試験が始まったばかりなので、在留者の数字が出たら載せます。</p>
      </section>
    </>
  );
}
