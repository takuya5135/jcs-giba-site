'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { TeitenRow, teitenChange, signed, ym, ymEn } from '@/tsushin/calc';
import { Lang } from '@/tsushin/i18n';

// 中国語表示用の訳（項目名・分類・単位）
const ZH: Record<string, string> = {
  '為替・物流・飼料': '汇率・物流・饲料',
  '円/ドル': '日元/美元',
  '冷蔵倉庫の庫腹占有率': '冷库库容占用率',
  '輸入の海上運賃（指数）': '进口海运费（指数）',
  'とうもろこし（国際価格）': '玉米（国际价格）',
  '大豆ミール（国際価格）': '豆粕（国际价格）',
  鶏肉: '鸡肉',
  '輸入：ブラジル産': '进口：巴西产',
  '輸入：タイ産': '进口：泰国产',
  '国産：もも（卸・東京）': '日本产：鸡腿肉（批发・东京）',
  '国産：むね（卸・東京）': '日本产：鸡胸肉（批发・东京）',
  鶏肉調製品: '鸡肉调制品',
  鶏卵: '鸡蛋',
  '国産：卸売価格（東京・M）': '日本产：批发价（东京・M号）',
  '輸入：タイ産（単価）': '进口：泰国产（单价）',
  '輸入：タイ産（数量）': '进口：泰国产（数量）',
  '輸入：中国産（単価）': '进口：中国产（单价）',
  '輸入：中国産（数量）': '进口：中国产（数量）',
  牛肉: '牛肉',
  '輸入：豪州産・冷凍': '进口：澳大利亚产・冷冻',
  '輸入：米国産・冷蔵': '进口：美国产・冷藏',
  '国産：和牛去勢A4（枝肉・東京）': '日本产：和牛阉牛A4（胴体・东京）',
  '国産：乳・交雑去勢B3・B2（枝肉・東京）': '日本产：乳用・杂交阉牛B3・B2（胴体・东京）',
  豚肉: '猪肉',
  '輸入：デンマーク産・冷凍': '进口：丹麦产・冷冻',
  '国産：枝肉 上（東京）': '日本产：胴体 上等（东京）',
  '消費（川下）': '消费（下游）',
  'スーパー：惣菜（既存店売上）': '超市：熟食（既有门店销售额）',
  '家計：調理食品（1世帯の月支出）': '家庭：调理食品（每户月支出）',
  '家計：冷凍調理食品（1世帯の月支出）': '家庭：冷冻调理食品（每户月支出）',
  '人民元/ドル': '人民币/美元',
  '国内のトラック運賃（指数）': '日本国内卡车运费（指数）',
  '日本食肉輸出入協会の輸入見通し。統計の範囲が貿易統計と少し異なる': '日本食肉进出口协会的进口预测，统计范围与贸易统计略有不同',
  '輸入：タイ産（CIF・ドル換算）': '进口：泰国产（CIF・美元换算）',
  '輸入：ブラジル産（単価）': '进口：巴西产（单价）',
  '輸入：ブラジル産（CIF・ドル換算）': '进口：巴西产（CIF・美元换算）',
  '輸入：ブラジル産（数量）': '进口：巴西产（数量）',
  '輸入：中国産（CIF・ドル換算）': '进口：中国产（CIF・美元换算）',
  'ドル/kg': '美元/kg',
  'ドル/トン': '美元/吨',
  'タイバーツ/ドル': '泰铢/美元',
  '家計：外食（一般外食、1世帯の月支出）': '家庭：外出就餐（一般外食，每户月支出）',
  '人手（特定技能1号の受け入れ達成率）': '人手（特定技能1号接收上限达成率）',
  外食業: '餐饮业',
  飲食料品製造業: '食品饮料制造业',
  物流倉庫: '物流仓储',
  元: '元',
  バーツ: '泰铢',
  '%': '%',
  '前年比%': '同比%',
  円: '日元',
  '円/トン': '日元/吨',
  '円/kg': '日元/kg',
  トン: '吨',
  '2020年=100': '2020年=100',
};
const EN: Record<string, string> = {
  '為替・物流・飼料': 'FX, logistics & feed',
  '円/ドル': 'JPY per USD',
  '冷蔵倉庫の庫腹占有率': 'Cold storage occupancy',
  '輸入の海上運賃（指数）': 'Import ocean freight (index)',
  'とうもろこし（国際価格）': 'Corn (world price)',
  '大豆ミール（国際価格）': 'Soybean meal (world price)',
  鶏肉: 'Chicken',
  '輸入：ブラジル産': 'Import: Brazil',
  '輸入：タイ産': 'Import: Thailand',
  '国産：もも（卸・東京）': 'Japan: thigh (wholesale, Tokyo)',
  '国産：むね（卸・東京）': 'Japan: breast (wholesale, Tokyo)',
  鶏肉調製品: 'Processed chicken',
  鶏卵: 'Eggs',
  '国産：卸売価格（東京・M）': 'Japan: wholesale (Tokyo, size M)',
  '輸入：タイ産（単価）': 'Import: Thailand (unit price)',
  '輸入：タイ産（数量）': 'Import: Thailand (volume)',
  '輸入：中国産（単価）': 'Import: China (unit price)',
  '輸入：中国産（数量）': 'Import: China (volume)',
  牛肉: 'Beef',
  '輸入：豪州産・冷凍': 'Import: Australia, frozen',
  '輸入：米国産・冷蔵': 'Import: USA, chilled',
  '国産：和牛去勢A4（枝肉・東京）': 'Japan: Wagyu steer A4 (carcass, Tokyo)',
  '国産：乳・交雑去勢B3・B2（枝肉・東京）': 'Japan: dairy/cross steer B3/B2 (carcass, Tokyo)',
  豚肉: 'Pork',
  '輸入：デンマーク産・冷凍': 'Import: Denmark, frozen',
  '国産：枝肉 上（東京）': 'Japan: carcass, upper grade (Tokyo)',
  '消費（川下）': 'Consumption (downstream)',
  'スーパー：惣菜（既存店売上）': 'Supermarkets: deli (same-store sales)',
  '家計：調理食品（1世帯の月支出）': 'Households: prepared foods (monthly spend)',
  '家計：冷凍調理食品（1世帯の月支出）': 'Households: frozen prepared foods (monthly spend)',
  '人民元/ドル': 'CNY per USD',
  '国内のトラック運賃（指数）': 'Domestic trucking rates (index)',
  '日本食肉輸出入協会の輸入見通し。統計の範囲が貿易統計と少し異なる': 'Import outlook by the Japan Meat Traders Association; its coverage differs slightly from trade statistics',
  '輸入：タイ産（CIF・ドル換算）': 'Import: Thailand (CIF, in USD)',
  '輸入：ブラジル産（単価）': 'Import: Brazil (unit price)',
  '輸入：ブラジル産（CIF・ドル換算）': 'Import: Brazil (CIF, in USD)',
  '輸入：ブラジル産（数量）': 'Import: Brazil (volume)',
  '輸入：中国産（CIF・ドル換算）': 'Import: China (CIF, in USD)',
  'ドル/kg': 'USD/kg',
  'ドル/トン': 'USD/t',
  'タイバーツ/ドル': 'THB per USD',
  '家計：外食（一般外食、1世帯の月支出）': 'Households: eating out (monthly spend)',
  '人手（特定技能1号の受け入れ達成率）': 'Labor (Specified Skilled Worker (i): share of cap filled)',
  外食業: 'Food service',
  飲食料品製造業: 'Food & beverage manufacturing',
  物流倉庫: 'Logistics warehousing',
  元: 'CNY',
  バーツ: 'THB',
  '%': '%',
  '前年比%': 'YoY %',
  円: 'JPY',
  '円/トン': 'JPY/t',
  '円/kg': 'JPY/kg',
  トン: 't',
  '2020年=100': '2020=100',
};
const HINT = {
  ja: '項目をタップすると、2023年からの推移が開きます。',
  zh: '点击项目，可展开2023年以来的走势图。',
  en: 'Tap an item to see its trend since 2023.',
};
const MONTH = {
  ja: ['1月', '', '3月', '', '5月', '', '7月', '', '9月', '', '11月', ''],
  zh: ['1月', '', '3月', '', '5月', '', '7月', '', '9月', '', '11月', ''],
  en: ['Jan', '', 'Mar', '', 'May', '', 'Jul', '', 'Sep', '', 'Nov', ''],
};
const YEAR_COLOR: Record<string, string> = { '2023': '#C9D1DE', '2024': '#9AA8BF', '2025': '#4E6A95', '2026': '#F09A26', '2027': '#C8661A' };

