import React, { useState } from 'react';
import Layout from '../components/Layout';
import './AdminProfile.css';



interface AdminProfileData {
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  joinDate: string;
  bio: string;
}

const AdminProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<AdminProfileData>({
    name: 'Michael Carter',
    email: 'michael.carter@email.com',
    phone: '+1 (555) 123-4567',
    role: 'System Administrator',
    department: 'IT Operations',
    joinDate: 'January 15, 2020',
    bio: 'Experienced system administrator with over 8 years in IT operations and infrastructure management.'
  });

  const [editData, setEditData] = useState<AdminProfileData>(profileData);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof AdminProfileData, value: string) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      console.log('Logging out...');
    }
  };

  const handleChangePassword = () => {
    setShowPasswordModal(true);
  };

  const validatePassword = (password: string) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(password);
  };

  const handlePasswordChange = () => {
    if (!validatePassword(newPassword)) {
      setPasswordError('Password must be at least 8 characters, include uppercase, lowercase, number & symbol.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setPasswordError('');
    setShowPasswordModal(false);
    alert('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };
  const handleToggleTwoFactor = (enabled: boolean) => {
  setTwoFactorEnabled(enabled);
  setToastMessage(enabled ? 'Two-Factor Authentication enabled' : 'Two-Factor Authentication disabled');

  // Hide after 3 seconds
  setTimeout(() => {
    setToastMessage('');
  }, 3000);
};


  return (
    <Layout title="Admin Profile" subtitle="Manage your profile settings">
      <div className="admin-profile">
        <div className="profile-header"></div>

        <div className="profile-content">
          <div className="profile-card">
            <div className="profile-image-section">
              <div className="profile-avatar">
                <img 
                  src="/avatar.avif" 
                  alt="Profile Avatar"
                  className="avatar-image"
                />
              </div>
              <div className="profile-basic-info">
                <h2>{profileData.name}</h2>
                <p className="profile-email">{profileData.email}</p>
                <button 
                  className="edit-profile-btn"
                  onClick={isEditing ? handleSave : handleEdit}
                >
                  {isEditing ? 'Save Profile' : 'Edit Profile'}
                </button>
                {isEditing && (
                  <button 
                    className="cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-group">
                <label>Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="edit-input"
                  />
                ) : (
                  <span>{profileData.name}</span>
                )}
              </div>

              <div className="detail-group">
                <label>Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="edit-input"
                  />
                ) : (
                  <span>{profileData.email}</span>
                )}
              </div>

              <div className="detail-group">
                <label>Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="edit-input"
                  />
                ) : (
                  <span>{profileData.phone}</span>
                )}
              </div>

              <div className="detail-group">
                <label>Role</label>
                {isEditing ? (
                  <select
                    value={editData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className="edit-select"
                  >
                    <option value="System Administrator">System Administrator</option>
                    <option value="Super Admin">Super Admin</option>
                    <option value="IT Manager">IT Manager</option>
                  </select>
                ) : (
                  <span>{profileData.role}</span>
                )}
              </div>

              <div className="detail-group">
                <label>Department</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    className="edit-input"
                  />
                ) : (
                  <span>{profileData.department}</span>
                )}
              </div>

              <div className="detail-group">
                <label>Join Date</label>
                <span>{profileData.joinDate}</span>
              </div>

              <div className="detail-group">
                <label>Bio</label>
                {isEditing ? (
                  <textarea
                    value={editData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    className="edit-textarea"
                    rows={3}
                  />
                ) : (
                  <span>{profileData.bio}</span>
                )}
              </div>
            </div>
          </div>

          <div className="security-section">
            <h3>Security Settings</h3>
            
            <div className="security-item">
              <div className="security-info">
                <h4>Two-Factor Authentication</h4>
                <p>Enable two-factor authentication for enhanced security.</p>
              </div>
              <label className="toggle-switch">
                <input
  type="checkbox"
  checked={twoFactorEnabled}
  onChange={(e) => handleToggleTwoFactor(e.target.checked)}
/>

                <span className="slider"></span>
              </label>
            </div>

            <div className="security-actions">
              <button 
                className="change-password-btn"
                onClick={handleChangePassword}
              >
                Change Password
              </button>
              <button 
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {showPasswordModal && (
          <div className="password-modal-overlay">
            <div className="password-modal">
              <h2>Change Password</h2>

              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              {passwordError && <p className="password-error">{passwordError}</p>}

              <div className="password-modal-buttons">
                <button onClick={handlePasswordChange}>Update</button>
                <button onClick={() => setShowPasswordModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
      {toastMessage && (
  <div className="toast-message">
    {toastMessage}
  </div>
)}

    </Layout>
  );
};

export default AdminProfile;
