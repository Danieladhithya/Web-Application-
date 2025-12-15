import { useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogIn, Activity, Lock, Mail, UserPlus } from 'lucide-react';
import './Login.css';

export function SignupPage() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        const result = register(formData.name, formData.email, formData.password, formData.role);

        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } else {
            setError(result.error);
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
                            <h2>Create Account</h2>
                            <p>Sign up to get started</p>
                        </div>

                        {success ? (
                            <div className="success-message">
                                <UserPlus size={48} />
                                <h3>Account Created!</h3>
                                <p>Redirecting to login...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="login-form">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <div className="input-wrapper">
                                        <User size={18} />
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <div className="input-wrapper">
                                        <Mail size={18} />
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="role">Account Type</label>
                                    <div className="input-wrapper">
                                        <UserPlus size={18} />
                                        <select
                                            id="role"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="user">Patient</option>
                                            <option value="clinician">Clinician</option>
                                            <option value="admin">Administrator</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <div className="input-wrapper">
                                        <Lock size={18} />
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            placeholder="Create a password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <div className="input-wrapper">
                                        <Lock size={18} />
                                        <input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type="password"
                                            placeholder="Confirm your password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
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
                                    <span>Create Account</span>
                                    <UserPlus size={20} />
                                </button>
                            </form>
                        )}

                        <div className="login-footer">
                            <p>
                                Already have an account?{' '}
                                <Link to="/" className="link-primary">Sign in</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
