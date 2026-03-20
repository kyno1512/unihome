import React, { useState, useEffect } from 'react';
import './Profile.css';

const Profile = ({ user }) => {
  if (!user) {
    return (
      <div className="profile-container">
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <h2>Vui lòng đăng nhập để xem thông tin!</h2>
        </div>
      </div>
    );
  }

  const getRoleName = (roleId) => {
    switch (roleId) {
      case 2: return 'Quản trị viên (Admin)';
      default: return 'Người dùng (Khách hàng)';
    }
  };

  const [ahpHistory, setAhpHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAhpDetail, setSelectedAhpDetail] = useState(null);

  useEffect(() => {
    if (user?.userId) {
      fetch(`http://localhost:5027/api/ahp/user/${user.userId}`)
        .then(res => res.json())
        .then(data => {
          setAhpHistory(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching AHP history:", err);
          setLoading(false);
        });
    }
  }, [user]);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar-large">
            {user.fullName ? user.fullName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ margin: '0 0 8px 0', fontSize: '28px' }}>{user.fullName || 'Chưa cập nhật tên'}</h2>
          <div className="profile-role-badge">
            {getRoleName(user.roleId)}
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-info-group">
            <div className="profile-info-label">Email liên hệ</div>
            <div className="profile-info-value">
              <span role="img" aria-label="email">✉️</span>
              {user.email}
            </div>
          </div>

          <div className="profile-info-group">
            <div className="profile-info-label">Mã người dùng (User ID)</div>
            <div className="profile-info-value">
              <span role="img" aria-label="id">🆔</span>
              #{user.userId}
            </div>
          </div>

          <div className="profile-info-group">
            <div className="profile-info-label">Trạng thái tài khoản</div>
            <div className="profile-info-value" style={{ color: '#16a34a', background: '#dcfce7' }}>
              <span role="img" aria-label="status">✅</span>
              Đang hoạt động
            </div>
          </div>
        </div>

        {/* Lịch sử AHP */}
        <div className="profile-ahp-section">
          <h3 className="profile-section-title">Lịch sử So sánh AHP</h3>
          {loading ? (
            <p style={{ color: '#64748b' }}>Đang tải dữ liệu...</p>
          ) : ahpHistory.length === 0 ? (
            <div className="profile-ahp-empty">
              Bạn chưa có lượt đánh giá AHP nào.
            </div>
          ) : (
            <div className="profile-ahp-history">
              {ahpHistory.map(h => (
                <div key={h.historyId} className="profile-ahp-item">
                  <div className="profile-ahp-item-header">
                    <span className="profile-ahp-date">
                      {new Date(h.createdAt).toLocaleDateString('vi-VN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="profile-ahp-badge" style={{
                       backgroundColor: h.topPriority === 'Giá thuê' || h.topPriority === 'Giá' ? '#e0f2fe' : h.topPriority === 'Vị trí' || h.topPriority === 'Khoảng cách' ? '#ede9fe' : h.topPriority === 'An ninh' ? '#fee2e2' : '#dcfce7',
                       color: h.topPriority === 'Giá thuê' || h.topPriority === 'Giá' ? '#0284c7' : h.topPriority === 'Vị trí' || h.topPriority === 'Khoảng cách' ? '#7c3aed' : h.topPriority === 'An ninh' ? '#ef4444' : '#16a34a'
                    }}>Ưu tiên: {h.topPriority}</span>
                  </div>
                  <div className="profile-ahp-item-body">
                    <div style={{fontSize: '13px', color: '#475569', marginBottom: '12px'}}>
                      Độ nhất quán (CR): <strong style={{color: h.consistencyRatio <= 0.1 ? '#10b981' : '#f59e0b'}}>{h.consistencyRatio.toFixed(3)}</strong>
                    </div>
                    <div className="profile-ahp-rooms">
                      {(() => {
                        try {
                          const rooms = JSON.parse(h.roomsData || '[]');
                          return rooms.sort((a,b)=>a.rank-b.rank).slice(0,3).map(r => (
                            <div key={r.accommodationId || r.name} className="profile-ahp-room">
                              <span className="room-rank">#{r.rank}</span>
                              <span className="room-name">{r.name || r.roomName || 'Trọ'}</span>
                              <span className="room-score">{(r.ahpPercent || (r.score * 100) || 0).toFixed(1)}%</span>
                            </div>
                          ));
                        } catch (e) {
                          return <div style={{color: '#ef4444', fontSize: '13px'}}>Dữ liệu phòng lỗi</div>;
                        }
                      })()}
                    </div>
                    <button className="profile-btn-detail" onClick={() => setSelectedAhpDetail(h)}>
                      <span role="img" aria-label="details">📊</span> Xem chi tiết phân tích
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Chi tiết AHP */}
        {selectedAhpDetail && (
          <div className="profile-modal-overlay" onClick={() => setSelectedAhpDetail(null)}>
            <div className="profile-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="profile-modal-header">
                <div>
                  <h3 className="profile-modal-title">Kết quả Phân tích AHP</h3>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                    Thực hiện lúc {new Date(selectedAhpDetail.createdAt).toLocaleString('vi-VN')}
                  </p>
                </div>
                <button className="profile-modal-close" onClick={() => setSelectedAhpDetail(null)}>&times;</button>
              </div>
              <div className="profile-modal-body">
                
                {/* Bước 2 & 5: Tổng quan đánh giá */}
                <div style={{ background: '#fff', border: '1px solid #e2e8f0', marginBottom: '24px', padding: '20px', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>1</span>
                    Tổng Quan Trọng Số Tiêu Chí
                  </h4>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px', fontWeight: '500' }}>Chỉ số Nhất quán (C.R.)</div>
                      <div style={{ fontSize: '24px', fontWeight: 700, color: selectedAhpDetail.consistencyRatio <= 0.1 ? '#10b981' : '#f59e0b', marginBottom: '8px' }}>
                        {selectedAhpDetail.consistencyRatio.toFixed(4)}
                      </div>
                      <span style={{
                        display: 'inline-block', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600',
                        backgroundColor: selectedAhpDetail.consistencyRatio <= 0.1 ? '#dcfce7' : '#fef3c7',
                        color: selectedAhpDetail.consistencyRatio <= 0.1 ? '#16a34a' : '#d97706'
                      }}>
                        {selectedAhpDetail.consistencyRatio <= 0.1 ? '✓ Đáng tin cậy (< 0.1)' : '⚠ Cần xem lại (> 0.1)'}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {[
                      { label: 'Giá thuê', weight: selectedAhpDetail.weightPrice, color: '#0ea5e9' },
                      { label: 'Khoảng cách', weight: selectedAhpDetail.weightDistance, color: '#7c3aed' },
                      { label: 'Tiện nghi', weight: selectedAhpDetail.weightAmenity, color: '#10b981' },
                      { label: 'An ninh', weight: selectedAhpDetail.weightSecurity, color: '#f59e0b' }
                    ].sort((a, b) => b.weight - a.weight).map(item => (
                      <div key={item.label} style={{ fontSize: '13px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span style={{ fontWeight: 600, color: '#334155' }}>{item.label}</span>
                          <span style={{ color: item.color, fontWeight: 700, background: `${item.color}15`, padding: '2px 8px', borderRadius: '10px' }}>
                            {(item.weight * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${item.weight * 100}%`, backgroundColor: item.color, borderRadius: '4px' }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bước 3: Ma trận tiêu chí */}
                {(() => {
                  try {
                    const matricesData = JSON.parse(selectedAhpDetail.matricesData || '{}');
                    if (!matricesData.criteriaMatrix || !matricesData.criteriaMatrix.matrix) return null;
                    
                    const formatAHPVal = (val) => {
                      if (val === 1) return '1';
                      if (val > 1) return String(Math.round(val));
                      const denom = Math.round(1 / val);
                      return `1/${denom}`;
                    };

                    const getMatrixCellBg = (val) => {
                      if (val === 1) return '#ffffff';
                      if (val >= 3) return '#f0fdf4';
                      if (val > 1) return '#f8fafc';
                      if (val <= 1/3) return '#fef2f2';
                      return '#fafafa';
                    };

                    return (
                      <div style={{ background: '#fff', border: '1px solid #e2e8f0', marginBottom: '24px', padding: '20px', borderRadius: '8px' }}>
                        <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>2</span>
                          Chi Tiết Các Bước Tính Toán Ma Trận
                        </h4>
                        
                        <div style={{ marginBottom: '24px' }}>
                          <h5 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>Ma trận So sánh Cặp Tiêu chí (Bước 3)</h5>
                          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'center' }}>
                              <thead>
                                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                  <th style={{ padding: '12px', textAlign: 'left', borderRight: '1px solid #e2e8f0', color: '#475569' }}>Tiêu chí</th>
                                  <th style={{ padding: '12px', color: '#0ea5e9' }}>Giá thuê</th>
                                  <th style={{ padding: '12px', color: '#7c3aed' }}>Kh.cách</th>
                                  <th style={{ padding: '12px', color: '#10b981' }}>Tiện nghi</th>
                                  <th style={{ padding: '12px', color: '#f59e0b' }}>An ninh</th>
                                </tr>
                              </thead>
                              <tbody>
                                {['Giá thuê', 'Kh.cách', 'Tiện nghi', 'An ninh'].map((crit, rowIdx) => (
                                  <tr key={rowIdx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <td style={{ padding: '12px', textAlign: 'left', fontWeight: 600, borderRight: '1px solid #e2e8f0', color: '#475569', backgroundColor: '#f8fafc' }}>{crit}</td>
                                    {[0, 1, 2, 3].map(colIdx => {
                                      const val = matricesData.criteriaMatrix.matrix[rowIdx][colIdx];
                                      return (
                                        <td key={colIdx} style={{ padding: '12px', borderRight: '1px solid #e2e8f0', backgroundColor: getMatrixCellBg(val), fontWeight: val === 1 ? 600 : 400, color: val === 1 ? '#94a3b8' : '#334155' }}>
                                          {formatAHPVal(val)}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {matricesData.criteriaMatrix.lambdaMax && (
                            <div style={{ marginTop: '12px', fontSize: '13px', color: '#64748b' }}>
                              <strong>Giá trị riêng cực đại (λ max):</strong> {matricesData.criteriaMatrix.lambdaMax.toFixed(4)} &nbsp;|&nbsp;
                              <strong>C.I:</strong> {matricesData.criteriaMatrix.CI.toFixed(4)}
                            </div>
                          )}
                        </div>

                        {/* Bước 4: Phương án theo từng tiêu chí */}
                        {matricesData.alternativeMatrices && (
                          <div>
                            <h5 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>Đánh giá Phương án theo tiêu chí (Bước 4)</h5>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                              {[
                                { key: 'price', label: 'Về Giá thuê', color: '#0ea5e9', bg: '#f0f9ff' },
                                { key: 'distance', label: 'Về Vị trí', color: '#7c3aed', bg: '#f5f3ff' },
                                { key: 'amenity', label: 'Về Tiện nghi', color: '#10b981', bg: '#ecfdf5' },
                                { key: 'security', label: 'Về An ninh', color: '#f59e0b', bg: '#fffbeb' }
                              ].map(crit => {
                                const m = matricesData.alternativeMatrices[crit.key];
                                if (!m || !m.weights) return null;
                                const top3 = m.weights.map((w, i) => ({w, i})).sort((a,b) => b.w - a.w).slice(0, 3);
                                return (
                                  <div key={crit.key} style={{ backgroundColor: crit.bg, border: `1px solid ${crit.color}30`, borderRadius: '8px', padding: '16px' }}>
                                    <h6 style={{ margin: '0 0 12px 0', color: crit.color, fontSize: '14px', borderBottom: `1px solid ${crit.color}30`, paddingBottom: '8px' }}>{crit.label}</h6>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                      {top3.map((item, idx) => (
                                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                          <span style={{ color: '#334155' }}>Top {idx+1}: Trọ P.{item.i + 1}</span>
                                          <span style={{ fontWeight: 700, color: crit.color }}>{(item.w * 100).toFixed(1)}%</span>
                                        </div>
                                      ))}
                                    </div>
                                    {m.lambdaMax && (
                                     <div style={{ marginTop: '8px', fontSize: '11px', color: '#64748b', opacity: 0.8 }}>λ max: {m.lambdaMax.toFixed(2)}, C.R: {m.CR.toFixed(2)}</div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  } catch (e) {
                    return <div style={{ color: '#ef4444', marginBottom: '20px' }}>Lỗi parse ma trận: {e.message}</div>;
                  }
                })()}

                {/* Kết quả xếp hạng phương án */}
                <div style={{ background: '#fff', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>3</span>
                    Kết Quả Tổng Hợp Các Phòng Trọ
                  </h4>
                  <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                          <th style={{ padding: '12px 16px', color: '#475569' }}>Hạng</th>
                          <th style={{ padding: '12px 16px', color: '#475569' }}>Tên Phòng/Trọ</th>
                          <th style={{ padding: '12px 16px', color: '#475569' }}>Độ Phù Hợp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          try {
                            const rooms = JSON.parse(selectedAhpDetail.roomsData || '[]');
                            const sorted = rooms.sort((a,b) => a.rank - b.rank);
                            return sorted.map((room, idx) => (
                              <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', backgroundColor: room.rank <= 3 ? '#f0fdfa' : '#fff' }}>
                                <td style={{ padding: '12px 16px', fontWeight: room.rank <= 3 ? 'bold' : 'normal', color: room.rank <= 3 ? '#0f766e' : '#64748b' }}>#{room.rank}</td>
                                <td style={{ padding: '12px 16px', fontWeight: 500, color: '#334155' }}>{room.name || room.roomName}</td>
                                <td style={{ padding: '12px 16px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px' }}>
                                      <div style={{ height: '100%', width: `${room.ahpPercent || (room.score * 100)}%`, backgroundColor: room.rank <= 3 ? '#0d9488' : '#3b82f6', borderRadius: '3px' }}></div>
                                    </div>
                                    <span style={{ fontWeight: 600, color: room.rank <= 3 ? '#0d9488' : '#0ea5e9' }}>{(room.ahpPercent || (room.score * 100)).toFixed(1)}%</span>
                                  </div>
                                </td>
                              </tr>
                            ));
                          } catch(e) { return <tr><td colSpan="3">Lỗi tải phòng</td></tr>; }
                        })()}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
