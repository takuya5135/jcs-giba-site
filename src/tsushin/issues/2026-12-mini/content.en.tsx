// ギバ通信 ミニ便（2026年12月2日）本文・英語
import TeitenTable from '@/components/tsushin/TeitenTable';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  'MAFF poultry market reports and daily meat wholesale market survey (Tokyo); Ministry of Finance trade statistics',
  'Japan Association of Refrigerated Warehouses, storage occupancy and inventory by product in 12 major cities',
  'IMF primary commodity prices and exchange rates (Federal Reserve Bank of St. Louis, FRED)',
  'Japan Supermarkets Association et al., supermarket sales survey; Ministry of Internal Affairs and Communications, Family Income and Expenditure Survey',
  'Immigration Services Agency of Japan, Specified Skilled Worker acceptance status',
];

export default function Content() {
  return (
    <>
      <Part>FROM HATA</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="Takuya Hata" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>
            A senior colleague in the industry took me to a restaurant that specializes in mushrooms. The course started with mushroom sashimi and ended with a hot pot made only of mushrooms. I was surprised that mushrooms alone could give so much savory depth. The sake mixed with mushroom broth was wonderful too. The next morning I felt even better than usual, and it struck me how good mushrooms are for the body.
          </P>
          <figure className="my-6 max-w-[320px]">
            <img src="/images/tsushin/2026-12-mini/kinoko.jpg" alt="A hot pot made only of mushrooms" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">A hot pot made only of mushrooms</figcaption>
          </figure>
          <P>
            Speaking of hot pots, I often hear this year that hot-pot vegetables such as napa cabbage are expensive, and that other hot-pot products have stopped selling too. Pork seems to be in surplus, and prices have become quite reasonable.
          </P>
          <P>
            However carefully a company plans its purchasing, it can still be dragged into trouble by something completely unrelated and unexpected. I keep feeling how difficult the distribution business is.
          </P>
          <P>Perhaps cold storage capacity is also a factor: we seem to be getting a few more requests for help with excess inventory.</P>
        </div>
      </section>

      <Part>KEY FIGURES</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          The same figures in every issue. Rises are shown in red and falls in green (storage occupancy and fill rates change in percentage points). Each statistic is published on a different schedule, so the “month” differs by item. Imports are unit prices at customs clearance; Japanese beef and pork are carcass prices (incl. tax); Japanese chicken is wholesale (excl. tax). New this issue: the yuan and baht against the dollar, household spending on eating out, and how full the Specified Skilled Worker (i) caps are (workers in Japan as a share of each sector’s cap, published every six months). Logistics warehousing starts accepting workers in spring 2027.
        </p>
        <TeitenTable rows={teiten} lang="en" />
      </section>
    </>
  );
}
