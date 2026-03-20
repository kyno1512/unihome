import React, { useState, useMemo } from 'react';
import './AhpWizard.css';

const Step2Compare = ({ onNext, onBack, onWeightsReady }) => {
    // values from 1 to 9
    // 1 = left root importance (9)
    // 5 = equal (1)
    // 9 = right root importance (9)
    const [comparisons, setComparisons] = useState({
        priceVsDistance: 9,
        priceVsSecurity: 9,
        amenityVsSecurity: 9,
        priceVsAmenity: 9,
        distanceVsAmenity: 9,
        distanceVsSecurity: 9
    });

    const handleSliderChange = (e, key) => {
        setComparisons({ ...comparisons, [key]: parseInt(e.target.value) });
    };

    const labels = { 9: 'Vô cùng QT', 7: 'Rất QT', 5: 'QT nhiều hơn', 3: 'QT hơn', 1: 'QT như nhau' };

    const renderSliderMarks = () => {
        const marks = [];
        for (let pos = 1; pos <= 17; pos++) {
            const ahpVal = Math.abs(pos - 9) + 1;
            const pct = ((pos - 1) / 16) * 100;
            const label = labels[ahpVal];
            marks.push(
                <div key={pos} className="mark-item" style={{ position: 'absolute', left: `${pct}%`, transform: 'translateX(-50%)' }}>
                    <span className="mark-value">{ahpVal}</span>
                    {label && <span className="mark-label">{label}</span>}
                </div>
            );
        }
        return marks;
    };

    // ===== AHP Consistency Calculation =====
    const ahpResults = useMemo(() => {
        const n = 4; // 4 criteria
        const RI = 0.90; // Random Index for n=4

        const getAHPValue = (sliderVal) => Math.abs(sliderVal - 9) + 1;
        const isLeftFavored = (sliderVal) => sliderVal < 9;

        const pairMap = {
            '0-1': 'priceVsDistance',
            '0-2': 'priceVsAmenity',
            '0-3': 'priceVsSecurity',
            '1-2': 'distanceVsAmenity',
            '1-3': 'distanceVsSecurity',
            '2-3': 'amenityVsSecurity',
        };

        // Build comparison matrix (numeric)
        const matrix = Array.from({ length: n }, () => Array(n).fill(1));
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const key = pairMap[`${i}-${j}`];
                const sliderVal = comparisons[key];
                const ahpVal = getAHPValue(sliderVal);

                if (sliderVal === 9) {
                    // Equal
                    matrix[i][j] = 1;
                    matrix[j][i] = 1;
                } else if (isLeftFavored(sliderVal)) {
                    // Left (row i) is favored
                    matrix[i][j] = ahpVal;
                    matrix[j][i] = 1 / ahpVal;
                } else {
                    // Right (col j) is favored
                    matrix[i][j] = 1 / ahpVal;
                    matrix[j][i] = ahpVal;
                }
            }
        }

        // Column sums
        const colSums = Array(n).fill(0);
        for (let j = 0; j < n; j++) {
            for (let i = 0; i < n; i++) {
                colSums[j] += matrix[i][j];
            }
        }

        // Normalized matrix
        const normalized = Array.from({ length: n }, (_, i) =>
            Array.from({ length: n }, (_, j) => matrix[i][j] / colSums[j])
        );

        // Priority vector (row averages)
        const weights = normalized.map(row => row.reduce((a, b) => a + b, 0) / n);

        // Weighted sum vector = matrix * weights
        const weightedSum = matrix.map(row =>
            row.reduce((sum, val, j) => sum + val * weights[j], 0)
        );

        // Consistency vector
        const consistencyVector = weightedSum.map((ws, i) => ws / weights[i]);

        // Lambda max
        const lambdaMax = consistencyVector.reduce((a, b) => a + b, 0) / n;

        // CI and CR
        const CI = (lambdaMax - n) / (n - 1);
        const CR = CI / RI;

        return { matrix, lambdaMax, CI, CR, weights, isConsistent: CR < 0.1 };
    }, [comparisons]);

    return (
        <div>
            {/* Top Navigation Tabs */}
            <div className="ahp-tabs-nav">
                <div className="ahp-tab inactive">
                    <span className="ahp-tab-number">1</span>
                    <span className="ahp-tab-text">Bước 1: Thiết lập tiêu chí</span>
                </div>
                <div className="ahp-tab-divider"></div>
                <div className="ahp-tab inactive">
                    <span className="ahp-tab-number">2</span>
                    <span className="ahp-tab-text">Bước 2: Kết quả sơ bộ</span>
                </div>
                <div className="ahp-tab-divider"></div>
                <div className="ahp-tab active">
                    <span className="ahp-tab-number">3</span>
                    <span className="ahp-tab-text">Bước 3: So sánh tiêu chí</span>
                </div>
                <div className="ahp-tab-divider"></div>
                <div className="ahp-tab inactive">
                    <span className="ahp-tab-number">4</span>
                    <span className="ahp-tab-text">Bước 4: So sánh phương án</span>
                </div>
            </div>

            <h1 className="ahp-main-title" style={{ marginTop: '24px' }}>So sánh cặp tiêu chí</h1>
            <p className="ahp-main-desc">
                Kéo thanh trượt về phía tiêu chí quan trọng hơn theo thang đo AHP (1-9). Số càng cao thể hiện mức độ ưu tiên càng lớn.
            </p>

            <div className="ahp-compare-layout">
                {/* LEFT SIDE: Sliders */}
                <div className="ahp-sliders-column">
                    {/* Comparison 1 - Giá vs Khoảng cách */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Giá thuê</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">Khoảng cách</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.priceVsDistance}
                                onChange={(e) => handleSliderChange(e, 'priceVsDistance')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>

                    {/* Comparison 2 - Giá vs Tiện ích */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Giá thuê</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">Tiện ích</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.priceVsAmenity}
                                onChange={(e) => handleSliderChange(e, 'priceVsAmenity')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>

                    {/* Comparison 3 - Giá vs An ninh */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Giá thuê</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">An ninh</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.priceVsSecurity}
                                onChange={(e) => handleSliderChange(e, 'priceVsSecurity')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>

                    {/* Comparison 4 - Khoảng cách vs Tiện ích */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Khoảng cách</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">Tiện ích</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.distanceVsAmenity}
                                onChange={(e) => handleSliderChange(e, 'distanceVsAmenity')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>

                    {/* Comparison 5 - Khoảng cách vs An ninh */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Khoảng cách</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">An ninh</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.distanceVsSecurity}
                                onChange={(e) => handleSliderChange(e, 'distanceVsSecurity')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>

                    {/* Comparison 6 - Tiện ích vs An ninh */}
                    <div className="compare-pair-card">
                        <div className="compare-pair-header">
                            <div className="compare-entity">Tiện ích</div>
                            <div className="compare-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                                SO SÁNH
                            </div>
                            <div className="compare-entity">An ninh</div>
                        </div>

                        <div className="compare-slider-wrapper">
                            <input
                                type="range"
                                min="1"
                                max="17"
                                value={comparisons.amenityVsSecurity}
                                onChange={(e) => handleSliderChange(e, 'amenityVsSecurity')}
                                className="compare-slider"
                            />
                            <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                                {renderSliderMarks()}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: Ma trận so sánh AHP */}
                <div className="ahp-matrix-column">
                    <div className="ahp-matrix-section">
                        <h3 className="ahp-matrix-title">Ma trận so sánh tiêu chí</h3>
                        <p className="ahp-matrix-desc">Bảng ma trận dưới đây được cập nhật tự động khi bạn kéo thanh trượt.</p>
                        <div className="ahp-matrix-wrapper">
                            <table className="ahp-matrix-table">
                                <thead>
                                    <tr>
                                        <th className="ahp-matrix-corner">Tiêu chí</th>
                                        <th>Giá thuê</th>
                                        <th>Khoảng cách</th>
                                        <th>Tiện ích</th>
                                        <th>An ninh</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(() => {
                                        const criteria = ['Giá thuê', 'Khoảng cách', 'Tiện ích', 'An ninh'];
                                        
                                        const getAHPValue = (sliderVal) => {
                                            return Math.abs(sliderVal - 9) + 1;
                                        };
                                        
                                        const isLeftFavored = (sliderVal) => sliderVal < 9;
                                        
                                        const pairMap = {
                                            '0-1': { key: 'priceVsDistance', leftIsRow: true },
                                            '0-2': { key: 'priceVsAmenity', leftIsRow: true },
                                            '0-3': { key: 'priceVsSecurity', leftIsRow: true },
                                            '1-2': { key: 'distanceVsAmenity', leftIsRow: true },
                                            '1-3': { key: 'distanceVsSecurity', leftIsRow: true },
                                            '2-3': { key: 'amenityVsSecurity', leftIsRow: true },
                                        };
                                        
                                        const getCellValue = (row, col) => {
                                            if (row === col) return '1';
                                            const key = row < col ? `${row}-${col}` : `${col}-${row}`;
                                            const pair = pairMap[key];
                                            if (!pair) return '1';
                                            const sliderVal = comparisons[pair.key];
                                            const ahpVal = getAHPValue(sliderVal);
                                            
                                            if (row < col) {
                                                if (isLeftFavored(sliderVal)) return String(ahpVal);
                                                if (sliderVal === 5) return '1';
                                                return '1/' + ahpVal;
                                            } else {
                                                if (isLeftFavored(sliderVal)) return '1/' + ahpVal;
                                                if (sliderVal === 5) return '1';
                                                return String(ahpVal);
                                            }
                                        };
                                        
                                        return criteria.map((rowName, rowIdx) => (
                                            <tr key={rowIdx}>
                                                <td className="ahp-matrix-row-header">{rowName}</td>
                                                {criteria.map((_, colIdx) => (
                                                    <td key={colIdx} className={`ahp-matrix-cell ${rowIdx === colIdx ? 'diagonal' : ''}`}>
                                                        {getCellValue(rowIdx, colIdx)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ));
                                    })()}
                                </tbody>
                            </table>
                        </div>

                        {/* AHP Consistency Results */}
                        <div className="ahp-consistency-section">
                            <h4 className="ahp-consistency-title">Kết quả tính nhất quán</h4>
                            <div className="ahp-consistency-list">
                                <div className="ahp-consistency-row">
                                    <span className="ahp-consistency-formula">λ<sub>max</sub></span>
                                    <span className="ahp-consistency-eq">=</span>
                                    <span className="ahp-consistency-result">{ahpResults.lambdaMax.toFixed(4)}</span>
                                </div>
                                <div className="ahp-consistency-row">
                                    <span className="ahp-consistency-formula">CI</span>
                                    <span className="ahp-consistency-eq">=</span>
                                    <span className="ahp-consistency-result">{ahpResults.CI.toFixed(4)}</span>
                                </div>
                                <div className="ahp-consistency-row">
                                    <span className="ahp-consistency-formula">CR</span>
                                    <span className="ahp-consistency-eq">=</span>
                                    <span className={`ahp-consistency-result ${ahpResults.isConsistent ? 'consistent' : 'inconsistent'}`}>
                                        <strong>{ahpResults.CR.toFixed(4)}</strong>
                                    </span>
                                </div>
                            </div>
                            <div className={`ahp-consistency-status ${ahpResults.isConsistent ? 'consistent' : 'inconsistent'}`}>
                                {ahpResults.isConsistent
                                    ? '✓ Ma trận nhất quán (CR < 0.1)'
                                    : '✗ Ma trận chưa nhất quán (CR ≥ 0.1) — Hãy điều chỉnh lại thanh trượt'}
                            </div>

                            {/* Bảng trọng số tiêu chí */}
                            <h4 className="ahp-consistency-title" style={{ marginTop: '20px' }}>Trọng số tiêu chí</h4>
                            <div className="ahp-matrix-wrapper">
                                <table className="ahp-matrix-table">
                                    <thead>
                                        <tr>
                                            <th>Tiêu chí</th>
                                            <th>Trọng số</th>
                                            <th>Xếp hạng</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {(() => {
                                            const criteria = ['Giá thuê', 'Khoảng cách', 'Tiện ích', 'An ninh'];
                                            const ranked = criteria.map((name, i) => ({ name, weight: ahpResults.weights[i] }));
                                            // Sort descending to assign rank
                                            const sorted = [...ranked].sort((a, b) => b.weight - a.weight);
                                            const rankMap = {};
                                            sorted.forEach((item, idx) => { rankMap[item.name] = idx + 1; });

                                            return ranked.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="ahp-matrix-row-header">{item.name}</td>
                                                    <td className="ahp-matrix-cell" style={{ fontWeight: 600 }}>{item.weight.toFixed(4)}</td>
                                                    <td className="ahp-matrix-cell">
                                                        <span className="ahp-rank-badge">{rankMap[item.name]}</span>
                                                    </td>
                                                </tr>
                                            ));
                                        })()}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="ahp-footer">
                <button className="btn-back" onClick={onBack}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Quay lại
                </button>
                <button className="btn-next" onClick={() => {
                    if (onWeightsReady) onWeightsReady(ahpResults);
                    onNext();
                }}>
                    Tiếp tục
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>
        </div>
    );
};

export default Step2Compare;
