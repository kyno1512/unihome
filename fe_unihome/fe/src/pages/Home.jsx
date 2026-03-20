import React from 'react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text-side">
                        <div className="hero-badge">✨ NỀN TẢNG THÔNG MINH AHP</div>
                        <h1 className="hero-title" style={{ fontSize: '2.4rem', lineHeight: '1.4' }}>
                            Ứng dụng <span className="highlight-blue">AHP kết hợp AI</span> trong hệ hỗ trợ ra quyết định lựa chọn nơi ở cho sinh viên
                        </h1>
                        <p className="hero-description">
                            Hệ thống đề xuất phòng trọ thông minh giúp bạn đưa ra quyết định
                            chính xác và nhanh chóng nhất dựa trên nhu cầu cá nhân và phân tích đa tiêu chí.
                        </p>
                        <div className="hero-actions">
                            <button className="btn-primary hero-btn">
                                Bắt đầu tìm phòng
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </button>
                            <button className="btn-secondary hero-btn">Xem bản đồ</button>
                        </div>
                        <div className="hero-stats">
                            <div className="avatar-group">
                                <div className="avatar bg-gray"></div>
                                <div className="avatar bg-gray"></div>
                                <div className="avatar bg-blue text-white">+5k</div>
                            </div>
                            <span className="stats-text">sinh viên đã tìm được phòng trọ ưng ý</span>
                        </div>
                    </div>
                    <div className="hero-image-side">
                        <div className="image-wrapper">
                            {/* Using the generated hero image */}
                            <img src="/hero-image.png" alt="Phòng trọ sinh viên" className="hero-img" />
                            <div className="verified-badge">
                                <span className="check-icon">✓</span>
                                <div>
                                    <div className="verified-title">ĐÃ XÁC THỰC</div>
                                    <div className="verified-subtitle">Phòng trọ an toàn 100%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Features Section */}
            <section className="tech-section">
                <div className="container">
                    <h2 className="section-title">Công nghệ dẫn đầu xu hướng</h2>
                    <p className="section-subtitle">
                        Chúng tôi kết hợp Thuật toán ra quyết định đa tiêu chí AHP và AI để cá nhân hóa trải nghiệm tìm kiếm của bạn.
                    </p>
                    <div className="tech-grid">
                        <div className="tech-card">
                            <div className="tech-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg></div>
                            <h3>Thuật toán AHP</h3>
                            <p>Hệ thống tự động phân tích và xếp hạng các phòng trọ dựa trên trọng số các tiêu chí: Giá cả, Vị trí, Tiện ích, và An ninh. Giúp bạn chọn ra căn phòng tối ưu nhất.</p>
                            <img src="/home-student.png" alt="Student finding room" className="tech-image-real" />
                        </div>
                        <div className="tech-card">
                            <div className="tech-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></div>
                            <h3>AI Recommendation</h3>
                            <p>Trí tuệ nhân tạo học hỏi từ hành vi và sở thích của sinh viên để đưa ra những gợi ý "may đo" riêng cho bạn. Càng tìm kiếm, hệ thống càng hiểu bạn.</p>
                            <img src="/home-room-1.png" alt="Smart room suggestion" className="tech-image-real" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Student Environment Section */}
            <section className="env-section">
                <div className="container">
                    <div className="env-header">
                        <div>
                            <h2 className="section-title text-left">Môi trường sống lý tưởng cho sinh viên</h2>
                            <p className="section-subtitle text-left mb-0">Hàng ngàn sinh viên đã tìm thấy người bạn cùng phòng và không gian sống mơ ước.</p>
                        </div>
                        <a href="#" className="see-all-link">Xem tất cả hình ảnh →</a>
                    </div>
                    <div className="env-grid">
                        <img src="/home-room-wide.png" alt="Phòng trọ gác lửng" className="env-image-main-real" />
                        <div className="env-image-sub-grid">
                            <img src="/home-room-1.png" alt="Góc học tập" className="env-image-sub-real" />
                            <img src="/home-room-2.png" alt="Khu bếp nhỏ" className="env-image-sub-real" />
                            <img src="/hero-image.png" alt="Phòng trọ sinh viên" className="env-image-sub-real wide" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-box">
                        <h2>Sẵn sàng để tìm tổ ấm mới?</h2>
                        <p>Đừng để việc tìm phòng trở thành nỗi lo lắng. Hãy để UniHome đồng hành cùng bạn trên con đường chinh phục tri thức.</p>
                        <div className="cta-actions">
                            <button className="btn-light">Tìm phòng ngay</button>
                            <button className="btn-outline-light">Liên hệ tư vấn</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
