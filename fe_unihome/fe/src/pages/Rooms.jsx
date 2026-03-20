import React, { useState, useEffect } from 'react';

const Rooms = ({ setActiveTab, setSelectedRoomId, user }) => {
    const [rooms, setRooms] = useState([]);
    const [allRooms, setAllRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [roomTypes, setRoomTypes] = useState([]);
    const [selectedType, setSelectedType] = useState(null);
    const [favoriteIds, setFavoriteIds] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch rooms
                const roomRes = await fetch('http://localhost:5027/api/choo');
                if (roomRes.ok) {
                    const roomData = await roomRes.json();
                    setRooms(roomData);
                    setAllRooms(roomData);
                }

                // Fetch room types
                const typeRes = await fetch('http://localhost:5027/api/choo/types');
                if (typeRes.ok) {
                    const typeData = await typeRes.json();
                    setRoomTypes(typeData);
                }

                // Fetch user favorites
                if (user) {
                    const favRes = await fetch(`http://localhost:5027/api/Favorites/list/${user.userId}`);
                    if (favRes.ok) {
                        const favData = await favRes.json();
                        const favList = Array.isArray(favData) ? favData : (favData.$values || []);
                        setFavoriteIds(favList);
                    }
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    const toggleFavorite = async (e, accommodationId) => {
        e.stopPropagation();
        if (!user) {
            alert('Vui lòng đăng nhập để lưu yêu thích!');
            setActiveTab('login');
            return;
        }
        try {
            const res = await fetch('http://localhost:5027/api/Favorites/Toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.userId, accommodationId })
            });
            if (res.ok) {
                const data = await res.json();
                if (data.isFavorite) {
                    setFavoriteIds(prev => [...prev, accommodationId]);
                } else {
                    setFavoriteIds(prev => prev.filter(id => id !== accommodationId));
                }
            }
        } catch (err) {
            console.error("Error toggling favorite:", err);
        }
    };

    const handleTypeClick = (typeId) => {
        if (selectedType === typeId) {
            // Bỏ chọn => hiện tất cả
            setSelectedType(null);
            setRooms(allRooms);
        } else {
            setSelectedType(typeId);
            const filtered = allRooms.filter(room => room.typeId === typeId);
            setRooms(filtered);
        }
    };

    const formatPrice = (price) => {
        if (!price) return 'Liên hệ';
        return (price / 1000000).toFixed(1) + 'tr';
    };

    return (
        <main className="container main-layout">
            {/* SIDEBAR - Menu chọn loại trọ */}
            <aside className="sidebar">
                <div className="filter-box">
                    <div className="filter-header">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                            <path d="M3 3h18v18H3zM3 9h18M9 21V9"></path>
                        </svg>
                        Loại phòng trọ
                    </div>

                    <div className="filter-group">
                        <div className="room-type-menu">
                            {/* Nút "Tất cả" */}
                            <div
                                className={`room-type-item ${selectedType === null ? 'active' : ''}`}
                                onClick={() => { setSelectedType(null); setRooms(allRooms); }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="3" width="7" height="7"></rect>
                                    <rect x="14" y="14" width="7" height="7"></rect>
                                    <rect x="3" y="14" width="7" height="7"></rect>
                                </svg>
                                <span>Tất cả</span>
                                <span className="room-type-count">{allRooms.length}</span>
                            </div>

                            {/* Các loại phòng từ API */}
                            {roomTypes.map((type) => {
                                const count = allRooms.filter(r => r.typeId === type.typeId).length;
                                return (
                                    <div
                                        key={type.typeId}
                                        className={`room-type-item ${selectedType === type.typeId ? 'active' : ''}`}
                                        onClick={() => handleTypeClick(type.typeId)}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                                        </svg>
                                        <span>{type.typeName}</span>
                                        <span className="room-type-count">{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="ahp-banner">
                    <div className="ahp-banner-title">Tìm phòng tối ưu?</div>
                    <p className="ahp-banner-desc">Sử dụng thuật toán AHP để tìm phòng phù hợp nhất với tiêu chí cá nhân của bạn.</p>
                    <button className="btn-ahp" onClick={() => setActiveTab('ahp')}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                        Lọc thông minh AHP
                    </button>
                </div>
            </aside>

            {/* CONTENT AREA */}
            <section className="content-area">
                <div className="content-header">
                    <div>
                        <h1 className="page-title">Danh sách phòng trọ</h1>
                        <p className="page-subtitle">Khám phá hơn 1,200 chỗ ở tuyệt vời quanh bạn</p>
                    </div>
                    <div className="sort-box">
                        Sắp xếp:
                        <select className="sort-select">
                            <option>Mới nhất</option>
                            <option>Giá thấp đến cao</option>
                            <option>Giá cao đến thấp</option>
                        </select>
                    </div>
                </div>

                <div className="room-grid">
                    {loading ? (
                        <div style={{ padding: '20px', gridColumn: 'span 2', textAlign: 'center' }}>Đang tải danh sách phòng...</div>
                    ) : rooms.length > 0 ? (
                        rooms.map((room, index) => (
                            <div
                                className="room-card"
                                key={room.accommodationId}
                                onClick={() => {
                                    setSelectedRoomId(room.accommodationId);
                                    setActiveTab('room_detail');
                                }}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="card-image" style={{ backgroundImage: `url(${room.imageUrl})` }}>
                                    <div
                                        className="heart-btn"
                                        onClick={(e) => toggleFavorite(e, room.accommodationId)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24"
                                            fill={favoriteIds.includes(room.accommodationId) ? '#ef4444' : 'none'}
                                            stroke={favoriteIds.includes(room.accommodationId) ? '#ef4444' : 'currentColor'}
                                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        >
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <div className="card-title-price">
                                        <h3 className="card-title" title={room.name} style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{room.name}</h3>
                                        <div className="card-price">{formatPrice(room.monthlyPrice)}<span>/tháng</span></div>
                                    </div>
                                    <div className="card-location" title={room.address} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                            <circle cx="12" cy="10" r="3"></circle>
                                        </svg>
                                        {room.address}
                                    </div>
                                    <div className="card-features">
                                        <span className="feature-item">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
                                            {room.areaM2 ? `${room.areaM2}m²` : '??? m²'}
                                        </span>
                                        <span className="feature-item">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                            Phòng {room.maxPeople} người
                                        </span>
                                        <span className="feature-item">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3zM3 9h18M9 21V9"></path></svg>
                                            {room.typeName || 'Phòng trọ'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ padding: '20px', gridColumn: 'span 2', textAlign: 'center' }}>Không có phòng nào.</div>
                    )}
                </div>

                <div className="pagination">
                    <button className="page-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                    </button>
                    <button className="page-btn active">1</button>
                    <button className="page-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            </section>
        </main>
    );
};

export default Rooms;
