import { useState } from 'react';
import { updatePassword, updateEmail } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import { FaCog, FaKey, FaEnvelope, FaUserShield, FaCheckCircle, FaUser, FaClock } from 'react-icons/fa';
import { addAdmin } from '../utils/adminSetup';
import './Settings.css';

const Settings = () => {
  const { currentUser, isAdmin } = useAuth();
  const [loading, setLoading] = useState(false);
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [adminAdded, setAdminAdded] = useState(false);
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [emailData, setEmailData] = useState({
    newEmail: ''
  });

  // Handle adding current user as admin
  const handleAddAsAdmin = async () => {
    if (!currentUser) return;

    setAddingAdmin(true);
    try {
      const success = await addAdmin(
        currentUser.uid,
        currentUser.email,
        'Admin User'
      );
      
      if (success) {
        toast.success('✅ Admin access granted! You can now access all features.');
        setAdminAdded(true);
      } else {
        toast.error('Failed to add admin access');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error adding admin access');
    } finally {
      setAddingAdmin(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await updatePassword(currentUser, passwordData.newPassword);
      toast.success('Password updated successfully');
      setPasswordData({ newPassword: '', confirmPassword: '' });
    } catch (error) {
      console.error(error);
      if (error.code === 'auth/requires-recent-login') {
        toast.error('Please logout and login again to change password');
      } else {
        toast.error('Error updating password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    try {
      await updateEmail(currentUser, emailData.newEmail);
      toast.success('Email updated successfully');
      setEmailData({ newEmail: '' });
    } catch (error) {
      console.error(error);
      if (error.code === 'auth/requires-recent-login') {
        toast.error('Please logout and login again to change email');
      } else if (error.code === 'auth/email-already-in-use') {
        toast.error('Email already in use');
      } else {
        toast.error('Error updating email');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Layout>
      <div className="settings-page">
        <div className="settings-header">
          <div>
            <h1><FaCog className="header-icon" /> Settings</h1>
            <p>Manage your account settings and preferences</p>
          </div>
        </div>

        <div className="settings-grid">
          
          {/* Admin Access Card */}
          <div className={`settings-card ${isAdmin ? 'admin-active' : ''}`}>
            <div className="card-icon admin-icon">
              <FaUserShield />
            </div>
            <h2>Admin Access</h2>
            {isAdmin ? (
              <div className="admin-status">
                <div className="status-badge success">
                  <FaCheckCircle /> Admin Access Active
                </div>
                <p className="status-description">
                  You have full access to all admin features and content management tools.
                </p>
              </div>
            ) : (
              <div className="admin-setup">
                <p className="card-description">
                  Grant yourself admin access to use this panel. This is a one-time setup required to manage your website content.
                </p>
                <button 
                  onClick={handleAddAsAdmin} 
                  className={`btn btn-primary ${adminAdded ? 'btn-success' : ''}`}
                  disabled={addingAdmin || adminAdded}
                >
                  {addingAdmin ? (
                    <>
                      <span className="spinner-small"></span> Adding Admin Access...
                    </>
                  ) : adminAdded ? (
                    <>
                      <FaCheckCircle /> Admin Added - Reload Page
                    </>
                  ) : (
                    <>
                      🔐 Grant Admin Access
                    </>
                  )}
                </button>
                {adminAdded && (
                  <div className="success-message">
                    <FaCheckCircle /> Success! Please reload the page to activate admin features.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Change Email Card */}
          <div className="settings-card">
            <div className="card-icon email-icon">
              <FaEnvelope />
            </div>
            <h2>Change Email</h2>
            <p className="current-info">
              Current email: <strong>{currentUser?.email}</strong>
            </p>
            <form onSubmit={handleEmailChange} className="settings-form">
              <div className="form-group">
                <label htmlFor="newEmail">New Email Address</label>
                <input
                  id="newEmail"
                  type="email"
                  className="form-input"
                  value={emailData.newEmail}
                  onChange={(e) => setEmailData({ newEmail: e.target.value })}
                  placeholder="Enter new email address"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-small"></span> Updating...
                  </>
                ) : (
                  'Update Email'
                )}
              </button>
            </form>
          </div>

          {/* Change Password Card */}
          <div className="settings-card">
            <div className="card-icon password-icon">
              <FaKey />
            </div>
            <h2>Change Password</h2>
            <p className="card-description">
              Update your account password. Must be at least 6 characters long.
            </p>
            <form onSubmit={handlePasswordChange} className="settings-form">
              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  className="form-input"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  placeholder="Enter new password (min. 6 characters)"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-input"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  placeholder="Confirm new password"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-small"></span> Updating...
                  </>
                ) : (
                  'Update Password'
                )}
              </button>
            </form>
          </div>

          {/* Account Information Card */}
          <div className="settings-card">
            <div className="card-icon info-icon">
              <FaUser />
            </div>
            <h2>Account Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <div className="info-label">
                  <FaEnvelope className="info-icon-small" />
                  Email Address
                </div>
                <div className="info-value">{currentUser?.email || 'N/A'}</div>
              </div>
              <div className="info-item">
                <div className="info-label">
                  <FaClock className="info-icon-small" />
                  Last Sign In
                </div>
                <div className="info-value">{formatDate(currentUser?.metadata?.lastSignInTime)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">
                  <FaCheckCircle className="info-icon-small" />
                  Account Status
                </div>
                <div className="info-value">
                  <span className="status-badge success">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
