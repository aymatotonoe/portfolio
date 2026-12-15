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
// details: 詳しい説明（任意）。Portfolioページにだけ表示する。specs: 箇条書き、note: 注記。
export const portfolio = [
  {
    label: 'NEWSLETTER',
    title: '医師向けメールマガジンの記事制作',
    description: '英語の学術論文をもとにした記事を、構成から執筆まで担当（継続して担当中）。',
    details: [
      '英語の学術論文をもとに、専門性と読みやすさを両立した記事を、構成から執筆まで一貫して担当しています。文献調査や翻訳などにはAIも使用しています。',
      'クリニックで食事指導を行ってきた経験を生かし、「減らす」食事指導から「組み立てる」支援へとつなげる視点でまとめています。',
    ],
    specs: ['文字数：約2,000字', '画像：論文の要点を整理した図版1枚（AIで生成）', '継続して担当中'],
    note: '※守秘のため、依頼元と制作物は公開していません。',
  },
  { label: 'NOTE', title: 'noteでの記事執筆', description: '食事・栄養・健康をテーマにした記事を執筆・公開しています。', link: noteUrl },
];

// Aboutページに載せるプロフィール。項目の追加・変更はここで行う。
export const profile = {
  genres: ['生活習慣病', '栄養と食生活の関係', '血液検査データ解説', '健康診断の解説', '女性の健康について', '予防医療・健康管理'],
  tasks: ['キーワード選定', '文献調査', '構成作成', '記事執筆', '原稿の確認', '画像選定', 'WordPress入稿', 'Canvaで簡単な図式作成'],
  works: ['医師向けメールマガジンの記事制作（継続して担当中）'],
  career: [
    { term: '2018年', text: '私立大学看護学部卒業、看護師免許取得' },
    { term: '2018〜2021年', text: '私立大学病院・病棟勤務（婦人科・乳腺外科）' },
    { term: '2021〜2026年', text: '内科・生活習慣病クリニック' },
    { term: '資格', text: '看護師、認定ONP' },
  ],
  careerNote: 'クリニックでは延べ約15,000件の食事記録を確認。分子栄養学カウンセラーとして食事指導にも多数従事。',
  hours: [
    { term: '対応時間', text: '平日・土日祝ともに 9時〜17時、20時〜21時' },
    { term: '稼働時間', text: '1日平均5〜6時間程度' },
  ],
};

// 検索結果や、URLを共有したときに出るページごとの説明文。
export const pageDescriptions = {
  home: '臨床経験8年の看護師・認定ONP、西垣まやの公式サイト。医療・健康・栄養分野の記事を、医学論文をもとに文献調査から執筆まで一貫して対応します。',
  service: '看護師・認定ONPの西垣まやが提供するサービスの一覧です。医療・健康・栄養分野の記事執筆、文献調査、ファクトチェックに対応します。',
  'service/writing': '医療・健康・栄養、糖尿病・生活習慣病、女性の健康、食品・サプリメント、美容の記事執筆メニュー。1記事10,000円から。料金とご依頼の流れをご案内します。',
  portfolio: '看護師ライター西垣まやの執筆実績。医師向けメールマガジンの記事制作や、noteで公開している食事・栄養・健康の記事をご覧いただけます。',
  about: '看護師・認定ONP（分子栄養学カウンセラー）西垣まやのプロフィール。婦人科・乳腺外科病棟と生活習慣病クリニックでの経験、得意ジャンル、対応可能な業務を紹介します。',
};

// お問い合わせ用GoogleフォームのURL。サイト内のお問い合わせリンクは、すべてここを開く。
export const contactFormUrl = 'https://forms.gle/RH5JQa9PaHd4EaBV8';

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
