import React, { useState, useEffect } from 'react';
import { MapPin, ArrowRight, ChevronRight } from 'lucide-react';
import './Step2PreliminaryResults.css';

const BADGE_LABELS = ['PHỔ BIẾN', 'CAO CẤP', 'GIÁ TỐT', 'GẦN TRƯỜNG'];
const BADGE_COLORS = ['#00b4d8', '#f59e0b', '#10b981', '#8b5cf6'];

const Step2PreliminaryResults = ({ onNext, onBack, formData, onRoomsReady }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFilteredRooms = async () => {
            try {
                // Build filter request from Step 1 formData
                const filterBody = {};
                
                // Note: university field stores school name from the dropdown
                if (formData.university) {
                    filterBody.schoolName = formData.university;
                }
                if (formData.maxPrice > 0) {
                    filterBody.maxPrice = formData.maxPrice;
                }
                if (formData.accommodationType && formData.accommodationType.length > 0) {
                    filterBody.accommodationTypes = formData.accommodationType;
                }
                if (formData.amenities && formData.amenities.length > 0) {
                    filterBody.amenities = formData.amenities;
                }
                if (formData.security && formData.security.length > 0) {
                    filterBody.securityFeatures = formData.security;
                }
                // Convert distance dropdown to maxDistanceKm
                if (formData.distance) {
                    const distanceMap = {
                        'dưới 2km': 2,
                        '2km - 5km': 5,
                        '5km - 10km': 10,
                        'trên 10km': 50
                    };
                    const km = distanceMap[formData.distance];
                    if (km) {
                        filterBody.maxDistanceKm = km;
                    }
                }

                console.log('Filter body:', JSON.stringify(filterBody));

                const response = await fetch('http://localhost:5027/api/choo/filter', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(filterBody)
                });
                
                console.log('Response status:', response.status);

                if (response.ok) {
                    const data = await response.json();
                    console.log('Filter response:', data);
                    // Handle both array and wrapped object responses
                    const roomList = Array.isArray(data) ? data : (data.$values || []);
                    setRooms(roomList);
                    if (onRoomsReady) onRoomsReady(roomList);
                } else {
                    console.error('Filter API error:', response.status, await response.text());
                }
            } catch (error) {
                console.error("Error fetching filtered rooms:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFilteredRooms();
    }, [formData]);

    const formatPrice = (price) => {
        if (!price) return 'Liên hệ';
        return (price / 1000000).toFixed(1) + 'Tr';
    };

    const progressPercent = 66;

    return (
        <div className="prelim-results-container">
            {/* Progress Header */}
            <div className="prelim-progress-header">
                <div className="prelim-progress-info">
                    <span className="prelim-step-label">BƯỚC 2 TRÊN 3</span>
                    <h2 className="prelim-step-title">Kết quả sơ bộ</h2>
                </div>
                <div className="prelim-progress-circle">
                    <svg viewBox="0 0 36 36" className="prelim-circular-chart">
                        <path className="prelim-circle-bg"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path className="prelim-circle-fill"
                            strokeDasharray={`${progressPercent}, 100`}
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <text x="18" y="20.35" className="prelim-circle-text">{progressPercent}%</text>
                    </svg>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="prelim-progress-steps">
                <div className="prelim-step done">
                    <span className="prelim-step-dot done"></span>
                    1. Thiết lập tiêu chí
                </div>
                <div className="prelim-step active">
                    <span className="prelim-step-dot active"></span>
                    2. Phòng trọ sơ bộ
                </div>
                <div className="prelim-step">
                    <span className="prelim-step-dot"></span>
                    3. So sánh tiêu chí
                </div>
            </div>

            {/* Breadcrumb */}
            <div className="prelim-breadcrumb">
                <span>Trang chủ</span>
                <ChevronRight size={14} />
                <span>Thiết lập</span>
                <ChevronRight size={14} />
                <span className="active">Kết quả sơ bộ</span>
            </div>

            {/* Title Section */}
            <h1 className="prelim-title">Phòng trọ phù hợp với ngân sách của bạn</h1>
            <p className="prelim-subtitle">
                Dựa trên tiêu chí giá thuê và vị trí gần khu vực bạn đã chọn. Hãy chọn các phòng bạn quan tâm để tiến hành so sánh chuyên sâu (AHP).
            </p>

            {/* Room Grid */}
            {loading ? (
                <div className="prelim-loading">Đang tải danh sách phòng...</div>
            ) : rooms.length > 0 ? (
                <div className="prelim-room-grid">
                    {rooms.map((room, index) => {
                        const badgeIndex = index % BADGE_LABELS.length;

                        return (
                            <div className="prelim-room-card" key={room.accommodationId}>
                                {/* Badge */}
                                <div className="prelim-badge" style={{ backgroundColor: BADGE_COLORS[badgeIndex] }}>
                                    {BADGE_LABELS[badgeIndex]}
                                </div>

                                {/* Image */}
                                <div className="prelim-room-image">
                                    <img
                                        src={`https://picsum.photos/400/250?random=${room.accommodationId}`}
                                        alt={room.name}
                                        onError={(e) => { e.target.src = `https://picsum.photos/400/250?random=${index}`; }}
                                    />
                                </div>

                                {/* Content */}
                                <div className="prelim-room-content">
                                    <h3 className="prelim-room-name">{room.name}</h3>
                                    <div className="prelim-room-details">
                                        <span className="prelim-room-price">
                                            <span className="price-icon">💰</span> {formatPrice(room.monthlyPrice)}/tháng
                                        </span>
                                        {room.distanceKm != null && (
                                            <span className="prelim-room-distance">
                                                <MapPin size={14} /> {room.distanceKm}km
                                            </span>
                                        )}
                                    </div>
                                    {room.typeName && (
                                        <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '6px' }}>
                                            🏠 {room.typeName}
                                        </div>
                                    )}
                                    <div className="prelim-room-amenities">
                                        {room.amenities && room.amenities.map((a, i) => (
                                            <span className="prelim-amenity-tag" key={i}>{a}</span>
                                        ))}
                                        {room.securityFeatures && room.securityFeatures.map((s, i) => (
                                            <span className="prelim-amenity-tag" key={`sec-${i}`} style={{ background: '#dbeafe', color: '#1d4ed8' }}>🛡️ {s}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="prelim-empty">
                    <p>Không tìm thấy phòng phù hợp với tiêu chí của bạn.</p>
                    <p>Hãy thử điều chỉnh lại tiêu chí ở bước trước.</p>
                </div>
            )}

            {/* Footer */}
            <div className="prelim-footer">
                <div className="prelim-footer-info">
                    <strong>{rooms.length} phòng</strong> đã được lọc theo ngân sách của bạn.
                </div>
                <div className="prelim-footer-actions">
                    <button className="btn-back" onClick={onBack}>
                        Quay lại
                    </button>
                    <button className="prelim-btn-continue" onClick={onNext}>
                        Tiếp tục so sánh chi tiết (AHP)
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step2PreliminaryResults;
