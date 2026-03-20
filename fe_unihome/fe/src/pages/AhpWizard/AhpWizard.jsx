import React, { useState } from 'react';
import './AhpWizard.css';
import Step1CriteriaCombined from './Step1CriteriaCombined';
import Step2PreliminaryResults from './Step2PreliminaryResults';
import Step2Compare from './Step2Compare';
import Step3AlternativeCompare from './Step3AlternativeCompare';
import Step3Complete from './Step3Complete';

const AhpWizard = ({ setActiveTab, user, onAhpComplete }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        university: '',
        accommodationType: [],
        maxPrice: 0,
        distance: '',
        security: [],
        amenities: []
    });
    const [filteredRooms, setFilteredRooms] = useState([]);
    const [ahpStep2Results, setAhpStep2Results] = useState(null);
    const [ahpResultData, setAhpResultData] = useState(null);

    const handleNext = () => {
        setCurrentStep(prev => prev + 1);
        window.scrollTo(0, 0);
    };

    const handleBack = () => {
        if (currentStep === 1) {
            setActiveTab('rooms');
        } else {
            setCurrentStep(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    const handleFinish = async () => {
        if (onAhpComplete && ahpResultData) {
            onAhpComplete(ahpResultData);
        }

        // Lưu lịch sử vào CSDL
        if (ahpResultData && ahpResultData.rooms && ahpResultData.rooms.length > 0) {
            try {
                const weights = ahpStep2Results?.weights || [0.25, 0.25, 0.25, 0.25];
                
                // Determine top priority based on weights
                const labels = ['Giá', 'Vị trí', 'Tiện nghi', 'An ninh'];
                const maxWeightIndex = weights.indexOf(Math.max(...weights));
                const topPriority = labels[maxWeightIndex] || 'Không rõ';

                // CR is now calculated from Step 2
                const mockCr = ahpStep2Results?.CR || 0;

                const matricesData = {
                    criteriaMatrix: ahpStep2Results,
                    alternativeMatrices: ahpResultData.rawAhpResults
                };

                const payload = {
                    UserId: user ? user.userId : null,
                    WeightPrice: weights[0],
                    WeightDistance: weights[1],
                    WeightAmenity: weights[2],
                    WeightSecurity: weights[3],
                    TopPriority: topPriority,
                    ConsistencyRatio: mockCr,
                    RoomsData: JSON.stringify(ahpResultData.rooms.map(r => ({
                        accommodationId: r.accommodationId,
                        name: r.name,
                        ahpScore: r.ahpScore,
                        ahpPercent: r.ahpPercent,
                        rank: r.rank
                    }))),
                    FiltersData: JSON.stringify(formData),
                    MatricesData: JSON.stringify(matricesData)
                };

                await fetch('http://localhost:5027/api/ahp/save', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
            } catch (err) {
                console.error("Lỗi khi lưu lịch sử AHP:", err);
            }
        }

        setActiveTab('ahp_results');
    };

    const handleAhpResultReady = (data) => {
        setAhpResultData(data);
    };

    const handleFormDataChange = (newData) => {
        setFormData(newData);
    };

    const handleRoomsReady = (rooms) => {
        setFilteredRooms(rooms);
    };

    const handleWeightsReady = (results) => {
        setAhpStep2Results(results);
    };

    return (
        <div className="ahp-wizard-layout">
            {/* ===== INTRO BANNER ===== */}
            <div className="ahp-intro-banner">
                <div className="ahp-intro-inner">
                    <div className="ahp-intro-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M3 12h18M3 18h18" />
                            <circle cx="19" cy="6" r="3" fill="currentColor" stroke="none" />
                        </svg>
                    </div>
                    <div className="ahp-intro-text">
                        <h2 className="ahp-intro-title">So sánh &amp; Xếp hạng phòng trọ thông minh</h2>
                        <p className="ahp-intro-desc">
                            Tính năng <strong>So sánh đa tiêu chí (AHP)</strong> giúp bạn tìm được phòng trọ
                            phù hợp nhất dựa trên các yếu tố như <em>giá cả, khoảng cách đến trường, tiện nghi
                            và an ninh</em>. Hãy thiết lập tiêu chí của bạn — hệ thống sẽ tự động tính toán
                            và đề xuất những lựa chọn tốt nhất cho bạn.
                        </p>
                    </div>
                    <div className="ahp-intro-steps">
                        <div className="ahp-intro-step">
                            <span className="ahp-intro-step-num">1</span>
                            <span>Thiết lập tiêu chí</span>
                        </div>
                        <div className="ahp-intro-step-arrow">→</div>
                        <div className="ahp-intro-step">
                            <span className="ahp-intro-step-num">2</span>
                            <span>Kết quả sơ bộ</span>
                        </div>
                        <div className="ahp-intro-step-arrow">→</div>
                        <div className="ahp-intro-step">
                            <span className="ahp-intro-step-num">3</span>
                            <span>So sánh tiêu chí</span>
                        </div>
                        <div className="ahp-intro-step-arrow">→</div>
                        <div className="ahp-intro-step">
                            <span className="ahp-intro-step-num">4</span>
                            <span>So sánh phương án</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="ahp-wizard-container">
                {currentStep === 1 && (
                    <Step1CriteriaCombined
                        onNext={handleNext}
                        onBack={handleBack}
                        user={user}
                        setActiveTab={setActiveTab}
                        formData={formData}
                        onFormDataChange={handleFormDataChange}
                    />
                )}
                {currentStep === 2 && (
                    <Step2PreliminaryResults
                        onNext={handleNext}
                        onBack={handleBack}
                        formData={formData}
                        onRoomsReady={handleRoomsReady}
                    />
                )}
                {currentStep === 3 && (
                    <Step2Compare
                        onNext={handleNext}
                        onBack={handleBack}
                        onWeightsReady={handleWeightsReady}
                    />
                )}
                {currentStep === 4 && (
                    <Step3AlternativeCompare
                        rooms={filteredRooms}
                        criteriaWeights={ahpStep2Results?.weights || [0.25, 0.25, 0.25, 0.25]}
                        onNext={handleNext}
                        onBack={handleBack}
                        onAhpResultReady={handleAhpResultReady}
                    />
                )}
                {currentStep === 5 && (
                    <Step3Complete
                        onFinish={handleFinish}
                    />
                )}
            </div>
        </div>
    );
};

export default AhpWizard;

