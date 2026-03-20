import React, { useMemo, useEffect } from 'react';
import './AhpWizard.css';

// ===== AHP Saaty Scale Mapping Functions =====

const getPriceSaaty = (priceA, priceB) => {
    if (!priceA || !priceB || priceA === priceB) return { value: 1, favored: 0 };
    const minP = Math.min(priceA, priceB);
    const r = Math.abs(priceA - priceB) / minP;
    let saaty;
    if (r <= 0.10) saaty = 2;
    else if (r <= 0.20) saaty = 3;
    else if (r <= 0.35) saaty = 5;
    else if (r <= 0.60) saaty = 7;
    else saaty = 9;
    const favored = priceA < priceB ? -1 : 1;
    return { value: saaty, favored };
};

const getDistanceSaaty = (distA, distB) => {
    if (distA == null || distB == null || distA === distB) return { value: 1, favored: 0 };
    const dFar = Math.max(distA, distB);
    const dNear = Math.min(distA, distB);
    if (dNear === 0) return { value: 9, favored: distA < distB ? -1 : 1 };
    const r = dFar / dNear;
    let saaty;
    if (r <= 1.3) saaty = 2;
    else if (r <= 1.7) saaty = 3;
    else if (r <= 2.5) saaty = 5;
    else if (r <= 4.0) saaty = 7;
    else saaty = 9;
    const favored = distA < distB ? -1 : 1;
    return { value: saaty, favored };
};

const getSecuritySaaty = (secA, secB) => {
    const diff = Math.abs(secA - secB);
    if (diff === 0) return { value: 1, favored: 0 };
    let saaty;
    if (diff === 1) saaty = 3;
    else if (diff === 2) saaty = 5;
    else if (diff === 3) saaty = 7;
    else saaty = 9;
    const favored = secA > secB ? -1 : 1;
    return { value: saaty, favored };
};

const getAmenitySaaty = (amenA, amenB) => {
    const diff = Math.abs(amenA - amenB);
    if (diff === 0) return { value: 1, favored: 0 };
    let saaty;
    if (diff === 1) saaty = 3;
    else if (diff === 2) saaty = 5;
    else if (diff === 3) saaty = 7;
    else saaty = 9;
    const favored = amenA > amenB ? -1 : 1;
    return { value: saaty, favored };
};

// ===== AHP Matrix Calculation =====
const computeAHP = (n, getSaatyFn, dataArray) => {
    const RI_TABLE = { 1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12, 6: 1.24, 7: 1.32, 8: 1.41 };
    const RI = RI_TABLE[n] || 1.12;

    const matrix = Array.from({ length: n }, () => Array(n).fill(1));
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const { value, favored } = getSaatyFn(dataArray[i], dataArray[j]);
            if (favored === 0 || value === 1) {
                matrix[i][j] = 1;
                matrix[j][i] = 1;
            } else if (favored === -1) {
                matrix[i][j] = value;
                matrix[j][i] = 1 / value;
            } else {
                matrix[i][j] = 1 / value;
                matrix[j][i] = value;
            }
        }
    }

    const colSums = Array(n).fill(0);
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
            colSums[j] += matrix[i][j];
        }
    }

    const normalized = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => matrix[i][j] / colSums[j])
    );

    const weights = normalized.map(row => row.reduce((a, b) => a + b, 0) / n);

    const weightedSum = matrix.map(row =>
        row.reduce((sum, val, j) => sum + val * weights[j], 0)
    );

    const consistencyVector = weightedSum.map((ws, i) => ws / weights[i]);
    const lambdaMax = consistencyVector.reduce((a, b) => a + b, 0) / n;
    const CI = n > 1 ? (lambdaMax - n) / (n - 1) : 0;
    const CR = RI > 0 ? CI / RI : 0;

    return { matrix, normalized, weights, colSums, lambdaMax, CI, CR, isConsistent: CR < 0.1 };
};

const formatCell = (val) => {
    if (val === 1) return '1';
    if (val > 1) return String(Math.round(val));
    const denom = Math.round(1 / val);
    return `1/${denom}`;
};

// Color for cell value
const getCellColor = (val) => {
    if (val === 1) return '';
    if (val >= 7) return 'cell-high';
    if (val >= 3) return 'cell-mid';
    if (val > 1) return 'cell-low';
    // fractions
    if (val <= 1/7) return 'cell-frac-high';
    if (val <= 1/3) return 'cell-frac-mid';
    return 'cell-frac-low';
};

