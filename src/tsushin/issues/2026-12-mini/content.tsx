// ギバ通信 ミニ便（2026年12月2日）本文
import TeitenTable from '@/components/tsushin/TeitenTable';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  '農林水産省「食鳥市況情報」「食肉卸売市場調査（日別）」（東京市場）、財務省「貿易統計」',
  '日本冷蔵倉庫協会「主要12都市受寄物庫腹利用・品目別在庫」',
  'IMF一次産品価格・為替（米セントルイス連銀 FRED）',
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
          <P>
            業界の先輩の紹介で、キノコ料理の専門店に行きました。キノコのお刺身から始まり、キノコだけで作ったお鍋で終わるコース。キノコだけでこんなに旨味やコクが出るのかと驚きました。キノコのダシで割った日本酒も最高でした。翌朝の体調もいつもより絶好調で、キノコって身体に良いのだなと感心しました。
          </P>
          <figure className="my-6 max-w-[320px]">
            <img src="/images/tsushin/2026-12-mini/kinoko.jpg" alt="キノコだけで作ったお鍋" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">キノコだけで作ったお鍋</figcaption>
          </figure>
          <P>
            鍋と言えば、今年はハクサイなどの鍋具材が高く、ほかの鍋商材まで売れなくなっているという話をよく聞きます。豚肉などは荷余り感があるようで、価格もリーズナブルになっているようです。
          </P>
          <P>
            自社がどれだけ計画的に仕入れをしていても、まったく別の想定外の要因に引きずられて問題が起きてしまうことがある。つくづく流通の世界は難しいと感じています。
          </P>
          <P>倉庫のキャパシティの問題も影響しているのか、弊社へのお悩み在庫のご相談も少し増えているようです。</P>
        </div>
      </section>

      <Part>定点観測</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          毎号、同じ数字を並べます。上がったものを赤、下がったものを緑で表示しています（庫腹占有率と達成率はポイント差）。統計ごとに公表の時期が違うため、「月」は項目ごとに異なります。輸入は通関時の単価、国産の牛豚は枝肉価格（税込）、国産の鶏は卸値（税別）です。今号から、人民元・タイバーツ（対ドル）、家計の外食、特定技能の受け入れ達成率（受け入れ上限に対する在留者数の割合、半年ごとに公表）を加えました。物流倉庫は2027年春から受け入れが始まります。
        </p>
        <TeitenTable rows={teiten} />
      </section>
    </>
  );
}
