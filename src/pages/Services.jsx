import { useState, useEffect } from 'react';
import { ref, get, push, set, remove } from 'firebase/database';
import { database } from '../firebase/config';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import { FaPlus, FaEdit, FaTrash, FaTools } from 'react-icons/fa';
import '../pages/Projects.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '',
    features: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const servicesRef = ref(database, 'services');
      const snapshot = await get(servicesRef);
      if (snapshot.exists()) {
        const data = snapshot.val();
        const servicesData = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setServices(servicesData);
      } else {
        setServices([]);
      }
    } catch (error) {
      toast.error('Error fetching services');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const serviceData = {
        ...formData,
        features: formData.features.split(',').map(f => f.trim())
      };

      if (editingService) {
        await set(ref(database, `services/${editingService.id}`), serviceData);
        toast.success('Service updated successfully');
      } else {
        await push(ref(database, 'services'), serviceData);
        toast.success('Service added successfully');
      }

      resetForm();
      fetchServices();
    } catch (error) {
      toast.error('Error saving service');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: Array.isArray(service.features) ? service.features.join(', ') : service.features
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await remove(ref(database, `services/${id}`));
        toast.success('Service deleted successfully');
        fetchServices();
      } catch (error) {
        toast.error('Error deleting service');
        console.error(error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: '',
      features: ''
    });
    setEditingService(null);
    setShowModal(false);
  };

  if (loading && services.length === 0) {
    return (
      <Layout>
        <div className="loading">Loading services...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="projects-page">
        <div className="page-header">
          <h1>Manage Services</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Service
          </button>
        </div>

        <div className="card">
          {services.length === 0 ? (
            <div className="empty-state">
              <FaTools />
              <p>No services yet. Add your first service!</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Icon</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Features</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td>{service.icon}</td>
                      <td>{service.title}</td>
                      <td>{service.description?.substring(0, 50)}...</td>
                      <td>
                        {Array.isArray(service.features) 
                          ? service.features.length + ' features'
                          : service.features}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleEdit(service)}
                          >
                            <FaEdit />
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(service.id)}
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

        {showModal && (
          <div className="modal-overlay" onClick={resetForm}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingService ? 'Edit Service' : 'Add Service'}</h2>
                <button className="modal-close" onClick={resetForm}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    className="form-control"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Icon (emoji or text) *</label>
                  <input
                    type="text"
                    name="icon"
                    className="form-control"
                    value={formData.icon}
                    onChange={handleInputChange}
                    placeholder="e.g., 🏗️ or FaHammer"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Features (comma-separated) *</label>
                  <textarea
                    name="features"
                    className="form-control"
                    value={formData.features}
                    onChange={handleInputChange}
                    placeholder="Feature 1, Feature 2, Feature 3"
                    required
                  />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingService ? 'Update' : 'Add')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Services;
