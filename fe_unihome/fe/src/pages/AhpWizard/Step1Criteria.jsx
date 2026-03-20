import React, { useState } from 'react';
import './AhpWizard.css';

const Step1Criteria = ({ onNext, onBack }) => {
    const amenitiesList = ['Siêu thị', 'Chợ', 'Phòng Gym', 'Công viên', 'Trường học'];
    const [selectedAmenities, setSelectedAmenities] = useState([]);

    const toggleAmenity = (amenity) => {
        if (selectedAmenities.includes(amenity)) {
            setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
        } else {
            setSelectedAmenities([...selectedAmenities, amenity]);
        }
    };

    const getSliderLabel = (val) => {
        if (val < 4) return 'THẤP';
        if (val < 7) return 'TRUNG BÌNH';
        return 'RẤT CAO';
    };

    const [sliders, setSliders] = useState({
        price: 8,
        distance: 7,
        area: 5,
        security: 8,
        amenity: 3
    });

    const handleSliderChange = (e, key) => {
        setSliders({ ...sliders, [key]: parseInt(e.target.value) });
    };

    return (
        <div>
            <div className="ahp-step-header">
                <div className="ahp-step-title">TIẾN TRÌNH</div>
                <div className="ahp-step-progress-text">40%</div>
            </div>
            <div className="ahp-progress-track">
                <div className="ahp-progress-fill" style={{ width: '40%' }}></div>
            </div>
            <div className="ahp-step-subtitle">BƯỚC 2: THIẾT LẬP TIÊU CHÍ. <span>Còn lại 2 bước để hoàn tất hồ sơ tìm kiếm của bạn.</span></div>

            <h1 className="ahp-main-title">Thiết lập tiêu chí lựa chọn nơi ở</h1>
            <p className="ahp-main-desc">
                Vui lòng điều chỉnh các thông số cụ thể và mức độ ưu tiên cho từng tiêu chí. Hệ thống AI của chúng tôi sẽ sử dụng phương pháp AHP để tính toán trọng số tối ưu nhất dựa trên lựa chọn của bạn.
            </p>

            <div className="ahp-wizard-content">
                {/* Left Column: Criteria Cards */}
                <div className="criteria-list">
                    {/* 1. Ngân sách */}
                    <div className="criteria-card">
                        <div className="criteria-card-header">
                            <div className="criteria-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                            </div>
                            1. Ngân sách hàng tháng (Price)
                        </div>
                        <div className="criteria-row">
                            <div className="criteria-input-group">
                                <label>Mức giá tối đa mong muốn</label>
                                <div className="criteria-input-wrapper">
                                    <input type="text" className="criteria-input" placeholder="Ví dụ: 5,000,000" />
                                    <span className="criteria-unit">VNĐ</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. Khoảng cách */}
                    <div className="criteria-card">
                        <div className="criteria-card-header">
                            <div className="criteria-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            </div>
                            2. Khoảng cách (Distance)
                        </div>
                        <div className="criteria-row">
                            <div className="criteria-input-group">
                                <label>Khoảng cách tối đa đến nơi làm/học</label>
                                <div className="criteria-input-wrapper">
                                    <input type="text" className="criteria-input" placeholder="Ví dụ: 5" />
                                    <span className="criteria-unit">km</span>
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* 3. An ninh */}
                    <div className="criteria-card">
                        <div className="criteria-card-header">
                            <div className="criteria-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            </div>
                            3. An ninh (Security)
                        </div>
                        <div className="criteria-row">
                            <div className="criteria-input-group">
                                <label>Yêu cầu bảo vệ/camera</label>
                                <select className="criteria-input" defaultValue="">
                                    <option value="" disabled hidden>Chọn yêu cầu an ninh</option>
                                    <option>Cần thiết 24/7</option>
                                    <option>Bình thường</option>
                                    <option>Không quan trọng</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* 4. Tiện ích */}
                    <div className="criteria-card">
                        <div className="criteria-card-header">
                            <div className="criteria-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            </div>
                            4. Tiện ích (Amenities)
                        </div>
                        <div className="criteria-row">
                            <div className="criteria-input-group">
                                <label>Tiện ích xung quanh (chọn nhiều)</label>
                                <div className="amenity-chips">
                                    {amenitiesList.map((amenity, idx) => (
                                        <div
                                            key={idx}
                                            className={`amenity-chip ${selectedAmenities.includes(amenity) ? 'selected' : ''}`}
                                            onClick={() => toggleAmenity(amenity)}
                                        >
                                            {amenity}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: Widgets */}
                <div className="criteria-sidebar">
                    <div className="ahp-widget">
                        <div className="ahp-widget-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                            AI Gợi ý ưu tiên
                        </div>
                        <p>Dựa trên xu hướng tìm kiếm hiện tại tại khu vực bạn đang quan tâm, <strong>Ngân sách</strong> và <strong>Khoảng cách</strong> thường là hai yếu tố quyết định hàng đầu để tối ưu thời gian di chuyển.</p>

                        <div className="ai-tip-card">
                            <div className="ai-tip-icon">TIP</div>
                            <div className="ai-tip-text">Hãy đặt ưu tiên Ngân sách mức Khác/Rất Cao nếu bạn muốn AI lọc gắt các phòng giá cao.</div>
                        </div>
                        <div className="ai-tip-card">
                            <div className="ai-tip-icon">HINT</div>
                            <div className="ai-tip-text">Khu vực Cầu Giấy đang có tình trạng kẹt xe, hãy cân nhắc giảm yêu cầu diện tích để có giá tốt.</div>
                        </div>
                    </div>

                    <div className="ahp-widget white">
                        <div className="ahp-widget-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                            Phương pháp AHP là gì?
                        </div>
                        <p>Analytic Hierarchy Process giúp cân đối các tiêu chí mâu thuẫn (như giá thấp nhưng diện tích rộng). Trọng số này giúp AI xếp hạng các căn hộ phù hợp nhất với "song thỏa hiệp" của bạn.</p>
                    </div>
                </div>
            </div>

            <div className="ahp-footer">
                <button className="btn-back" onClick={onBack}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Quay lại
                </button>
                <button className="btn-next" onClick={onNext}>
                    Tiếp tục
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>
        </div>
    );
};

export default Step1Criteria;
