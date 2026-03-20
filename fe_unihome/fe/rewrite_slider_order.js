const fs = require('fs');
const path = 'd:/cô nga/fe_unihome/fe/src/pages/AhpWizard/Step2Compare.jsx';
let content = fs.readFileSync(path, 'utf8');

const getCardText = (num, title, left, right, stateKey) => {
    return `                {/* Comparison ${num} - ${title} */}
                <div className="compare-pair-card">
                    <div className="compare-pair-header">
                        <div className="compare-entity">${left}</div>
                        <div className="compare-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                            SO SÁNH
                        </div>
                        <div className="compare-entity">${right}</div>
                    </div>

                    <div className="compare-slider-wrapper">
                        <input
                            type="range"
                            min="1"
                            max="9"
                            value={comparisons.${stateKey}}
                            onChange={(e) => handleSliderChange(e, '${stateKey}')}
                            className="compare-slider"
                        />
                        <div className="compare-slider-marks" style={{ position: 'relative', width: '100%', height: '40px', marginTop: '16px' }}>
                            <div className="mark-item" style={{ position: 'absolute', left: '0%', transform: 'translateX(-50%)' }}><span className="mark-value">9</span><span className="mark-label">Vô cùng QT</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '12.5%', transform: 'translateX(-50%)' }}><span className="mark-value">7</span><span className="mark-label">Rất QT</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '25%', transform: 'translateX(-50%)' }}><span className="mark-value">5</span><span className="mark-label">QT nhiều hơn</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '37.5%', transform: 'translateX(-50%)' }}><span className="mark-value">3</span><span className="mark-label">QT hơn</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}><span className="mark-value">1</span><span className="mark-label">QT như nhau</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '62.5%', transform: 'translateX(-50%)' }}><span className="mark-value">3</span><span className="mark-label">QT hơn</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '75%', transform: 'translateX(-50%)' }}><span className="mark-value">5</span><span className="mark-label">QT nhiều hơn</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '87.5%', transform: 'translateX(-50%)' }}><span className="mark-value">7</span><span className="mark-label">Rất QT</span></div>
                            <div className="mark-item" style={{ position: 'absolute', left: '100%', transform: 'translateX(-50%)' }}><span className="mark-value">9</span><span className="mark-label">Vô cùng QT</span></div>
                        </div>
                    </div>
                </div>`;
};

const cards = [
    getCardText(1, 'Giá vs Khoảng cách', 'Giá thuê', 'Khoảng cách', 'priceVsDistance'),
    getCardText(2, 'Giá vs Tiện ích', 'Giá thuê', 'Tiện ích', 'priceVsAmenity'),
    getCardText(3, 'Giá vs An ninh', 'Giá thuê', 'An ninh', 'priceVsSecurity'),
    getCardText(4, 'Khoảng cách vs Tiện ích', 'Khoảng cách', 'Tiện ích', 'distanceVsAmenity'),
    getCardText(5, 'Khoảng cách vs An ninh', 'Khoảng cách', 'An ninh', 'distanceVsSecurity'),
    getCardText(6, 'Tiện ích vs An ninh', 'Tiện ích', 'An ninh', 'amenityVsSecurity')
].join('\n\n');

const startMarker = '<div className="ahp-wizard-content" style={{ display: \'block\' }}>';
const endMarker = '\n            </div>\n\n            <div className="ahp-footer">';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex !== -1 && endIndex !== -1) {
    const newContent = content.substring(0, startIndex + startMarker.length) + '\n' + cards + content.substring(endIndex);
    fs.writeFileSync(path, newContent, 'utf8');
    console.log('Reordered cards successfully!');
} else {
    console.log('Could not find markers');
}
