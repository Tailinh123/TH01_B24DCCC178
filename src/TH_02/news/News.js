import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function News() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
        // This API sometimes returns results directly
        const data = res.data.results ?? res.data;
        setItems(data);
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
      <h2>Bài 3: Ứng dụng xem tin tức (dạng sinh viên)</h2>
      <p style={{ color: '#666' }}>Dùng axios lấy 10 bản tin từ Spaceflight News API</p>

      {loading && <p>Đang tải tin...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((a) => (
          <li key={a.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 10 }}>
            <h3 style={{ margin: '0 0 6px 0' }}>{a.title}</h3>
            <p style={{ margin: 0, color: '#333' }}>{(a.summary || a.newsSite || '').slice(0, 140)}{(a.summary||'').length>140 ? '...' : ''}</p>
            <div style={{ marginTop: 6, fontSize: 13, color: '#777' }}>Ngày: {new Date(a.publishedAt).toLocaleString()}</div>
            <div style={{ marginTop: 6 }}>
              <a href={a.url} target="_blank" rel="noreferrer">Đọc nguồn gốc</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
