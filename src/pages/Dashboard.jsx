import { useState, useEffect } from 'react';
import { ref, get } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { 
  FaProjectDiagram, 
  FaTools, 
  FaBox, 
  FaComments, 
  FaEnvelope,
  FaChartLine,
  FaClock,
  FaUser,
  FaPhone
} from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    projects: 0,
    services: 0,
    packages: 0,
    testimonials: 0,
    contacts: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchRecentInquiries();
  }, []);

  const fetchStats = async () => {
    try {
      const counts = {
        projects: 0,
        services: 0,
        packages: 0,
        testimonials: 0,
        contacts: 0
      };

      // Fetch Projects from projectsContent/content/projects array
      const projectsRef = ref(database, 'projectsContent/content/projects');
      const projectsSnapshot = await get(projectsRef);
      if (projectsSnapshot.exists()) {
        const projectsData = projectsSnapshot.val();
        counts.projects = Array.isArray(projectsData) ? projectsData.length : Object.keys(projectsData).length;
      }

      // Fetch Services from servicesContent/content/serviceCards array
      const servicesRef = ref(database, 'servicesContent/content/serviceCards');
      const servicesSnapshot = await get(servicesRef);
      if (servicesSnapshot.exists()) {
        const servicesData = servicesSnapshot.val();
        counts.services = Array.isArray(servicesData) ? servicesData.length : Object.keys(servicesData).length;
      }

      // Fetch Packages from packagesContent/content/packageCards array
      const packagesRef = ref(database, 'packagesContent/content/packageCards');
      const packagesSnapshot = await get(packagesRef);
      if (packagesSnapshot.exists()) {
        const packagesData = packagesSnapshot.val();
        counts.packages = Array.isArray(packagesData) ? packagesData.length : Object.keys(packagesData).length;
      }

      // Fetch Testimonials from testimonialsContent/content/testimonials array
      const testimonialsRef = ref(database, 'testimonialsContent/content/testimonials');
      const testimonialsSnapshot = await get(testimonialsRef);
      if (testimonialsSnapshot.exists()) {
        const testimonialsData = testimonialsSnapshot.val();
        counts.testimonials = Array.isArray(testimonialsData) ? testimonialsData.length : Object.keys(testimonialsData).length;
      }

      // Fetch Contact Inquiries from Contact Inquiries collection
      const contactsRef = ref(database, 'Contact Inquiries');
      const contactsSnapshot = await get(contactsRef);
      if (contactsSnapshot.exists()) {
        const contactsData = contactsSnapshot.val();
        counts.contacts = Array.isArray(contactsData) ? contactsData.length : Object.keys(contactsData).length;
      }

      console.log('📊 Dashboard Stats:', counts);
      setStats(counts);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentInquiries = async () => {
    try {
      const inquiriesRef = ref(database, 'Contact Inquiries');
      const snapshot = await get(inquiriesRef);
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        const inquiriesArray = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        
        // Sort by timestamp (newest first) and get top 5
        inquiriesArray.sort((a, b) => b.createdAt - a.createdAt);
        setRecentInquiries(inquiriesArray.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching recent inquiries:', error);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const statCards = [
    { 
      title: 'Total Projects', 
      value: stats.projects, 
      icon: <FaProjectDiagram />, 
      color: '#2563eb',
      bgColor: '#dbeafe'
    },
    { 
      title: 'Services', 
      value: stats.services, 
      icon: <FaTools />, 
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    { 
      title: 'Packages', 
      value: stats.packages, 
      icon: <FaBox />, 
      color: '#f59e0b',
      bgColor: '#fef3c7'
    },
    { 
      title: 'Testimonials', 
      value: stats.testimonials, 
      icon: <FaComments />, 
      color: '#8b5cf6',
      bgColor: '#ede9fe'
    },
    { 
      title: 'Contact Inquiries', 
      value: stats.contacts, 
      icon: <FaEnvelope />, 
      color: '#ef4444',
      bgColor: '#fee2e2'
    }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading dashboard...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Dashboard Overview</h1>
          <p>Welcome to the Construction Admin Panel</p>
        </div>

        <div className="stats-grid">
          {statCards.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card"
              style={{ 
                borderLeft: `4px solid ${stat.color}` 
              }}
            >
              <div 
                className="stat-icon"
                style={{ 
                  backgroundColor: stat.bgColor,
                  color: stat.color
                }}
              >
                {stat.icon}
              </div>
              <div className="stat-details">
                <h3>{stat.title}</h3>
                <p className="stat-value">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-content">
          <div className="card">
            <h2>
              <FaChartLine /> Quick Actions
            </h2>
            <div className="quick-actions">
              <a href="/projects" className="action-btn">
                <FaProjectDiagram />
                Manage Projects
              </a>
              <a href="/services" className="action-btn">
                <FaTools />
                Manage Services
              </a>
              <a href="/packages" className="action-btn">
                <FaBox />
                Manage Packages
              </a>
              <a href="/testimonials" className="action-btn">
                <FaComments />
                Manage Testimonials
              </a>
              <a href="/contacts" className="action-btn">
                <FaEnvelope />
                View Inquiries
              </a>
            </div>
          </div>

          {/* Recent Inquiries Section */}
          <div className="card recent-inquiries-card">
            <div className="card-header-with-action">
              <h2>
                <FaEnvelope /> Recent Contact Inquiries
              </h2>
              <button onClick={() => navigate('/contacts')} className="view-all-btn">
                View All
              </button>
            </div>
            
            {recentInquiries.length === 0 ? (
              <div className="no-inquiries-placeholder">
                <FaEnvelope size={40} style={{ opacity: 0.3 }} />
                <p>No recent inquiries</p>
              </div>
            ) : (
              <div className="recent-inquiries-list">
                {recentInquiries.map((inquiry) => (
                  <div 
                    key={inquiry.id} 
                    className={`inquiry-item-mini ${inquiry.status === 'pending' ? 'unread' : ''}`}
                    onClick={() => navigate('/contacts')}
                  >
                    <div className="inquiry-icon-mini">
                      {inquiry.status === 'pending' ? (
                        <FaEnvelope style={{ color: '#ffc107' }} />
                      ) : (
                        <FaEnvelope style={{ color: '#6c757d' }} />
                      )}
                    </div>
                    <div className="inquiry-content-mini">
                      <div className="inquiry-header-mini">
                        <span className="inquiry-name">{inquiry.name}</span>
                        {inquiry.status === 'pending' && (
                          <span className="new-badge-mini">NEW</span>
                        )}
                      </div>
                      <p className="inquiry-message-preview">{inquiry.message?.substring(0, 60)}...</p>
                      <div className="inquiry-meta">
                        <span><FaUser size={12} /> {inquiry.email}</span>
                        <span><FaPhone size={12} /> {inquiry.phone}</span>
                        <span><FaClock size={12} /> {formatDate(inquiry.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
