import React from 'react';
import './AhpWizard.css';

const Step3Complete = ({ onFinish }) => {
    return (
        <div>
            <div className="ahp-step-header">
                <div className="ahp-step-title" style={{ textTransform: 'none', color: '#1d4ed8' }}>Bước 5/5: Hoàn tất</div>
                <div className="ahp-step-progress-text">100%</div>
            </div>
            <div className="ahp-progress-track">
                <div className="ahp-progress-fill" style={{ width: '100%' }}></div>
            </div>
            <div className="ahp-step-subtitle">Thiết lập tiêu chí thành công</div>

            <div className="complete-container">
                <div className="success-icon-wrapper">
                    <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>

                <h1 className="complete-title">Chúc mừng! Hoàn tất thiết lập</h1>
                <p className="complete-desc">
                    Bạn đã hoàn thành việc thiết lập các tiêu chí AHP. UniHome đã sẵn sàng tìm kiếm phòng trọ tốt nhất dựa trên sở thích cá nhân của bạn.
                </p>

                <button className="btn-complete" onClick={onFinish}>
                    Xem kết quả phù hợp
                </button>
            </div>
        </div>
    );
};

export default Step3Complete;
