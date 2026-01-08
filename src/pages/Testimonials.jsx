import { useState, useEffect } from 'react';
import { ref, get, push, set, remove } from 'firebase/database';
import { database } from '../firebase/config';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import { FaPlus, FaEdit, FaTrash, FaComments, FaStar } from 'react-icons/fa';
import '../pages/Projects.css';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    company: '',
    message: '',
    rating: 5
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const testimonialsRef = ref(database, 'testimonials');
      const snapshot = await get(testimonialsRef);
      if (snapshot.exists()) {
        const data = snapshot.val();
        const testimonialsData = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setTestimonials(testimonialsData);
      } else {
        setTestimonials([]);
      }
    } catch (error) {
      toast.error('Error fetching testimonials');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: name === 'rating' ? parseInt(value) : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingTestimonial) {
        await set(ref(database, `testimonials/${editingTestimonial.id}`), formData);
        toast.success('Testimonial updated successfully');
      } else {
        await push(ref(database, 'testimonials'), formData);
        toast.success('Testimonial added successfully');
      }

      resetForm();
      fetchTestimonials();
    } catch (error) {
      toast.error('Error saving testimonial');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      name: testimonial.name,
      position: testimonial.position,
      company: testimonial.company,
      message: testimonial.message,
      rating: testimonial.rating || 5
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await remove(ref(database, `testimonials/${id}`));
        toast.success('Testimonial deleted successfully');
        fetchTestimonials();
      } catch (error) {
        toast.error('Error deleting testimonial');
        console.error(error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      position: '',
      company: '',
      message: '',
      rating: 5
    });
    setEditingTestimonial(null);
    setShowModal(false);
  };

  const renderStars = (rating) => {
    return (
      <div style={{ color: '#f59e0b', display: 'flex', gap: '2px' }}>
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} style={{ opacity: i < rating ? 1 : 0.3 }} />
        ))}
      </div>
    );
  };

  if (loading && testimonials.length === 0) {
    return (
      <Layout>
        <div className="loading">Loading testimonials...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="projects-page">
        <div className="page-header">
          <h1>Manage Testimonials</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Testimonial
          </button>
        </div>

        <div className="card">
          {testimonials.length === 0 ? (
            <div className="empty-state">
              <FaComments />
              <p>No testimonials yet. Add your first testimonial!</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Company</th>
                    <th>Rating</th>
                    <th>Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((testimonial) => (
                    <tr key={testimonial.id}>
                      <td>{testimonial.name}</td>
                      <td>{testimonial.position}</td>
                      <td>{testimonial.company}</td>
                      <td>{renderStars(testimonial.rating)}</td>
                      <td>{testimonial.message?.substring(0, 50)}...</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleEdit(testimonial)}
                          >
                            <FaEdit />
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(testimonial.id)}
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
                <h2>{editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
                <button className="modal-close" onClick={resetForm}>×</button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name *</label>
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
                  <label>Position *</label>
                  <input
                    type="text"
                    name="position"
                    className="form-control"
                    value={formData.position}
                    onChange={handleInputChange}
                    placeholder="e.g., CEO, Project Manager"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Company *</label>
                  <input
                    type="text"
                    name="company"
                    className="form-control"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Rating *</label>
                  <select
                    name="rating"
                    className="form-control"
                    value={formData.rating}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    className="form-control"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : (editingTestimonial ? 'Update' : 'Add')}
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

export default Testimonials;
