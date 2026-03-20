import React, { useState } from 'react';
import './Login.css';

const Login = ({ setActiveTab, setUser }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Additional fields for registration can be added here

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!isLogin && password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp!");
            return;
        }

        setLoading(true);
        try {
            const endpoint = isLogin ? 'http://localhost:5027/api/auth/login' : 'http://localhost:5027/api/auth/register';
            const payload = isLogin
                ? { email, password }
                : { email, password, fullName: name };

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || data.message || "Đã xảy ra lỗi, vui lòng thử lại.");
            } else {
                if (!isLogin) {
                    alert("Đăng ký thành công! Vui lòng đăng nhập.");
                    setIsLogin(true); // switch to login form
                    setPassword(''); // clear password field
                    setConfirmPassword('');
                } else {
                    alert("Đăng nhập thành công!");
                    if (setUser) {
                        // Store user session state including role
                        setUser({ userId: data.userId, email: data.email, fullName: data.fullName, roleId: data.roleId });
                    }
                    if (data.roleId === 2) {
                        setActiveTab('admin'); // Redirect Admin (role_id = 2)
                    } else {
                        setActiveTab('home'); // Redirect Student (role_id = 1)
                    }
                }
            }
        } catch (err) {
            setError("Không thể kết nối đến máy chủ.");
            console.error("API Error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page-container">
            <div className="auth-header">
                <div
                    className="auth-logo"
                    onClick={() => setActiveTab('home')}
                    title="Trở về trang chủ"
                >
                    <span className="logo-icon" style={{ color: 'var(--primary)' }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                    </span>
                    UniHome
                </div>
            </div>

            <div className="auth-main">
                <div className="auth-illustration-side">
                    <div className="auth-illustration-content">
                        <h2>{isLogin ? 'Chào mừng bạn trở lại!' : 'Tham gia cùng UniHome'}</h2>
                        <p>
                            {isLogin
                                ? 'Đăng nhập để tiếp tục trải nghiệm tìm kiếm phòng trọ thông minh với công nghệ AHP và AI.'
                                : 'Tạo tài khoản ngay để nhận được những gợi ý phòng trọ tối ưu và phù hợp nhất với bạn.'}
                        </p>
                        <div className="auth-features">
                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✓</span>
                                <span>Phân tích đa tiêu chí AHP</span>
                            </div>
                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✓</span>
                                <span>Gợi ý cá nhân hóa AI</span>
                            </div>
                            <div className="auth-feature-item">
                                <span className="auth-feature-icon">✓</span>
                                <span>100% Phòng trọ xác thực</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-form-side">
                    <div className="auth-form-wrapper">
                        <div className="auth-tabs">
                            <button
                                className={`auth-tab-btn ${isLogin ? 'active' : ''}`}
                                onClick={() => setIsLogin(true)}
                                type="button"
                            >
                                Đăng nhập
                            </button>
                            <button
                                className={`auth-tab-btn ${!isLogin ? 'active' : ''}`}
                                onClick={() => setIsLogin(false)}
                                type="button"
                            >
                                Đăng ký
                            </button>
                        </div>

                        <div className="auth-form-header">
                            <h3>{isLogin ? 'Đăng nhập vào tài khoản' : 'Tạo tài khoản mới'}</h3>
                            <p>{isLogin ? 'Vui lòng nhập thông tin để tiếp tục' : 'Điền thông tin bên dưới để đăng ký'}</p>
                        </div>

                        {error && (
                            <div className="auth-error-message" style={{ color: '#ef4444', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px', border: '1px solid #fca5a5' }}>
                                <strong>Lỗi: </strong>{error}
                            </div>
                        )}

                        <form className="auth-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div className="form-group">
                                    <label htmlFor="name">Họ và tên</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Nhập họ tên của bạn"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required={!isLogin}
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="ví dụ: sinhvien@university.edu.vn"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <div className="password-label-wrapper">
                                    <label htmlFor="password">Mật khẩu</label>
                                    {isLogin && <a href="#" className="forgot-password">Quên mật khẩu?</a>}
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="Nhập mật khẩu"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                {!isLogin && <small className="password-hint">Mật khẩu cần ít nhất 8 ký tự, bao gồm chữ cái và số.</small>}
                            </div>

                            {!isLogin && (
                                <div className="form-group">
                                    <label htmlFor="confirmPassword">Xác nhận mật khẩu</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        placeholder="Nhập lại mật khẩu"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            )}

                            <button type="submit" className="btn-auth-submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
                                {loading ? 'Đang xử lý...' : (isLogin ? 'Đăng nhập' : 'Tạo tài khoản')}
                            </button>

                            <div className="auth-divider">
                                <span>Đăng nhập qua mạng xã hội</span>
                            </div>

                            <div className="social-auth-buttons">
                                <button type="button" className="btn-social google">
                                    <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    Google
                                </button>
                                <button type="button" className="btn-social facebook">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                    Facebook
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
