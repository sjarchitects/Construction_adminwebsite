import { useState, useEffect } from 'react';
import { ref, get, update, remove } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import { FaEnvelope, FaEnvelopeOpen, FaTrash, FaPhone, FaUser, FaClock, FaCheckCircle } from 'react-icons/fa';
import './ContactInquiries.css';

function ContactInquiries() {
  const [loading, setLoading] = useState(true);
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'new', 'read'
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      console.log('🔍 Fetching contact inquiries...');
      
      const inquiriesRef = ref(database, 'Contact Inquiries');
      const snapshot = await get(inquiriesRef);
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        const inquiriesArray = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        
        // Sort by timestamp (newest first)
        inquiriesArray.sort((a, b) => b.createdAt - a.createdAt);
        
        console.log('✅ Loaded inquiries:', inquiriesArray);
        setInquiries(inquiriesArray);
      } else {
        console.log('ℹ️ No inquiries found');
        setInquiries([]);
      }
    } catch (error) {
      console.error('❌ Error fetching inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (inquiryId) => {
    try {
      const inquiryRef = ref(database, `Contact Inquiries/${inquiryId}`);
      await update(inquiryRef, { 
        status: 'read',
        readAt: Date.now()
      });
      
      // Update local state
      setInquiries(inquiries.map(inq => 
        inq.id === inquiryId ? { ...inq, status: 'read', readAt: Date.now() } : inq
      ));
      
      if (selectedInquiry && selectedInquiry.id === inquiryId) {
        setSelectedInquiry({ ...selectedInquiry, status: 'read', readAt: Date.now() });
      }
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const deleteInquiry = async (inquiryId) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) {
      return;
    }

    try {
      const inquiryRef = ref(database, `Contact Inquiries/${inquiryId}`);
      await remove(inquiryRef);
      
      setInquiries(inquiries.filter(inq => inq.id !== inquiryId));
      if (selectedInquiry && selectedInquiry.id === inquiryId) {
        setSelectedInquiry(null);
      }
      
      alert('✅ Inquiry deleted successfully');
    } catch (error) {
      console.error('Error deleting inquiry:', error);
      alert('❌ Failed to delete inquiry');
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFilteredInquiries = () => {
    switch (filter) {
      case 'new':
        return inquiries.filter(inq => inq.status === 'pending');
      case 'read':
        return inquiries.filter(inq => inq.status === 'read');
      default:
        return inquiries;
    }
  };

  const filteredInquiries = getFilteredInquiries();
  const newCount = inquiries.filter(inq => inq.status === 'pending').length;
  const readCount = inquiries.filter(inq => inq.status === 'read').length;

  if (loading) {
    return (
      <Layout>
        <div className="contact-inquiries">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading inquiries...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="contact-inquiries">
        <div className="inquiries-header">
          <div>
            <h1><FaEnvelope className="header-icon" /> Contact Inquiries</h1>
            <p>Manage and respond to customer inquiries</p>
          </div>
          <button onClick={fetchInquiries} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="inquiries-stats">
          <div className="stat-card all">
            <div className="stat-icon">
              <FaEnvelope />
            </div>
            <div className="stat-info">
              <h3>{inquiries.length}</h3>
              <p>Total Inquiries</p>
            </div>
          </div>
          <div className="stat-card new">
            <div className="stat-icon">
              <FaEnvelope />
            </div>
            <div className="stat-info">
              <h3>{newCount}</h3>
              <p>New Inquiries</p>
            </div>
          </div>
          <div className="stat-card read">
            <div className="stat-icon">
              <FaEnvelopeOpen />
            </div>
            <div className="stat-info">
              <h3>{readCount}</h3>
              <p>Read Inquiries</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({inquiries.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'new' ? 'active' : ''}`}
            onClick={() => setFilter('new')}
          >
            New ({newCount})
          </button>
          <button 
            className={`filter-tab ${filter === 'read' ? 'active' : ''}`}
            onClick={() => setFilter('read')}
          >
            Read ({readCount})
          </button>
        </div>

        {/* Inquiries List */}
        <div className="inquiries-layout">
          <div className="inquiries-list">
            {filteredInquiries.length === 0 ? (
              <div className="no-inquiries">
                <FaEnvelope size={60} />
                <h3>No inquiries found</h3>
                <p>There are no {filter !== 'all' ? filter : ''} inquiries at the moment.</p>
              </div>
            ) : (
              filteredInquiries.map((inquiry) => (
                <div 
                  key={inquiry.id} 
                  className={`inquiry-item ${inquiry.status === 'pending' ? 'unread' : ''} ${selectedInquiry?.id === inquiry.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedInquiry(inquiry);
                    if (inquiry.status === 'pending') {
                      markAsRead(inquiry.id);
                    }
                  }}
                >
                  <div className="inquiry-header">
                    <div className="inquiry-icon">
                      {inquiry.status === 'pending' ? (
                        <FaEnvelope className="unread-icon" />
                      ) : (
                        <FaEnvelopeOpen className="read-icon" />
                      )}
                    </div>
                    <div className="inquiry-info">
                      <h4>{inquiry.name}</h4>
                      <p className="inquiry-email">{inquiry.email}</p>
                      <p className="inquiry-time">{formatDate(inquiry.createdAt)}</p>
                    </div>
                    {inquiry.status === 'pending' && (
                      <span className="new-badge">NEW</span>
                    )}
                  </div>
                  <p className="inquiry-preview">{inquiry.message?.substring(0, 80)}...</p>
                </div>
              ))
            )}
          </div>

          {/* Inquiry Details Panel */}
          <div className="inquiry-details">
            {selectedInquiry ? (
              <>
                <div className="details-header">
                  <h2>Inquiry Details</h2>
                  <div className="details-actions">
                    {selectedInquiry.status === 'pending' && (
                      <button 
                        onClick={() => markAsRead(selectedInquiry.id)}
                        className="mark-read-btn"
                        title="Mark as Read"
                      >
                        <FaCheckCircle /> Mark as Read
                      </button>
                    )}
                    <button 
                      onClick={() => deleteInquiry(selectedInquiry.id)}
                      className="delete-btn"
                      title="Delete Inquiry"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="details-content">
                  <div className="detail-section">
                    <div className="detail-item">
                      <FaUser className="detail-icon" />
                      <div>
                        <label>Name</label>
                        <p>{selectedInquiry.name}</p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <FaEnvelope className="detail-icon" />
                      <div>
                        <label>Email</label>
                        <p>
                          <a href={`mailto:${selectedInquiry.email}`}>
                            {selectedInquiry.email}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <FaPhone className="detail-icon" />
                      <div>
                        <label>Phone</label>
                        <p>
                          <a href={`tel:${selectedInquiry.phone}`}>
                            {selectedInquiry.phone}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <FaClock className="detail-icon" />
                      <div>
                        <label>Submitted On</label>
                        <p>{formatDate(selectedInquiry.createdAt)}</p>
                      </div>
                    </div>

                    {selectedInquiry.readAt && (
                      <div className="detail-item">
                        <FaCheckCircle className="detail-icon" />
                        <div>
                          <label>Read On</label>
                          <p>{formatDate(selectedInquiry.readAt)}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="message-section">
                    <h3>Message</h3>
                    <div className="message-content">
                      {selectedInquiry.message}
                    </div>
                  </div>

                  <div className="quick-actions">
                    <a 
                      href={`mailto:${selectedInquiry.email}?subject=RE: Your Inquiry`}
                      className="action-btn email-btn"
                    >
                      <FaEnvelope /> Reply via Email
                    </a>
                    <a 
                      href={`tel:${selectedInquiry.phone}`}
                      className="action-btn phone-btn"
                    >
                      <FaPhone /> Call Customer
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <div className="no-selection">
                <FaEnvelope size={60} />
                <h3>Select an inquiry</h3>
                <p>Choose an inquiry from the list to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ContactInquiries;
