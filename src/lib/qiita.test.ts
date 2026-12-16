import { describe, expect, it } from 'vitest';
import { FALLBACK_QIITA_ARTICLES, fetchQiitaShowcase, type QiitaFetcher } from './qiita';

describe('fetchQiitaShowcase', () => {
  it('正常レスポンス時にいいね順と最新順で最大3件ずつ返す', async () => {
    const baseUrl = 'https://qiita.com/tatsuki-tsuchiyama';
    const mockItems = [
      {
        id: '1',
        title: 'Old Popular',
        url: baseUrl,
        likes_count: 100,
        created_at: '2024-01-01T00:00:00+09:00',
        tags: [{ name: 'AI' }],
      },
      {
        id: '2',
        title: 'Newest Low Likes',
        url: baseUrl,
        likes_count: 5,
        created_at: '2026-12-01T00:00:00+09:00',
        tags: [{ name: 'MCP' }],
      },
      {
        id: '3',
        title: 'Mid Popular',
        url: baseUrl,
        likes_count: 50,
        created_at: '2025-06-01T00:00:00+09:00',
        tags: [{ name: 'Azure' }],
      },
      {
        id: '4',
        title: 'Least Popular',
        url: baseUrl,
        likes_count: 1,
        created_at: '2023-05-01T00:00:00+09:00',
        tags: [],
      },
    ];

    const mockFetcher: QiitaFetcher = async () =>
      new Response(JSON.stringify(mockItems), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });

    const result = await fetchQiitaShowcase('tatsuki-tsuchiyama', mockFetcher);

    expect(result.source).toBe('api');
    expect(result.popular.map((a) => a.id)).toEqual(['1', '3', '2']);
    expect(result.latest.map((a) => a.id)).toEqual(['2', '3', '1']);
  });

  it('APIエラー時はフォールバック記事を返す', async () => {
    const mockFetcher: QiitaFetcher = async () =>
      new Response('Internal Server Error', { status: 500 });

    const result = await fetchQiitaShowcase('tatsuki-tsuchiyama', mockFetcher);

    expect(result.source).toBe('fallback');
    expect(result.popular).toEqual(FALLBACK_QIITA_ARTICLES);
    expect(result.latest).toEqual(FALLBACK_QIITA_ARTICLES);
  });

  it('スキーマ不正なレスポンス時はZodで弾きフォールバックを返す', async () => {
    const mockFetcher: QiitaFetcher = async () =>
      new Response(JSON.stringify([{ invalid: true }]), { status: 200 });

    const result = await fetchQiitaShowcase('tatsuki-tsuchiyama', mockFetcher);

    expect(result.source).toBe('fallback');
    expect(result.popular).toEqual(FALLBACK_QIITA_ARTICLES);
  });
});
