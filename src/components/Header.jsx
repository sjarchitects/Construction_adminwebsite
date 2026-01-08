import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBars, FaSignOutAlt, FaUser, FaBell } from 'react-icons/fa';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import logo from '../assets/logo.png';
import './Header.css';

const Header = ({ toggleSidebar }) => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [newInquiriesCount, setNewInquiriesCount] = useState(0);

  useEffect(() => {
    // Real-time listener for new inquiries
    const inquiriesRef = ref(database, 'Contact Inquiries');
    const unsubscribe = onValue(inquiriesRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const inquiriesArray = Object.values(data);
        const newCount = inquiriesArray.filter(inq => inq.status === 'pending').length;
        setNewInquiriesCount(newCount);
      } else {
        setNewInquiriesCount(0);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <FaBars />
        </button>
        <div className="header-logo">
          <img src={logo} alt="IMPRIMIS Construction" />
          <div className="header-title">
            <span className="brand-name">IMPRIMIS</span>
            <span className="admin-label">Admin Panel</span>
          </div>
        </div>
      </div>
      <div className="header-right">
        <button 
          className="notification-btn" 
          title="Contact Inquiries"
          onClick={() => navigate('/contacts')}
        >
          <FaBell />
          {newInquiriesCount > 0 && (
            <span className="notification-badge">{newInquiriesCount}</span>
          )}
        </button>
        <div className="user-info">
          <div className="user-avatar">
            <FaUser />
          </div>
          <div className="user-details">
            <span className="user-name">Admin</span>
            <span className="user-email">{currentUser?.email}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
