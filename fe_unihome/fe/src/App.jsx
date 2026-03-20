import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Login from './pages/Login';
import Compare from './pages/Compare/Compare';
import AhpWizard from './pages/AhpWizard/AhpWizard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import RoomDetail from './pages/RoomDetail';
import AhpResults from './pages/AhpResults/AhpResults';
import News from './pages/News/News';
import Profile from './pages/Profile/Profile';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [favLoading, setFavLoading] = useState(false);
  const [ahpResultData, setAhpResultData] = useState(null);
  const favRef = useRef(null);

  // Fetch favorites when panel opens
  useEffect(() => {
    if (showFavorites && user) {
      setFavLoading(true);
      fetch(`http://localhost:5027/api/Favorites/details/${user.userId}`)
        .then(res => res.json())
        .then(data => {
          const list = Array.isArray(data) ? data : (data.$values || []);
          setFavorites(list);
        })
        .catch(err => console.error('Error fetching favorites:', err))
        .finally(() => setFavLoading(false));
    }
  }, [showFavorites, user]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (favRef.current && !favRef.current.contains(e.target)) {
        setShowFavorites(false);
      }
    };
    if (showFavorites) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFavorites]);

  return (
    <div className="layout">
      {/* HEADER */}
      {activeTab !== 'login' && activeTab !== 'admin' && (
        <header className="header">
          <div className="container header-container">
            <div className="logo" onClick={() => setActiveTab('home')} style={{ cursor: 'pointer' }}>
              <span className="logo-icon" style={{ color: 'var(--primary)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </span>
              UniHome
            </div>
            <nav className="nav">
              <a href="#" className={`nav-link ${activeTab === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('home'); }}>Trang chủ</a>
              <a href="#" className={`nav-link ${activeTab === 'rooms' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('rooms'); }}>Phòng trọ</a>
              <a href="#" className={`nav-link ${(activeTab === 'ahp' || activeTab === 'ahp_results') ? 'active' : ''}`} onClick={(e) => {
                e.preventDefault();
                setActiveTab('ahp');
              }}>So sánh</a>
              <a href="#" className={`nav-link ${activeTab === 'news' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('news'); }}>Tin tức</a>
              {user && user.roleId === 2 && (
                <a href="#" className={`nav-link ${activeTab === 'admin' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('admin'); }}>Quản trị</a>
              )}
            </nav>
            <div className="header-actions">
              <div className="search-bar">
                <span className="search-icon" style={{ color: '#9ca3af' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </span>
                <input type="text" placeholder="Tìm khu vực, tên đường..." />
              </div>
              {user ? (
                <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* Heart Icon for Favorites */}
                  <div ref={favRef} style={{ position: 'relative' }}>
                    <button
                      onClick={() => setShowFavorites(!showFavorites)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                      title="Phòng yêu thích"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill={showFavorites ? '#ef4444' : 'none'} stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>

                    {/* Favorites Dropdown */}
                    {showFavorites && (
                      <div className="favorites-dropdown">
                        <div className="favorites-dropdown-header">
                          <h4>❤️ Phòng yêu thích</h4>
                          <span style={{ fontSize: '12px', color: '#9ca3af' }}>{favorites.length} phòng</span>
                        </div>
                        <div className="favorites-dropdown-body">
                          {favLoading ? (
                            <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af' }}>Đang tải...</div>
                          ) : favorites.length > 0 ? (
                            favorites.map(room => (
                              <div
                                key={room.accommodationId}
                                className="favorites-item"
                                onClick={() => {
                                  setSelectedRoomId(room.accommodationId);
                                  setActiveTab('room_detail');
                                  setShowFavorites(false);
                                }}
                              >
                                <div className="favorites-item-info">
                                  <span className="favorites-item-name">{room.name}</span>
                                  <span className="favorites-item-address">{room.address}</span>
                                </div>
                                <span className="favorites-item-price">
                                  {room.monthlyPrice ? (room.monthlyPrice / 1000000).toFixed(1) + 'Tr' : 'Liên hệ'}
                                </span>
                              </div>
                            ))
                          ) : (
                            <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af' }}>
                              <div style={{ fontSize: '28px', marginBottom: '8px' }}>💔</div>
                              Chưa có phòng yêu thích nào
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {user?.fullName ? user.fullName.charAt(0).toUpperCase() : (user?.email ? user.email.charAt(0).toUpperCase() : 'U')}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span 
                      onClick={() => setActiveTab('profile')} 
                      style={{ fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'color 0.2s' }} 
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'} 
                      onMouseLeave={e => e.currentTarget.style.color = 'inherit'} 
                      title="Xem thông tin cá nhân"
                    >
                      {user?.fullName || (user?.email ? user.email.split('@')[0] : 'User')}
                    </span>
                    <span onClick={() => { setUser(null); setShowFavorites(false); }} style={{ fontSize: '12px', color: '#6b7280', cursor: 'pointer', textDecoration: 'underline' }}>Đăng xuất</span>
                  </div>
                </div>
              ) : (
                <button className="btn-primary" style={{ padding: '8px 24px', borderRadius: '6px', fontSize: '14px', fontWeight: '600' }} onClick={() => setActiveTab('login')}>
                  Đăng nhập
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* RENDER ACTIVE PAGE CONTENT */}
      {activeTab === 'home' && <Home />}
      {activeTab === 'rooms' && <Rooms setActiveTab={setActiveTab} setSelectedRoomId={setSelectedRoomId} user={user} />}
      {activeTab === 'login' && <Login setActiveTab={setActiveTab} setUser={setUser} />}
      {activeTab === 'ahp' && <AhpWizard setActiveTab={setActiveTab} user={user} onAhpComplete={(data) => setAhpResultData(data)} />}
      {activeTab === 'admin' && user && user.roleId === 2 && <AdminDashboard setActiveTab={setActiveTab} setUser={setUser} user={user} />}
      {activeTab === 'admin' && (!user || user.roleId !== 2) && (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h2>⛔ Bạn không có quyền truy cập trang này</h2>
          <p>Chỉ tài khoản Admin mới có thể truy cập.</p>
          <button className="btn-primary" onClick={() => setActiveTab(user ? 'home' : 'login')} style={{ marginTop: '16px', padding: '10px 24px', borderRadius: '8px' }}>
            {user ? 'Về trang chủ' : 'Đăng nhập'}
          </button>
        </div>
      )}
      {activeTab === 'room_detail' && <RoomDetail roomId={selectedRoomId} setActiveTab={setActiveTab} user={user} />}
      {activeTab === 'ahp_results' && <AhpResults setActiveTab={setActiveTab} setSelectedRoomId={setSelectedRoomId} ahpData={ahpResultData} />}
      {activeTab === 'news' && <News />}
      {activeTab === 'profile' && <Profile user={user} />}

      {/* FOOTER COMPACT */}
      {activeTab !== 'login' && activeTab !== 'admin' && (
        <footer className="footer-compact">
          <div className="container footer-compact-grid">
            <div>
              <div className="logo" style={{ marginBottom: '16px' }}>
                <span className="logo-icon" style={{ color: 'var(--primary)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </span>
                UniHome
              </div>
              <p>Giải pháp tìm kiếm phòng trọ thông minh dành cho sinh viên và người đi làm. Tối ưu lựa chọn bằng công nghệ.</p>
            </div>
            <div>
              <h4>Liên kết</h4>
              <ul>
                <li><a href="#">Về chúng tôi</a></li>
                <li><a href="#">Quy định đăng tin</a></li>
                <li><a href="#">Chính sách bảo mật</a></li>
              </ul>
            </div>
            <div>
              <h4>Liên hệ</h4>
              <ul>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  contact@unihome.vn
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  1900 1234
                </li>
              </ul>
            </div>
          </div>
          <div className="container">
            <div className="footer-compact-bottom">
              © 2024 UniHome Team. All rights reserved.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
