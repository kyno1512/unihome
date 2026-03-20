import React, { useState, useEffect } from 'react';
import './News.css';

const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  // Hardcoded categories since our DB doesn't have it yet, 
  // but we can filter visually or just use them as decorative for now.
  const categories = ['Tất cả', 'Thị trường', 'Mẹo tìm phòng', 'Cộng đồng'];

  useEffect(() => {
    fetchPublishedNews();
  }, []);

  const fetchPublishedNews = async () => {
    try {
      // Use published endpoint
      const response = await fetch('http://localhost:5027/api/News/published');
      if (response.ok) {
        const data = await response.json();
        setNewsList(Array.isArray(data) ? data : (data.$values || []));
      }
    } catch (err) {
      console.error('Lỗi khi tải tin tức:', err);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredNews = () => {
    // For now we just return all since we don't have real category columns
    return newsList;
  };

  const filteredNews = getFilteredNews();
  
  // Split into featured and others
  const featuredArticle = filteredNews.length > 0 ? filteredNews[0] : null;
  const regularArticles = filteredNews.length > 1 ? filteredNews.slice(1) : [];

  return (
    <div className="news-page">
      {/* HERO SECTION */}
      <div className="news-hero">
        <div className="container">
          <h1 className="news-title">Tin Tức & Cẩm Nang</h1>
          <p className="news-subtitle">Khám phá những tin tức mới nhất, mẹo hay và kinh nghiệm tìm kiếm, thuê phòng trọ một cách an toàn và tối ưu nhất cùng UniHome.</p>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="news-filters container">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`news-filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="container news-content">
        {loading ? (
          <div className="news-loading">
            <div className="spinner"></div>
            <p>Đang tải tin tức...</p>
          </div>
        ) : newsList.length === 0 ? (
          <div className="news-empty">
            <div className="empty-icon">📰</div>
            <h3>Chưa có bài viết nào</h3>
            <p>Hiện chưa có tin tức nào được xuất bản. Vui lòng quay lại sau.</p>
          </div>
        ) : (
          <>
            {/* FEATURED ARTICLE */}
            {featuredArticle && (
              <div className="news-featured">
                <div className="featured-image-wrapper">
                  <img src={featuredArticle.imageUrl || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200'} alt={featuredArticle.title} className="featured-image" />
                  <div className="featured-badge">Tiêu điểm</div>
                </div>
                <div className="featured-info">
                  <div className="news-meta">
                    <span className="news-date">{new Date(featuredArticle.createdAt).toLocaleDateString('vi-VN')}</span>
                    {featuredArticle.author && <span className="news-author">• {featuredArticle.author.fullName || featuredArticle.author.email}</span>}
                  </div>
                  <h2 className="featured-title">{featuredArticle.title}</h2>
                  <p className="featured-excerpt">{featuredArticle.content.substring(0, 200)}...</p>
                  <button className="read-more-btn">Đọc tiếp <span className="arrow">→</span></button>
                </div>
              </div>
            )}

            {/* GRID ARTICLES */}
            {regularArticles.length > 0 && (
              <div className="news-grid">
                {regularArticles.map(article => (
                  <div key={article.newsId} className="news-card">
                    <div className="news-card-image">
                      <img src={article.imageUrl || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=600'} alt={article.title} />
                    </div>
                    <div className="news-card-content">
                      <div className="news-meta">
                        <span className="news-date">{new Date(article.createdAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <h3 className="news-card-title">{article.title}</h3>
                      <p className="news-card-excerpt">{article.content.substring(0, 100)}...</p>
                      <button className="read-more-link">Đọc thêm</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default News;
