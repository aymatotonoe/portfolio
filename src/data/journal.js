import { getCollection } from 'astro:content';

// draft: true の記事は、一覧にも記事ページにも出さない。
export const getJournalArticles = () => getCollection('journal', ({ data }) => !data.draft);
