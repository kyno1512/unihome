import React, { useState, useEffect } from 'react';
import './RoomDetail.css';

const RoomDetail = ({ roomId, setActiveTab, user }) => {
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reviews, setReviews] = useState([]);
    const [isFavorite, setIsFavorite] = useState(false);

    // Review form state
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchRoomDetails = async () => {
            try {
                // Fetch room info
                const resRoom = await fetch(`http://localhost:5027/api/choo/${roomId}`);
                if (resRoom.ok) {
                    setRoom(await resRoom.json());
                }

                // Fetch reviews
                const resReviews = await fetch(`http://localhost:5027/api/reviews/${roomId}`);
                if (resReviews.ok) {
                    setReviews(await resReviews.json());
                }

                // Fetch favorites if user is logged in
                if (user && user.userId) {
                    const resFav = await fetch(`http://localhost:5027/api/favorites/${user.userId}`);
                    if (resFav.ok) {
                        const favIds = await resFav.json();
                        setIsFavorite(favIds.includes(roomId));
                    }
                }

            } catch (error) {
                console.error("Error fetching room details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (roomId) fetchRoomDetails();
    }, [roomId, user]);

    const formatPrice = (price) => {
        if (!price) return 'Liên hệ';
        return (price / 1000000).toFixed(1) + ' triệu/tháng';
    };

    const handleToggleFavorite = async () => {
        if (!user) {
            setActiveTab('login');
            return;
        }

        try {
            const res = await fetch('http://localhost:5027/api/favorites/toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.userId, accommodationId: roomId })
            });

            if (res.ok) {
                const data = await res.json();
                setIsFavorite(data.isFavorite);
            }
        } catch (error) {
            console.error("Error toggling favorite:", error);
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            alert("Vui lòng chọn số sao đánh giá!");
            return;
        }
        if (!comment.trim()) {
            alert("Vui lòng nhập nội dung đánh giá!");
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch('http://localhost:5027/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.userId,
                    accommodationId: roomId,
                    rating: rating,
                    comment: comment
                })
            });

            if (res.ok) {
                // Refresh reviews
                const resReviews = await fetch(`http://localhost:5027/api/reviews/${roomId}`);
                if (resReviews.ok) {
                    setReviews(await resReviews.json());
                }
                // Reset form
                setRating(0);
                setComment('');
            }
        } catch (error) {
            console.error("Error submitting review:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Đang tải thông tin phòng...</div>;
    if (!room) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Không tìm thấy phòng trọ này.</div>;

    return (
        <main className="container room-detail-container">
            <button className="back-btn" onClick={() => setActiveTab('rooms')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Quay lại danh sách
            </button>

            <div className="room-detail-hero">
                <div
                    className="room-detail-image"
                    style={{ backgroundImage: `url(${room.imageUrl || '/placeholder.png'})` }}
                />

                <div className="room-info-header">
                    <div>
                        <h1 className="room-detail-title">{room.name}</h1>
                        <div className="room-detail-address">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            {room.address}
                        </div>
                    </div>
                    <div>
                        <div className="room-detail-price">
                            {formatPrice(room.monthlyPrice)?.split('/')[0]}
                            <span>/tháng</span>
                        </div>
                        <div className="actions-group">
                            <button className={`btn-favorite ${isFavorite ? 'active' : ''}`} onClick={handleToggleFavorite}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                                {isFavorite ? 'Đã lưu' : 'Lưu tin'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="room-stats-grid">
                    <div className="stat-item">
                        <span className="stat-label">Diện tích</span>
                        <span className="stat-value">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
                            {room.areaM2 ? `${room.areaM2} m²` : 'Không có'}
                        </span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Sức chứa</span>
                        <span className="stat-value">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            Tối đa {room.maxPeople} người
                        </span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Loại phòng</span>
                        <span className="stat-value">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3zM3 9h18M9 21V9"></path></svg>
                            {room.typeName || 'Phòng trọ'}
                        </span>
                    </div>
                </div>

                {/* Tiện ích */}
                {room.amenities && room.amenities.length > 0 && (
                    <div className="room-amenities">
                        <h3 className="section-title">Tiện ích</h3>
                        <div className="amenities-grid">
                            {room.amenities.map((amenity) => (
                                <div className="amenity-item" key={amenity.amenityId}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                    {amenity.amenityName}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* An ninh */}
                {room.securityFeatures && room.securityFeatures.length > 0 && (
                    <div className="room-amenities">
                        <h3 className="section-title">An ninh</h3>
                        <div className="amenities-grid">
                            {room.securityFeatures.map((sec) => (
                                <div className="security-item" key={sec.securityId}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    </svg>
                                    {sec.securityName}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="room-description">
                    <h3 className="section-title">Mô tả chi tiết</h3>
                    <div className="description-text">
                        {room.description || 'Chưa có thông tin mô tả chi tiết cho phòng trọ này.'}
                    </div>
                </div>
            </div>

            <div className="reviews-section">
                <h3 className="section-title">Đánh giá & Bình luận ({reviews.length})</h3>

                {user ? (
                    <form className="review-form" onSubmit={handleSubmitReview}>
                        <div className="review-form-title">Đăng đánh giá của bạn</div>
                        <div className="star-rating-input">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className={`star-btn ${star <= rating ? 'active' : ''}`}
                                    onClick={() => setRating(star)}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                    </svg>
                                </button>
                            ))}
                        </div>
                        <textarea
                            className="review-textarea"
                            placeholder="Chia sẻ trải nghiệm của bạn về phòng trọ này..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                        <button type="submit" className="btn-primary" disabled={isSubmitting}>
                            {isSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}
                        </button>
                    </form>
                ) : (
                    <div className="login-prompt">
                        <p>Bạn phải đăng nhập để có thể đánh giá và bình luận</p>
                        <button className="btn-primary" onClick={() => setActiveTab('login')}>Đăng nhập ngay</button>
                    </div>
                )}

                <div className="review-list">
                    {reviews.length > 0 ? (
                        reviews.map((rev) => (
                            <div className="review-item" key={rev.feedbackId}>
                                <div className="review-header">
                                    <div className="reviewer-name">{rev.userName}</div>
                                    <div className="review-stars">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} fill={i < rev.rating ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                                <div className="review-content">{rev.comment}</div>
                            </div>
                        ))
                    ) : (
                        <div style={{ color: '#6b7280', fontStyle: 'italic' }}>Chưa có đánh giá nào cho phòng trọ này. Hãy là người đầu tiên!</div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default RoomDetail;
