// hidden: true のサービスは、一覧にも詳細ページにも出ない。公開するときは hidden を消す。
const allServices = [
  { slug: 'writing', label: 'WRITE', title: '医療・栄養ライティング', description: '医学的根拠に基づき、専門的な内容をわかりやすい記事に。', topics: '記事執筆・文献調査・ファクトチェック', detail: '医療・栄養・美容・生活習慣病・女性の健康等の記事制作に対応します。' },
  { slug: 'consult', hidden: true, label: 'CONSULT', title: '栄養カウンセリング', description: '食事や生活習慣のお悩みに寄り添う個別相談。', topics: '食事記録の振り返り・生活習慣の相談', detail: 'ココナラでの相談サービスを予定しています。診断や治療ではなく、日々の食生活を考えるための相談です。' },
  { slug: 'read', label: 'READ', title: 'note有料記事', description: '食事・体調管理・暮らしの工夫を、より深く学ぶ。', topics: '栄養学・健康・セルフケア', detail: 'noteで公開する読みものや有料コンテンツをまとめる予定です。' },
  { slug: 'learn', hidden: true, label: 'LEARN', title: '動画講座', description: '自分のペースで学ぶ、健康と栄養。', topics: '栄養の基礎・食生活・セルフケア', detail: '動画講座は今後制作予定です。' },
];
export const services = allServices.filter((service) => !service.hidden);

// 実績一覧。新しい実績は先頭に追加する（トップページには先頭から4件を表示）。
// link: 公開記事のURL（任意）。指定すると、カードから記事を新しいタブで開く。
export const portfolio = [
  { label: 'NEWSLETTER', title: '医療従事者向け論文情報メールマガジン', description: '英語論文の調査・読解・解説原稿の制作。' },
  { label: 'COMING SOON', title: '記事・制作実績', description: '公開可能な記事や制作実績を順次掲載する予定です。' },
];

// お問い合わせ用GoogleフォームのURL。空の間は、Contactページに「準備中」と表示する。
export const contactFormUrl = 'https://forms.gle/RH5JQa9PaHd4EaBV8';

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
