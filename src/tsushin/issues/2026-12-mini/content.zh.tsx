// ギバ通信 ミニ便（2026年12月2日）本文・中国語
import TeitenTable from '@/components/tsushin/TeitenTable';
import { P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';

const teiten = teitenData as TeitenRow[];

export const sources = [
  '日本农林水产省《禽肉市况信息》《肉类批发市场调查（日报）》（东京市场）、日本财务省《贸易统计》',
  '日本冷藏仓库协会《主要12城市受托物品库容利用・分品类库存》',
  'IMF大宗商品价格・汇率（美国圣路易斯联储 FRED）',
  '日本超市协会等《超市销售统计调查》、日本总务省《家计调查》',
  '日本出入国在留管理厅《特定技能制度接收情况》',
];

export default function Content() {
  return (
    <>
      <Part>畑的随笔</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>
            经业内前辈介绍，我去了一家蘑菇料理专门店。套餐从蘑菇刺身开始，最后是只用蘑菇做的火锅。没想到光靠蘑菇就能做出这么浓郁的鲜味和醇厚感，真是让我吃了一惊。用蘑菇高汤兑的日本酒也是一绝。第二天早上身体状态也比平时好得多，不禁感叹蘑菇真是对身体有益。
          </P>
          <figure className="my-6 max-w-[320px]">
            <img src="/images/tsushin/2026-12-mini/kinoko.jpg" alt="只用蘑菇做的火锅" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">只用蘑菇做的火锅</figcaption>
          </figure>
          <P>
            说到火锅，今年常听人说，白菜等火锅食材价格偏高，连其他火锅相关商品也卖不动了。猪肉等似乎有些供过于求，价格也变得比较实惠。
          </P>
          <P>无论自己公司的采购多么有计划，有时还是会被完全无关、意想不到的因素牵连而出问题。我深深感到，流通这一行真的不容易。</P>
          <P>也许冷库容量的问题也有影响，来找我们商量库存难题的客户似乎也稍微多了一些。</P>
        </div>
      </section>

      <Part>定点观测</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          每期列出同样的数字。上涨的标红，下跌的标绿（库容占用率和达成率为百分点差）。各项统计的发布时间不同，因此“月份”因项目而异。进口为通关时的单价，日本产牛肉・猪肉为胴体价格（含税），日本产鸡肉为批发价（不含税）。本期新增人民币和泰铢（兑美元）、家庭外出就餐支出，以及特定技能接收上限达成率（在留人数占接收上限的比例，每半年公布一次）。物流仓储领域将于2027年春季开始接收。
        </p>
        <TeitenTable rows={teiten} lang="zh" />
      </section>
    </>
  );
}
