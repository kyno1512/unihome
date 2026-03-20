import React, { useState, useEffect, useMemo } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import './AdminDashboard.css';
import AdminNews from './AdminNews';

const AdminDashboard = ({ setActiveTab, setUser, user }) => {
    const [stats, setStats] = useState({
        totalRooms: 0,
        averagePrice: 0,
        totalUsers: 0,
        totalSearches: 0
    });

    const [activeAdminTab, setActiveAdminTab] = useState('overview'); // 'overview' | 'rooms'

    // Room CRUD State
    const [rooms, setRooms] = useState([]);
    const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
    const [editingRoomId, setEditingRoomId] = useState(null);

    // User CRUD State
    const [users, setUsers] = useState([]);
    const [editingUserId, setEditingUserId] = useState(null);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);

    // AHP History State
    const [ahpHistory, setAhpHistory] = useState([]);
    const [ahpStats, setAhpStats] = useState({ totalComparisons: 0, topCriterion: 'N/A' });
    const [selectedAhpDetail, setSelectedAhpDetail] = useState(null);
    const [userForm, setUserForm] = useState({
        fullName: '',
        isActive: true,
        roleId: 2
    });

    // Form state
    const [roomForm, setRoomForm] = useState({
        name: '',
        address: '',
        monthlyPrice: '',
        areaM2: '',
        maxPeople: '',
        description: '',
        typeId: '',
        imageUrl: ''
    });

    const [accommodationTypes, setAccommodationTypes] = useState([]);
    const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: null });
    const [uploadingImage, setUploadingImage] = useState(false);

    const fetchRooms = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/choo');
            if (response.ok) {
                setRooms(await response.json());
            }
        } catch (error) {
            console.error("Error fetching rooms:", error);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/admin/dashboard-stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/users');
            if (response.ok) {
                setUsers(await response.json());
            }
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    const fetchAhpHistory = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/ahp/history');
            if (response.ok) {
                const data = await response.json();
                setAhpHistory(data);

                // Tính toán thống kê từ dữ liệu
                if (data.length > 0) {
                    const counts = {};
                    data.forEach(h => {
                        counts[h.topPriority] = (counts[h.topPriority] || 0) + 1;
                    });
                    const top = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
                    setAhpStats({
                        totalComparisons: data.length,
                        topCriterion: top
                    });
                }
            }
        } catch (error) {
            console.error("Error fetching AHP history:", error);
        }
    };

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const response = await fetch('http://localhost:5027/api/choo/types');
                if (response.ok) {
                    setAccommodationTypes(await response.json());
import AdminNews from './AdminNews';

const AdminDashboard = ({ setActiveTab, setUser, user }) => {
    const [stats, setStats] = useState({
        totalRooms: 0,
        averagePrice: 0,
        totalUsers: 0,
        totalSearches: 0
    });

    const [activeAdminTab, setActiveAdminTab] = useState('overview'); // 'overview' | 'rooms'

    // Room CRUD State
    const [rooms, setRooms] = useState([]);
    const [isAddingOrEditing, setIsAddingOrEditing] = useState(false);
    const [editingRoomId, setEditingRoomId] = useState(null);

    // User CRUD State
    const [users, setUsers] = useState([]);
    const [editingUserId, setEditingUserId] = useState(null);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);

    // AHP History State
    const [ahpHistory, setAhpHistory] = useState([]);
    const [ahpStats, setAhpStats] = useState({ totalComparisons: 0, topCriterion: 'N/A' });
    const [selectedAhpDetail, setSelectedAhpDetail] = useState(null);
    const [userForm, setUserForm] = useState({
        fullName: '',
        isActive: true,
        roleId: 2
    });

    // Form state
    const [roomForm, setRoomForm] = useState({
        name: '',
        address: '',
        monthlyPrice: '',
        areaM2: '',
        maxPeople: '',
        description: '',
        typeId: '',
        imageUrl: ''
    });

    const [accommodationTypes, setAccommodationTypes] = useState([]);
    const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: null });
    const [uploadingImage, setUploadingImage] = useState(false);

    const fetchRooms = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/choo');
            if (response.ok) {
                setRooms(await response.json());
            }
        } catch (error) {
            console.error("Error fetching rooms:", error);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/admin/dashboard-stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/users');
            if (response.ok) {
                setUsers(await response.json());
            }
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    const fetchAhpHistory = async () => {
        try {
            const response = await fetch('http://localhost:5027/api/ahp/history');
            if (response.ok) {
                const data = await response.json();
                setAhpHistory(data);

                // Tính toán thống kê từ dữ liệu
                if (data.length > 0) {
                    const counts = {};
                    data.forEach(h => {
                        counts[h.topPriority] = (counts[h.topPriority] || 0) + 1;
                    });
                    const top = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
                    setAhpStats({
                        totalComparisons: data.length,
                        topCriterion: top
                    });
                }
            }
        } catch (error) {
            console.error("Error fetching AHP history:", error);
        }
    };

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const response = await fetch('http://localhost:5027/api/choo/types');
                if (response.ok) {
                    setAccommodationTypes(await response.json());
                }
            } catch (error) {
                console.error("Error fetching accommodation types:", error);
            }
        };

        fetchStats();
        fetchTypes();
        fetchRooms();
        fetchUsers();
        fetchAhpHistory();
    }, []);

    const avgAhpWeights = useMemo(() => {
        if (!ahpHistory || ahpHistory.length === 0) return { price: 0, distance: 0, amenity: 0, security: 0, cr: 0.08 };
        let sumP = 0, sumD = 0, sumA = 0, sumS = 0, sumCR = 0;
        let validCrCount = 0;
        ahpHistory.forEach(h => {
            sumP += h.weightPrice || 0;
            sumD += h.weightDistance || 0;
            sumA += h.weightAmenity || 0;
            sumS += h.weightSecurity || 0;
            if (typeof h.consistencyRatio === 'number') {
                sumCR += h.consistencyRatio;
                validCrCount++;
            }
        });
        const len = ahpHistory.length;
        return {
            price: (sumP / len) * 100,
            distance: (sumD / len) * 100,
            amenity: (sumA / len) * 100,
            security: (sumS / len) * 100,
            cr: validCrCount > 0 ? (sumCR / validCrCount) : 0
        };
    }, [ahpHistory]);

    const handleLogout = () => {
        setUser(null);
        setActiveTab('home');
    };

    const handleRoomInputChange = (e) => {
        const { name, value } = e.target;
        setRoomForm(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch('http://localhost:5027/api/choo/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                // The backend returns a relative path like /images/filename.jpg
                setRoomForm(prev => ({ ...prev, imageUrl: `http://localhost:5027${data.imageUrl}` }));
            } else {
                alert("Upload hình ảnh thất bại");
            }
        } catch (error) {
            console.error("Error uploading image", error);
            alert("Lỗi mạng khi upload hình");
        } finally {
            setUploadingImage(false);
        }
    };

    const openAddModal = () => {
        setRoomForm({ name: '', address: '', monthlyPrice: '', areaM2: '', maxPeople: '', description: '', typeId: '', imageUrl: '' });
        setEditingRoomId(null);
        setSubmitStatus({ loading: false, success: false, error: null });
        setIsAddingOrEditing(true);
    };

    const openEditModal = (room) => {
        setRoomForm({
            name: room.name || '',
            address: room.address || '',
            monthlyPrice: room.monthlyPrice || '',
            areaM2: room.areaM2 || '',
            maxPeople: room.maxPeople || '',
            description: room.description || '',
            typeId: room.typeId || '',
            imageUrl: room.imageUrl || ''
        });
        setEditingRoomId(room.accommodationId);
        setSubmitStatus({ loading: false, success: false, error: null });
        setIsAddingOrEditing(true);
    };

    const closeFormModal = () => {
        setIsAddingOrEditing(false);
        setEditingRoomId(null);
    };

    const handleDeleteRoom = async (id) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa phòng trọ này?")) return;

        try {
            const response = await fetch(`http://localhost:5027/api/choo/${id}`, { method: 'DELETE' });
            if (response.ok) {
                fetchRooms();
                fetchStats();
            } else {
                const errData = await response.json();
                alert(errData.Error || "Lỗi khi xóa phòng");
            }
        } catch (error) {
            console.error("Error deleting room", error);
            alert("Đã xảy ra lỗi mạng");
        }
    };

    // --- USERS HANDLERS ---
    const closeUserModal = () => {
        setIsUserModalOpen(false);
        setEditingUserId(null);
        setSubmitStatus({ loading: false, success: false, error: null });
    };

    const openEditUserModal = (u) => {
        setEditingUserId(u.userId);
        setUserForm({
            fullName: u.fullName || '',
            isActive: u.isActive !== false, // default true if null
            roleId: u.roleId || 2
        });
        setIsUserModalOpen(true);
    };

    const handleUserInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setUserForm({
            ...userForm,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleUserSubmit = async (e) => {
        e.preventDefault();
        setSubmitStatus({ loading: true, success: false, error: null });

        try {
            const payload = {
                fullName: userForm.fullName,
                isActive: userForm.isActive,
                roleId: parseInt(userForm.roleId, 10)
            };

            const response = await fetch(`http://localhost:5027/api/users/${editingUserId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setSubmitStatus({ loading: false, success: true, error: null });
                fetchUsers();
                setTimeout(() => closeUserModal(), 1000);
            } else {
                const errData = await response.json();
                setSubmitStatus({ loading: false, success: false, error: errData.Error || "Lỗi cập nhật người dùng" });
            }
        } catch (error) {
            setSubmitStatus({ loading: false, success: false, error: error.message });
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa vĩnh viễn quyền người dùng này?")) return;
        try {
            const response = await fetch(`http://localhost:5027/api/users/${id}`, { method: 'DELETE' });
            if (response.ok) {
                alert("Xóa thành công.");
                fetchUsers();
            } else {
                const errData = await response.json();
                alert(errData.Error || "Lỗi khi xóa người dùng");
            }
        } catch (err) {
            console.error(err);
            alert("Đã xảy ra lỗi mạng");
        }
    };

    const handleRoomSubmit = async (e) => {
        e.preventDefault();
        setSubmitStatus({ loading: true, success: false, error: null });

        try {
            const payload = {
                ...roomForm,
                monthlyPrice: roomForm.monthlyPrice ? parseInt(roomForm.monthlyPrice, 10) : null,
                areaM2: roomForm.areaM2 ? parseFloat(roomForm.areaM2) : null,
                maxPeople: roomForm.maxPeople ? parseInt(roomForm.maxPeople, 10) : null,
                typeId: roomForm.typeId ? parseInt(roomForm.typeId, 10) : null
            };

            const url = editingRoomId
                ? `http://localhost:5027/api/choo/${editingRoomId}`
                : 'http://localhost:5027/api/choo';

            const method = editingRoomId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setSubmitStatus({ loading: false, success: true, error: null });
                fetchRooms();
                fetchStats();
                setTimeout(() => closeFormModal(), 1000);
            } else {
                const errData = await response.json();
                setSubmitStatus({ loading: false, success: false, error: errData.Error || errData.Details || "Lỗi khi lưu phòng" });
            }
        } catch (error) {
            setSubmitStatus({ loading: false, success: false, error: error.message });
        }
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <div className="admin-logo-icon">UH</div>
                    <div className="admin-logo-text">
                        <strong>UniHome</strong>
                        <span>Hệ thống quản trị</span>
                    </div>
                </div>

                <div className="admin-menu">
                    <div
                        className={`admin-menu-item ${activeAdminTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveAdminTab('overview')}
                    >
                        <span className="admin-menu-icon">📊</span>
                        <span>Tổng quan</span>
                    </div>
                    <div
                        className={`admin-menu-item ${activeAdminTab === 'rooms' ? 'active' : ''}`}
                        onClick={() => { setActiveAdminTab('rooms'); fetchRooms(); }}
                    >
                        <span className="admin-menu-icon">🏢</span>
                        <span>Quản lý phòng</span>
                    </div>
                    <div
                        className={`admin-menu-item ${activeAdminTab === 'users' ? 'active' : ''}`}
                        onClick={() => { setActiveAdminTab('users'); fetchUsers(); }}
                    >
                        <span className="admin-menu-icon">👥</span>
                        <span>Người dùng</span>
                    </div>
                    <div
                        className={`admin-menu-item ${activeAdminTab === 'ahp' ? 'active' : ''}`}
                        onClick={() => { setActiveAdminTab('ahp'); fetchAhpHistory(); }}
                    >
                        <span className="admin-menu-icon">📈</span>
                        <span>Phân tích AHP</span>
                    </div>
                    <div
                        className={`admin-menu-item ${activeAdminTab === 'news' ? 'active' : ''}`}
                        onClick={() => setActiveAdminTab('news')}
                    >
                        <span className="admin-menu-icon">📰</span>
                        <span>Tin tức</span>
                    </div>
                                        </div>
                                    </div>
                                </div>
                                <div></div>
                            </div>
                        </>
                    ) : activeAdminTab === 'rooms' ? (
                        <div className="manage-rooms-view">
                            <div className="content-header">
                                <div className="page-title">
                                    <h1>Danh sách Phòng trọ</h1>
                                    <p>Quản lý thông tin và trạng thái các phòng trong hệ thống</p>
                                </div>
                                <div className="content-actions">
                                    <button className="btn-primary" onClick={openAddModal}>
                                        <span>+</span> Thêm phòng mới
                                    </button>
                                </div>
                            </div>

                            <div className="room-table-container">
                                <table className="room-table">
                                    <thead>
                                        <tr>
                                            <th>Tên phòng & Vị trí</th>
                                            <th>Loại hình</th>
                                            <th>Giá thuê</th>
                                            <th>Diện tích</th>
                                            <th>Sức chứa</th>
                                            <th>Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rooms.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                                                    Chưa có dữ liệu phòng trọ.
                                                </td>
                                            </tr>
                                        ) : (
                                            rooms.map((room) => (
                                                <tr key={room.accommodationId}>
                                                    <td>
                                                        <div className="room-name-cell">
                                                            <img
                                                                className="room-thumb"
                                                                src={room.imageUrl || 'https://via.placeholder.com/48'}
                                                                alt={room.name}
                                                                onError={(e) => {
                                                                    e.target.onerror = null;
                                                                    e.target.src = 'https://via.placeholder.com/48?text=N/A';
                                                                }}
                                                            />
                                                            <div className="room-info">
                                                                <h4>{room.name}</h4>
                                                                <p>{room.address}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{room.typeName || 'N/A'}</td>
                                                    <td style={{ fontWeight: '600', color: '#0284c7' }}>
                                                        {room.monthlyPrice ? room.monthlyPrice.toLocaleString('vi-VN') + 'đ' : 'N/A'}
                                                    </td>
                                                    <td>{room.areaM2 ? room.areaM2 + 'm²' : 'N/A'}</td>
                                                    <td>{room.maxPeople || 'N/A'} người</td>
                                                    <td>
                                                        <div style={{ display: 'flex', gap: '8px' }}>
                                                            <button
                                                                className="action-btn"
                                                                title="Sửa"
                                                                onClick={() => openEditModal(room)}
                                                            >
                                                                <Pencil size={18} />
                                                            </button>
                                                            <button
                                                                className="action-btn delete"
                                                                title="Xóa"
                                                                onClick={() => handleDeleteRoom(room.accommodationId)}
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : activeAdminTab === 'users' ? (
                        <div className="manage-rooms-view">
                            <div className="content-header">
                                <div className="page-title">
                                    <h1>Danh sách Người dùng</h1>
                                    <p>Quản lý quyền truy cập và phân quyền tài khoản</p>
                                </div>
                            </div>

                            <div className="room-table-container">
                                <table className="room-table">
                                    <thead>
                                        <tr>
                                            <th>Người dùng</th>
                                            <th>Email liên hệ</th>
                                            <th>Vai trò (Role)</th>
                                            <th>Trạng thái</th>
                                            <th>Ngày đăng ký</th>
                                            <th>Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                                                    Chưa có dữ liệu người dùng.
                                                </td>
                                            </tr>
                                        ) : (
                                            users.map((u) => (
                                                <tr key={u.userId}>
                                                    <td>
                                                        <div className="room-name-cell">
                                                            <div className="admin-avatar" style={{ backgroundColor: '#e2e8f0', color: '#64748b', fontWeight: 'bold', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                {u.fullName ? u.fullName.charAt(0).toUpperCase() : u.email.charAt(0).toUpperCase()}
                                                            </div>
                                                            <div className="room-info">
                                                                <h4>{u.fullName || 'Chưa cập nhật'}</h4>
                                                                <p style={{ fontSize: '0.8rem', color: '#64748b' }}>ID: {u.userId}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{u.email}</td>
                                                    <td>
                                                        <span style={{
                                                            padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '600',
                                                            backgroundColor: u.roleName === 'Admin' ? '#fef08a' : '#e0f2fe',
                                                            color: u.roleName === 'Admin' ? '#854d0e' : '#0369a1'
                                                        }}>
                                                            {u.roleName}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span style={{
                                                            padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '600',
                                                            backgroundColor: u.isActive ? '#dcfce7' : '#fee2e2',
                                                            color: u.isActive ? '#15803d' : '#b91c1c'
                                                        }}>
                                                            {u.isActive ? 'Hoạt động' : 'Đã khóa'}
                                                        </span>
                                                    </td>
                                                    <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString('vi-VN') : 'N/A'}</td>
                                                    <td>
                                                        <div style={{ display: 'flex', gap: '8px' }}>
                                                            <button className="action-btn" title="Phân quyền" onClick={() => openEditUserModal(u)}>
                                                                <Pencil size={18} />
                                                            </button>
                                                            <button className="action-btn delete" title="Xóa tài khoản" onClick={() => handleDeleteUser(u.userId)}>
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : activeAdminTab === 'ahp' ? (
                        <div className="manage-rooms-view">
                            <div className="content-header" style={{ marginBottom: '24px' }}>
                                <div className="page-title">
                                    <h1>Bảng Điều Khiển So Sánh Người Dùng</h1>
                                    <p>Theo dõi thời gian thực các tiêu chí ưu tiên và lịch sử quyết định của người dùng.</p>
                                </div>
                            </div>

                            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', marginBottom: '32px' }}>
                                <div className="stat-card" style={{ padding: '24px' }}>
                                    <div className="stat-header">
                                        <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>📊</div>
                                    </div>
                                    <div className="stat-label">Tổng Số Lượt So Sánh</div>
                                    <div className="stat-value" style={{ fontSize: '32px' }}>{ahpStats.totalComparisons.toLocaleString('vi-VN')}</div>
                                </div>

                                <div className="stat-card" style={{ padding: '24px' }}>
                                    <div className="stat-header">
                                        <div className="stat-icon" style={{ background: '#ffedd5', color: '#ea580c' }}>⭐</div>
                                    </div>
                                    <div className="stat-label">Tiêu Chí Phổ Biến Nhất</div>
                                    <div className="stat-value" style={{ fontSize: '32px', color: '#0f172a' }}>{ahpStats.topCriterion}</div>
                                </div>
                            </div>

                            <div className="card">
                                <div className="card-title-row" style={{ padding: '0 0 20px 0', borderBottom: '1px solid #e2e8f0', marginBottom: '20px' }}>
                                    <h3 style={{ margin: 0 }}>Các Lượt So Sánh Gần Đây</h3>
                                </div>
                                <div className="room-table-container" style={{ border: 'none', boxShadow: 'none' }}>
                                    <table className="room-table">
                                        <thead>
                                            <tr>
                                                <th>NGƯỜI DÙNG</th>
                                                <th>NGÀY</th>
                                                <th>ƯU TIÊN HÀNG ĐẦU</th>
                                                <th>ĐỘ NHẤT QUÁN (CR)</th>
                                                <th>CHI TIẾT</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {ahpHistory.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                                                        Chưa có lượt so sánh nào.
                                                    </td>
                                                </tr>
                                            ) : (
                                                ahpHistory.map((h) => (
                                                    <tr key={h.historyId}>
                                                        <td>
                                                            <div className="room-name-cell">
                                                                <div className="admin-avatar" style={{ backgroundColor: '#f1f5f9', color: '#475569', fontWeight: 'bold', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                    {h.userName ? h.userName.substring(0, 2).toUpperCase() : 'U'}
                                                                </div>
                                                                <div className="room-info">
                                                                    <h4 style={{ fontSize: '14px' }}>{h.userName}</h4>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>{new Date(h.createdAt).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                                        <td>
                                                            <span style={{
                                                                padding: '4px 10px', borderRadius: '12px', fontSize: '13px', fontWeight: '600',
                                                                backgroundColor: h.topPriority === 'Giá' ? '#e0f2fe' : h.topPriority === 'Vị trí' ? '#ede9fe' : h.topPriority === 'An ninh' ? '#fee2e2' : '#dcfce7',
                                                                color: h.topPriority === 'Giá' ? '#0284c7' : h.topPriority === 'Vị trí' ? '#7c3aed' : h.topPriority === 'An ninh' ? '#ef4444' : '#16a34a'
                                                            }}>
                                                                {h.topPriority}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: h.consistencyRatio <= 0.1 ? '#10b981' : '#f59e0b' }}></div>
                                                                <span>{h.consistencyRatio.toFixed(2)} {h.consistencyRatio <= 0.1 ? '(Tốt)' : '(Xem lại)'}</span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={() => setSelectedAhpDetail(h)}>
                                                                Xem Kết Quả
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ) : activeAdminTab === 'news' ? (
                        <AdminNews user={user} />
                    ) : null}
                </div>
            </main>
            {/* Add/Edit Modal (Moved outside transformed container). */}
            {isAddingOrEditing && (
                <div className="form-modal-overlay" onClick={closeFormModal}>
                    <div className="form-modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingRoomId ? 'Sửa thông tin phòng' : 'Thêm phòng trọ mới'}</h3>
                            <button className="close-modal-btn" onClick={closeFormModal} title="Đóng">&times;</button>
                        </div>

                        {submitStatus.success && <div className="alert success">Lưu thành công!</div>}
                        {submitStatus.error && <div className="alert error">{submitStatus.error}</div>}

                        <form onSubmit={handleRoomSubmit} className="room-form">
                            <div className="form-group-row">
                                <div className="form-group" style={{ flex: '2' }}>
                                    <label>Tên phòng trọ/Căn hộ *</label>
                                    <input type="text" name="name" value={roomForm.name} onChange={handleRoomInputChange} required placeholder="Ví dụ: KTX Cao cấp Quận 1" />
                                </div>
                                <div className="form-group" style={{ flex: '1' }}>
                                    <label>Loại hình</label>
                                    <select name="typeId" value={roomForm.typeId} onChange={handleRoomInputChange} required>
                                        <option value="">-- Chọn loại hình --</option>
                                        {accommodationTypes.map(type => (
                                            <option key={type.typeId} value={type.typeId}>{type.typeName}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group-row">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Địa chỉ *</label>
                                    <input type="text" name="address" value={roomForm.address} onChange={handleRoomInputChange} required placeholder="Số nhà, Tên đường, Phường, Quận..." />
                                </div>
                            </div>

                            <div className="form-group-row">
                                <div className="form-group">
                                    <label>Giá thuê (VNĐ/tháng)</label>
                                    <input type="number" name="monthlyPrice" value={roomForm.monthlyPrice} onChange={handleRoomInputChange} placeholder="Ví dụ: 3500000" />
                                </div>
                                <div className="form-group">
                                    <label>Diện tích (m²)</label>
                                    <input type="number" step="0.1" name="areaM2" value={roomForm.areaM2} onChange={handleRoomInputChange} placeholder="Ví dụ: 25" />
                                </div>
                                <div className="form-group">
                                    <label>Số người tối đa</label>
                                    <input type="number" name="maxPeople" value={roomForm.maxPeople} onChange={handleRoomInputChange} placeholder="Ví dụ: 2" />
                                </div>
                            </div>

                            <div className="form-group-row" style={{ alignItems: 'flex-start' }}>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Mô tả chi tiết</label>
                                    <textarea name="description" value={roomForm.description} onChange={handleRoomInputChange} rows="8" placeholder="Nhập thông tin mô tả chi tiết phòng..."></textarea>
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Hình ảnh phòng</label>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            disabled={uploadingImage}
                                        />
                                        {uploadingImage && <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Đang tải ảnh lên...</span>}
                                    </div>
                                    {roomForm.imageUrl ? (
                                        <div className="image-preview">
                                            <img src={roomForm.imageUrl} alt="Room Preview" onError={(e) => e.target.style.display = 'none'} />
                                        </div>
                                    ) : (
                                        <div className="image-preview" style={{ border: '1px dashed #cbd5e1', background: 'transparent' }}>
                                            <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Chưa có ảnh</span>
                                        </div>
                                    )}
                                    <input type="hidden" name="imageUrl" value={roomForm.imageUrl} />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn-secondary" onClick={closeFormModal}>
                                    Hủy bỏ
                                </button>
                                <button type="submit" className="btn-primary" disabled={submitStatus.loading}>
                                    {submitStatus.loading ? 'Đang lưu...' : (editingRoomId ? 'Cập nhật phòng' : 'Thêm phòng mới')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* User Edit Modal */}
            {isUserModalOpen && (
                <div className="form-modal-overlay" onClick={closeUserModal}>
                    <div className="form-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
                        <div className="modal-header">
                            <h3>Phân Quyền & Cập Nhật Người Dùng</h3>
                            <button className="close-modal-btn" onClick={closeUserModal} title="Đóng">&times;</button>
                        </div>

                        {submitStatus.success && <div className="alert success">Cập nhật thành công!</div>}
                        {submitStatus.error && <div className="alert error">{submitStatus.error}</div>}

                        <form onSubmit={handleUserSubmit} className="room-form">
                            <div className="form-group-row">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Họ và tên</label>
                                    <input type="text" name="fullName" value={userForm.fullName} onChange={handleUserInputChange} placeholder="Nguyễn Văn A" />
                                </div>
                            </div>

                            <div className="form-group-row">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Vai trò hệ thống</label>
                                    <select name="roleId" value={userForm.roleId} onChange={handleUserInputChange} required>
                                        <option value="1">Admin (Quản trị viên)</option>
                                        <option value="2">Người dùng / Chủ trọ</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ flex: 1, display: 'flex', alignItems: 'center', paddingTop: '10px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', margin: 0, fontWeight: 'normal' }}>
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            checked={userForm.isActive}
                                            onChange={handleUserInputChange}
                                            style={{ width: '20px', height: '20px' }}
                                        />
                                        <span>Cho phép hoạt động</span>
                                    </label>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn-secondary" onClick={closeUserModal}>
                                    Hủy bỏ
                                </button>
                                <button type="submit" className="btn-primary" disabled={submitStatus.loading}>
                                    {submitStatus.loading ? 'Đang lưu...' : 'Lưu cập nhật'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* AHP Detail Modal */}
            {selectedAhpDetail && (
                <div className="form-modal-overlay" onClick={() => setSelectedAhpDetail(null)}>
                    <div className="form-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div className="modal-header" style={{ marginBottom: '16px', position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 10, paddingBottom: '10px', borderBottom: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div className="admin-avatar" style={{ backgroundColor: '#f1f5f9', color: '#475569', fontWeight: 'bold', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                                    {selectedAhpDetail.userName ? selectedAhpDetail.userName.substring(0, 2).toUpperCase() : 'U'}
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>Chi tiết So sánh AHP</h3>
                                    <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Bởi <strong style={{color: '#334155'}}>{selectedAhpDetail.userName}</strong> vào lúc {new Date(selectedAhpDetail.createdAt).toLocaleString('vi-VN')}</p>
                                </div>
                            </div>
                            <button className="close-modal-btn" onClick={() => setSelectedAhpDetail(null)} title="Đóng">&times;</button>
                        </div>

                        <div className="modal-body" style={{ padding: '0 4px' }}>
                            {selectedAhpDetail.filtersData && (
                                <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', boxShadow: 'none', marginBottom: '24px', padding: '16px', borderRadius: '8px' }}>
                                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>1</span>
                                        Bộ Lọc Đầu Vào (Bước 1)
                                    </h4>
                                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                        {(() => {
                                            try {
                                                const fd = JSON.parse(selectedAhpDetail.filtersData || '{}');
                                                if (Object.keys(fd).length === 0) return <span style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic' }}>Không có bộ lọc nào được áp dụng</span>;
                                                return (
                                                    <>
                                                        {fd.universityId && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155' }}>
                                                                <strong style={{ color: '#0f172a' }}>Trường ĐH:</strong> ID {fd.universityId}
                                                            </div>
                                                        )}
                                                        {fd.accommodationType && fd.accommodationType.length > 0 && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155' }}>
                                                                <strong style={{ color: '#0f172a' }}>Loại phòng:</strong> {fd.accommodationType.join(', ')}
                                                            </div>
                                                        )}
                                                        {fd.maxPrice && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155' }}>
                                                                <strong style={{ color: '#0f172a' }}>Giá:</strong> Tối đa {(fd.maxPrice / 1000000).toLocaleString('vi-VN')}tr
                                                            </div>
                                                        )}
                                                        {fd.distance && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155' }}>
                                                                <strong style={{ color: '#0f172a' }}>Khoảng cách:</strong> {fd.distance}
                                                            </div>
                                                        )}
                                                        {fd.amenities && fd.amenities.length > 0 && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155', maxWidth: '100%' }}>
                                                                <strong style={{ color: '#0f172a' }}>Tiện ích:</strong> {fd.amenities.join(', ')}
                                                            </div>
                                                        )}
                                                        {fd.security && fd.security.length > 0 && (
                                                            <div style={{ fontSize: '13px', padding: '6px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155', maxWidth: '100%' }}>
                                                                <strong style={{ color: '#0f172a' }}>An ninh:</strong> {fd.security.join(', ')}
                                                            </div>
                                                        )}
                                                    </>
                                                );
                                            } catch (err) {
                                                console.error("Filter parsing err:", err);
                                                return <span style={{ fontSize: '13px', color: '#ef4444' }}>Dữ liệu bộ lọc không hợp lệ</span>;
                                            }
                                        })()}
                                    </div>
                                </div>
                            )}

                            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '24px', padding: '20px', borderRadius: '8px' }}>
                                <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>2</span>
                                    Tổng Quan Đánh Giá (Bước 2 & 5)
                                </h4>
                                
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                                    <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px', fontWeight: '500' }}>Tiêu chí quan tâm nhất</div>
                                        <div style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>{selectedAhpDetail.topPriority}</div>
                                        <span style={{
                                            display: 'inline-block', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600',
                                            backgroundColor: selectedAhpDetail.topPriority === 'Giá thuê' ? '#e0f2fe' : selectedAhpDetail.topPriority === 'Khoảng cách' ? '#ede9fe' : selectedAhpDetail.topPriority === 'An ninh' ? '#fee2e2' : '#dcfce7',
                                            color: selectedAhpDetail.topPriority === 'Giá thuê' ? '#0284c7' : selectedAhpDetail.topPriority === 'Khoảng cách' ? '#7c3aed' : selectedAhpDetail.topPriority === 'An ninh' ? '#ef4444' : '#16a34a'
                                        }}>
                                            Quyết định chính
                                        </span>
                                    </div>
                                    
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

                                <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' }}>
                                    <h5 style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#475569' }}>Phân bổ Trọng số Tiêu chí</h5>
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
                                                    <div style={{ height: '100%', width: `${item.weight * 100}%`, backgroundColor: item.color, borderRadius: '4px', transition: 'width 1s ease-in-out' }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Matrices Data Section */}
                            {(() => {
                                try {
                                    const matricesDataStr = selectedAhpDetail.matricesData;
                                    if (!matricesDataStr || matricesDataStr === '{}') return null;
                                    const matricesData = JSON.parse(matricesDataStr);
                                    if (!matricesData.criteriaMatrix || !matricesData.criteriaMatrix.matrix) return null;
                                    
                                    const formatAHPVal = (val) => {
                                        if (val === 1) return '1';
                                        if (val > 1) return String(Math.round(val));
                                        const denom = Math.round(1 / val);
                                        return `1/${denom}`;
                                    };

                                    const getMatrixCellBg = (val) => {
                                        if (val === 1) return '#ffffff';
                                        if (val >= 7) return '#dcfce7';
                                        if (val >= 3) return '#f0fdf4';
                                        if (val > 1) return '#f8fafc';
                                        if (val <= 1/7) return '#fee2e2';
                                        if (val <= 1/3) return '#fef2f2';
                                        return '#fafafa';
                                    };

                                    return (
                                        <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '24px', padding: '20px', borderRadius: '8px' }}>
                                            <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                                                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>3</span>
                                                Chi Tiết Tính Toán Ma Trận
                                            </h4>
                                            
                                            <div style={{ marginBottom: '24px' }}>
                                                <h5 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>
                                                    Ma trận So sánh Cặp Tiêu chí (Bước 3)
                                                </h5>
                                                <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'center' }}>
                                                        <thead>
                                                            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                                                <th style={{ padding: '12px', textAlign: 'left', borderRight: '1px solid #e2e8f0', color: '#475569' }}>Tiêu chí</th>
                                                                <th style={{ padding: '12px', color: '#0ea5e9' }}>Giá thuê</th>
                                                                <th style={{ padding: '12px', color: '#7c3aed' }}>Khoảng cách</th>
                                                                <th style={{ padding: '12px', color: '#10b981' }}>Tiện nghi</th>
                                                                <th style={{ padding: '12px', color: '#f59e0b' }}>An ninh</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {['Giá thuê', 'Khoảng cách', 'Tiện nghi', 'An ninh'].map((crit, rowIdx) => (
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
                                            </div>

                                            {matricesData.alternativeMatrices && (
                                                <div>
                                                    <h5 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#475569' }}>
                                                        Top Phương án Tốt nhất theo từng Tiêu chí (Bước 4)
                                                    </h5>
                                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                                                        {[
                                                            { key: 'price', label: 'Về Giá thuê', color: '#0ea5e9', bg: '#f0f9ff' },
                                                            { key: 'distance', label: 'Về Vị trí', color: '#7c3aed', bg: '#f5f3ff' },
                                                            { key: 'amenity', label: 'Về Tiện nghi', color: '#10b981', bg: '#ecfdf5' },
                                                            { key: 'security', label: 'Về An ninh', color: '#f59e0b', bg: '#fffbeb' }
                                                        ].map(crit => {
                                                            const m = matricesData.alternativeMatrices[crit.key];
                                                            if (!m || !m.weights || m.weights.length === 0) return null;
                                                            
                                                            // Limit to top 3 rooms to save space
                                                            let weights = m.weights;
                                                            const top3 = weights.map((w, i) => ({w, i})).sort((a,b) => b.w - a.w).slice(0, 3);
                                                            
                                                            return (
                                                                <div key={crit.key} style={{ backgroundColor: crit.bg, border: `1px solid ${crit.color}30`, borderRadius: '8px', padding: '16px' }}>
                                                                    <h6 style={{ margin: '0 0 12px 0', color: crit.color, fontSize: '14px', borderBottom: `1px solid ${crit.color}30`, paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                        <span>■</span> {crit.label}
                                                                    </h6>
                                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                                        {top3.map((item, idx) => (
                                                                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                                                                                    <span style={{ color: '#64748b', fontSize: '12px', fontWeight: 'bold' }}>#{idx + 1}</span>
                                                                                    <span style={{ color: '#334155', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px', fontWeight: idx === 0 ? 600 : 400 }} title={`Phòng Index ${item.i}`}>
                                                                                        Phòng P.{item.i + 1}
                                                                                    </span>
                                                                                </div>
                                                                                <span style={{ fontWeight: 700, color: crit.color, background: '#fff', padding: '2px 6px', borderRadius: '4px', border: `1px solid ${crit.color}20` }}>
                                                                                    {(item.w * 100).toFixed(1)}%
                                                                                </span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                } catch (e) {
                                    return <div className="alert error" style={{ padding: '12px', fontSize: '13px' }}>Không thể hiển thị dữ liệu ma trận: {e.message}</div>;
                                }
                            })()}

                            <div className="card" style={{ background: '#fff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '20px', padding: '20px', borderRadius: '8px' }}>
                                <h4 style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', backgroundColor: '#e2e8f0', color: '#475569', borderRadius: '50%', fontSize: '12px', fontWeight: 'bold' }}>4</span>
                                    Kết Quả Xếp Hạng Phương Án (Bước 5)
                                </h4>
                                <div className="room-table-container" style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', boxShadow: 'none' }}>
                                    <table className="room-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                                        <thead>
                                            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: 600 }}>Thứ Hạng</th>
                                                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: 600 }}>Phòng Trọ / Căn Hộ</th>
                                                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: 600 }}>Điểm AHP</th>
                                                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: 600 }}>Mức Độ Phù Hợp</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(() => {
                                                try {
                                                    const rooms = JSON.parse(selectedAhpDetail.roomsData || '[]');
                                                    if (rooms.length === 0) return <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Không có dữ liệu phòng.</td></tr>;
                                                    
                                                    const sortedRooms = rooms.sort((a, b) => a.rank - b.rank);
                                                    return sortedRooms.map((room, idx) => (
                                                        <tr key={idx} style={{ 
                                                            borderBottom: '1px solid #f1f5f9', 
                                                            backgroundColor: room.rank === 1 ? '#fffdeb' : room.rank === 2 ? '#f8fafc' : room.rank === 3 ? '#fff5f5' : '#fff' 
                                                        }}>
                                                            <td style={{ padding: '12px 16px', fontWeight: room.rank <= 3 ? 'bold' : 'normal' }}>
                                                                {room.rank === 1 ? <span style={{fontSize: '16px'}}>🏆 1</span> : 
                                                                 room.rank === 2 ? <span style={{fontSize: '16px'}}>🥈 2</span> : 
                                                                 room.rank === 3 ? <span style={{fontSize: '16px'}}>🥉 3</span> : 
                                                                 `#${room.rank}`}
                                                            </td>
                                                            <td style={{ padding: '12px 16px', fontWeight: room.rank === 1 ? 700 : 500, color: room.rank === 1 ? '#d97706' : '#1e293b' }}>
                                                                {room.name || room.roomName || 'Không tên'}
                                                            </td>
                                                            <td style={{ padding: '12px 16px', color: '#475569', fontFamily: 'monospace' }}>
                                                                {room.ahpScore !== undefined ? room.ahpScore.toFixed(4) : (room.score !== undefined ? room.score.toFixed(4) : '-')}
                                                            </td>
                                                            <td style={{ padding: '12px 16px' }}>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                    <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden', minWidth: '60px' }}>
                                                                        <div style={{ 
                                                                            height: '100%', 
                                                                            width: `${room.ahpPercent || (room.score * 100) || 0}%`, 
                                                                            backgroundColor: room.rank === 1 ? '#f59e0b' : '#3b82f6', 
                                                                            borderRadius: '3px' 
                                                                        }}></div>
                                                                    </div>
                                                                    <span style={{ fontWeight: 600, color: room.rank === 1 ? '#d97706' : '#0ea5e9', fontSize: '12px', minWidth: '45px' }}>
                                                                        {room.ahpPercent !== undefined ? room.ahpPercent.toFixed(1) : (room.score !== undefined ? (room.score * 100).toFixed(1) : '-')} %
                                                                    </span>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ));
                                                } catch (e) {
                                                    return <tr><td colSpan="4" style={{ textAlign: 'center', padding: '16px', color: '#ef4444' }}>Lỗi khi tải dữ liệu phòng: {e.message}</td></tr>;
                                                }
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
    );
};

export default AdminDashboard;
