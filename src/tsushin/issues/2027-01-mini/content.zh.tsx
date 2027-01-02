// ギバ通信 ミニ便（2027年1月4日）本文（zh）
import TeitenTable from '@/components/tsushin/TeitenTable';
import ZoomImage from '@/components/tsushin/ZoomImage';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  '日本农林水产省“食鸟市况信息”“食肉批发市场调查（日别）”（东京市场）、财务省“贸易统计”',
  '日本冷藏仓库协会“主要12城市受托物库容利用・品目别库存”',
  'IMF初级商品价格・汇率（美国圣路易斯联储 FRED。12月为根据欧洲央行参考汇率换算的速报值）',
  '日本超市协会等“超市销售统计调查”、总务省“家计调查”',
  '出入国在留管理厅“特定技能制度的接收情况”',
];

export default function Content() {
  return (
    <>
      <Part>畑的随笔</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>谨向各位致以新年的问候。</P>
          <P>作为新年的第一篇随笔，想借此机会谈一谈经常有人问起的公司名称的由来。</P>
          <P>“JCS”取自我在便利店担任督导（SV）时，在一次培训中学到的话。做生意、带动人，最重要的是三样东西：“热情（Jōnetsu）”“知性（Chisei）”“诚意（Seii）”。离开便利店之后，这一直是我铭记于心的原则。</P>
          <P>“Giba”是公司的愿景，取自英语的“GIVER（给予者）”。寄托了这样的想法：做生意，“不是互相争夺，而是互相给予”；“彼此拿出各自的长处，一起创造新的价值”。</P>
          <P>一个人创业，我希望在心里牢牢守住行动和思考的根本，所以把这两样放进了公司名称。</P>
          <P>去年，我以50岁为契机创业。感恩一路走来的缘分，也感恩今后将要结下的新缘分，希望这一年能够回报一直以来关照我的各位。</P>
          <P>新的一年，还请各位继续多多关照。</P>
          <div className="my-6 grid max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-[1fr_1.4fr] sm:items-start">
            <figure>
              <img src="/images/tsushin/2027-01-mini/logo.jpg" alt="JCS Giba 合同会社的标志" className="h-auto w-full rounded-xl border border-slate-100" />
              <figcaption className="mt-2 text-xs text-slate-500">JCS Giba 合同会社的标志</figcaption>
            </figure>
            <figure>
              <ZoomImage src="/images/tsushin/2027-01-mini/nenga-s.jpg" full="/images/tsushin/2027-01-mini/nenga.jpg" alt="2027年贺年卡" closeLabel="关闭" />
            </figure>
          </div>
        </div>
      </section>

      <Part>定点观测</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">每期列出同样的数字。上涨的用红色、下降的用绿色表示（库容占用率和达成率为百分点之差）。各项统计的公布时间不同，因此“月份”因项目而异。进口为通关时的单价，日本产牛猪为胴体价格（含税），日本产鸡肉为批发价（不含税）。</p>
        <TeitenTable rows={teiten} lang="zh" />
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">人手达成率＝特定技能1号在留人数÷现行接收预计人数（餐饮业5万人、食品饮料制造业13万3,500人），每半年更新。物流仓储领域的考试于2026年10月刚刚开始，待有在留人数后再列出。</p>
      </section>
    </>
  );
}
