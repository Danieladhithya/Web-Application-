import { useAuth } from '../auth/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Users, User, Activity, Settings, Bell } from 'lucide-react';
import './DashboardLayout.css';

export function DashboardLayout({ children }) {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div className="dashboard-container">
            {/* Top Navigation Bar */}
            <header className="dashboard-header">
                <div className="header-left">
                    <div className="brand-logo">
                        <Activity size={28} strokeWidth={2.5} />
                        <span className="brand-name">Graphene Trace</span>
                    </div>
                </div>

                <div className="header-center">
                    <nav className="main-nav">
                        <Link to="/dashboard" className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}>
                            <LayoutDashboard size={20} />
                            <span>Dashboard</span>
                        </Link>
                        {user?.role !== 'user' && (
                            <Link to="/patients" className={`nav-item ${isActive('/patients') ? 'active' : ''}`}>
                                <Users size={20} />
                                <span>Patients</span>
                            </Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link to="/settings" className={`nav-item ${isActive('/settings') ? 'active' : ''}`}>
                                <Settings size={20} />
                                <span>Settings</span>
                            </Link>
                        )}
                    </nav>
                </div>

                <div className="header-right">
                    <button className="icon-button">
                        <Bell size={20} />
                        <span className="notification-badge">3</span>
                    </button>

                    <div className="user-menu">
                        <div className="user-avatar">
                            <User size={18} />
                        </div>
                        <div className="user-info">
                            <div className="user-name">{user?.name}</div>
                            <div className="user-role">{user?.role}</div>
                        </div>
                        <button onClick={handleLogout} className="logout-button" title="Sign Out">
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="dashboard-content">
                    {children}
                </div>
            </main>
        </div>
    );
}
