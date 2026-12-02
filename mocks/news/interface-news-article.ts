export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  fechaIso: string;
  category: string;
  excerpt: string;
  image: string;
  author?: string;
  commentsCount?: number;
  extraImage?: string;
  contentHtml?: string;
}
