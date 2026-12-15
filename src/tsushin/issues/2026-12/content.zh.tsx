// ギバ通信 創刊号（2026年12月）本文・中国語（簡体字）版
import TeitenTable from '@/components/tsushin/TeitenTable';
import TeishiTable, { TeishiRow } from '@/components/tsushin/TeishiTable';
import { Card, H3, P, Part } from '@/components/tsushin/parts';
import { TeitenRow } from '@/tsushin/calc';
import teitenData from './teiten.json';
import teishiData from './teishi.zh.json';
import shintenData from './shinten.json';

const teiten = teitenData as TeitenRow[];
const teishi = teishiData as TeishiRow[];
type Shinten = { 日付: string; 区分: string; 都道府県: string; 店名: string };
const shinten = shintenData as Shinten[];
const teishiCount = (k: string) => teishi.filter((r) => r.区分 === k).length;

export const sources = [
  '日本冷藏仓库协会《主要12城市受托物品库容利用・分品类库存》、日本银行《企业服务价格指数》',
  'JLL租赁型冷冻冷藏仓库市场调查（LOGISTICS TODAY 2026年12月7日）、日本农畜产业振兴机构（ALIC）',
  '日本总务省《家计调查》、日本观光厅《旅行・观光消费动向调查》、日本经济新闻（2026年12月8日・9日）',
  '帝国数据银行《食品主要195家企业价格调整动向调查》',
  '日本农林水产省《禽类市场行情信息》《肉类批发市场调查（日别）》（东京市场）、日本财务省《贸易统计》、ALIC《鸡蛋批发价格》',
  'IMF初级产品价格・汇率（美国圣路易斯联储 FRED；12月为根据欧洲中央银行参考汇率换算的1〜11日平均）、超市销售统计调查（3团体）、日本出入国在留管理厅',
  '日本农林水产省 动物检疫所《动检NEWS》（进口暂停・解除信息）',
  'AJSM.jp《开店日历》、Geomedian《全国超市・折扣店地图》、各公司发布',
];

