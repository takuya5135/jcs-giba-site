// ギバ通信の号の一覧。新しい号を上に追加する。
// public: false の号（最新号）は検索エンジンに載せず、バックナンバー一覧にも出さない。
// 次の号を配信したら、前の号を public: true にする。

export type Issue = {
  slug: string; // URL：/ja/tsushin/<slug>
  no: number; // 第何号
  label?: string; // 「テスト号」など、第◯号の代わりに出す表記
  date: string; // 配信日
  title: string; // 今号の一本
  dek: string; // 一覧に出す一文
  public: boolean;
  zh?: { label?: string; title: string; dek: string }; // 中国語版がある号だけ
  en?: { label?: string; title: string; dek: string }; // 英語版がある号だけ
};

export const ISSUES: Issue[] = [
  {
    slug: '2027-01-mini',
    no: 0,
    label: 'ミニ便（1月）',
    date: '2027-01-04',
    title: '社名の由来　情熱・知性・誠意と「与える人」',
    dek: '年の初めに、たびたびご質問をいただく社名の由来をお話しします。定点観測は12月までの数字に更新しました。',
    public: false,
    zh: {
      label: '迷你版（1月）',
      title: '公司名称的由来：热情・知性・诚意与“给予者”',
      dek: '新年伊始，谈谈经常有人问起的公司名称的由来。定点观测已更新至12月的数据。',
    },
    en: {
      label: 'Mini edition (January)',
      title: 'Where our name comes from: passion, intelligence, sincerity — and “giver”',
      dek: 'To start the year, the story behind our company name, which I am often asked about. Key figures are updated through December.',
    },
  },
  {
    slug: '2026-12',
    no: 1,
    date: '2026-12-16',
    title: '倉庫が足りない時代、選ばれるのは「数字の確かさ」',
    dek: '古い安い倉庫が消え、高い賃貸型に置き換わる。倉庫のコストが上がると、取引のルールも変わっていきます。ほかに、財布のひもと「ご褒美」、減税ウォッチ、全国の新店リスト。',
    public: false,
    zh: {
      title: '仓库不足的时代，被选中的是“数字的可靠性”',
      dek: '便宜的老仓库逐渐消失，被昂贵的租赁型仓库取代。仓储成本上升，交易规则也随之改变。此外还有：钱包与“犒劳自己”、减税观察、日本全国新店列表。',
    },
    en: {
      title: 'When warehouses run short, reliable numbers win',
      dek: 'Cheap old warehouses are giving way to costly leased ones. As storage costs rise, the rules of trade change too. Also: tight wallets and the “treat,” tax cut watch, and new store openings across Japan.',
    },
  },
  {
    slug: '2026-12-mini',
    no: 0,
    label: 'ミニ便（12月）',
    date: '2026-12-02',
    title: 'キノコ鍋と、鍋が売れない冬',
    dek: 'キノコだけのお鍋に感心した一方で、今年は鍋の具材が高く、鍋の商材まで売れないという話をよく聞きます。定点観測は項目を増やしました。',
    public: true,
    zh: {
      label: '迷你版（12月）',
      title: '蘑菇火锅，与火锅卖不动的冬天',
      dek: '只用蘑菇做的火锅让我赞叹不已；而今年常听说火锅食材价格偏高，连火锅相关商品都卖不动了。定点观测新增了项目。',
    },
    en: {
      label: 'Mini edition (December)',
      title: 'A mushroom hot pot, and a winter when hot pots don’t sell',
      dek: 'A hot pot made only of mushrooms impressed me, while this year hot-pot vegetables are so expensive that other hot-pot products are not selling either. Key figures now cover more items.',
    },
  },
  {
    slug: '2026-11-extra',
    no: 0,
    label: '号外（海外人材）',
    date: '2026-11-10',
    title: '海外人材は「やるか、やらないか」から「取るか、取られるか」へ',
    dek: '特定技能の受け入れ枠は、分野によってはもう満員。これからは「来てくれた人に長くいてもらう」ことが勝負になりそうです。',
    public: true,
  },
  {
    slug: '2026-11',
    no: 0,
    label: 'テスト号（11月号）',
    date: '2026-11-04',
    title: '相場の天井は、倉庫が決めるかも？',
    dek: '2025年から2026年のチキンの値動きを追うと、冷蔵倉庫の「キャパシティ」というもうひとつの主役が見えてきます。',
    public: true,
    zh: {
      label: '试刊号（11月号）',
      title: '行情的天花板，也许是由仓库决定的？',
      dek: '追踪2025年到2026年的鸡肉价格走势，会发现另一个主角——冷库的“容量”。',
    },
    en: {
      label: 'Trial issue (November)',
      title: 'Could warehouses be setting the price ceiling?',
      dek: 'Follow chicken prices from 2025 to 2026 and another key player comes into view: cold storage capacity.',
    },
  },
];

export const getIssue = (slug: string) => ISSUES.find((i) => i.slug === slug);
