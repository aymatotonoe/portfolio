export const services = [
  { slug: 'writing', label: 'WRITE', title: '医療・栄養ライティング', description: '医学的根拠に基づき、専門的な内容をわかりやすい記事に。', topics: '記事執筆・文献調査・ファクトチェック', detail: '医療・栄養・美容・生活習慣病・女性の健康等の記事制作に対応します。' },
  { slug: 'consult', label: 'CONSULT', title: '栄養カウンセリング', description: '食事や生活習慣のお悩みに寄り添う個別相談。', topics: '食事記録の振り返り・生活習慣の相談', detail: 'ココナラでの相談サービスを予定しています。診断や治療ではなく、日々の食生活を考えるための相談です。' },
  { slug: 'read', label: 'READ', title: 'note有料記事', description: '食事・体調管理・暮らしの工夫を、より深く学ぶ。', topics: '栄養学・健康・セルフケア', detail: 'noteで公開する読みものや有料コンテンツをまとめる予定です。' },
  { slug: 'learn', label: 'LEARN', title: '動画講座', description: '自分のペースで学ぶ、健康と栄養。', topics: '栄養の基礎・食生活・セルフケア', detail: '動画講座は今後制作予定です。' },
];

export const articles = [
  { slug: 'food', category: '食と栄養', title: '忙しくても整う、毎日の食事' },
  { slug: 'care', category: '体と心のケア', title: 'なんとなくの不調と、上手につきあうために' },
  { slug: 'life', category: '暮らしのヒント', title: 'がんばりすぎない、健康習慣のつくり方' },
];

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
