// ギバ通信 創刊号（2026年12月）本文・英語版
import TeitenTable from '@/components/tsushin/TeitenTable';
import TeishiTable, { TeishiRow } from '@/components/tsushin/TeishiTable';
import { Card, H3, P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';
import teishiData from './teishi.en.json';
import shintenData from './shinten.json';

const teiten = teitenData as TeitenRow[];
const teishi = teishiData as TeishiRow[];
type Shinten = { 日付: string; 区分: string; 都道府県: string; 店名: string };
const shinten = shintenData as Shinten[];
const teishiCount = (k: string) => teishi.filter((r) => r.区分 === k).length;

export const sources = [
  'Japan Association of Refrigerated Warehouses (12 major cities), Bank of Japan Services Producer Price Index',
  'JLL survey of leased cold storage (LOGISTICS TODAY, Dec 7, 2026); Agriculture & Livestock Industries Corporation (ALIC)',
  'Ministry of Internal Affairs and Communications Family Income and Expenditure Survey; Japan Tourism Agency; Nikkei (Dec 8 and 9, 2026)',
  'Teikoku Databank survey of price revisions by 195 major food companies',
  'MAFF poultry market reports and daily meat wholesale market survey (Tokyo); Ministry of Finance Trade Statistics; ALIC egg wholesale prices',
  'IMF primary commodity prices and exchange rates (FRED, Federal Reserve Bank of St. Louis; December is the Dec 1–11 average converted from European Central Bank reference rates); Supermarket Sales Statistics (3 associations); Immigration Services Agency of Japan',
  'MAFF Animal Quarantine Service notices (import suspensions and lifts)',
  'AJSM.jp opening calendar; Geomedian national supermarket and discount store map; company announcements',
];

const B = ({ children }: { children: React.ReactNode }) => <b className="text-[#0B2046]">{children}</b>;
// 商談で聞いた話・読者の声（社名は伏せる）
const Voice = ({ label = 'Heard in the industry', who, children }: { label?: string; who: string; children: React.ReactNode }) => (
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
    <p className="text-xs font-bold tracking-wider text-[#0B2046]">Hata’s view</p>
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
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const md = (d: string) => (d.length === 10 ? `${MON[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}` : MON[Number(d.slice(5, 7)) - 1]);

function ShintenList({ kubun, label }: { kubun: string; label: string }) {
  const rows = shinten.filter((r) => r.区分 === kubun);
  return (
    <>
      <p className="mt-6 mb-2 text-sm font-bold text-[#0B2046]">
        {label} <span className="ml-1 text-xs font-normal text-slate-500">{rows.length} stores</span>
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
      <Part>FROM HATA</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>
            I recently qualified as a HACCP Coordinator. The training was two days of case studies and group work: listing the hazards one by one, then debating as a team where each should be controlled. Working through it by hand, I realized how much of my thinking and remembering I usually outsource to AI.
          </P>
          <P>
            On the day of the Microsoft outage, one customer told me, “What hurts most right now is not having Copilot.” AI is a powerful tool, but abilities we stop using fade away. The more we rely on it, the more convenient life gets, and the more our own skills decline. Those two days made me feel the dilemma of dependence.
          </P>
          <figure className="my-6 max-w-[360px]">
            <img src="/images/tsushin/2026-12/haccp-card.jpg" alt="HACCP Coordinator card and certificate" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">HACCP Coordinator card and certificate</figcaption>
          </figure>
        </div>
      </section>

      <Part>THIS MONTH’S STORY</Part>
      <article>
        <h2 className="text-2xl font-bold leading-snug text-[#0B2046] sm:text-[28px]">When warehouses run short, reliable numbers win</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          In the November issue I asked whether warehouses might set the ceiling on market prices. The cold storage story has not stopped since. This time I look at why the shortage persists, and how it is changing the rules of trade.
        </p>

        <H3>After chicken, the same is happening with pork</H3>
        <P>
          Japan’s pork stocks (estimated, including domestic) stood at 238,167 tonnes at the end of September, the highest ever for that month. Importers replaced Spanish pork, halted by African swine fever, with Brazilian and other supply, and too much came in. Pork still waiting for customs clearance was 12,376 tonnes, 17% more than a year earlier (ALIC; Nikkei, November 2026).
        </P>
        <P>What happens when there is nowhere to put it? Here is what we hear from the field.</P>
        <Voice who="Monthly report of a major trading company (December)">
          Because public cold stores are full, some sellers are discounting easy-to-move imported chicken on ex-warehouse terms. For pork, companies can’t find warehouse space and are increasingly paying demurrage to shipping lines.
        </Voice>
        <Voice who="Monthly report of a major trading company (offal)">
          Late vessels plus customs delays caused by full cold stores mean stock with short remaining shelf life is piling up, while product with long shelf life is in short supply.
        </Voice>
        <div className="my-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[13.5px] leading-[1.85] text-slate-600">
          <b className="text-[#0B2046]">What is demurrage?</b>
           A costly late fee charged when a container has already arrived at port but cannot be collected from the container yard on time, because no warehouse space or container truck can be secured.
        </div>
        <P>
          The cost of holding stock is being paid in discounts and late fees. A small slip in timing turns straight into a loss. That is what a warehouse shortage means.
        </P>

        <div className="my-6 grid gap-3 sm:grid-cols-3">
          <Num label="Cold storage occupancy (Oct, 12 major cities)" value="94.9%" note="93.6% a year earlier. Higher than usual in the autumn intake season" />
          <Num label="Cold storage rents (Jul–Sep, year on year)" value="+6.4%" note="About 1% for ambient warehouses. Accelerating from +2.4% (Jan–Mar) and +3.9% (Apr–Jun) (Bank of Japan)" />
          <Num label="Large Tokyo cold stores over 40 years old" value="46.5%" note="By floor area, 47 buildings (JLL)" />
        </div>

        <H3>Why aren’t there more warehouses?</H3>
        <P>
          Old cold stores are cheap because they were built about 40 years ago and are fully depreciated. They are now due for rebuilding, but construction costs are in another world from back then. Under today’s storage fee structure the investment can’t be recovered, so existing warehouse operators often hold back from building new ones.
        </P>
        <P>
          Real estate developers have stepped into the gap. According to JLL, leased cold storage owned by developers and investors totaled 256,000 tsubo (about 846,000 m²) in July–September 2026 and is expected to roughly double by the end of 2028. Only the leased type is doubling, though, and tenants will pay rents high enough for the developers to recover their investment.
        </P>
        <P>
          Cheap, fully depreciated warehouses are aging out and being replaced by new ones built at today’s costs. The base level of storage costs itself is rising, so unlike a temporary price hike, it won’t go back. The warehouse shortage is shifting from a problem of capacity to a problem of cost.
        </P>

        <H3>Whoever holds the bottleneck sets the rules</H3>
        <View>
          <p>
            Because of cold storage costs and space, manufacturers and trading companies have no choice but to shorten how long they hold stock. Cold stores, too, would rather see faster turnover and steady handling fees than goods sitting idle. Distribution will increasingly be held to strict, precise commitments on numbers: quantities and timing.
          </p>
          <p className="mt-3">
            Conversely, those willing to take on that risk by committing to quantities and timing may win better delivered prices. However much suppliers want large orders, the risk that swings in numbers and timing pose to them is growing, so deals that are vague on these points may start to be avoided.
          </p>
        </View>
        <P>
          Even for large orders, suppliers may no longer jump at deals where quantities and timing can’t be read. We are entering an era in which reliable numbers count for more than sheer volume. Improving the accuracy of demand forecasts and order plans through digital transformation and AI will be expected of everyone, from manufacturers to wholesalers and retailers.
        </P>
      </article>

      <Part>WHAT’S SELLING NOW</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">Tight wallets, but open for a “treat”</h2>
        <P>
          Take-home pay is rising. In October, disposable income for working households of two or more people was ¥494,304, about 20% higher than in the mid-2010s. Yet the share spent (the average propensity to consume) is around 60%, well below the 70%-plus seen from the 2000s to around 2017. Real consumption spending has fallen year on year for 11 straight months (Ministry of Internal Affairs and Communications; Nikkei, Dec 8, 2026).
        </P>
        <P>
          On the other hand, people do spend where they choose to. Domestic travel spending in July–September hit a record ¥8.4354 trillion. Total trips, however, were 0.5% lower than a year earlier: not more travelers, but more spent per trip (Japan Tourism Agency). The household survey also shows October spending on eating out at ¥16,860, about 10% higher than a year earlier (October also had one more Saturday than last year).
        </P>
        <Voice label="A reader’s voice" who="Sales representative, frozen food manufacturer">
          Looking at the supermarkets I cover, this year has been tough. Price increases can keep sales value flat, but in some cases volumes are below last year. Last year, high rice prices created substitute demand for frozen fried rice and the like; this year we are seeing the payback. Demand for frozen food hasn’t disappeared, though. My impression is that sales vary widely by category and price range.
        </Voice>
        <P>
          The household survey shows October spending on frozen prepared foods at ¥991, below last year’s ¥1,020. Products chosen for being cheap and products chosen because there is a reason to spend are clearly splitting apart.
        </P>
        <View>
          <p>
            It’s not that people have no money. They travel, eat out, and spend on their favorite idols and artists. Drawing out spending will take more ingenuity than before. Not just a meal, but a “treat”: I think that keyword could work.
          </p>
          <p className="mt-3">Instead of “wasteful” or “extravagant,” how about rephrasing it as “a reward for all your hard work”? (smile)</p>
        </View>

        <H3>Examples of an affordable “treat”</H3>
        <P>
          Mandai, which opened its first two stores in Shiga Prefecture on December 5, added a department-store-basement-style “face-to-face salad counter.” The dishes are colorful and a little luxurious, but mostly ¥300 or less per 100 g (before tax). Some fresh meat is sold by weight, so customers can buy “just the right amount” for their household (Ryutsu News). Buyers at local supermarkets seem to have taken note of it, too.
        </P>
        <Card title="Tasting notes: Fuji’s “Ichiban-dashi pork loin katsu-ju”">
          <p className="text-xs leading-relaxed text-slate-500">
            Top grand prize among 436 entries in the “Oishii Mono Sosenkyo 2026” (organized by Kufu Company). ¥537.
          </p>
          <div className="mt-3 sm:flex sm:gap-4">
            <img src="/images/tsushin/2026-12/katsuju.jpg" alt="Fuji’s pork loin katsu-ju" className="mb-3 h-auto w-full rounded-lg object-contain sm:mb-0 sm:w-52 sm:shrink-0 sm:self-start" />
            <div className="text-[15px] leading-[1.9] text-slate-700">
              <p>
                A refined, clean dashi lets the ingredients speak. The sweetness of the onion, the savoriness of the pork and the aroma of the fried coating are well balanced. You taste the ingredients, not the seasoning. It is a product design only fresh, in-store deli food could attempt.
              </p>
              <p className="mt-3">
                Those who want a punchy flavor may be divided, but people who find store-bought deli food too strong at home will welcome it. If someone sold “katsudon topping” without the rice, I think this is the flavor it should have.
              </p>
              <p className="mt-3">
                Someone involved told me they have always been particular about dashi, and that in switching to first-extraction dashi they boldly toned down the soy sauce and sweetness. Sales since the renewal have been very strong, yet they are already developing the next renewal.
              </p>
            </div>
          </div>
        </Card>
        <P>Neither is expensive. Both deliver real flavor at an affordable price. Perhaps that is what a “treat” means today.</P>
      </section>

      <Part>TAX CUT WATCH</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">Will shelf prices fall in April?</h2>
        <P>
          For two years from April 2027, Japan’s consumption tax on food falls from 8% to 1%. Price increases are bunching up before then. According to Teikoku Databank, 3,674 food and beverage items are scheduled for price increases in January–March 2027, about 2.5 times as many as a year earlier.
        </P>
        <P>
          The government says the tax cut will be reflected in prices and that it will watch price trends. Consumers are watching too, and phrases like “opportunistic” and “last-minute” price hikes are already in the news. In a Nikkei survey of 50 economists, 68% did not expect prices to fall by the full amount of the tax cut (Dec 9, 2026).
        </P>
        <View>
          <p>
            Manufacturers set prices; buyers decide whether to buy. Retailers today are in no position to refuse price increases. Yet raising shelf prices in April would look as if stores were pocketing the tax cut. When to pass the January–March increases into their own pricing may become a real headache for retailers.
          </p>
        </View>
        <P>I plan to keep asking retailers how their pricing policies develop.</P>
      </section>

      <Part>TO OUR READERS</Part>
      <section>
        <P>
          Has your company started discussing what to do with April prices? If you don’t mind, please let me know by replying to this email. It would be a great help in writing future issues.
        </P>
      </section>
      <Part>KEY FIGURES</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          The same figures in every issue. Increases are shown in red, decreases in green (occupancy and fill rates in percentage points). Release dates differ by statistic, so the month varies by item. Imports are customs unit values; Japanese beef and pork are carcass prices (tax included); Japanese chicken is the wholesale price (before tax). At a reader’s request, this issue adds eggs (Tokyo wholesale price, size M).
        </p>
        <TeitenTable rows={teiten} lang="en" />

        <h3 className="mt-10 mb-2 font-bold text-[#0B2046]">Import suspensions and lifts</h3>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ Import suspensions and lifts (Nov 4–Dec 9: {teishiCount('停止')} suspensions, {teishiCount('解除')} lifts)
          </summary>
          <p className="mt-3 mb-4 text-xs leading-relaxed text-slate-500">
            From MAFF Animal Quarantine Service notices (Nov 4–Dec 9, 2026). Dates are notice dates. {teishiCount('停止')} suspensions, {teishiCount('解除')} lifts. “Poultry meat, etc.” means meat and products of chickens, ducks, turkeys and other poultry. On December 9, Japan and the EU agreed to mutually recognize regionalization for avian influenza (halting only affected areas), and suspensions for eight EU countries were lifted together.
          </p>
          <TeishiTable rows={teishi} lang="en" />
        </details>
      </section>

      <Part>NEW AND RENOVATED STORES (JAPAN)</Part>
      <section>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ New store openings (supermarkets and discount stores in Japan, {shinten.length} stores)
          </summary>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Stores opened or scheduled to open between October 16, 2026 and February 16, 2027. Dates are grand-opening dates. We cross-checked the AJSM.jp and Geomedian lists and confirmed differing dates against company announcements. Opening dates may change. Store names and prefectures are left in Japanese.
          </p>
          <ShintenList kubun="オープンしました" label="Opened" />
          <ShintenList kubun="オープン予定" label="Scheduled" />
        </details>
      </section>

    </>
  );
}
