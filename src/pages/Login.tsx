import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      navigate('/dashboard'); // Simulate login success
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-layout">
          {/* Left Side - Blue Brand Section */}
          <div className="login-brand-section">
            <div className="login-brand-content">
              <div className="login-logo">
                <img src="/logo.png" alt="Makin Logo" className="login-logo-icon" />
              </div>
              <p className="login-brand-subtitle">
                Building Connections, Powering Progress.
              </p>
            </div>
          </div>

          {/* Right Side - Login Form Section */}
          <div className="login-form-section">
            <div className="login-form-container">
              <div className="login-form-header">
                <h2 className="login-form-title">Welcome Back, Admin</h2>
                <p className="login-form-subtitle">Please log in to your account to continue.</p>
              </div>

              <form onSubmit={handleLogin} className="login-form">
                <div className="login-form-field">
                  <label htmlFor="email" className="login-form-label">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="login-form-input"
                    placeholder="Enter email"
                    required
                  />
                </div>

                <div className="login-form-field">
                  <label htmlFor="password" className="login-form-label">Password</label>
                  <div className="login-password-wrapper">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="login-form-input login-password-input"
                      placeholder="Password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="login-password-toggle"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="login-submit-button">Login</button>

                <div className="login-forgot-password">
                  <button type="button" className="login-forgot-password-link">
                    Forgot Password?
                  </button>
                </div>

                <div className="login-signup-section">
                  <p className="login-signup-text">
                    Need admin access?{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/admin-signup')}
                      className="login-signup-link"
                    >
                      Register here
                    </button>
                  </p>
                </div>
              </form>

              <footer className="login-footer">
                © 2025 Makin. All rights reserved.
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