const B = ({ children }: { children: React.ReactNode }) => <b className="text-[#0B2046]">{children}</b>;
// 商談で聞いた話・読者の声（社名は伏せる）
const Voice = ({ label = '商谈中听到的话', who, children }: { label?: string; who: string; children: React.ReactNode }) => (
  <figure className="my-6 rounded-r-xl border-l-4 border-[#F09A26] bg-white px-5 py-4">
    <figcaption className="text-xs font-bold text-[#F09A26]">
      {label}｜{who}
    </figcaption>
    <blockquote className="m-0 mt-2 text-[15px] leading-[1.9] text-slate-700">{children}</blockquote>
  </figure>
);
// 畑の見立て（事実と分けて書く）・中国語
const View = ({ children }: { children: React.ReactNode }) => (
  <div className="my-6 rounded-xl bg-[#0B2046]/[0.04] px-5 py-4">
    <p className="text-xs font-bold tracking-wider text-[#0B2046]">畑的看法</p>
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
const PREF_NOTE = '店名・都道府县保留日文原文。';

function ShintenList({ kubun, label }: { kubun: string; label: string }) {
  const rows = shinten.filter((r) => r.区分 === kubun);
  return (
    <>
      <p className="mt-6 mb-2 text-sm font-bold text-[#0B2046]">
        {label} <span className="ml-1 text-xs font-normal text-slate-500">{rows.length}家</span>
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
      <Part>畑的随笔</Part>
      <section className="sm:flex sm:items-start sm:gap-4">
        <img src="/images/tsushin/hata.png" alt="畑 拓也" width={88} height={88} className="h-16 w-16 shrink-0 rounded-full sm:mt-3 sm:h-[88px] sm:w-[88px]" />
        <div>
          <P>
            前些天，我取得了HACCP协调员的资格。培训的两天里，我们做了案例研究和小组讨论：把危害因素一个个找出来，再以小组为单位讨论应该在哪个环节加以管控。一边动手一边思考，我才意识到，平时自己把“思考”和“记忆”在相当程度上都外包给了AI。
          </P>
          <P>
            说起来，微软发生故障的那天，有位客户说：“现在用不了，最让人头疼的是Copilot。”AI是强有力的武器，但人一旦不再使用某种能力，这种能力就会退化。越依赖越方便，越依赖自己的能力就越下降。这两天让我深切感受到了依赖所带来的烦恼。
          </P>
          <figure className="my-6 max-w-[360px]">
            <img src="/images/tsushin/2026-12/haccp-card.jpg" alt="HACCP协调员证与认定证书" className="w-full rounded-xl" />
            <figcaption className="mt-2 text-xs text-slate-500">HACCP协调员证与认定证书</figcaption>
          </figure>
        </div>
      </section>

      <Part>本期主题</Part>
      <article>
        <h2 className="text-2xl font-bold leading-snug text-[#0B2046] sm:text-[28px]">仓库不足的时代，被选中的是“数字的可靠性”</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          在11月号里，我写过《行情的天花板，也许是由仓库决定的？》。此后，关于冷库的话题一直没有停过。这一期想谈谈：仓库不足的状态为什么会持续，以及它将如何改变交易的规则。
        </p>

        <H3>继鸡肉之后，猪肉也出现了同样的情况</H3>
        <P>
          9月末日本的猪肉库存（含国产，估算）为23万8,167吨，创下历年9月末的最高纪录。西班牙猪肉因非洲猪瘟停止进口后，用巴西等地的猪肉来补，结果进得太多了。尚未通关的猪肉库存也比上年多17%，达到1万2,376吨（ALIC、日本经济新闻 2026年11月）。
        </P>
        <P>放货的地方不够，会发生什么？一线传来了这样的声音。</P>
        <Voice who="某大型商社的月报（12月）">
          由于营业冷库库容紧张，有的企业把好周转的进口鸡肉以“出库条件”（买方直接从冷库提货）低价出售。猪肉方面，找不到仓库空位、向船公司支付滞港费（Demurrage）的情况也在增加。
        </Voice>
        <Voice who="某大型商社的月报（内脏肉）">
          船期延误，再加上冷库紧张导致通关延迟，剩余保质期短的库存卖不掉，而剩余保质期长的商品却不够。
        </Voice>
        <div className="my-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[13.5px] leading-[1.85] text-slate-600">
          <b className="text-[#0B2046]">什么是滞港费（Demurrage）？</b>
          　集装箱已经到港，却因为找不到入库的仓库或集装箱运输车辆，无法及时从集装箱堆场提走时产生的高额延滞费用。
        </div>
        <P>
          压库存的成本，正在以降价和超期保管费的形式支付出去。时间稍有偏差，就会直接变成损失。所谓仓库不足，就是这么回事。
        </P>

        <div className="my-6 grid gap-3 sm:grid-cols-3">
          <Num label="冷库库容占用率（10月，主要12城市）" value="94.9%" note="上年同月93.6%。秋季入库期，比往年偏高" />
          <Num label="冷冻・冷藏仓库租金（7〜9月，同比）" value="+6.4%" note="普通仓库约1%。1〜3月+2.4%、4〜6月+3.9%，持续加速（日本银行）" />
          <Num label="东京大型冷冻冷藏仓库中楼龄超过40年的比例" value="46.5%" note="按建筑面积计，共47栋（JLL）" />
        </div>

        <H3>为什么仓库不见增加？</H3>
        <P>
          老冷库之所以便宜，是因为建于40年左右之前，折旧早已摊完。这些老仓库已经到了该重建的时候，但建筑费用和当年相比已是天壤之别。按现在的保管费体系无法收回投资，现有的仓储企业在新建上往往裹足不前。
        </P>
        <P>
          填补这个空缺的，是房地产开发商。根据JLL的调查，开发商和投资者持有的租赁型冷冻冷藏仓库在2026年7〜9月时为25万6,000坪（约84.6万平方米），预计到2028年底将增加约一倍。不过，翻倍的只是租赁型仓库。对租用方来说，就要支付足以让对方收回投资的租金。
        </P>
        <P>
          折旧已摊完的便宜老仓库逐渐老化消失，取而代之的是建筑费上涨之后的新仓库。保管成本的“地基”本身在抬高，这和一时的涨价不同，价格不会再回到从前。仓库不足，正在从“数量”问题转变为“成本”问题。
        </P>

        <H3>握有瓶颈的人，决定规则</H3>
        <View>
          <p>
            由于冷库的成本和容量问题，生产商和商社不得不缩短库存周期。对冷库来说，与其让货物长期躺着，不如提高周转率、稳定收取出入库费。流通一线也将越来越被要求在数量和时间等数字上严格履约、提高精度。
          </p>
          <p className="mt-3">
            反过来说，如果愿意承担这种风险（对数量和时间作出承诺），也许能在交货价格上争取到有利条件。即使再想要大批量的订单，既然数字和时间的偏差给供应商带来的风险越来越大，那么这些方面含糊不清的项目，今后可能会被回避。
          </p>
        </View>
        <P>
          即使是大单，如果数量和时间无法预判，供应商也许不会再像以前那样积极接手。我们正在进入一个比起“量大”、更看重“数字可靠”的时代。通过推进DX（数字化转型）和活用AI来提高需求预测和订货计划的精度，将成为生产商、批发商、零售商每一方都必须面对的课题。
        </P>
      </article>

      <Part>现在，什么卖得好</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">钱包捂得紧，但愿意为“犒劳自己”花钱</h2>
        <P>
          到手收入在增加。日本2人以上上班族家庭10月的可支配收入为49万4,304日元，比2010年代中期高出约两成。但用于消费的比例（平均消费倾向）在60%左右，远低于2000年代至2017年前后的70%以上。实际消费支出已连续11个月低于上年（日本总务省、日本经济新闻 2026年12月8日）。
        </P>
        <P>
          另一方面，该花的地方照样在花。7〜9月日本国内旅游消费额为8兆4,354亿日元，创历史新高。不过，旅游总人次比上年少0.5%，人数并没有增加，增加的是每次出游的花费（日本观光厅）。家计调查显示，10月的外出就餐（一般外食）支出为1万6,860日元，比上年多约一成（10月比上年多一个周六，也有一定影响）。
        </P>
        <Voice label="读者的声音" who="冷冻食品生产商的营业负责人">
          从我负责的超市卖场来看，今年形势相当严峻。靠涨价虽然能维持销售额，但销量低于上年的情况也有。去年因为大米价格飙升，冷冻炒饭等有替代需求，今年则出现了反作用。不过，冷冻食品的需求并没有消失，感觉不同品类和价格带之间的销售情况差距很大。
        </Voice>
        <P>
          家计调查中，10月的冷冻调理食品支出为991日元，低于上年（1,020日元）。因便宜而被选中的商品，和因为有理由花钱而被选中的商品，正在明显分化。
        </P>
        <View>
          <p>
            大家并不是没钱。出去旅游、在外面吃饭，也会为“追星”花钱。要唤起消费，看来需要比以往更多的心思。不是普通的一顿饭，而是“犒劳自己”——我觉得这个关键词会很有效。
          </p>
          <p className="mt-3">不说“乱花钱、奢侈”，而是换个说法：“这是给努力的你的奖励哦”——大家觉得怎么样？（笑）</p>
        </View>

        <H3>触手可及的“犒劳”实例</H3>
        <P>
          12月5日在滋贺县首次开出2家店的万代（Mandai），引入了百货店地下食品层风格的“面对面沙拉专柜”。菜品华丽又略显奢华，但以每100克300日元以下（不含税）为主。部分鲜肉改为称重销售，让顾客可以按家庭人数买到“刚刚好的量”（流通新闻）。当地超市的负责人似乎也很关注这个卖场。
        </P>
        <Card title="试吃报告：Fuji（富士）“头道高汤飘香！三元猪里脊炸猪排盖饭”">
          <p className="text-xs leading-relaxed text-slate-500">
            在“美味总选举2026”（Kufu Company主办）的436件参选商品中荣获最高大奖。537日元。
          </p>
          <div className="mt-3 sm:flex sm:gap-4">
            <img src="/images/tsushin/2026-12/katsuju.jpg" alt="Fuji的里脊炸猪排盖饭" className="mb-3 h-auto w-full rounded-lg object-contain sm:mb-0 sm:w-52 sm:shrink-0 sm:self-start" />
            <div className="text-[15px] leading-[1.9] text-slate-700">
              <p>
                高汤清雅、杂味少，充分发挥了食材本身的风味。洋葱的甜、猪肉的鲜、炸衣的香，平衡得恰到好处。吃到的不是调味料的味道，而是食材的味道。这是只有新鲜度高的店内现做熟食才敢尝试的商品设计。
              </p>
              <p className="mt-3">
                追求冲击力的人或许评价不一，但对于在家吃熟食时觉得口味偏重的人来说，应该会很欢迎。比如，如果有不带米饭、只卖“猪排盖饭浇头”的商品，我觉得这样的味道就很合适。
              </p>
              <p className="mt-3">
                据相关人士介绍，他们一直对高汤非常讲究，这次使用头道高汤时，大胆地压低了酱油味和甜味。改版后销售非常好，但据说已经着眼于下一次改版、在推进开发了。
              </p>
            </div>
          </div>
        </Card>
        <P>两者都不贵。用触手可及的价格，拿出实实在在的美味。现在的“犒劳”，或许就是这样的东西。</P>
      </section>

      <Part>减税观察</Part>
      <section>
        <h2 className="text-xl font-bold leading-snug text-[#0B2046]">4月，店头价格会下降吗</h2>
        <P>
          从2027年4月起的2年间，日本食品的消费税率将从8%降至1%。在此之前，涨价集中出现。据帝国数据银行调查，2027年1〜3月计划涨价的食品饮料有3,674个品项，约为上年同期的2.5倍。
        </P>
        <P>
          日本政府表示“税率下调部分会反映到价格上”，并将关注价格动向。消费者的目光也很严格，“趁机涨价”“抢在减税前涨价”等说法已经出现在报道中。日本经济新闻对50位经济学家的调查显示，有68%的人不认为“价格会按减税幅度下降”（2026年12月9日）。
        </P>
        <View>
          <p>
            定价的是生产商，决定买不买的是采购。现在的零售商并不能拒绝涨价。另一方面，如果在4月上调店头价格，看起来就像是商店拿走了减税的部分。1〜3月的涨价，零售商要在什么时机反映到自己的售价政策上，或许会是个令人烦恼的问题。
          </p>
        </View>
        <P>零售的售价政策将如何变化，我想持续进行访谈。</P>
      </section>

      <Part>致各位读者</Part>
      <section>
        <P>
          4月的售价怎么定，各位公司里已经在讨论了吗？方便的话，请直接回复这封邮件告诉我。如能作为下一期之后撰写文章的参考，将不胜感激。
        </P>
      </section>
      <Part>定点观测</Part>
      <section>
        <p className="mb-4 text-xs leading-relaxed text-slate-500">
          每期列出相同的数字。上涨的标红，下跌的标绿（库容占用率和达成率为百分点差）。由于各项统计的公布时间不同，“月份”因项目而异。进口为通关时的单价，日本国产牛肉和猪肉为胴体价格（含税），国产鸡肉为批发价（不含税）。应读者要求，本期起新增“鸡蛋”（东京批发价・M号）。
        </p>
        <TeitenTable rows={teiten} lang="zh" />

        <h3 className="mt-10 mb-2 font-bold text-[#0B2046]">进口暂停・解除动态</h3>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ 进口暂停・解除一览（11月4日〜12月9日，暂停{teishiCount('停止')}件・解除{teishiCount('解除')}件）
          </summary>
          <p className="mt-3 mb-4 text-xs leading-relaxed text-slate-500">
            根据日本农林水产省动物检疫所的通知（2026年11月4日〜12月9日）。日期为通知日。暂停{teishiCount('停止')}件・解除{teishiCount('解除')}件。“禽肉等”指鸡、鸭、火鸡等家禽的肉及其制品。12月9日，日本与欧盟就禽流感发生时的区域化原则（只暂停发生地区）达成相互认可，欧盟8国的暂停措施被一并解除。
          </p>
          <TeishiTable rows={teishi} lang="zh" />
        </details>
      </section>

      <Part>新店・改装开业（日本全国）</Part>
      <section>
        <details className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-bold text-[#0B2046]">
            ▶ 本月新店开业（日本全国超市・折扣店，{shinten.length}家）
          </summary>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            2026年10月16日〜2027年2月16日已开业及计划开业的门店。日期为正式开业日。我们对照了AJSM.jp和Geomedian的列表，日期不一致的门店以各公司发布为准。开业日期可能变动。{PREF_NOTE}
          </p>
          <ShintenList kubun="オープンしました" label="已开业" />
          <ShintenList kubun="オープン予定" label="计划开业" />
        </details>
      </section>

    </>
  );
}
