import React, { useState } from 'react';
import './AhpWizard.css';

const Step1University = ({ onNext, onBack }) => {
    const [university, setUniversity] = useState('');

    const universities = [
        "Đại học FPT",
        "Đại học Bách Khoa",
        "Đại học Kinh Tế Quốc Dân",
        "Đại học Quốc Gia",
        "Học viện Bưu chính Viễn thông"
    ];

    return (
        <div>
            <div className="ahp-step-header">
                <div className="ahp-step-title">TIẾN TRÌNH</div>
                <div className="ahp-step-progress-text">15%</div>
            </div>
            <div className="ahp-progress-track">
                <div className="ahp-progress-fill" style={{ width: '15%' }}></div>
            </div>
            <div className="ahp-step-subtitle">BƯỚC 1: CHỌN TRƯỜNG ĐẠI HỌC. <span>Còn lại 3 bước để hoàn tất hồ sơ tìm kiếm của bạn.</span></div>

            <h1 className="ahp-main-title">Ngôi trường bạn đang theo học</h1>
            <p className="ahp-main-desc" style={{ maxWidth: '100%', textAlign: 'center' }}>
                UniHome sử dụng vị trí trường đại học để tính toán khoảng cách thông minh và đề xuất các khu vực trọ phù hợp nhất với việc đi lại của bạn mỗi ngày.
            </p>

            <div className="ahp-wizard-content" style={{ display: 'block' }}>
                <div className="criteria-card" style={{ maxWidth: '600px', margin: '40px auto' }}>
                    <div className="criteria-row" style={{ gridTemplateColumns: '1fr' }}>
                        <div className="criteria-input-group">
                            <label>Tên trường hoặc Địa chỉ cụ thể</label>
                            <div className="criteria-input-wrapper" style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    className="criteria-input"
                                    placeholder="Ví dụ: Đại học Bách Khoa Hà Nội..."
                                    value={university}
                                    onChange={(e) => setUniversity(e.target.value)}
                                    style={{ paddingLeft: '40px', paddingRight: '16px' }}
                                />
                                <svg
                                    width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                                >
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '24px' }}>
                        <p style={{ fontSize: '13px', color: '#6b7280', marginbottom: '12px', fontWeight: '500' }}>GỢI Ý PHỔ BIẾN:</p>
                        <div className="amenity-chips">
                            {universities.map((uni, idx) => (
                                <div
                                    key={idx}
                                    className={`amenity-chip ${university === uni ? 'selected' : ''}`}
                                    onClick={() => setUniversity(uni)}
                                >
                                    {uni}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="ahp-widget white" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="ahp-widget-title" style={{ color: '#059669' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        Tại sao vị trí lại quan trọng?
                    </div>
                    <p style={{ marginBottom: 0 }}>Khoảng cách đi lại chiếm tới 45% mức độ hài lòng về nơi ở của sinh viên. Bằng cách lấy trường làm trung tâm, AI sẽ tự động loại trừ các phòng trọ có tuyến đường thường xuyên kẹt xe để tiết kiệm thời gian của bạn.</p>
                </div>

            </div>

            <div className="ahp-footer">
                <button className="btn-back" onClick={onBack}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Quay lại
                </button>
                <button className="btn-next" onClick={onNext} disabled={!university} style={{ opacity: !university ? 0.5 : 1 }}>
                    Tiếp tục
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>
        </div>
    );
};

export default Step1University;
