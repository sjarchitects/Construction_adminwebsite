import { useState, useEffect } from 'react';
import { ref, get, push, set, remove } from 'firebase/database';
import { database } from '../firebase/config';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import { FaPlus, FaEdit, FaTrash, FaBox } from 'react-icons/fa';
import '../pages/Projects.css';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    duration: '',
    description: '',
    features: '',
    popular: false
  });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const packagesRef = ref(database, 'packages');
      const snapshot = await get(packagesRef);
      if (snapshot.exists()) {
        const data = snapshot.val();
        const packagesData = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setPackages(packagesData);
      } else {
        setPackages([]);
      }
    } catch (error) {
      toast.error('Error fetching packages');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const packageData = {
        ...formData,
        features: formData.features.split(',').map(f => f.trim()),
        price: parseFloat(formData.price)
      };

      if (editingPackage) {
        await set(ref(database, `packages/${editingPackage.id}`), packageData);
        toast.success('Package updated successfully');
      } else {
        await push(ref(database, 'packages'), packageData);
        toast.success('Package added successfully');
      }

      resetForm();
      fetchPackages();
    } catch (error) {
      toast.error('Error saving package');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pkg) => {
    setEditingPackage(pkg);
    setFormData({
      name: pkg.name,
      price: pkg.price,
      duration: pkg.duration,
      description: pkg.description,
      features: Array.isArray(pkg.features) ? pkg.features.join(', ') : pkg.features,
      popular: pkg.popular || false
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await remove(ref(database, `packages/${id}`));
        toast.success('Package deleted successfully');
        fetchPackages();
      } catch (error) {
        toast.error('Error deleting package');
        console.error(error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      duration: '',
      description: '',
      features: '',
      popular: false
    });
    setEditingPackage(null);
    setShowModal(false);
  };

  if (loading && packages.length === 0) {
    return (
      <Layout>
        <div className="loading">Loading packages...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="projects-page">
        <div className="page-header">
          <h1>Manage Packages</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Package
          </button>
        </div>

        <div className="card">
          {packages.length === 0 ? (
            <div className="empty-state">
              <FaBox />
              <p>No packages yet. Add your first package!</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Duration</th>
                    <th>Description</th>
                    <th>Features</th>
                    <th>Popular</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map((pkg) => (
                    <tr key={pkg.id}>
                      <td>{pkg.name}</td>
                      <td>${pkg.price}</td>
                      <td>{pkg.duration}</td>
                      <td>{pkg.description?.substring(0, 40)}...</td>
                      <td>
                        {Array.isArray(pkg.features) 
                          ? pkg.features.length + ' features'
                          : pkg.features}
                      </td>
                      <td>
                        {pkg.popular ? (
                          <span className="badge badge-success">Yes</span>
                        ) : (
                          <span className="badge badge-secondary">No</span>
                        )}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleEdit(pkg)}
                          >
                            <FaEdit />
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(pkg.id)}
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
                <h2>{editingPackage ? 'Edit Package' : 'Add Package'}</h2>
                <button className="modal-close" onClick={resetForm}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Package Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    value={formData.price}
                    onChange={handleInputChange}
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Duration *</label>
                  <input
                    type="text"
                    name="duration"
                    className="form-control"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 3 months, 6 weeks"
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
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      type="checkbox"
                      name="popular"
                      checked={formData.popular}
                      onChange={handleInputChange}
                      style={{ width: 'auto' }}
                    />
                    Mark as Popular
                  </label>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingPackage ? 'Update' : 'Add')}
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

export default Packages;
