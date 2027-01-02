// ギバ通信 ミニ便（2027年1月4日）本文（en）
import TeitenTable from '@/components/tsushin/TeitenTable';
import ZoomImage from '@/components/tsushin/ZoomImage';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  'MAFF poultry market reports and wholesale meat market survey (Tokyo); Ministry of Finance trade statistics',
  'Japan Association of Refrigerated Warehouses: occupancy and inventory in 12 major cities',
  'IMF primary commodity prices; exchange rates (FRED, Federal Reserve Bank of St. Louis; December is a preliminary figure converted from ECB reference rates)',
  'Supermarket sales statistics (Japan Supermarket Association and others); MIC Family Income and Expenditure Survey',
  'Immigration Services Agency: acceptance of Specified Skilled Workers',
];

export default function Content() {
  return (
    <>
      <Part>Hata’s notes</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="Takuya Hata" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>With warm wishes for the new year.</P>
          <P>For my first note of the year, I’d like to share where our company name comes from — something I am often asked about.</P>
          <P>“JCS” comes from a lesson I learned in a training session when I was a store supervisor at a convenience store chain: in business, and in moving people, three things matter most — passion (Jōnetsu), intelligence (Chisei) and sincerity (Seii). It is a principle I have kept close ever since I left that job.</P>
          <P>“Giba” is our vision. It comes from the English word “GIVER.” It reflects the idea that business should be about giving to each other rather than taking from each other, and about bringing out each other’s strengths to create new value.</P>
          <P>Starting a business on my own, I wanted a firm core for how I act and think, so I put these two ideas into the company name.</P>
          <P>Last year, at the age of 50, I started this company. I am grateful every day for the relationships I have built so far and for the new ones still to come, and this year I want to give back to everyone who has helped me along the way.</P>
          <P>I look forward to working with you again this year.</P>
          <div className="my-6 grid max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-[1fr_1.4fr] sm:items-start">
            <figure>
              <img src="/images/tsushin/2027-01-mini/logo.jpg" alt="The JCS Giba logo" className="h-auto w-full rounded-xl border border-slate-100" />
              <figcaption className="mt-2 text-xs text-slate-500">The JCS Giba logo</figcaption>
            </figure>
            <figure>
              <ZoomImage src="/images/tsushin/2027-01-mini/nenga-s.jpg" full="/images/tsushin/2027-01-mini/nenga.jpg" alt="Our 2027 New Year card" closeLabel="Close" />
            </figure>
          </div>
        </div>
      </section>

      <Part>Key figures</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">We list the same figures every issue. Increases are shown in red and decreases in green (occupancy and fill rates show the change in percentage points). Because each statistic is released on a different schedule, the month differs by item. Imports are customs unit values; Japanese beef and pork are carcass prices (tax included); Japanese chicken is the wholesale price (before tax).</p>
        <TeitenTable rows={teiten} lang="en" />
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">The labor fill rate is the number of Specified Skilled Worker (i) residents divided by the current cap (50,000 for food service; 133,500 for food & beverage manufacturing), updated every six months. Tests for logistics warehousing only began in October 2026, so we will add it once resident numbers are published.</p>
      </section>
    </>
  );
}
