import React, { useState, useEffect } from 'react';
import './Compare.css';

function Compare({ setActiveTab }) {
    const [hasSeenAHPPopup, setHasSeenAHPPopup] = useState(false);
    const [isAHPSetup, setIsAHPSetup] = useState(false);
    const [comparedRooms, setComparedRooms] = useState([]);

    // Mocking AHP weights just for demonstrating the "Setup"
    const handleSetupAHP = () => {
        setIsAHPSetup(true);
        setHasSeenAHPPopup(true);
        setActiveTab('ahp');
    };

    const handleSkipAHP = () => {
        setHasSeenAHPPopup(true);
    };

    // Mock adding a room
    const handleAddRoom = () => {
        setComparedRooms([
            {
                id: 1,
                name: "Studio Sunshine",
                location: "Quận 7, TP.HCM",
                price: "4.500.000đ",
                distance: "0.8 km",
                security: 4.0,
                ahpScore: 88,
                amenities: {
                    ac: true,
                    fridge: true,
                    washing_machine: "Chung",
                    elevator: true,
                    owner: false,
                    wifi: true,
                    parking: true,
                    camera: true,
                    cool: true
                }
            },
            {
                id: 2,
                name: "Green House KTX",
                location: "Quận 9, TP.HCM",
                price: "3.200.000đ",
                distance: "3.5 km",
                security: 5.0,
                ahpScore: 72,
                amenities: {
                    ac: false,
                    fridge: false,
                    washing_machine: "Không",
                    elevator: false,
                    owner: true,
                    wifi: true,
                    parking: true,
                    camera: true,
                    cool: false
                }
            }
        ]);
    }

    return (
        <div className="compare-page container" style={{ marginTop: '2rem', marginBottom: '4rem', minHeight: '60vh' }}>

            {!hasSeenAHPPopup && (
                <div className="ahp-popup-overlay">
                    <div className="ahp-popup">
                        <div className="ahp-popup-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        </div>
                        <h3>Tối ưu kết quả so sánh với AHP</h3>
                        <p>Để bảng so sánh chính xác hơn dựa trên nhu cầu cá nhân của bạn, hãy thiết lập trọng số cho các tiêu chí (Giá, Vị trí, An ninh...).</p>
                        <div className="ahp-popup-actions">
                            <button className="btn-primary" onClick={handleSetupAHP}>Thiết lập ngay</button>
                            <button className="btn-outline" onClick={handleSkipAHP}>Bỏ qua</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="compare-header" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '28px', color: 'var(--text-dark)' }}>So sánh phòng trọ</h1>
                <p style={{ color: 'var(--text-muted)' }}>Đưa ra quyết định thông minh hơn với hệ thống hỗ trợ quyết định đa tiêu chí AHP. So sánh các lựa chọn dựa trên mức độ ưu tiên của bạn.</p>
            </div>

            {hasSeenAHPPopup && !isAHPSetup && (
                <div className="ahp-inline-alert" style={{ background: '#eff6ff', borderLeft: '4px solid var(--primary)', padding: '12px 16px', marginBottom: '24px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#1e3a8a', fontSize: '14px' }}>💡 Bạn đang xem bảng so sánh cơ bản. Để hệ thống phân tích và chấm điểm độ phù hợp của từng phòng theo nhu cầu cá nhân của bạn, hãy thiết lập AHP.</span>
                    <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={handleSetupAHP}>Thiết lập AHP</button>
                </div>
            )}

            <div className="compare-content" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '24px' }}>
                {/* Main Table Area */}
                <div className="compare-table-container" style={{ background: 'white', borderRadius: '8px', padding: '24px', border: '1px solid #e5e7eb' }}>
                    {comparedRooms.length === 0 ? (
                        // Empty State Table Layout
                        <div className="empty-state-table">
                            <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px', marginBottom: '16px' }}>
                                <div style={{ width: '150px', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="21.17" y1="8" x2="12" y2="8"></line><line x1="3.95" y1="6.06" x2="8.54" y2="14"></line><line x1="10.88" y1="21.94" x2="15.46" y2="14"></line></svg>
                                    Tiêu chí so sánh
                                </div>
                                <div style={{ flex: 1, height: '150px', background: '#f9fafb', border: '2px dashed #d1d5db', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', cursor: 'pointer' }} onClick={handleAddRoom}>
                                    <span style={{ fontSize: '24px', color: '#9ca3af', marginBottom: '8px' }}>+</span>
                                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Thêm phòng so sánh</span>
                                </div>
                                <div style={{ flex: 1, height: '150px', background: '#f9fafb', border: '2px dashed #d1d5db', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', cursor: 'pointer' }} onClick={handleAddRoom}>
                                    <span style={{ fontSize: '24px', color: '#9ca3af', marginBottom: '8px' }}>+</span>
                                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Thêm phòng so sánh</span>
                                </div>
                            </div>
                            {/* Empty Rows */}
                            {['Độ tương thích AHP', 'Giá thuê (tháng)', 'Khoảng cách đến trường', 'An ninh & Trật tự', 'Tiện ích chi tiết'].map(criterion => (
                                <div key={criterion} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid #f3f4f6' }}>
                                    <div style={{ width: '150px', fontWeight: 'bold', color: '#374151', fontSize: '14px' }}>{criterion}</div>
                                    <div style={{ flex: 1, color: '#9ca3af' }}>-</div>
                                    <div style={{ flex: 1, color: '#9ca3af' }}>-</div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Populated Table Layout - To be fully implemented in next step, simplified here
                        <div>
                            Dữ liệu so sánh sẽ được render ở đây (Mockup data loaded)
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="compare-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Danh sách so sánh */}
                    <div className="sidebar-widget" style={{ background: 'white', borderRadius: '8px', padding: '20px', border: '1px solid #e5e7eb' }}>
                        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', color: 'var(--primary)' }}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                            Danh sách so sánh
                        </h3>
                        {comparedRooms.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280', fontSize: '14px', background: '#f9fafb', borderRadius: '4px' }}>
                                Chưa có phòng nào
                            </div>
                        ) : (
                            <div>
                                {/* List items would go here */}
                                <div style={{ fontSize: '14px', color: '#059669', marginBottom: '12px' }}>Đã chọn {comparedRooms.length} phòng</div>
                            </div>
                        )}
                        <button className="btn-outline" style={{ width: '100%', marginTop: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderStyle: 'dashed' }} onClick={handleAddRoom}>
                            <span style={{ fontSize: '18px', marginRight: '8px' }}>+</span> Thêm phòng mới
                        </button>
                    </div>

                    {/* Phân tích thông minh */}
                    <div className="sidebar-widget" style={{ background: '#eff6ff', borderRadius: '8px', padding: '20px', border: '1px solid #bfdbfe' }}>
                        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', marginBottom: '16px', color: '#1e3a8a' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                            Phân tích thông minh
                        </h3>
                        {!isAHPSetup || comparedRooms.length === 0 ? (
                            <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5' }}>
                                Bạn chưa thiết lập dữ liệu AHP hoặc chưa chọn đủ phòng để hệ thống có thể phân tích thông minh.
                            </p>
                        ) : (
                            <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5' }}>
                                Theo dữ liệu AHP của bạn, <strong>Studio Sunshine</strong> chiếm ưu thế do khoảng cách gần trường là tiêu chí bạn ưu tiên nhất (40%).
                            </p>
                        )}
                        {isAHPSetup && (
                            <div style={{ marginTop: '16px', color: 'var(--primary)', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>
                                Thay đổi trọng số tiêu chí &rarr;
                            </div>
                        )}

                    </div>

                </div>
            </div>

        </div>
    );
}

export default Compare;
