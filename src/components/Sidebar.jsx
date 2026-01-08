import { NavLink } from 'react-router-dom';
import { 
  FaHome, 
  FaProjectDiagram, 
  FaTools, 
  FaBox, 
  FaComments, 
  FaEnvelope,
  FaCog,
  FaTachometerAlt,
  FaInfoCircle,
  FaFileAlt
} from 'react-icons/fa';
import logo from '../assets/logo.png';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { path: '/', icon: <FaTachometerAlt />, label: 'Dashboard', badge: null },
    { path: '/home', icon: <FaHome />, label: 'Home', badge: null },
    { path: '/about', icon: <FaInfoCircle />, label: 'About Us', badge: null },
    { path: '/services', icon: <FaTools />, label: 'Services', badge: null },
    { path: '/projects', icon: <FaProjectDiagram />, label: 'Projects', badge: null },
    { path: '/packages', icon: <FaBox />, label: 'Packages', badge: null },
    { path: '/testimonials', icon: <FaComments />, label: 'Reviews', badge: null },
    { path: '/contacts', icon: <FaEnvelope />, label: 'Inquiries', badge: null },
    { path: '/footer', icon: <FaFileAlt />, label: 'Footer', badge: null },
    { path: '/settings', icon: <FaCog />, label: 'Settings', badge: null },
  ];

  const handleLinkClick = () => {
    // Close sidebar on mobile when a link is clicked
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'show' : ''}`} 
        onClick={onClose}
        aria-hidden="true"
      />
      
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <img src={logo} alt="IMPRIMIS Construction" className="sidebar-logo" />
          <div className="sidebar-brand">
            <h2>IMPRIMIS</h2>
            <p>Construction Admin</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => isActive ? 'active' : ''}
                  end={item.path === '/'}
                  onClick={handleLinkClick}
                >
                  <span className="icon">{item.icon}</span>
                  <span className="label">{item.label}</span>
                  {item.badge && <span className="badge-new">{item.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
