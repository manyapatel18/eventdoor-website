import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import MyEvents from './MyEvents';
import VendorProfileEditor from './VendorProfileEditor';
import {
    LayoutDashboard, Calendar, Settings, PieChart, Briefcase,
    PlusCircle, UserCircle, Eye, MessageCircle, Star, Heart,
    MapPin, Trash2, Camera, Lock, User
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    const { user, shortlist, removeFromShortlist, updateProfile, changePassword, loading } = useAuth();
    const [activeTab, setActiveTab] = useState('Overview');

    // Vendor specific state
    const [vendorData, setVendorData] = useState(null);

    // User Settings State
    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        photo: user?.photo || ''
    });
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: ''
    });
    const [msg, setMsg] = useState({ type: '', content: '' });

    const isVendor = user?.role === 'vendor';
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            setProfileForm({
                name: user.name,
                photo: user.photo
            });
        }
    }, [user]);

    useEffect(() => {
        if (isVendor) {
            fetchVendorData();
        }
    }, [isVendor]);

    const fetchVendorData = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/vendors/me', {
                headers: { 'x-auth-token': token }
            });
            if (res.ok) {
                const data = await res.json();
                setVendorData(data);
            }
        } catch (err) {
            console.error("Error fetching vendor data:", err);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(profileForm);
            setMsg({ type: 'success', content: 'Profile updated successfully!' });
        } catch (err) {
            setMsg({ type: 'error', content: 'Failed to update profile.' });
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        try {
            await changePassword(passwordForm);
            setMsg({ type: 'success', content: 'Password changed successfully!' });
            setPasswordForm({ currentPassword: '', newPassword: '' });
        } catch (err) {
            setMsg({ type: 'error', content: err.response?.data?.message || 'Failed to change password.' });
        }
    };

    const [isSaving, setIsSaving] = useState(false);

    const handleSaveVendorProfile = async (updatedData) => {
        setIsSaving(true);
        setMsg({ type: '', content: '' });
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/vendors', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify(updatedData)
            });
            if (res.ok) {
                const data = await res.json();
                setVendorData(data);
                setMsg({ type: 'success', content: 'Brand profile updated successfully!' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const err = await res.json();
                setMsg({ type: 'error', content: err.msg || "Failed to update brand profile" });
            }
        } catch (err) {
            setMsg({ type: 'error', content: "Connection error. Please try again." });
        } finally {
            setIsSaving(false);
        }
    };

    // Clear messages after 3 seconds
    useEffect(() => {
        if (msg.content) {
            const timer = setTimeout(() => setMsg({ type: '', content: '' }), 3000);
            return () => clearTimeout(timer);
        }
    }, [msg]);

    const renderContent = () => {
        if (loading) return <div className="loader-container">Loading your workspace...</div>;

        switch (activeTab) {
            case 'Overview':
                return (
                    <>
                        <header className="dashboard-header">
                            <div>
                                <h1>Welcome back, {user?.name.split(' ')[0]}</h1>
                                <p>{isVendor ? "Here's what's happening with your business today." : "Manage your profile and shortlisted vendors."}</p>
                            </div>
                            {!isVendor && (
                                <button className="create-profile-btn" onClick={() => navigate('/explore-vendors')}>
                                    <PlusCircle size={18} style={{ marginRight: '8px' }} /> Browse Vendors
                                </button>
                            )}
                        </header>

                        {!isVendor && (
                            <section className="profile-section">
                                <div className="profile-avatar-container">
                                    <img src={user?.photo} alt="Profile" className="profile-avatar" />
                                    <button className="edit-avatar-btn" onClick={() => setActiveTab('Settings')}>
                                        <Camera size={16} />
                                    </button>
                                </div>
                                <div className="profile-info">
                                    <h2>{user?.name}</h2>
                                    <p>{user?.email}</p>
                                    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                        <div className="stat-pill" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
                                            Client Account
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        <div className="stats-grid">
                            {!isVendor ? (
                                <>
                                    <div className="stat-card">
                                        <span>Shortlisted Vendors</span>
                                        <h2>{shortlist?.length || 0}</h2>
                                        <p className="trend positive" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('Shortlist')}>View List</p>
                                    </div>
                                    <div className="stat-card">
                                        <span>Upcoming Events</span>
                                        <h2>0</h2>
                                        <p className="trend">Plan now</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="stat-card">
                                        <span>Profile Views</span>
                                        <h2>{vendorData?.profileViews || 0}</h2>
                                        <p className="trend positive">Unique visitors</p>
                                    </div>
                                    {/* ... other vendor stats */}
                                </>
                            )}
                        </div>
                    </>
                );
            case 'Shortlist':
                return (
                    <div>
                        <header className="dashboard-header">
                            <h1>My Shortlist</h1>
                        </header>
                        <div className="shortlist-grid">
                            {shortlist && shortlist.length > 0 ? (
                                shortlist.map(vendor => (
                                    <div key={vendor._id} className="vendor-card-shortlist">
                                        <div className="vendor-image" style={{ backgroundImage: `url(${vendor.photo || 'https://via.placeholder.com/300'})` }}></div>
                                        <div className="vendor-content">
                                            <span className="vendor-category">{vendor.type}</span>
                                            <h4>{vendor.name}</h4>
                                            <div className="vendor-location"><MapPin size={14} /> {vendor.city}</div>
                                            <button className="remove-btn" onClick={() => removeFromShortlist(vendor._id || vendor.id)}>
                                                <Trash2 size={16} style={{ marginRight: '6px', verticalAlign: 'text-bottom' }} /> Remove
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                                    <Heart size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                                    <h3>No vendors shortlisted yet</h3>
                                    <p>Browse vendors and save them here for quick access.</p>
                                    <button className="create-profile-btn" style={{ margin: '2rem auto 0' }} onClick={() => navigate('/explore-vendors')}>
                                        Explore Vendors
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                );
            case 'Settings':
                return (
                    <div className="settings-container">
                        <header className="dashboard-header">
                            <h1>Account Settings</h1>
                        </header>

                        <div className="settings-card">
                            <h3><User size={20} style={{ marginRight: '10px', verticalAlign: 'middle' }} /> Profile Information</h3>
                            <form onSubmit={handleProfileUpdate}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Profile Photo URL</label>
                                    <input type="text" value={profileForm.photo} onChange={(e) => setProfileForm({ ...profileForm, photo: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" value={user?.email} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                                </div>
                                <button type="submit" className="save-btn">Save Changes</button>
                            </form>
                        </div>

                        <div className="settings-card">
                            <h3><Lock size={20} style={{ marginRight: '10px', verticalAlign: 'middle' }} /> Security</h3>
                            <form onSubmit={handlePasswordChange}>
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} required />
                                </div>
                                <button type="submit" className="save-btn">Update Password</button>
                            </form>
                        </div>
                    </div>
                );
            case 'Events':
                return <MyEvents />;
            case 'Profile':
                return <VendorProfileEditor vendorData={vendorData} onSave={handleSaveVendorProfile} isSaving={isSaving} />;
            default:
                return (
                    <div className="coming-soon">
                        <h2>Coming Soon</h2>
                    </div>
                );
        }
    };

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="brand-dot"></div>
                    <h3>{isVendor ? "Partner Portal" : "My Dashboard"}</h3>
                </div>
                <nav className="sidebar-nav">
                    <ul>
                        <li className={activeTab === 'Overview' ? 'active' : ''} onClick={() => setActiveTab('Overview')}>
                            <LayoutDashboard size={18} /> Overview
                        </li>
                        {!isVendor && (
                            <li className={activeTab === 'Shortlist' ? 'active' : ''} onClick={() => setActiveTab('Shortlist')}>
                                <Heart size={18} /> Shortlist
                            </li>
                        )}
                        {!isVendor && (
                            <li className={activeTab === 'Events' ? 'active' : ''} onClick={() => setActiveTab('Events')}>
                                <Calendar size={18} /> My Events
                            </li>
                        )}
                        {isVendor && (
                            <li className={activeTab === 'Profile' ? 'active' : ''} onClick={() => setActiveTab('Profile')}>
                                <UserCircle size={18} /> My Brand
                            </li>
                        )}
                        <li className={activeTab === 'Settings' ? 'active' : ''} onClick={() => setActiveTab('Settings')}>
                            <Settings size={18} /> Settings
                        </li>
                    </ul>
                </nav>
            </aside>
            <main className="dashboard-main">
                {msg.content && (
                    <div className={`status-msg-global ${msg.type}`} style={{
                        marginBottom: '1.5rem',
                        padding: '1rem 1.5rem',
                        borderRadius: '12px',
                        background: msg.type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                        color: msg.type === 'error' ? '#ef4444' : '#10b981',
                        border: `1px solid ${msg.type === 'error' ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        animation: 'slideDown 0.3s ease'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: 'currentColor'
                        }}></div>
                        {msg.content}
                    </div>
                )}
                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
