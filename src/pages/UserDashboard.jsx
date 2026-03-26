import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../api/authApi';
import './Dashboard.css';

const UserDashboard = () => {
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
        <div className="dashboard-container user-theme">
            <nav className="dashboard-nav">
                <div className="nav-brand">
                    <span className="brand-icon">🏠</span>
                    <span>User Dashboard</span>
                </div>
                <button onClick={handleLogout} className="logout-button">
                    <span>Logout</span>
                    <span className="logout-icon">→</span>
                </button>
            </nav>

            <main className="dashboard-main">
                <div className="welcome-section">
                    <h1>Welcome, {user?.name || 'User'}!</h1>
                    <p>Here's your personal dashboard</p>
                </div>

                {error && (
                    <div className="error-banner">
                        {error}
                    </div>
                )}

                <div className="dashboard-grid">
                    <div className="info-card profile-card">
                        <div className="card-header">
                            <h2>My Profile</h2>
                            <span className="role-tag user">USER</span>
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
                            <h2>My Statistics</h2>
                        </div>
                        <div className="card-body stats-grid">
                            <div className="stat-item">
                                <span className="stat-icon">📝</span>
                                <span className="stat-value">12</span>
                                <span className="stat-label">Tasks Completed</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">📅</span>
                                <span className="stat-value">5</span>
                                <span className="stat-label">Upcoming Events</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">💬</span>
                                <span className="stat-value">28</span>
                                <span className="stat-label">Messages</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">⭐</span>
                                <span className="stat-value">4.8</span>
                                <span className="stat-label">Rating</span>
                            </div>
                        </div>
                    </div>

                    <div className="info-card actions-card">
                        <div className="card-header">
                            <h2>Quick Actions</h2>
                        </div>
                        <div className="card-body actions-list">
                            <button className="action-button">
                                <span className="action-icon">📝</span>
                                Create New Task
                            </button>
                            <button className="action-button">
                                <span className="action-icon">👤</span>
                                Edit Profile
                            </button>
                            <button className="action-button">
                                <span className="action-icon">🔔</span>
                                Notifications
                            </button>
                            <button className="action-button">
                                <span className="action-icon">⚙️</span>
                                Settings
                            </button>
                        </div>
                    </div>

                    <div className="info-card activity-card">
                        <div className="card-header">
                            <h2>My Recent Activity</h2>
                        </div>
                        <div className="card-body activity-list">
                            <div className="activity-item">
                                <span className="activity-icon">✅</span>
                                <div className="activity-content">
                                    <p>Completed project review</p>
                                    <span className="activity-time">30 minutes ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">📤</span>
                                <div className="activity-content">
                                    <p>Submitted weekly report</p>
                                    <span className="activity-time">2 hours ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">💬</span>
                                <div className="activity-content">
                                    <p>Replied to team message</p>
                                    <span className="activity-time">4 hours ago</span>
                                </div>
                            </div>
                            <div className="activity-item">
                                <span className="activity-icon">🔄</span>
                                <div className="activity-content">
                                    <p>Updated profile picture</p>
                                    <span className="activity-time">Yesterday</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