// 年ごとに1本の線（横軸は1〜12月）。今年はオレンジで太く、過去の年は薄く
function TrendChart(props: { series: [string, number][]; outlook?: [string, number][]; lang: Lang; prelim?: boolean }) {
  // 実際の表示幅に合わせて描く（スマホでも文字が小さくならないように）
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return <div ref={ref} className="w-full">{w > 0 && <TrendSvg {...props} W={w} />}</div>;
}

function TrendSvg({ series, outlook = [], lang, W, prelim = false }: { series: [string, number][]; outlook?: [string, number][]; lang: Lang; W: number; prelim?: boolean }) {
  const years = Array.from(new Set(series.map((s) => s[0].slice(0, 4))));
  const vals = [...series.map((s) => s[1]), ...outlook.map((s) => s[1])];
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
  const H = W < 480 ? 170 : 210, L = 44, R = 44, T = 10, B = 24;
  const x = (m: number) => L + ((m - 1) / 11) * (W - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  // 値の幅に応じて小数の桁を変える（人民元/ドルのように幅が小さい項目は2桁）
  const span = hi - lo;
  const dg = Math.abs(hi) >= 1000 ? 0 : span < 2 ? 2 : 1;
  const fmt = (v: number) => v.toLocaleString('ja-JP', { minimumFractionDigits: dg === 2 ? 2 : 0, maximumFractionDigits: dg });
  const ticks = [lo + pad, (lo + hi) / 2, hi - pad];
  const last = years[years.length - 1];
  // 右端の年ラベルが重ならないように、上から順に12px以上あける
  const ends = years
    .map((yr) => { const p = series.filter((s) => s[0].startsWith(yr)); const e = p[p.length - 1]; return { yr, y: y(e[1]), x: x(Number(e[0].slice(5, 7))) }; })
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 12) ends[i].y = ends[i - 1].y + 12;
  const labelY = Object.fromEntries(ends.map((e) => [e.yr, e.y]));
  // カーソル（指）の位置にいちばん近い月の値を、年ごとに表示する
  const [hm, setHm] = useState<number | null>(null);
  const touched = useRef(0); // スマホで指を離したあとに来る「マウスが外れた」合図では消さない
  const pick = (clientX: number, el: SVGSVGElement) => {
    const r = el.getBoundingClientRect();
    const px = clientX - r.left;
    const m = Math.round(((px - L) / (W - L - R)) * 11) + 1;
    setHm(Math.min(12, Math.max(1, m)));
  };
  // 見込み（今年の残りの月）：最後の実績から点線でつなぐ
  const lastPt = series[series.length - 1];
  const ol = outlook.filter((s) => s[0] > lastPt[0] && s[0].startsWith(last));
  const olAt = (m: number) => ol.find((s) => s[0] === `${last}-${String(m).padStart(2, '0')}`)?.[1];
  const OL_LABEL = prelim ? (lang === 'en' ? 'Prelim.' : lang === 'zh' ? '速报' : '速報') : lang === 'en' ? 'Outlook' : lang === 'zh' ? '预测' : '見込み';
  const at = (yr: string, m: number) => series.find((s) => s[0] === `${yr}-${String(m).padStart(2, '0')}`)?.[1];
  const hv = hm ? years.map((yr) => ({ yr, v: at(yr, hm) })).filter((d) => d.v != null).reverse() : [];
  const MON_FULL = lang === 'en' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : Array.from({ length: 12 }, (_, i) => `${i + 1}月`);
  const hol = hm ? olAt(hm) : undefined;
  const tipW = 112, tipH = 18 + (hv.length + (hol != null ? 1 : 0)) * 16;
  const tipX = hm ? (x(hm) + 10 + tipW > W - 4 ? x(hm) - 10 - tipW : x(hm) + 10) : 0;
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      style={{ touchAction: 'pan-y' }}
      onMouseMove={(e) => { if (Date.now() - touched.current > 800) pick(e.clientX, e.currentTarget); }}
      onMouseLeave={() => { if (Date.now() - touched.current > 800) setHm(null); }}
      onTouchStart={(e) => { touched.current = Date.now(); pick(e.touches[0].clientX, e.currentTarget); }}
      onTouchMove={(e) => { touched.current = Date.now(); pick(e.touches[0].clientX, e.currentTarget); }}
      onClick={(e) => e.stopPropagation()}
    >
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#E5E7EB" />
          <text x={L - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6B7280">{fmt(t)}</text>
        </g>
      ))}
      {MONTH[lang].map((m, i) => m && <text key={i} x={x(i + 1)} y={H - 6} textAnchor="middle" fontSize="11" fill="#6B7280">{m}</text>)}
      {years.map((yr) => {
        const pts = series.filter((s) => s[0].startsWith(yr)).map((s) => [x(Number(s[0].slice(5, 7))), y(s[1])] as const);
        const isLast = yr === last;
        const end = pts[pts.length - 1];
        return (
          <g key={yr}>
            <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={YEAR_COLOR[yr] ?? '#9AA8BF'} strokeWidth={isLast ? 3 : 1.8} strokeLinejoin="round" />
            {isLast && end && <circle cx={end[0]} cy={end[1]} r={4} fill={YEAR_COLOR[yr] ?? '#F09A26'} />}
            {end && <text x={W - R + 6} y={labelY[yr] + 4} fontSize="11" fontWeight={isLast ? 700 : 400} fill={YEAR_COLOR[yr] ?? '#6B7280'}>{yr}</text>}
          </g>
        );
      })}
      {ol.length > 0 && (
        <g>
          <polyline points={[lastPt, ...ol].map((s) => `${x(Number(s[0].slice(5, 7)))},${y(s[1])}`).join(' ')} fill="none" stroke={YEAR_COLOR[last] ?? '#F09A26'} strokeWidth={2.5} strokeDasharray="5 4" />
          {ol.map((s) => (
            <g key={s[0]}>
              <circle cx={x(Number(s[0].slice(5, 7)))} cy={y(s[1])} r={4} fill="#fff" stroke={YEAR_COLOR[last] ?? '#F09A26'} strokeWidth={2} />
              <text x={x(Number(s[0].slice(5, 7)))} y={y(s[1]) - 8} textAnchor="middle" fontSize="10" fill={YEAR_COLOR[last] ?? '#C8661A'}>{OL_LABEL}</text>
            </g>
          ))}
        </g>
      )}
      {hm && (hv.length > 0 || hol != null) && (
        <g pointerEvents="none">
          <line x1={x(hm)} x2={x(hm)} y1={T} y2={H - B} stroke="#94A3B8" strokeDasharray="3 3" />
          {hv.map((d) => <circle key={d.yr} cx={x(hm)} cy={y(d.v as number)} r={3.5} fill="#fff" stroke={YEAR_COLOR[d.yr] ?? '#6B7280'} strokeWidth={2} />)}
          <rect x={tipX} y={T} width={tipW} height={tipH} rx={6} fill="#fff" stroke="#CBD5E1" />
          <text x={tipX + 8} y={T + 14} fontSize="11" fontWeight={700} fill="#0B2046">{MON_FULL[hm - 1]}</text>
          {hol != null && (
            <text x={tipX + 8} y={T + 30 + hv.length * 16} fontSize="11" fill={YEAR_COLOR[last] ?? '#C8661A'}>
              {OL_LABEL}　{fmt(hol)}
            </text>
          )}
          {hv.map((d, i) => (
            <text key={d.yr} x={tipX + 8} y={T + 30 + i * 16} fontSize="11" fill={d.yr === '2023' ? '#7C889C' : YEAR_COLOR[d.yr] ?? '#6B7280'} fontWeight={d.yr === last ? 700 : 400}>
              {d.yr}　{fmt(d.v as number)}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
}


// 特定技能：半年ごとの在留者数を時系列の折れ線で。上限（受入れ見込数）を破線で引く
function HeadcountChart(props: { series: [string, number][]; cap?: number; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return <div ref={ref} className="w-full">{w > 0 && <HeadcountSvg {...props} W={w} />}</div>;
}

function HeadcountSvg({ series, cap, lang, W }: { series: [string, number][]; cap?: number; lang: Lang; W: number }) {
  const H = W < 480 ? 190 : 230, L = 52, R = 28, T = 18, B = 26;
  const hi = Math.max(cap ?? 0, ...series.map((s) => s[1])) * 1.1;
  const n = series.length;
  const x = (i: number) => L + (n === 1 ? 0.5 : i / (n - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - v / hi) * (H - T - B);
  const man = (v: number) => v === 0 ? '0' : (lang === 'en' ? `${Math.round(v / 1000).toLocaleString('en-US')}k` : `${(v / 10000).toLocaleString('ja-JP', { maximumFractionDigits: 1 })}万`);
  const label = (m: string) => (lang === 'en' ? `${ymEn(m).slice(0, 3)} '${m.slice(2, 4)}` : `${m.slice(2, 4)}/${Number(m.slice(5, 7))}`);
  const ticks = [0, hi / 2 / 1.1, hi / 1.1];
  const capLabel = lang === 'en' ? 'Cap' : lang === 'zh' ? '上限' : '上限';
  const [hi_, setHi] = useState<number | null>(null);
  const pick = (clientX: number, el: SVGSVGElement) => {
    const px = clientX - el.getBoundingClientRect().left;
    setHi(Math.min(n - 1, Math.max(0, Math.round(((px - L) / (W - L - R)) * (n - 1)))));
  };
  const fmt = (v: number) => `${v.toLocaleString('ja-JP')}${lang === 'en' ? '' : '人'}`;
  const showEvery = W < 480 && n > 5 ? 2 : 1;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" style={{ touchAction: 'pan-y' }}
      onMouseMove={(e) => pick(e.clientX, e.currentTarget)} onMouseLeave={() => setHi(null)}
      onTouchStart={(e) => pick(e.touches[0].clientX, e.currentTarget)} onTouchMove={(e) => pick(e.touches[0].clientX, e.currentTarget)}
      onClick={(e) => e.stopPropagation()}>
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#E5E7EB" />
          <text x={L - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#6B7280">{man(t)}</text>
        </g>
      ))}
      {cap != null && (
        <g>
          <line x1={L} x2={W - R} y1={y(cap)} y2={y(cap)} stroke="#DC2626" strokeWidth={1.5} strokeDasharray="6 4" />
          <text x={L + 4} y={y(cap) - 5} fontSize="11" fill="#DC2626">{capLabel} {cap.toLocaleString('ja-JP')}{lang === 'en' ? '' : '人'}</text>
        </g>
      )}
      <polyline points={series.map((s, i) => `${x(i)},${y(s[1])}`).join(' ')} fill="none" stroke="#F09A26" strokeWidth={3} strokeLinejoin="round" />
      {series.map((s, i) => (
        <g key={s[0]}>
          <circle cx={x(i)} cy={y(s[1])} r={i === n - 1 ? 4.5 : 3} fill="#F09A26" />
          {i % showEvery === (n - 1) % showEvery && <text x={x(i)} y={H - 7} textAnchor="middle" fontSize="11" fill="#6B7280">{label(s[0])}</text>}
        </g>
      ))}
      <text x={x(n - 1) - 6} y={y(series[n - 1][1]) - 9} textAnchor="end" fontSize="11" fontWeight={700} fill="#C8661A">{fmt(series[n - 1][1])}</text>
      {hi_ != null && hi_ !== n - 1 && (
        <g pointerEvents="none">
          <line x1={x(hi_)} x2={x(hi_)} y1={T} y2={H - B} stroke="#94A3B8" strokeDasharray="3 3" />
          <rect x={Math.min(x(hi_) + 8, W - 118)} y={T} width={110} height={36} rx={6} fill="#fff" stroke="#CBD5E1" />
          <text x={Math.min(x(hi_) + 16, W - 110)} y={T + 15} fontSize="11" fontWeight={700} fill="#0B2046">{lang === 'en' ? ymEn(series[hi_][0]) : ym(series[hi_][0])}</text>
          <text x={Math.min(x(hi_) + 16, W - 110)} y={T + 30} fontSize="11" fill="#C8661A">{fmt(series[hi_][1])}</text>
        </g>
      )}
    </svg>
  );
}

const HEAD = {
  ja: ['項目', '最新', '単位', '月', '前月比', '前年比'],
  zh: ['项目', '最新', '单位', '月份', '环比', '同比'],
  en: ['Item', 'Latest', 'Unit', 'Month', 'MoM', 'YoY'],
};

const Chg = ({ v, isPct }: { v: number | null; isPct: boolean }) => {
  if (v == null) return <span className="text-slate-400">—</span>;
  const cls = v > 0.05 ? 'text-red-600' : v < -0.05 ? 'text-emerald-700' : 'text-slate-500';
  return <span className={cls}>{signed(v, 1, isPct ? 'pt' : '%')}</span>;
};

const DIGITS: Record<string, number> = { 元: 3, バーツ: 2, 'ドル/kg': 2 }; // 為替（対ドル）は小数で見せる
const fmtVal = (r: TeitenRow) =>
  r.単位 === '前年比%'
    ? signed(r.値, 1, '%')
    : DIGITS[r.単位] != null
    ? r.値.toLocaleString('ja-JP', { minimumFractionDigits: DIGITS[r.単位], maximumFractionDigits: DIGITS[r.単位] })
    : r.単位 === '%' || r.値 < 1000
    ? r.値.toLocaleString('ja-JP', { maximumFractionDigits: 1 })
    : Math.round(r.値).toLocaleString('ja-JP');

export default function TeitenTable({ rows, lang = 'ja' }: { rows: TeitenRow[]; lang?: Lang }) {
  const t = (v: string) => (lang === 'zh' ? ZH[v] ?? v : lang === 'en' ? EN[v] ?? v : v);
  const [open, setOpen] = useState<string | null>(null);
  const hasTrend = rows.some((r) => (r.推移 && r.推移.length > 1) || (r.人数 && r.人数.length > 1));
  const h = HEAD[lang];
  const groups: string[] = [];
  rows.forEach((r) => !groups.includes(r.分類) && groups.push(r.分類));
  return (
    <div>
    {hasTrend && <p className="mb-2 text-xs text-slate-500">{HINT[lang]}</p>}
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[560px] text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs text-slate-500">
            <th className="px-3 py-2 text-left font-medium">{h[0]}</th>
            <th className="px-3 py-2 text-right font-medium">{h[1]}</th>
            <th className="px-3 py-2 text-left font-medium">{h[2]}</th>
            <th className="px-3 py-2 text-left font-medium">{h[3]}</th>
            <th className="px-3 py-2 text-right font-medium">{h[4]}</th>
            <th className="px-3 py-2 text-right font-medium">{h[5]}</th>
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g}>
            <tr className="bg-slate-50">
              <td colSpan={6} className="px-3 py-1.5 text-xs font-bold text-[#0B2046]">
                {t(g)}
              </td>
            </tr>
            {rows
              .filter((r) => r.分類 === g)
              .map((r) => {
                const c = teitenChange(r);
                const key = r.分類 + r.項目;
                const can = !!((r.人数 && r.人数.length > 1) || (r.推移 && r.推移.length > 1));
                const isOpen = open === key;
                return (
                  <Fragment key={key}>
                  <tr
                    className={`border-t border-slate-100 ${can ? 'cursor-pointer hover:bg-slate-50' : ''} ${isOpen ? 'bg-slate-50' : ''}`}
                    onClick={can ? () => setOpen(isOpen ? null : key) : undefined}
                    aria-expanded={can ? isOpen : undefined}
                  >
                    <td className="px-3 py-2 text-slate-700">
                      {can && <span className={`mr-1 inline-block text-[10px] text-slate-400 transition-transform ${isOpen ? 'rotate-90' : ''}`}>▶</span>}
                      {t(r.項目)}
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums text-[#0B2046]">{fmtVal(r)}</td>
                    <td className="px-3 py-2 text-xs text-slate-500">{t(r.単位)}</td>
                    <td className="px-3 py-2 text-xs text-slate-500 whitespace-nowrap">
                      {lang === 'en' ? ymEn(r.月) : ym(r.月)}
                      {r.速報日 && <span className="block text-[10px] text-slate-400">{lang === 'en' ? `${r.速報日[0]}–${r.速報日[1]}, prelim.` : lang === 'zh' ? `${r.速報日[0]}〜${r.速報日[1]}日・速报` : `${r.速報日[0]}〜${r.速報日[1]}日・速報`}</span>}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      <Chg v={c.mom} isPct={c.isPct} />
                      {r.半年ごと && c.mom != null && <span className="block whitespace-nowrap text-[10px] text-slate-400">{lang === 'en' ? 'vs 6 mo.' : lang === 'zh' ? '较半年前' : '半年前比'}</span>}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      <Chg v={c.yoy} isPct={c.isPct} />
                    </td>
                  </tr>
                  {isOpen && (r.人数 || r.推移) && (
                    <tr className="bg-slate-50">
                      <td colSpan={6} className="px-3 pb-3 pt-1">
                        {/* 表が横にスクロールしても、グラフは画面の幅に収める */}
                        <div className="sticky left-3" style={{ width: 'min(100%, calc(100vw - 56px))' }}>
                          {r.人数 ? (
                            <>
                              <div className="text-xs text-slate-500">{t(r.項目)}（{lang === 'en' ? 'SSW (i) residents, every six months' : lang === 'zh' ? '特定技能1号在留人数，每半年' : '特定技能1号の在留者数、半年ごと'}）</div>
                              <HeadcountChart series={r.人数} cap={r.上限} lang={lang} />
                            </>
                          ) : (
                            <>
                              <div className="text-xs text-slate-500">{t(r.項目)}（{t(r.単位)}）</div>
                              <TrendChart series={r.推移 as [string, number][]} outlook={r.見込} lang={lang} prelim={!!r.速報日} />
                            </>
                          )}
                          {r.速報日 && (
                            <div className="mt-1 text-[11px] text-slate-500">
                              {lang === 'en'
                                ? `Dashed line: preliminary average for ${r.月 ? ymEn(r.月) : ''} ${r.速報日[0]}–${r.速報日[1]}`
                                : lang === 'zh'
                                  ? `虚线为${Number(r.月.slice(5, 7))}月${r.速報日[0]}〜${r.速報日[1]}日的平均（速报）`
                                  : `破線は${Number(r.月.slice(5, 7))}月${r.速報日[0]}〜${r.速報日[1]}日の平均（速報）`}
                              {r.見込出典 ? `（${t(r.見込出典)}）` : ''}
                            </div>
                          )}
                          {!r.速報日 && r.見込 && r.見込.length > 0 && (
                            <div className="mt-1 text-[11px] text-slate-500">
                              {lang === 'en' ? 'Dotted line: outlook' : lang === 'zh' ? '虚线为预测' : '点線は見込み'}
                              {r.見込出典 ? `（${t(r.見込出典)}）` : ''}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                  </Fragment>
                );
              })}
          </tbody>
        ))}
      </table>
    </div>
    </div>
  );
}
