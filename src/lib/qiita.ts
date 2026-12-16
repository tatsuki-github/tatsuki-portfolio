import { z } from 'zod';

export const QiitaArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string().url(),
  likes_count: z.number().int().nonnegative(),
  created_at: z.string(),
  tags: z.array(z.object({ name: z.string() })).default([]),
});

export type QiitaArticle = z.infer<typeof QiitaArticleSchema>;

export const FALLBACK_QIITA_ARTICLES: QiitaArticle[] = [
  {
    id: 'fallback-1',
    title: '主要なLLMモデルの比較・検証まとめ（実務選定の観点）',
    url: 'https://qiita.com/tatsuki-tsuchiyama',
    likes_count: 238,
    created_at: '2025-01-15T09:00:00+09:00',
    tags: [{ name: 'LLM' }, { name: '生成AI' }],
  },
  {
    id: 'fallback-2',
    title: 'RAGシステムの精度改善と運用自動化の設計パターン',
    url: 'https://qiita.com/tatsuki-tsuchiyama',
    likes_count: 42,
    created_at: '2025-06-10T09:00:00+09:00',
    tags: [{ name: 'RAG' }, { name: 'AzureOpenAI' }],
  },
  {
    id: 'fallback-3',
    title: 'Model Context Protocol (MCP) で作る実務・個人向けAI連携ツール',
    url: 'https://qiita.com/tatsuki-tsuchiyama',
    likes_count: 28,
    created_at: '2025-11-01T09:00:00+09:00',
    tags: [{ name: 'MCP' }, { name: 'TypeScript' }],
  },
];

export interface QiitaShowcaseData {
  popular: QiitaArticle[];
  latest: QiitaArticle[];
  source: 'api' | 'fallback';
}

export type QiitaFetcher = (
  input: RequestInfo | URL,
  init?: RequestInit
) => Promise<Response>;

export async function fetchQiitaShowcase(
  username = 'tatsuki-tsuchiyama',
  fetcher: QiitaFetcher = fetch
): Promise<QiitaShowcaseData> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const res = await fetcher(
      `https://qiita.com/api/v2/users/${encodeURIComponent(username)}/items?page=1&per_page=50`,
      {
        signal: controller.signal,
        next: { revalidate: 86400 },
      }
    );
    clearTimeout(timer);

    if (!res.ok) {
      return {
        popular: FALLBACK_QIITA_ARTICLES,
        latest: FALLBACK_QIITA_ARTICLES,
        source: 'fallback',
      };
    }

    const rawJson: unknown = await res.json();
    const parsed = z.array(QiitaArticleSchema).safeParse(rawJson);
    if (!parsed.success || parsed.data.length === 0) {
      return {
        popular: FALLBACK_QIITA_ARTICLES,
        latest: FALLBACK_QIITA_ARTICLES,
        source: 'fallback',
      };
    }

    const items = parsed.data;
    const popular = [...items]
      .sort((a, b) => b.likes_count - a.likes_count)
      .slice(0, 3);
    const latest = [...items]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 3);

    return { popular, latest, source: 'api' };
  } catch {
    return {
      popular: FALLBACK_QIITA_ARTICLES,
      latest: FALLBACK_QIITA_ARTICLES,
      source: 'fallback',
    };
  }
}