// Gradient colors per criterion
const criteriaGradients = {
    price: ['#f59e0b', '#d97706'],
    distance: ['#3b82f6', '#1d4ed8'],
    amenity: ['#10b981', '#059669'],
    security: ['#8b5cf6', '#7c3aed'],
};

const criteriaAccents = {
    price: '#f59e0b',
    distance: '#3b82f6',
    amenity: '#10b981',
    security: '#8b5cf6',
};

const Step3AlternativeCompare = ({ rooms, criteriaWeights, onNext, onBack, onAhpResultReady }) => {
    const roomList = rooms || [];
    const n = roomList.length;
    const weights = criteriaWeights || [0.25, 0.25, 0.25, 0.25];

    const prices = roomList.map(r => r.monthlyPrice || 0);
    const distances = roomList.map(r => r.distanceKm != null ? r.distanceKm : 999);
    const securityCounts = roomList.map(r => (r.securityFeatures ? r.securityFeatures.length : 0));
    const amenityCounts = roomList.map(r => (r.amenities ? r.amenities.length : 0));

    const ahpResults = useMemo(() => {
        if (n < 2) return null;

        const priceResult = computeAHP(n, (a, b) => getPriceSaaty(a, b), prices);
        const distanceResult = computeAHP(n, (a, b) => getDistanceSaaty(a, b), distances);
        const securityResult = computeAHP(n, (a, b) => getSecuritySaaty(a, b), securityCounts);
        const amenityResult = computeAHP(n, (a, b) => getAmenitySaaty(a, b), amenityCounts);

        const finalScores = roomList.map((_, i) => {
            return (
                weights[0] * priceResult.weights[i] +
                weights[1] * distanceResult.weights[i] +
                weights[2] * amenityResult.weights[i] +
                weights[3] * securityResult.weights[i]
            );
        });

        const ranked = finalScores.map((score, i) => ({ index: i, score }));
        ranked.sort((a, b) => b.score - a.score);
        const rankMap = {};
        ranked.forEach((item, idx) => { rankMap[item.index] = idx + 1; });

        return {
            price: priceResult,
            distance: distanceResult,
            security: securityResult,
            amenity: amenityResult,
            finalScores,
            rankMap
        };
    }, [n, prices, distances, securityCounts, amenityCounts, weights]);

    // Pass results to parent when computed
    useEffect(() => {
        if (ahpResults && onAhpResultReady) {
            // Tính phần trăm (tổng = 100%)
            const totalScore = ahpResults.finalScores.reduce((a, b) => a + b, 0);
            const roomsWithScores = roomList.map((room, i) => ({
                ...room,
                ahpScore: ahpResults.finalScores[i],
                ahpPercent: totalScore > 0 ? (ahpResults.finalScores[i] / totalScore) * 100 : 0,
                rank: ahpResults.rankMap[i],
                priceWeight: ahpResults.price.weights[i],
                distanceWeight: ahpResults.distance.weights[i],
                amenityWeight: ahpResults.amenity.weights[i],
                securityWeight: ahpResults.security.weights[i],
            }));
            onAhpResultReady({
                rooms: roomsWithScores,
                criteriaWeights: weights,
                criteriaLabels: ['Giá thuê', 'Khoảng cách', 'An ninh', 'Tiện nghi'],
                rawAhpResults: ahpResults
            });
        }
    }, [ahpResults]);

    const criteriaLabels = ['Giá thuê', 'Khoảng cách', 'Tiện nghi', 'An ninh'];
    const criteriaKeys = ['price', 'distance', 'amenity', 'security'];
    const criteriaIcons = ['💰', '📍', '🏠', '🛡️'];
    
    // Short room labels: "Trọ 1", "Trọ 2", etc.
    const roomShortLabels = roomList.map((_, i) => `Trọ ${i + 1}`);
    const roomFullNames = roomList.map((r, i) => r.name || `Trọ ${i + 1}`);

    // Get extra info for each criterion
    const getDataLabel = (criterionKey, idx) => {
        switch (criterionKey) {
            case 'price': {
                const p = prices[idx];
                return p ? `${(p / 1000000).toFixed(1)}Tr` : '—';
            }
            case 'distance': {
                const d = distances[idx];
                return d !== 999 ? `${d}km` : '—';
            }
            case 'amenity': return `${amenityCounts[idx]} tiện nghi`;
            case 'security': return `${securityCounts[idx]} tính năng`;
            default: return '';
        }
    };

    const renderMatrix = (criterionKey, criterionLabel, icon) => {
        if (!ahpResults) return null;
        const result = ahpResults[criterionKey];
        const [gradStart, gradEnd] = criteriaGradients[criterionKey];
        const accent = criteriaAccents[criterionKey];
        const maxWeight = Math.max(...result.weights);

        return (
            <div className="ac-card" key={criterionKey}>
                {/* Gradient header */}
                <div className="ac-card-header" style={{ background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})` }}>
                    <span className="ac-card-icon">{icon}</span>
                    <div>
                        <h3 className="ac-card-title">{criterionLabel}</h3>
                        <span className="ac-card-subtitle">Ma trận so sánh cặp</span>
                    </div>
                </div>

                {/* Comparison Matrix */}
                <div className="ac-card-body">
                    <div className="ac-matrix-wrap">
                        <table className="ac-table">
                            <thead>
                                <tr>
                                    <th className="ac-corner">{criterionLabel}</th>
                                    {roomShortLabels.map((label, i) => (
                                        <th key={i} title={roomFullNames[i]}>{label}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {roomShortLabels.map((rowLabel, rowIdx) => (
                                    <tr key={rowIdx}>
                                        <td className="ac-row-header" title={roomFullNames[rowIdx]}>
                                            <span className="ac-room-label">{rowLabel}</span>
                                            <span className="ac-room-data">{getDataLabel(criterionKey, rowIdx)}</span>
                                        </td>
                                        {roomShortLabels.map((_, colIdx) => {
                                            const val = result.matrix[rowIdx][colIdx];
                                            const isDiag = rowIdx === colIdx;
                                            return (
                                                <td key={colIdx} className={`ac-cell ${isDiag ? 'ac-diag' : getCellColor(val)}`}>
                                                    {formatCell(val)}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                                {/* Sum row */}
                                <tr className="ac-sum-row">
                                    <td className="ac-row-header"><strong>Tổng</strong></td>
                                    {result.colSums.map((sum, j) => (
                                        <td key={j} className="ac-cell">
                                            {sum.toFixed(4)}
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Weights with progress bars */}
                    <div className="ac-weights-section">
                        <div className="ac-weights-header">
                            <span className="ac-weights-label">Trọng số TC</span>
                        </div>
                        <div className="ac-weights-list">
                            {roomShortLabels.map((label, idx) => (
                                <div className="ac-weight-item" key={idx}>
                                    <div className="ac-weight-info">
                                        <span className="ac-weight-name" title={roomFullNames[idx]}>{label}</span>
                                        <span className="ac-weight-value" style={{ color: accent }}>{result.weights[idx].toFixed(4)}</span>
                                    </div>
                                    <div className="ac-weight-bar-bg">
                                        <div
                                            className="ac-weight-bar-fill"
                                            style={{
                                                width: `${(result.weights[idx] / maxWeight) * 100}%`,
                                                background: `linear-gradient(90deg, ${gradStart}, ${gradEnd})`
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderTabs = () => (
        <div className="ahp-tabs-nav">
            {[
                { num: 1, text: 'Thiết lập tiêu chí' },
                { num: 2, text: 'Kết quả sơ bộ' },
                { num: 3, text: 'So sánh tiêu chí' },
                { num: 4, text: 'So sánh phương án' },
            ].map((tab, i, arr) => (
                <React.Fragment key={tab.num}>
                    <div className={`ahp-tab ${tab.num === 4 ? 'active' : 'inactive'}`}>
                        <span className="ahp-tab-number">{tab.num}</span>
                        <span className="ahp-tab-text">{tab.text}</span>
                    </div>
                    {i < arr.length - 1 && <div className="ahp-tab-divider"></div>}
                </React.Fragment>
            ))}
        </div>
    );

    if (n < 2) {
        return (
            <div>
                {renderTabs()}
                <div className="alt-compare-empty">
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
                    <p><strong>Cần ít nhất 2 phòng trọ</strong></p>
                    <p>Hãy quay lại bước trước và đảm bảo có đủ phòng để so sánh.</p>
                </div>
                <div className="ahp-footer">
                    <button className="btn-back" onClick={onBack}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        Quay lại
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            {renderTabs()}

            <div className="ac-page-header">
                <h1 className="ac-page-title">So sánh phương án theo từng tiêu chí</h1>
                <p className="ac-page-desc">
                    Ma trận so sánh cặp các phòng trọ được tính <strong>tự động</strong> dựa trên dữ liệu thực tế. Trọng số thể hiện mức độ ưu tiên của mỗi phòng theo từng tiêu chí.
                </p>
                <div className="ac-room-legend">
                    {roomShortLabels.map((label, i) => (
                        <div className="ac-legend-item" key={i} title={roomFullNames[i]}>
                            <span className="ac-legend-dot" style={{ background: ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#06b6d4', '#ec4899', '#84cc16'][i % 8] }} />
                            <span className="ac-legend-label">{label}</span>
                            <span className="ac-legend-name">{roomFullNames[i].length > 20 ? roomFullNames[i].substring(0, 20) + '…' : roomFullNames[i]}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 4 Matrices */}
            <div className="ac-matrices-grid">
                {criteriaKeys.map((key, idx) => renderMatrix(key, criteriaLabels[idx], criteriaIcons[idx]))}
            </div>

            {/* Final Ranking Table */}
            <div className="ac-final-card">
                <div className="ac-final-header">
                    <div className="ac-final-icon">🏆</div>
                    <div>
                        <h2 className="ac-final-title">Bảng xếp hạng tổng hợp</h2>
                        <p className="ac-final-desc">Điểm = Σ (Trọng số tiêu chí × Trọng số phương án)</p>
                    </div>
                </div>

                <div className="ac-matrix-wrap">
                    <table className="ac-table ac-final-table">
                        <thead>
                            <tr>
                                <th style={{ width: '60px' }}>#</th>
                                <th>Phòng trọ</th>
                                {criteriaLabels.map((label, i) => (
                                    <th key={i}>
                                        <span className="ac-th-icon">{criteriaIcons[i]}</span>
                                        {label}
                                        <br />
                                        <small className="ac-th-pct">({(weights[i] * 100).toFixed(1)}%)</small>
                                    </th>
                                ))}
                                <th className="ac-th-score">Điểm tổng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ahpResults && roomList
                                .map((room, i) => ({
                                    room,
                                    index: i,
                                    score: ahpResults.finalScores[i],
                                    rank: ahpResults.rankMap[i],
                                    priceW: ahpResults.price.weights[i],
                                    distW: ahpResults.distance.weights[i],
                                    amenW: ahpResults.amenity.weights[i],
                                    secW: ahpResults.security.weights[i],
                                }))
                                .sort((a, b) => a.rank - b.rank)
                                .map((item) => (
                                    <tr key={item.index} className={item.rank <= 3 ? `ac-rank-${item.rank}` : ''}>
                                        <td className="ac-cell ac-rank-cell">
                                            {item.rank === 1 && <span className="ac-medal gold">🥇</span>}
                                            {item.rank === 2 && <span className="ac-medal silver">🥈</span>}
                                            {item.rank === 3 && <span className="ac-medal bronze">🥉</span>}
                                            {item.rank > 3 && <span className="ac-rank-num">{item.rank}</span>}
                                        </td>
                                        <td className="ac-cell ac-name-cell">
                                            <span className="ac-result-room-label">Trọ {item.index + 1}</span>
                                            <span className="ac-result-room-name" title={item.room.name}>
                                                {item.room.name || `Phòng trọ ${item.index + 1}`}
                                            </span>
                                        </td>
                                        <td className="ac-cell">{item.priceW.toFixed(4)}</td>
                                        <td className="ac-cell">{item.distW.toFixed(4)}</td>
                                        <td className="ac-cell">{item.amenW.toFixed(4)}</td>
                                        <td className="ac-cell">{item.secW.toFixed(4)}</td>
                                        <td className="ac-cell ac-score-cell">
                                            <div className="ac-score-wrapper">
                                                <strong>{item.score.toFixed(4)}</strong>
                                                <div className="ac-score-bar-bg">
                                                    <div
                                                        className="ac-score-bar"
                                                        style={{ width: `${(item.score / (ahpResults.finalScores[ahpResults.finalScores.indexOf(Math.max(...ahpResults.finalScores))])) * 100}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer */}
            <div className="ahp-footer">
                <button className="btn-back" onClick={onBack}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Quay lại
                </button>
                <button className="btn-next" onClick={onNext}>
                    Hoàn tất
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>
        </div>
    );
};

export default Step3AlternativeCompare;
