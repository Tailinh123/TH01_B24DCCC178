import React, { useEffect, useState } from 'react';
import axios from 'axios';

type Article = {
  id: string;
  title: string;
  summary?: string | null;
  url: string;
  imageUrl?: string | null;
  publishedAt?: string | null;
};

const News: React.FC = () => {
  const [items, setItems] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
        const data = (res.data as any).results ?? res.data;
        const mapped = (data || []).map((a: any) => ({
          id: String(a.id),
          title: a.title,
          summary: a.summary ?? null,
          url: a.url,
          imageUrl: a.imageUrl ?? null,
          publishedAt: a.publishedAt ?? null,
        }));
        setItems(mapped);
      } catch (e) {
        console.error(e);
        setError('Không thể tải tin. Hãy thử lại.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div style={{ padding: 16, fontFamily: 'Arial' }}>
      <h2>Bài 3: Ứng dụng xem tin tức (TypeScript)</h2>
      <p style={{ color: '#666' }}>Dùng axios lấy 10 bản tin từ Spaceflight News API</p>

      {loading && <p>Đang tải tin...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((a) => (
          <li key={a.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 10 }}>
            <h3 style={{ margin: '0 0 6px 0' }}>{a.title}</h3>
            <p style={{ margin: 0, color: '#333' }}>{(a.summary ?? '').slice(0, 140)}{(a.summary ?? '').length > 140 ? '...' : ''}</p>
            <div style={{ marginTop: 6, fontSize: 13, color: '#777' }}>Ngày: {a.publishedAt ? new Date(a.publishedAt).toLocaleString() : '-'}</div>
            <div style={{ marginTop: 6 }}>
              <a href={a.url} target="_blank" rel="noreferrer">Đọc nguồn gốc</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default News;
