import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../api/authApi';
import './Dashboard.css';

const AdminDashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const userData = await getCurrentUser();
            setUser(userData);
        } catch (err) {
            setError('Failed to load user data');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="dashboard-container admin-theme">
            <nav className="dashboard-nav">
                <div className="nav-brand">
                    <span className="brand-icon">👑</span>
                    <span>Admin Portal</span>
                </div>
                <button onClick={handleLogout} className="logout-button">
                    <span>Logout</span>
                    <span className="logout-icon">→</span>
                </button>
            </nav>

            <main className="dashboard-main">
                <div className="welcome-section">
                    <h1>Welcome, {user?.name || 'Admin'}!</h1>
                    <p>You are logged in as an Administrator</p>
                </div>

                {error && (
                    <div className="error-banner">
                        {error}
                    </div>
                )}

                <div className="dashboard-grid">
                    <div className="info-card profile-card">
                        <div className="card-header">
                            <h2>Profile Information</h2>
                            <span className="role-tag admin">ADMIN</span>
                        </div>
                        <div className="card-body">
                            <div className="profile-avatar">
                                <span>👤</span>
                            </div>
                            <div className="profile-details">
                                <div className="detail-row">
                                    <span className="label">Name</span>
                                    <span className="value">{user?.name}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Email</span>
                                    <span className="value">{user?.email}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Role</span>
                                    <span className="value">{user?.role}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Member Since</span>
                                    <span className="value">
                                        {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="info-card stats-card">
                        <div className="card-header">
                            <h2>Admin Statistics</h2>
                        </div>
                        <div className="card-body stats-grid">
                            <div className="stat-item">
                                <span className="stat-icon">👥</span>
                                <span className="stat-value">150</span>
                                <span className="stat-label">Total Users</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">📊</span>
                                <span className="stat-value">42</span>
                                <span className="stat-label">Active Sessions</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">🔔</span>
                                <span className="stat-value">8</span>
                                <span className="stat-label">Notifications</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">📝</span>
                                <span className="stat-value">23</span>
                                <span className="stat-label">Pending Tasks</span>
                            </div>
                        </div>
                    </div>

                    <div className="info-card actions-card">
                        <div className="card-header">
                            <h2>Quick Actions</h2>
                        </div>
                        <div className="card-body actions-list">
                            <button className="action-button">
                                <span className="action-icon">👥</span>
                                Manage Users
                            </button>
                            <button className="action-button">
                                <span className="action-icon">⚙️</span>
                                System Settings
                            </button>
                            <button className="action-button">
                                <span className="action-icon">📈</span>
                                View Reports
                            </button>
                            <button className="action-button">
                                <span className="action-icon">🔐</span>
                                Security Settings
                            </button>
                        </div>
                    </div>

                    <div className="info-card activity-card">
                        <div className="card-header">
                            <h2>Recent Activity</h2>
                        </div>
                        <div className="card-body activity-list">
                            <div className="activity-item">
                                <span className="activity-icon">🟢</span>
                                <div className="activity-content">
                                    <p>New user registered</p>
                                    <span className="activity-time">2 minutes ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">🔵</span>
                                <div className="activity-content">
                                    <p>System backup completed</p>
                                    <span className="activity-time">1 hour ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">🟡</span>
                                <div className="activity-content">
                                    <p>Settings updated</p>
                                    <span className="activity-time">3 hours ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">🔴</span>
                                <div className="activity-content">
                                    <p>Failed login attempt detected</p>
                                    <span className="activity-time">5 hours ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
