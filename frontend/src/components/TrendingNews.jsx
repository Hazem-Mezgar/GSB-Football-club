import React, { useState, useEffect } from "react";
import "../styles/trendingnews.css";
import { format, formatDistanceToNow } from 'date-fns';

function TrendingNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch news from backend on mount
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:5000/api/news")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setNews(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching news:', err);
        setError('Erreur lors du chargement des actualités : ' + err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  // Format date to match original style (e.g., "5 Hours Ago" or "10 Oct 2023, 09:00 PM")
  const formatDate = (date) => {
    const newsDate = new Date(date);
    const now = new Date();
    if (now - newsDate < 24 * 60 * 60 * 1000) {
      return formatDistanceToNow(newsDate, { addSuffix: true });
    }
    return format(newsDate, 'd MMM yyyy, hh:mm a');
  };

  return (
    <aside className="trending-news">
      <h2>Trending News</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Chargement...</p>}
      {news.length === 0 && !loading && !error && <p>Aucune actualité trouvée.</p>}
      <div className="news-list">
        {news.map((item, idx) => (
          <div className="news-item" key={item._id || idx}>
            <img
              src={item.image ? `http://localhost:5000/${item.image}` : "https://via.placeholder.com/80x60"}
              alt={item.title}
            />
            <div>
              <div className="news-title">{item.title}</div>
              <div className="news-time">{formatDate(item.date)}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default TrendingNews;