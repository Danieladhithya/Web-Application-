import { useState } from 'react';
import { useAuth, USERS } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogIn, Activity, Lock, Mail } from 'lucide-react';
import './Login.css';

export function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showQuickLogin, setShowQuickLogin] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const result = login(email, password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
    };

    const handleQuickLogin = (userEmail, userPassword) => {
        setError('');
        const result = login(userEmail, userPassword);
        if (result.success) {
            navigate('/dashboard');
        }
    };

    return (
        <div className="login-container">
            <div className="login-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="login-content">
                <div className="login-left">
                    <div className="brand-section">
                        <div className="brand-icon">
                            <Activity size={48} strokeWidth={2} />
                        </div>
                        <h1 className="brand-title">Graphene Trace</h1>
                        <p className="brand-subtitle">Sensore Pressure Mapping System</p>
                    </div>

                    <div className="features-list">
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <div>
                                <h3>Real-time Monitoring</h3>
                                <p>Continuous pressure distribution analysis</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <div>
                                <h3>Smart Alerts</h3>
                                <p>AI-powered pressure ulcer prevention</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <div>
                                <h3>Clinical Dashboard</h3>
                                <p>Comprehensive patient data visualization</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="login-right">
                    <div className="login-card">
                        <div className="login-header">
                            <h2>Welcome Back</h2>
                            <p>Sign in to access your dashboard</p>
                        </div>

                        {showQuickLogin ? (
                            <>
                                <form onSubmit={handleSubmit} className="login-form">
                                    <div className="form-group">
                                        <label htmlFor="email">Email Address</label>
                                        <div className="input-wrapper">
                                            <Mail size={18} />
                                            <input
                                                id="email"
                                                type="email"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="password">Password</label>
                                        <div className="input-wrapper">
                                            <Lock size={18} />
                                            <input
                                                id="password"
                                                type="password"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="error-message">
                                            {error}
                                        </div>
                                    )}

                                    <button type="submit" className="login-button active">
                                        <span>Sign In</span>
                                        <LogIn size={20} />
                                    </button>
                                </form>

                                <div className="divider">
                                    <span>or</span>
                                </div>

                                <button
                                    onClick={() => setShowQuickLogin(false)}
                                    className="quick-login-toggle"
                                >
                                    Quick Login (Demo)
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="demo-accounts">
                                    <p className="demo-title">Demo Accounts - Click to Login</p>
                                    {USERS.map((user) => (
                                        <div
                                            key={user.id}
                                            className="demo-account-card"
                                            onClick={() => handleQuickLogin(user.email, user.password)}
                                        >
                                            <div className="role-icon">
                                                <User size={24} />
                                            </div>
                                            <div className="role-info">
                                                <h3>{user.name}</h3>
                                                <span className="role-badge">{user.role}</span>
                                                <p className="demo-credentials">
                                                    {user.email} / {user.password}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setShowQuickLogin(true)}
                                    className="quick-login-toggle"
                                >
                                    ← Back to Login Form
                                </button>
                            </>
                        )}

                        <div className="login-footer">
                            <p>Secure access to Graphene Trace medical platform</p>
                            <p style={{ marginTop: '0.5rem' }}>
                                Don't have an account?{' '}
                                <Link to="/signup" className="link-primary">Sign up</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
