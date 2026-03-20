import React, { useState, useEffect } from 'react';
import { Building, Home, Building2, MapPin, Check } from 'lucide-react';
import './AhpWizard.css';

const Step1CriteriaCombined = ({ onNext, user, setActiveTab, onFormDataChange, formData: initialFormData }) => {
    // ----------------------------------
    // STATE
    // ----------------------------------
    const [formData, setFormData] = useState(initialFormData || {
        university: '',
        accommodationType: [],
        maxPrice: 0,
        distance: '',
        security: [],
        amenities: []
    });

    const [schools, setSchools] = useState([]);
    const [amenitiesList, setAmenitiesList] = useState([]);
    const [securityList, setSecurityList] = useState([]);

    // Load schools, amenities, and security from API
    useEffect(() => {
        const fetchSchools = async () => {
            try {
                const response = await fetch('http://localhost:5027/api/choo/schools');
                if (response.ok) {
                    const data = await response.json();
                    setSchools(data);
                }
            } catch (error) {
                console.error("Error fetching schools:", error);
            }
        };

        const fetchAmenities = async () => {
            try {
                const response = await fetch('http://localhost:5027/api/choo/amenities');
                if (response.ok) {
                    const data = await response.json();
                    setAmenitiesList(data);
                }
            } catch (error) {
                console.error("Error fetching amenities:", error);
            }
        };

        const fetchSecurity = async () => {
            try {
                const response = await fetch('http://localhost:5027/api/choo/security');
                if (response.ok) {
                    const data = await response.json();
                    setSecurityList(data);
                }
            } catch (error) {
                console.error("Error fetching security:", error);
            }
        };

        fetchSchools();
        fetchAmenities();
        fetchSecurity();
    }, []);

    // ----------------------------------
    // CONSTANTS
    // ----------------------------------
    const distances = ['Dưới 2km', '2km - 5km', '5km - 10km', 'Trên 10km'];


    // ----------------------------------
    // HANDLERS
    // ----------------------------------
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleAmenity = (id) => {
        setFormData(prev => {
            const current = [...prev.amenities];
            if (current.includes(id)) {
                return { ...prev, amenities: current.filter(a => a !== id) };
            } else {
                return { ...prev, amenities: [...current, id] };
            }
        });
    };

    const toggleSecurity = (name) => {
        setFormData(prev => {
            const current = [...prev.security];
            if (current.includes(name)) {
                return { ...prev, security: current.filter(s => s !== name) };
            } else {
                return { ...prev, security: [...current, name] };
            }
        });
    };

    // Sync formData to parent
    useEffect(() => {
        if (onFormDataChange) {
            onFormDataChange(formData);
        }
    }, [formData]);

    const formatVND = (value) => {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " VNĐ";
    };

    const handleNextClick = () => {
        if (!user) {
            alert('Vui lòng đăng nhập để bắt đầu So sánh phòng AHP');
            setActiveTab('login');
            return;
        }
        onNext();
    }

    // ----------------------------------
    // RENDER
    // ----------------------------------
    return (
        <div className="ahp-combined-step-container">
            {/* Top Navigation Tabs */}
            <div className="ahp-tabs-nav">
                <div className="ahp-tab active">
                    <span className="ahp-tab-number">1</span>
                    <span className="ahp-tab-text">Bước 1: Thiết lập tiêu chí</span>
                </div>
                <div className="ahp-tab-divider"></div>
                <div className="ahp-tab inactive">
                    <span className="ahp-tab-number">2</span>
                    <span className="ahp-tab-text">Bước 2: Kết quả sơ bộ</span>
                </div>
                <div className="ahp-tab-divider"></div>
                <div className="ahp-tab inactive">
                    <span className="ahp-tab-number">3</span>
                    <span className="ahp-tab-text">Bước 3: So sánh tiêu chí</span>
                </div>
            </div>

            {/* Main Form Card */}
            <div className="ahp-criteria-form-card">

                {/* ROW 1: University & Accommodation Type */}
                <div className="form-row">
                    <div className="form-col" style={{ flex: 1.2 }}>
                        <div className="form-label">TRƯỜNG ĐẠI HỌC CỦA BẠN</div>
                        <div className="input-with-icon">
                            <MapPin size={20} className="input-icon" />
                            <select
                                className="custom-select"
                                value={formData.university}
                                onChange={(e) => handleChange('university', e.target.value)}
                            >
                                <option value="" disabled hidden>Chọn trường đại học</option>
                                {schools.map((school) => (
                                    <option key={school.schoolId} value={school.schoolName}>{school.schoolName}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-col" style={{ flex: 1.5 }}>
                        <div className="form-label">LOẠI HÌNH CƯ TRÚ</div>
                        <div className="type-toggle-group">
                            <div
                                className={`type-toggle-btn ${formData.accommodationType.includes('ký túc xá') ? 'active' : ''}`}
                                onClick={() => {
                                    setFormData(prev => {
                                        const current = [...prev.accommodationType];
                                        if (current.includes('ký túc xá')) {
                                            return { ...prev, accommodationType: current.filter(t => t !== 'ký túc xá') };
                                        } else {
                                            return { ...prev, accommodationType: [...current, 'ký túc xá'] };
                                        }
                                    });
                                }}
                            >
                                <Building size={24} className="type-icon" />
                                <span>Ký túc xá</span>
                            </div>
                            <div
                                className={`type-toggle-btn ${formData.accommodationType.includes('phòng trọ') ? 'active' : ''}`}
                                onClick={() => {
                                    setFormData(prev => {
                                        const current = [...prev.accommodationType];
                                        if (current.includes('phòng trọ')) {
                                            return { ...prev, accommodationType: current.filter(t => t !== 'phòng trọ') };
                                        } else {
                                            return { ...prev, accommodationType: [...current, 'phòng trọ'] };
                                        }
                                    });
                                }}
                            >
                                <Home size={24} className="type-icon" />
                                <span>Phòng trọ</span>
                            </div>
                            <div
                                className={`type-toggle-btn ${formData.accommodationType.includes('căn hộ') ? 'active' : ''}`}
                                onClick={() => {
                                    setFormData(prev => {
                                        const current = [...prev.accommodationType];
                                        if (current.includes('căn hộ')) {
                                            return { ...prev, accommodationType: current.filter(t => t !== 'căn hộ') };
                                        } else {
                                            return { ...prev, accommodationType: [...current, 'căn hộ'] };
                                        }
                                    });
                                }}
                            >
                                <Building2 size={24} className="type-icon" />
                                <span>Căn hộ</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ROW 2: Price, Distance, Security */}
                <div className="form-row form-row-wrap" style={{ marginTop: '30px' }}>
                    <div className="form-col" style={{ flex: 1.2, paddingRight: '40px' }}>
                        <div className="price-header">
                            <div className="form-label">MỨC GIÁ THUÊ TỐI ĐA</div>
                            <div className="price-value">{formatVND(formData.maxPrice)}</div>
                        </div>
                        <div className="slider-container">
                            <input
                                type="range"
                                min="0"
                                max="50000000"
                                step="500000"
                                value={formData.maxPrice}
                                onChange={(e) => handleChange('maxPrice', parseInt(e.target.value))}
                                className="custom-range-slider"
                                style={{
                                    background: `linear-gradient(to right, #00b4d8 ${(formData.maxPrice) / (50000000) * 100}%, #e2e8f0 ${(formData.maxPrice) / (50000000) * 100}%)`
                                }}
                            />
                            <div className="slider-marks">
                                <span>0 VNĐ</span>
                                <span>50.000.000 VNĐ</span>
                            </div>
                        </div>
                    </div>

                    <div className="form-col" style={{ flex: 1.5 }}>
                        <div className="form-label">KHOẢNG CÁCH</div>
                        <select
                            className="custom-select plain-select"
                            value={formData.distance}
                            onChange={(e) => handleChange('distance', e.target.value)}
                        >
                            <option value="">Tất cả</option>
                            {distances.map((dist, idx) => (
                                <option key={idx} value={dist.toLowerCase()}>{dist}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ROW 3: Security */}
                <div className="form-row" style={{ marginTop: '30px' }}>
                    <div className="form-col" style={{ width: '100%' }}>
                        <div className="form-label">AN NINH YÊU CẦU</div>
                        <div className="amenities-toggle-group">
                            {securityList.map(sec => (
                                <div
                                    key={sec.securityId}
                                    className={`amenity-toggle-btn ${formData.security.includes(sec.securityName) ? 'active' : ''}`}
                                    onClick={() => toggleSecurity(sec.securityName)}
                                >
                                    <Check size={16} />
                                    <span>{sec.securityName}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ROW 4: Amenities */}
                <div className="form-row" style={{ marginTop: '30px' }}>
                    <div className="form-col" style={{ width: '100%' }}>
                        <div className="form-label">TIỆN ÍCH YÊU CẦU</div>
                        <div className="amenities-toggle-group">
                            {amenitiesList.map(amenity => (
                                <div
                                    key={amenity.amenityId}
                                    className={`amenity-toggle-btn ${formData.amenities.includes(amenity.amenityName) ? 'active' : ''}`}
                                    onClick={() => toggleAmenity(amenity.amenityName)}
                                >
                                    <Check size={16} />
                                    <span>{amenity.amenityName}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Footer actions (To proceed to Step 2) */}
            <div className="ahp-footer" style={{ marginTop: '20px' }}>
                <button className="btn-next" onClick={handleNextClick} style={{ marginLeft: 'auto', padding: '12px 30px', fontSize: '1rem', borderRadius: '8px', backgroundColor: '#00b4d8' }}>
                    Tiếp tục
                </button>
            </div>

        </div>
    );
};

export default Step1CriteriaCombined;
