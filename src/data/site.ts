export const siteConfig = {
  brandEn: 'three.i.company',
  companyName: '株式会社スリーアイカンパニー',
  siteTitle: '株式会社スリーアイカンパニー | 中古車・事故車・不動車買取 / 室内ゴルフ練習場 WHITE BASE',
  description:
    '埼玉県春日部市の株式会社スリーアイカンパニー公式ホームページ。中古車・事故車・不動車・トラック・バイクまで状態問わず買取査定いたします。完全会員制室内ゴルフ練習場「WHITE BASE」の運営や大村みなみプロのスポンサー活動も展開しています。',
  postalCode: '〒344-0063',
  address: '埼玉県春日部市緑町4-3-10',
  whiteBaseAddress: '埼玉県春日部市緑町4-3-11',
  phoneDisplay: '048-797-8663',
  phoneHref: 'tel:048-797-8663',
  email: 'three.i.co@gmail.com',
  emailHref: 'mailto:three.i.co@gmail.com',
  representative: '代表取締役 白井 貴之',
  founded: '2013年7月3日',
  employees: '10名',
  invoiceNumber: 'T8-0300-0109-8461',
  antiquePermit: '第431260029192号',
  banks: '三菱UFJ銀行・武蔵野銀行',
  memberships: ['株式会社USS東京 会員', 'アライオート オークション 会員'],
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=%E5%9F%BC%E7%8E%89%E7%9C%8C%E6%98%A5%E6%97%A5%E9%83%A8%E5%B8%82%E7%B7%91%E7%94%BA4-3-10',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=%E5%9F%BC%E7%8E%89%E7%9C%8C%E6%98%A5%E6%97%A5%E9%83%A8%E5%B8%82%E7%B7%91%E7%94%BA4-3-10&t=&z=15&ie=UTF8&iwloc=&output=embed',
  copyrightYear: '2026',
  social: {
    instagram: {
      handle: '@three.i.co',
      url: 'https://www.instagram.com/three.i.co/',
    },
    facebook: {
      name: 'three.i.co',
      url: 'https://www.facebook.com/three.i.co',
    },
    omuraInstagram: {
      handle: '@minami___11033',
      url: 'https://www.instagram.com/minami___11033/',
    },
  },
} as const;

export const navItems = [
  { label: 'ホーム', en: 'HOME', href: '/' },
  { label: '会社概要', en: 'COMPANY', href: '/company/' },
  { label: 'アクセス', en: 'ACCESS', href: '/access/' },
  { label: 'お問合せ', en: 'CONTACT', href: '/contact/' },
  { label: 'WHITE BASE', en: 'GOLF', href: '/white-base/' },
  { label: '大村みなみプロ応援', en: 'SPONSOR', href: '/omura-minami/' },
  { label: 'SNS', en: 'SNS', href: '/sns/' },
] as const;

export const purchaseCategories = [
  {
    title: '中古車',
    desc: '年式が古いお車や過走行車、乗り換え予定のお車まで丁寧に査定します。',
  },
  {
    title: '事故車',
    desc: '自走が難しい事故車や破損車も、部品再利用ルートでしっかり価値を見出します。',
  },
  {
    title: '動かない車（不動車）',
    desc: '車検切れ・バッテリー上がり・故障で動かないお車もまずはご相談ください。',
  },
  {
    title: 'トラック・バイク・自転車・その他',
    desc: '乗用車だけでなく商用車・二輪車・自転車など幅広くお受けしています。',
  },
] as const;

export const companyProfileRows = [
  { label: '社名', value: '株式会社スリーアイカンパニー' },
  { label: '代表者', value: '代表取締役 白井 貴之' },
  { label: '創業', value: '2013年7月3日' },
  { label: '所在地', value: '〒344-0063 埼玉県春日部市緑町4-3-10' },
  { label: '電話番号', value: '048-797-8663' },
  { label: 'メールアドレス', value: 'three.i.co@gmail.com' },
  {
    label: '事業内容',
    value:
      '中古車・事故車の買い取り・販売、その他自動車流通に関わる事業／ゴルフを中心とするスポーツイベント・スポーツ施設の企画、運営 など',
  },
  { label: '従業員数', value: '10名' },
  { label: '適格請求書発行事業者登録番号', value: 'T8-0300-0109-8461' },
  { label: '古物商許可', value: '第431260029192号' },
  { label: '取引銀行', value: '三菱UFJ銀行・武蔵野銀行' },
  { label: '加盟オークション', value: '株式会社USS東京 会員 / アライオート オークション 会員' },
] as const;

export const contactFields = [
  { label: '住所', note: '都道府県・市区町村程度で結構です' },
  { label: 'お名前', note: '' },
  { label: '車名', note: 'メーカー・車種など' },
  { label: '車両の状態', note: '走行可／不動／事故歴など' },
  { label: '返信方法', note: 'メール・お電話・FAXなどご希望をお知らせください' },
  { label: 'その他・添付資料', note: '走行距離・車検証のコピー・事故車の場合は写真があると査定がスムーズです' },
] as const;

export const omuraProfile = [
  { label: '生年月日', value: '1999年11月3日' },
  { label: '身長', value: '157cm' },
  { label: '血液型', value: 'O型' },
  { label: '出身地', value: '宮城県' },
  { label: 'ゴルフを始めた年齢', value: '7歳' },
] as const;
