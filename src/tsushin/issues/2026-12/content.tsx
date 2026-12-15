// ギバ通信 創刊号（2026年12月）本文
import TeitenTable from '@/components/tsushin/TeitenTable';
import TeishiTable, { TeishiRow } from '@/components/tsushin/TeishiTable';
import { Card, H3, P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';
import teishiData from './teishi.json';
import shintenData from './shinten.json';

const teiten = teitenData as TeitenRow[];
const teishi = teishiData as TeishiRow[];
type Shinten = { 日付: string; 区分: string; 都道府県: string; 店名: string };
const shinten = shintenData as Shinten[];
const teishiCount = (k: string) => teishi.filter((r) => r.区分 === k).length;

export const sources = [
  '日本冷蔵倉庫協会「主要12都市受寄物庫腹利用・品目別在庫」、日本銀行「企業向けサービス価格指数」',
  'JLL「賃貸冷凍冷蔵倉庫の市場調査」（LOGISTICS TODAY 2026年12月7日）、農畜産業振興機構（ALIC）',
  '総務省「家計調査」、観光庁「旅行・観光消費動向調査」、日本経済新聞（2026年12月8日・9日）',
  '帝国データバンク「食品主要195社の価格改定動向調査」',
  '農林水産省「食鳥市況情報」「食肉卸売市場調査（日別）」（東京市場）、財務省「貿易統計」、ALIC「鶏卵の卸売価格」',
  'IMF一次産品価格・為替（米セントルイス連銀 FRED。12月は欧州中央銀行の参照レートから換算した1〜11日の平均）、スーパーマーケット販売統計調査（3団体）、出入国在留管理庁',
  '農林水産省 動物検疫所「動検NEWS」（輸入停止・解除情報）',
  'AJSM.jp「出店カレンダー」、ジオメディアン「全国スーパーマーケット・ディスカウントショップマップ」、各社の発表',
];

const B = ({ children }: { children: React.ReactNode }) => <b className="text-[#0B2046]">{children}</b>;
// 商談で聞いた話・読者の声（社名は伏せる）
const Voice = ({ label = '商談で聞いた話', who, children }: { label?: string; who: string; children: React.ReactNode }) => (
  <figure className="my-6 rounded-r-xl border-l-4 border-[#F09A26] bg-white px-5 py-4">
    <figcaption className="text-xs font-bold text-[#F09A26]">
      {label}｜{who}
    </figcaption>
    <blockquote className="m-0 mt-2 text-[15px] leading-[1.9] text-slate-700">{children}</blockquote>
  </figure>
);
// 畑の見立て（事実と分けて書く）
const View = ({ children }: { children: React.ReactNode }) => (
  <div className="my-6 rounded-xl bg-[#0B2046]/[0.04] px-5 py-4">
    <p className="text-xs font-bold tracking-wider text-[#0B2046]">畑の見立て</p>
    <div className="mt-2 text-[15px] leading-[1.95] text-slate-700">{children}</div>
  </div>
);
const Num = ({ label, value, note }: { label: string; value: string; note: string }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4">
    <p className="text-xs text-slate-500">{label}</p>
    <p className="mt-1 text-2xl font-bold tabular-nums text-[#0B2046]">{value}</p>
    <p className="mt-1 text-xs leading-relaxed text-slate-500">{note}</p>
  </div>
);
const md = (d: string) => (d.length === 10 ? `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}` : `${Number(d.slice(5, 7))}月`);

function ShintenList({ kubun }: { kubun: string }) {
  const rows = shinten.filter((r) => r.区分 === kubun);
  return (
    <>
      <p className="mt-6 mb-2 text-sm font-bold text-[#0B2046]">
        {kubun} <span className="ml-1 text-xs font-normal text-slate-500">{rows.length}店</span>
      </p>
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-100">
              <td className="w-14 py-1.5 tabular-nums text-slate-500">{md(r.日付)}</td>
              <td className="w-20 py-1.5 text-slate-500">{r.都道府県}</td>
              <td className="py-1.5 text-slate-700">{r.店名}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function Content() {
  return (
    <>
      <Part>畑のつぶやき</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>
            先日、HACCPコーディネーターの資格を取りました。その研修では2日間、ケーススタディとグループワークに取り組みました。危害要因を一つずつ洗い出して、どこで管理するかを班で議論する。手を動かしながら、普段は考えることも覚えることも、ずいぶんAIに外注している自分に気付かされました。
          </P>
          <P>
            そういえばマイクロソフトの障害があった日、あるお客様が「今日使えなくて一番困っているのはCopilot」とおっしゃっていました。AIは強力な武器ですが、人間は使わなくなった能力が退化してしまいます。頼るほど便利になり、頼るほど自分の力が落ちていく。依存していくことの悩ましさを感じた2日間でした。
          </P>
          <figure className="my-6 max-w-[240px]">
            <img src="/images/tsushin/2026-12/haccp.jpg" alt="HACCPコーディネーター養成コースの修了証" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">HACCPコーディネーター養成コースの修了証</figcaption>
          </figure>
        </div>
      </section>

      <Part>今号の一本</Part>
      <article>
        <h2 className="text-2xl font-bold leading-snug text-[#0B2046] sm:text-[28px]">倉庫が足りない時代、選ばれるのは「数字の確かさ」</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          11月号で「相場の天井は、倉庫が決めるかも？」と書きました。その後も、冷蔵倉庫の話は止まりません。今回は、倉庫が足りない状態がなぜ続くのか、そしてそれが取引のルールをどう変えていくのかを考えます。
        </p>

        <H3>鶏の次は、豚で同じことが起きている</H3>
        <P>
          9月末の豚肉の在庫（国産を含む推定）は23万8,167トンで、9月末として過去最多になりました。スペイン産がアフリカ豚熱で止まった分をブラジル産などで補ったところ、入り過ぎてしまったようです。まだ通関していない豚肉の在庫も、前年より17%多い1万2,376トンあります（ALIC、日本経済新聞 2026年11月）。
        </P>
        <P>置き場所が足りないと、何が起きるのか。現場からはこんな話が届いています。</P>
        <Voice who="某大手商社の月報（12月）">
          営業冷蔵庫の庫腹の問題から、動かしやすい輸入鶏肉を「出庫条件」で安く売っている先がある。豚は倉庫の空きが取れず、船会社に超過保管料（デマレージ）を払うことも増えている。
        </Voice>
        <Voice who="某大手商社の月報（内臓肉）">
          入船の遅れに冷蔵庫の逼迫による通関の遅れが重なり、賞味期限の残りが短い在庫は余る一方、残りの長い商品は足りない。
        </Voice>
        <div className="my-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[13.5px] leading-[1.85] text-slate-600">
          <b className="text-[#0B2046]">デマレージとは？</b>
          　既にコンテナが港に到着しているにもかかわらず、入庫先やコンテナ運送便が確保できず、コンテナヤードからの引き取りが遅れる場合に発生する高額な延滞料です。
        </div>
        <P>
          在庫を寝かせるコストを、値引きや超過保管料で払っている。時期が少しずれるだけで、それがそのまま損になる。倉庫が足りないというのは、そういうことのようです。
        </P>

        <div className="my-6 grid gap-3 sm:grid-cols-3">
          <Num label="冷蔵倉庫の庫腹占有率（10月、主要12都市）" value="94.9%" note="前年同月93.6%。秋の入庫期で例年より高め" />
          <Num label="冷凍・冷蔵倉庫の賃料（7〜9月、前年比）" value="+6.4%" note="普通倉庫は1%前後。1〜3月+2.4%、4〜6月+3.9%と加速（日本銀行）" />
          <Num label="東京の大型冷凍冷蔵倉庫のうち築40年超" value="46.5%" note="延床ベース、47棟（JLL）" />
        </div>

        <H3>なぜ、倉庫は増えないのか</H3>
        <P>
          古い冷蔵倉庫が安く使えるのは、建てたのが40年ほど前で、減価償却が終わっているからです。その古い倉庫は建て替えの時期を迎えていますが、建築費は当時とは別世界です。現行の料金体系では投資を回収できず、既存の倉庫会社は新設へは足踏みしてしまうことが多いようです。
        </P>
        <P>
          その空いたところに入ってきたのが、不動産デベロッパーです。JLLの調査では、デベロッパーや投資家が持つ賃貸型の冷凍冷蔵倉庫は2026年7〜9月時点で25万6,000坪あり、2028年末までに約2倍になる見通しです。ただし、倍になるのは賃貸型だけです。借りる側にとっては、投資を回収できる水準の賃料を払うことになります。
        </P>
        <P>
          償却の終わった安い倉庫が古くなって消え、建築費が上がった後の新しい倉庫に置き換わっていく。保管コストの「土台」そのものが上がっていくので、一時的な値上げとは違い、元の値段には戻りません。倉庫不足は、「量」の問題から「コスト」の問題に移りつつあります。
        </P>

        <H3>ボトルネックを握る者が、ルールを決める</H3>
        <View>
          <p>
            冷蔵庫のコストや容積の問題から、メーカーや商社は在庫期間を短縮せざるを得ません。冷蔵庫側も、在庫を寝かせるより、回転率が上がって入出庫料がしっかり入ってくる方が良い。流通の現場へも、数量や時期といった数字での契約が厳しく、精度を求められるようになるでしょう。
          </p>
          <p className="mt-3">
            逆に、このリスク（数量や時期の確約）を取るならば、納価で有利な条件を取れるかもしれません。いくら大きな数量の注文が欲しいとはいえ、数字や時期のブレがサプライヤーに与えるリスクが増している以上、これらが曖昧な案件は避けられるようになるかもしれません。
          </p>
        </View>
        <P>
          大口の話でも、数量や時期が読めない案件には、サプライヤーが以前ほど飛び付かなくなるかもしれません。量の大きさより、数字の確かさが選ばれる時代に入りつつあります。DXの推進やAIの活用を通じて、需要の予測や発注の計画の精度を上げる取り組みが、メーカー・卸・小売の誰にも求められるようになるでしょう。
        </P>
      </article>

      <Part>いま、何が良いのか</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">財布のひもは固い。でも「ご褒美」には使う</h2>
        <P>
          手取りは増えています。2人以上の勤め人世帯の10月の可処分所得は49万4,304円で、10年代半ばより2割ほど多い水準です。それでも、消費に回る割合（平均消費性向）は60%前後で、2000年代から2017年ごろまでの70%台を大きく下回っています。実質の消費支出は11か月続けて前年を下回りました（総務省、日本経済新聞 2026年12月8日）。
        </P>
        <P>
          一方で、使うところには使っています。7〜9月の国内旅行の消費額は8兆4,354億円で過去最高でした。ただし、延べ旅行者数は前年より0.5%少なく、人数は増えていません。1回あたりに使う金額が増えているのです（観光庁）。家計調査でも、10月の外食（一般外食）の支出は1万6,860円で、前年より1割多くなりました（10月は土曜日が前年より1日多い影響もあります）。
        </P>
        <Voice label="読者の声" who="冷凍食品メーカーの営業担当の方">
          担当するスーパーの売場を見ていても、今年はなかなか厳しい状況です。値上げで売上金額は維持できても、販売数量は前年を下回るケースがあります。昨年は米の高騰で冷凍チャーハンなどに代替需要がありましたが、今年はその反動も出ています。ただ、冷凍食品の需要がなくなったわけではなく、カテゴリーや価格帯によって売れ行きに大きな差が出ている印象です。
        </Voice>
        <P>
          家計調査でも、10月の冷凍調理食品の支出は991円で、前年（1,020円）を下回りました。安さで選ばれるものと、使う理由があって選ばれるものとに、はっきり分かれてきています。
        </P>
        <View>
          <p>
            お金を持っていないわけではありません。旅行にも外食にも出掛けているし、推し活にも使う。消費を呼び起こすには、これまで以上の工夫が求められそうです。ただの食事ではなく、「ご褒美」というキーワードが効くのではないかと思います。
          </p>
          <p className="mt-3">これは「無駄遣い、贅沢」ではなく、「頑張ったあなたへのご褒美ですよ」と言いかえてみてあげてはいかがでしょうか？（笑）</p>
        </View>

        <H3>手の届く「ご褒美」の例</H3>
        <P>
          12月5日に滋賀県で初めての2店を出した万代は、デパ地下スタイルの「対面サラダコーナー」を入れました。華やかで少しぜい沢なメニューを、100gあたり300円以下（税別）中心でそろえています。精肉の一部は量り売りにして、家族の人数に合わせた「ちょうどいい量」を買えるようにしました（流通ニュース）。地元のスーパーの担当者さんも、この売場へは注目されていたようです。
        </P>
        <Card title="食レポ：フジ「一番だし薫る！三元豚のロースかつ重」">
          <p className="text-xs leading-relaxed text-slate-500">
            「おいしいもの総選挙2026」（くふうカンパニー主催）で、エントリー436商品の中から最高グランプリ。537円。
          </p>
          <div className="mt-3 sm:flex sm:gap-4">
            <img src="/images/tsushin/2026-12/katsuju.jpg" alt="フジのロースかつ重" className="mb-3 h-auto w-full rounded-lg object-contain sm:mb-0 sm:w-52 sm:shrink-0 sm:self-start" />
            <div className="text-[15px] leading-[1.9] text-slate-700">
              <p>
                雑味の少ない上品なダシ感で、素材の風味が活きています。玉ねぎの甘味や豚肉の旨味、揚げた衣の風味をバランス良く感じられます。調味料の味ではなく、具材の味。鮮度の高いインストア惣菜でしか挑戦できない商品設計です。
              </p>
              <p className="mt-3">
                インパクトを求める人には賛否両論あるかもしれませんが、惣菜を家庭で食べると味が濃く感じる人には嬉しいと思います。例えば「カツ丼の具」として米抜きで販売されるようなものがあるとすれば、こういう味が良いのだと思います。
              </p>
              <p className="mt-3">
                関係者の方にうかがうと、だしにはずっとこだわってきたこと、今回一番だしを使うにあたって、思い切って醤油感や甘味を抑えたことを教えてくださいました。リニューアル後の販売はたいへん好調ですが、すでに次のリニューアルを見据えて開発を進めているそうです。
              </p>
            </div>
          </div>
        </Card>
        <P>どちらも、高いものではありません。手の届く値段で、確かなおいしさを出している。今の「ご褒美」は、そういうものなのかもしれません。</P>
      </section>

      <Part>減税ウォッチ</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">4月、店頭の値段は下がるのか</h2>
        <P>
          2027年4月から2年間、食品の消費税率は8%から1%に下がります。その前に、メーカーの値上げが集中していると聞いています。帝国データバンクの調査では、2027年1〜3月に値上げが予定されている飲食料品は3,674品目で、前年同期の約2.5倍です。
        </P>
        <P>
          政府は「税率引き下げ分は価格に反映される」として、価格の動向を注視するとしています。消費者の目も厳しく、「便乗値上げ」「駆け込み値上げ」という言葉が早くも報道に並んでいます。日本経済新聞が経済学者50人に聞いた調査でも、「減税分だけ価格が下がる」と思わないという答えが68%にのぼりました（2026年12月9日）。
        </P>
        <View>
          <p>
            値段を決めるのはメーカーで、買うか買わないかを決めるのがバイヤーです。今は小売が値上げを断れる状況ではありません。一方で、4月に店頭価格を上げれば、減税分を店が取ったように見えてしまいます。1〜3月の値上げ分を、小売がどのタイミングで自社の売価政策に反映させるのかは悩みどころになるかもしれません。
          </p>
        </View>
        <P>小売の売価政策はどうなっていくのか、継続的にヒアリングしてみたいと思います。</P>
      </section>

      <Part>読者のみなさんへ</Part>
      <section>
        <P>
          4月の売価をどうするか、皆さんの会社ではもう話が出ていますか？ よろしければ、このメールへの返信で教えてください。次号以降の記事づくりの参考にさせていただければたいへんありがたいです。
        </P>
      </section>
      <Part>定点観測</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          毎号、同じ数字を並べます。上がったものを赤、下がったものを緑で表示しています（庫腹占有率と達成率はポイント差）。統計ごとに公表の時期が違うため、「月」は項目ごとに異なります。輸入は通関時の単価、国産の牛豚は枝肉価格（税込）、国産の鶏は卸値（税別）です。今号から、読者の方のご要望で「鶏卵」（東京の卸売価格・Mサイズ）を加えました。
        </p>
        <TeitenTable rows={teiten} />

        <h3 className="mt-10 mb-2 font-bold text-[#0B2046]">輸入停止・解除の動き</h3>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ 輸入停止・解除の一覧（11月4日〜12月9日、停止 {teishiCount('停止')}件・解除 {teishiCount('解除')}件）
          </summary>
          <p className="mt-3 mb-4 text-xs leading-relaxed text-slate-500">
            農林水産省 動物検疫所の通知（2026年11月4日〜12月9日）から。日付は通知の日です。停止 {teishiCount('停止')}件・解除 {teishiCount('解除')}件。「家きん肉等」は、鶏・あひる・七面鳥など家きんの肉やその製品のことです。12月9日には、日本とEUが鳥インフルエンザ発生時の地域主義（発生した地域だけを止める扱い）を互いに認めることで合意し、EU8か国の停止がまとめて解除されました。
          </p>
          <TeishiTable rows={teishi} />
        </details>
      </section>

      <Part>新店・改装オープン（全国）</Part>
      <section>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ 今月の新店オープン（全国のスーパー・ディスカウントストア、{shinten.length}店）
          </summary>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            2026年10月16日〜2027年2月16日に開店した店・開店予定の店です。日付はグランドオープンの日です。AJSM.jpとジオメディアンの一覧を突き合わせ、日付が違う店は各社の発表で確かめました。開店日は変わることがあります。
          </p>
          <ShintenList kubun="オープンしました" />
          <ShintenList kubun="オープン予定" />
        </details>
      </section>

    </>
  );
}
