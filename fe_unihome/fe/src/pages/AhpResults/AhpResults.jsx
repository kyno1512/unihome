import React from 'react';
import './AhpResults.css';

const AhpResults = ({ setActiveTab, setSelectedRoomId, ahpData }) => {
    const hasData = ahpData && ahpData.rooms && ahpData.rooms.length > 0;
    const rooms = hasData ? [...ahpData.rooms].sort((a, b) => a.rank - b.rank) : [];
    const criteriaWeights = hasData ? ahpData.criteriaWeights : [0.25, 0.25, 0.25, 0.25];

    const criteriaLabels = ['Giá', 'Vị trí', 'An ninh', 'Tiện nghi'];
    const criteriaIcons = ['💰', '📍', '🛡️', '🏠'];
    const criteriaColors = ['#f59e0b', '#3b82f6', '#8b5cf6', '#10b981'];

    const formatPrice = (price) => {
        if (!price) return 'Liên hệ';
        return (price / 1000000).toFixed(1) + 'Tr/tháng';
    };

    if (!hasData) {
        return (
            <main className="container ahp-results-container">
                <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
                    <h2>Chưa có kết quả AHP</h2>
                    <p style={{ color: '#64748b', marginBottom: '24px' }}>Vui lòng thực hiện so sánh AHP trước để xem kết quả.</p>
                    <button className="btn-primary" onClick={() => setActiveTab('ahp')} style={{ padding: '12px 32px', borderRadius: '8px', fontSize: '15px' }}>
                        Bắt đầu so sánh AHP
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="container ahp-results-container">
            <h1 className="results-title">Kết quả so sánh của bạn</h1>
            <p className="results-subtitle">
                Dưới đây là những phòng trọ tốt nhất dựa trên các ưu tiên của bạn đã được phân tích qua thuật toán AHP.
            </p>

            <div className="ahp-analysis-section">
                {/* Trọng số ưu tiên */}
                <div className="ahp-card ahp-weights-card">
                    <div className="ahp-card-header">
                        <div className="ahp-card-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                            Trọng số ưu tiên (%)
                        </div>
                    </div>
                    <div className="weights-list">
                        {criteriaLabels.map((label, i) => (
                            <div className="weight-item" key={i}>
                                <div className="weight-info">
                                    <span>{criteriaIcons[i]} {label}</span>
                                    <span className="weight-pct">{(criteriaWeights[i] * 100).toFixed(1)}%</span>
                                </div>
                                <div className="weight-bar-bg">
                                    <div className="weight-bar-fill" style={{ width: `${criteriaWeights[i] * 100}%`, background: criteriaColors[i] }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="btn-adjust" onClick={() => setActiveTab('ahp')}>
                        Điều chỉnh ưu tiên
                    </button>
                </div>

                {/* Phương án - Kết quả AHP */}
                <div className="ahp-card ahp-matrix-card">
                    <div className="ahp-card-header">
                        <div className="ahp-card-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                            Trọng số phương án (AHP)
                        </div>
                    </div>
                    <table className="ahp-matrix-table">
                        <thead>
                            <tr>
                                <th>Phương án</th>
                                {criteriaLabels.map((label, i) => (
                                    <th key={i}>{label}</th>
                                ))}
                                <th>Trọng số</th>
                                <th>%</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rooms.map((room) => (
                                <tr key={room.accommodationId} className={room.rank === 1 ? 'ahp-rank-1-row' : ''}>
                                    <td>{room.name || `Trọ ${room.rank}`}</td>
                                    <td>{room.priceWeight?.toFixed(4) ?? '—'}</td>
                                    <td>{room.distanceWeight?.toFixed(4) ?? '—'}</td>
                                    <td>{room.securityWeight?.toFixed(4) ?? '—'}</td>
                                    <td>{room.amenityWeight?.toFixed(4) ?? '—'}</td>
                                    <td style={{ fontWeight: 700 }}>{room.ahpScore?.toFixed(4) ?? '—'}</td>
                                    <td style={{ fontWeight: 700, color: '#0f172a' }}>{room.ahpPercent?.toFixed(2) ?? '—'}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="recommended-rooms-header">
                <h2 className="section-title">Phòng trọ đề xuất cho bạn</h2>
            </div>

            <div className="room-grid">
                {rooms.map((room) => (
                    <div className="room-card" key={room.accommodationId}>
                        <div className="card-image" style={{ backgroundImage: `url(https://picsum.photos/400/250?random=${room.accommodationId})` }}>
                            <div className={`match-badge ${room.rank === 1 ? 'gold' : room.rank === 2 ? 'silver' : room.rank === 3 ? 'bronze' : ''}`}>
                                {room.rank === 1 && '🥇'}
                                {room.rank === 2 && '🥈'}
                                {room.rank === 3 && '🥉'}
                                {room.rank > 3 && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>}
                                {' '}{room.ahpPercent?.toFixed(2)}% Độ phù hợp
                            </div>
                            <div className="heart-btn light" onClick={(e) => {
                                e.stopPropagation();
                            }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </div>
                        </div>
                        <div className="card-content">
                            <div className="card-title-price">
                                <h3 className="card-title" title={room.name}>{room.name}</h3>
                                <div className="card-price blue">{formatPrice(room.monthlyPrice)}</div>
                            </div>
                            <div className="card-location" title={room.address}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                {room.address}
                            </div>
                            <div className="card-features">
                                {room.distanceKm != null && (
                                    <span className="feature-item">
                                        📍 {room.distanceKm}km
                                    </span>
                                )}
                                {room.areaM2 && (
                                    <span className="feature-item">
                                        📐 {room.areaM2}m²
                                    </span>
                                )}
                                {room.amenities && room.amenities.length > 0 && (
                                    <span className="feature-item">
                                        🏠 {room.amenities.length} tiện nghi
                                    </span>
                                )}
                                {room.securityFeatures && room.securityFeatures.length > 0 && (
                                    <span className="feature-item">
                                        🛡️ {room.securityFeatures.length} an ninh
                                    </span>
                                )}
                            </div>
                            <button
                                className="btn-view-detail"
                                onClick={() => {
                                    setSelectedRoomId(room.accommodationId);
                                    setActiveTab('room_detail');
                                }}
                            >
                                Xem chi tiết
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default AhpResults;
