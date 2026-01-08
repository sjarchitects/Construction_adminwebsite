import { useState, useEffect } from 'react';
import { ref, get, set, remove } from 'firebase/database';
import { database } from '../firebase/config';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import { FaEnvelope, FaTrash, FaCheckCircle, FaClock } from 'react-icons/fa';
import '../pages/Projects.css';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const contactsRef = ref(database, 'contacts');
      const snapshot = await get(contactsRef);
      if (snapshot.exists()) {
        const data = snapshot.val();
        const contactsData = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setContacts(contactsData.sort((a, b) => b.createdAt - a.createdAt));
      } else {
        setContacts([]);
      }
    } catch (error) {
      toast.error('Error fetching contacts');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        await remove(ref(database, `contacts/${id}`));
        toast.success('Inquiry deleted successfully');
        fetchContacts();
      } catch (error) {
        toast.error('Error deleting inquiry');
        console.error(error);
      }
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      const contactRef = ref(database, `contacts/${id}`);
      const snapshot = await get(contactRef);
      if (snapshot.exists()) {
        const contactData = snapshot.val();
        await set(contactRef, {
          ...contactData,
          status: currentStatus === 'pending' ? 'resolved' : 'pending'
        });
        toast.success('Status updated');
        fetchContacts();
      }
    } catch (error) {
      toast.error('Error updating status');
      console.error(error);
    }
  };

  const filteredContacts = contacts.filter(contact => {
    if (filter === 'all') return true;
    return contact.status === filter;
  });

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading contacts...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="projects-page">
        <div className="page-header">
          <h1>Contact Inquiries</h1>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter('all')}
            >
              All ({contacts.length})
            </button>
            <button 
              className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-secondary'}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({contacts.filter(c => c.status === 'pending' || !c.status).length})
            </button>
            <button 
              className={`btn ${filter === 'resolved' ? 'btn-success' : 'btn-secondary'}`}
              onClick={() => setFilter('resolved')}
            >
              Resolved ({contacts.filter(c => c.status === 'resolved').length})
            </button>
          </div>
        </div>

        <div className="card">
          {filteredContacts.length === 0 ? (
            <div className="empty-state">
              <FaEnvelope />
              <p>No contact inquiries found</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map((contact) => (
                    <tr key={contact.id}>
                      <td>{contact.name}</td>
                      <td>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </td>
                      <td>
                        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                      </td>
                      <td>{contact.subject}</td>
                      <td>{contact.message?.substring(0, 50)}...</td>
                      <td>
                        <span 
                          className={`badge ${
                            (contact.status || 'pending') === 'resolved' 
                              ? 'badge-success' 
                              : 'badge-warning'
                          }`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => toggleStatus(contact.id, contact.status || 'pending')}
                        >
                          {(contact.status || 'pending') === 'resolved' ? (
                            <><FaCheckCircle /> Resolved</>
                          ) : (
                            <><FaClock /> Pending</>
                          )}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(contact.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Contacts;
