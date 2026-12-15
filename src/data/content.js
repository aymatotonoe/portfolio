// hidden: true のサービスは、一覧にも詳細ページにも出ない。公開するときは hidden を消す。
const allServices = [
  { slug: 'writing', label: 'WRITE', title: '医療・栄養ライティング', description: '医学的根拠に基づき、専門的な内容をわかりやすい記事に。', topics: '記事執筆・文献調査・ファクトチェック', detail: '医療・栄養・美容・生活習慣病・女性の健康等の記事制作に対応します。' },
  { slug: 'consult', hidden: true, label: 'CONSULT', title: '栄養カウンセリング', description: '食事や生活習慣のお悩みに寄り添う個別相談。', topics: '食事記録の振り返り・生活習慣の相談', detail: 'ココナラでの相談サービスを予定しています。診断や治療ではなく、日々の食生活を考えるための相談です。' },
  { slug: 'learn', hidden: true, label: 'LEARN', title: '動画講座', description: '自分のペースで学ぶ、健康と栄養。', topics: '栄養の基礎・食生活・セルフケア', detail: '動画講座は今後制作予定です。' },
];
export const services = allServices.filter((service) => !service.hidden);

// 執筆メニュー。link は依頼の受付先（現在はランサーズの各パッケージ）。
export const writingMenus = [
  { title: '医療・健康・栄養の記事', description: '国内外の医学論文をもとに、幅広いテーマに対応します。', price: '10,000円〜', link: 'https://www.lancers.jp/menu/detail/1353922' },
  { title: '糖尿病・生活習慣病の記事', description: '生活習慣病クリニックでの5年の経験を活かして執筆します。', price: '15,000円〜', link: 'https://www.lancers.jp/menu/detail/1361141' },
  { title: '婦人科疾患・女性の健康の記事', description: '婦人科・乳腺病棟での3年の経験を活かして執筆します。', price: '10,000円〜', link: 'https://www.lancers.jp/menu/detail/1361143' },
  { title: '食品・サプリメントの記事', description: 'メーカー向けに、成分や研究をわかりやすく解説します。', price: '15,000円〜', link: 'https://www.lancers.jp/menu/detail/1360534' },
  { title: '栄養・美容のコラム', description: '雑誌やWebメディア向けに、根拠のある読みものを制作します。', price: '10,000円〜', link: 'https://www.lancers.jp/menu/detail/1361450' },
];

// note のプロフィールと、Portfolioページに載せる有料記事。価格を変えたときは、ここも直す。
// image: サムネイル（任意）。public/images/ に置いた画像を指定する。
export const noteUrl = 'https://note.com/ayma_totonoe';
export const noteArticles = [
  { theme: '女性の健康', title: 'PCOSとインスリン抵抗性の関係｜妊娠・検査・食事について看護師が解説', description: 'ガイドラインと看護師の経験をもとに、確認したいことや、食事・生活習慣の見直し方を整理しました。', price: '480円', image: 'images/note-pcos.jpg', link: 'https://note.com/ayma_totonoe/n/n38bc7d477256' },
  { theme: '食と栄養', title: '何を食べたらいい？から卒業する。食事の正解探しをやめるための7つの視点', description: '約15,000件の食事記録を見てきた経験をもとに、自分の食生活を整理する考え方と実践方法をまとめました。', price: '500円', image: 'images/note-7-viewpoints.jpg', link: 'https://note.com/ayma_totonoe/n/nb3db906df39c' },
  { theme: '食と栄養', title: 'ダイエット中でも甘いものを楽しみながら身体を整える7つのルール', description: '甘いものを我慢するのではなく、上手につきあうために普段意識している工夫を紹介します。', price: '480円', image: 'images/note-7-rules.jpg', link: 'https://note.com/ayma_totonoe/n/nf1c6b8372775' },
];

// 執筆サンプルとして、トップとPortfolioページに載せる note の無料記事。
export const freeNoteArticles = [
  { theme: '血糖値と食事', title: '誰と食べるかで血糖値は変わる？最新の研究から考えたこと', image: 'images/note-eating-together.jpg', link: 'https://note.com/ayma_totonoe/n/nd1477d87af53' },
  { theme: '食と栄養', title: '感染症が気になる季節。免疫を支える5つの栄養素と食事の話', image: 'images/note-immunity.jpg', link: 'https://note.com/ayma_totonoe/n/n4cf0c3bc535e' },
  { theme: '腸と食事', title: 'グルテン＆カゼイン、控えたほうがいい？腸と食事について考えてみる', image: 'images/note-gluten-casein.jpg', link: 'https://note.com/ayma_totonoe/n/n6d0b805d8c55' },
];

// 実績一覧。新しい実績は先頭に追加する（トップページには先頭から4件を表示）。
// link: 公開記事のURL（任意）。指定すると、カードから記事を新しいタブで開く。
export const portfolio = [
  { label: 'NEWSLETTER', title: '医療従事者向け論文情報メールマガジン', description: '英語論文の調査・読解・解説原稿の制作。' },
  { label: 'NOTE', title: 'noteでの記事執筆', description: '食事・栄養・健康をテーマにした記事を執筆・公開しています。', link: noteUrl },
];

// お問い合わせ用GoogleフォームのURL。サイト内のお問い合わせリンクは、すべてここを開く。
export const contactFormUrl = 'https://forms.gle/RH5JQa9PaHd4EaBV8';

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
