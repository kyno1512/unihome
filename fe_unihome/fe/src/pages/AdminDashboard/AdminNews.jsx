import React, { useState, useEffect } from 'react';

const AdminNews = ({ user }) => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentNews, setCurrentNews] = useState(null);

  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5027/api/News');
      if (!response.ok) throw new Error('Không thể tải danh sách tin tức');
      const data = await response.json();
      setNewsList(Array.isArray(data) ? data : (data.$values || []));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (news = null) => {
    setCurrentNews(news);
    if (news) {
      setTitle(news.title);
      setContent(news.content);
      setImageUrl(news.imageUrl || '');
      setIsPublished(news.isPublished);
    } else {
      setTitle('');
      setContent('');
      setImageUrl('');
      setIsPublished(true);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentNews(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      content,
      imageUrl,
      isPublished,
      authorId: user?.userId || null
    };

    try {
      const url = currentNews 
        ? `http://localhost:5027/api/News/${currentNews.newsId}` 
        : 'http://localhost:5027/api/News';
      
      const method = currentNews ? 'PUT' : 'POST';
      
      if (currentNews) {
          payload.newsId = currentNews.newsId;
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Đã có lỗi xảy ra khi lưu tin tức');
      
      await fetchNews();
      handleCloseModal();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tin tức này?')) return;
    
    try {
      const response = await fetch(`http://localhost:5027/api/News/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Lỗi khi xóa');
      await fetchNews();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="admin-content-inner">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Quản lý Tin Tức</h2>
        <button className="btn-primary" onClick={() => handleOpenModal()} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Thêm Tin Tức
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '16px' }}>{error}</div>}

      <div className="table-container" style={{ overflowX: 'auto', background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center' }}>Đang tải...</div>
        ) : (
          <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>ID</th>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>Tiêu đề</th>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>Hình ảnh</th>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>Trạng thái</th>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>Ngày tạo</th>
                <th style={{ padding: '16px', fontWeight: 'bold' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {newsList.map((news) => (
                <tr key={news.newsId} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '16px' }}>#{news.newsId}</td>
                  <td style={{ padding: '16px', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{news.title}</td>
                  <td style={{ padding: '16px' }}>
                    {news.imageUrl ? (
                      <img src={news.imageUrl} alt="thumbnail" style={{ width: '50px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    ) : (
                      <span style={{ color: '#94a3b8' }}>Không có</span>
                    )}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '99px', 
                      fontSize: '12px', 
                      fontWeight: '500',
                      background: news.isPublished ? '#dcfce7' : '#f1f5f9',
                      color: news.isPublished ? '#166534' : '#475569'
                    }}>
                      {news.isPublished ? 'Đã xuất bản' : 'Bản nháp'}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>{new Date(news.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td style={{ padding: '16px' }}>
                    <button onClick={() => handleOpenModal(news)} style={{ marginRight: '8px', cursor: 'pointer', background: 'none', border: 'none', color: '#3b82f6' }}>Sửa</button>
                    <button onClick={() => handleDelete(news.newsId)} style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#ef4444' }}>Xóa</button>
                  </td>
                </tr>
              ))}
              {newsList.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>Chưa có bài viết nào.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: '16px', width: '90%', maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto', padding: '32px' }}>
            <h3 style={{ marginTop: 0, fontSize: '24px', marginBottom: '24px' }}>
              {currentNews ? 'Sửa Tin Tức' : 'Thêm Tin Tức Mới'}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Tiêu đề <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  required 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  placeholder="Nhập tiêu đề bài viết..."
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Hình ảnh (URL)</label>
                <input 
                  type="url" 
                  value={imageUrl} 
                  onChange={(e) => setImageUrl(e.target.value)} 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  placeholder="https://example.com/image.jpg"
                />
                {imageUrl && <img src={imageUrl} alt="Preview" style={{ marginTop: '12px', height: '100px', borderRadius: '8px', objectFit: 'cover' }} />}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Nội dung <span style={{ color: 'red' }}>*</span></label>
                <textarea 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)} 
                  required 
                  rows={8}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }}
                  placeholder="Nhập nội dung bài viết..."
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '500', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={isPublished} 
                    onChange={(e) => setIsPublished(e.target.checked)} 
                    style={{ width: '20px', height: '20px' }}
                  />
                  Xuất bản ngay
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                <button type="button" onClick={handleCloseModal} style={{ padding: '12px 24px', borderRadius: '8px', background: '#f1f5f9', border: 'none', cursor: 'pointer', fontWeight: '600' }}>Hủy</button>
                <button type="submit" className="btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', fontWeight: '600', border: 'none' }}>
                  {currentNews ? 'Cập nhật' : 'Tạo mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminNews;
