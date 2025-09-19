import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import './AdminSignup.css';

const AdminSignup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    adminKey: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  // Special admin key - in production, this should be environment variable
  const ADMIN_SECRET_KEY = 'MAKIN_ADMIN_2025_SECURE';

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.adminKey) {
      newErrors.adminKey = 'Admin key is required';
    } else if (formData.adminKey !== ADMIN_SECRET_KEY) {
      newErrors.adminKey = 'Invalid admin key';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // In production, this would make an API call
      console.log('Admin signup successful:', formData);
      navigate('/login');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-layout">
          {/* Left Side - Blue Brand Section */}
          <div className="signup-brand-section">
            <div className="signup-brand-content">
              <div className="signup-logo">
                <img src="/logo.png" alt="Makin Logo" className="signup-logo-icon" />
              </div>
              <p className="signup-brand-subtitle">
                Building Connections, Powering Progress.
              </p>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="signup-form-section">
            <div className="signup-form-container">
              <div className="signup-form-header">
                <button 
                  className="signup-back-button"
                  onClick={() => navigate('/login')}
                >
                  <ArrowLeft size={16} />
                  Back to Login
                </button>
                <h2 className="signup-form-title">Admin Registration</h2>
                <p className="signup-form-subtitle">Create your admin account with secure access key.</p>
              </div>

              <form onSubmit={handleSignup} className="signup-form">
                <div className="signup-form-field">
                  <label htmlFor="adminKey" className="signup-form-label">
                    Admin Access Key *
                  </label>
                  <input
                    id="adminKey"
                    type="password"
                    value={formData.adminKey}
                    onChange={(e) => handleInputChange('adminKey', e.target.value)}
                    className={`signup-form-input ${errors.adminKey ? 'signup-form-input-error' : ''}`}
                    placeholder="Enter admin access key"
                    required
                  />
                  {errors.adminKey && <span className="signup-error-text">{errors.adminKey}</span>}
                </div>

                <div className="signup-form-field">
                  <label htmlFor="name" className="signup-form-label">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`signup-form-input ${errors.name ? 'signup-form-input-error' : ''}`}
                    placeholder="Enter full name"
                    required
                  />
                  {errors.name && <span className="signup-error-text">{errors.name}</span>}
                </div>

                <div className="signup-form-field">
                  <label htmlFor="email" className="signup-form-label">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`signup-form-input ${errors.email ? 'signup-form-input-error' : ''}`}
                    placeholder="Enter email address"
                    required
                  />
                  {errors.email && <span className="signup-error-text">{errors.email}</span>}
                </div>

                <div className="signup-form-field">
                  <label htmlFor="department" className="signup-form-label">
                    Department *
                  </label>
                  <select
                    id="department"
                    value={formData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    className={`signup-form-select ${errors.department ? 'signup-form-input-error' : ''}`}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="IT Operations">IT Operations</option>
                    <option value="Customer Support">Customer Support</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                  </select>
                  {errors.department && <span className="signup-error-text">{errors.department}</span>}
                </div>

                <div className="signup-form-field">
                  <label htmlFor="password" className="signup-form-label">
                    Password *
                  </label>
                  <div className="signup-password-wrapper">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`signup-form-input signup-password-input ${errors.password ? 'signup-form-input-error' : ''}`}
                      placeholder="Enter password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="signup-password-toggle"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {errors.password && <span className="signup-error-text">{errors.password}</span>}
                </div>

                <div className="signup-form-field">
                  <label htmlFor="confirmPassword" className="signup-form-label">
                    Confirm Password *
                  </label>
                  <div className="signup-password-wrapper">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className={`signup-form-input signup-password-input ${errors.confirmPassword ? 'signup-form-input-error' : ''}`}
                      placeholder="Confirm password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="signup-password-toggle"
                    >
                      {showConfirmPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {errors.confirmPassword && <span className="signup-error-text">{errors.confirmPassword}</span>}
                </div>

                <button
                  type="submit"
                  className="signup-submit-button"
                >
                  Create Admin Account
                </button>
              </form>

              <footer className="signup-footer">
                © 2025 Makin. All rights reserved.
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignup;