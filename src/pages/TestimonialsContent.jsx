import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './TestimonialsContent.css';

function TestimonialsContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionHeader, setSectionHeader] = useState({
    title: 'Testimonial',
    description: 'What our clients say about us'
  });

  const [testimonials, setTestimonials] = useState([
    {
      id: 'testimonial1',
      name: 'Rajesh Kumar',
      location: 'Bangalore',
      text: 'We got to know about IMPRIMIS Construction when we visited our friend\'s new house. When we approached them for the construction of our house we received a professional response right from planning to implementation. The team is very professional and open to feedback. Thanks for the quality work.',
      rating: 5,
      avatar: '',
      useDefaultAvatar: true
    },
    {
      id: 'testimonial2',
      name: 'Priya Sharma',
      location: 'Hyderabad',
      text: 'Had visited IMPRIMIS Construction with my spouse for planning of house. Experienced very good customer value. The Engineer who explained the planning & construction packages was also very polite towards us. Very good & attractive packages offered.',
      rating: 5,
      avatar: '',
      useDefaultAvatar: true
    }
  ]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Testimonials page content...');
      
      const dbRef = ref(database, 'testimonialsContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded testimonials content from Realtime Database:', data);
        
        if (data.sectionHeader) setSectionHeader(data.sectionHeader);
        if (data.testimonials) setTestimonials(data.testimonials);
      } else {
        console.log('ℹ️ No data found in Realtime Database - using default values');
      }
    } catch (error) {
      console.error('❌ Error loading content:', error);
      alert('Failed to load content: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateTestimonial = (index, field, value) => {
    const updated = [...testimonials];
    updated[index] = { ...updated[index], [field]: value };
    setTestimonials(updated);
  };

  const addNewTestimonial = () => {
    const newTestimonial = {
      id: `testimonial${Date.now()}`,
      name: '',
      location: '',
      text: '',
      rating: 5,
      avatar: '',
      useDefaultAvatar: true
    };
    setTestimonials([...testimonials, newTestimonial]);
  };

  const deleteTestimonial = (index) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      const updated = testimonials.filter((_, i) => i !== index);
      setTestimonials(updated);
    }
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'testimonialsContent/content');
      
      await set(dbRef, {
        sectionHeader,
        testimonials,
        updatedAt: new Date().toISOString()
      });

      alert('✅ All changes saved successfully!');
    } catch (error) {
      console.error('Error saving:', error);
      alert('❌ Failed to save changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="testimonials-content-manager">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading content...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="testimonials-content-manager">
        <div className="manager-header">
          <div>
            <h1>Testimonials / Reviews Page Content</h1>
            <p>Manage testimonials section and customer reviews</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Section Header */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📋 Section Header</h2>
            <p className="section-description">Main title and description for Testimonials section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                placeholder="Testimonial"
              />
            </div>

            <div className="form-group">
              <label>Section Description</label>
              <textarea
                value={sectionHeader.description}
                onChange={(e) => setSectionHeader({ ...sectionHeader, description: e.target.value })}
                placeholder="What our clients say about us"
                rows="2"
              />
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">⭐ Customer Testimonials</h2>
            <p className="section-description">Manage customer reviews - add, edit, or remove</p>
          </div>

          <button onClick={addNewTestimonial} className="add-service-btn">
            ➕ Add New Testimonial
          </button>

          <div className="grid-2">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="content-card">
                <div className="card-header-actions">
                  <h3>Testimonial {index + 1}</h3>
                  <button 
                    onClick={() => deleteTestimonial(index)} 
                    className="delete-card-btn"
                    title="Delete Testimonial"
                  >
                    🗑️
                  </button>
                </div>

                <div className="form-group">
                  <label>Customer Name</label>
                  <input
                    type="text"
                    value={testimonial.name}
                    onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                    placeholder="Rajesh Kumar"
                  />
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={testimonial.location}
                    onChange={(e) => updateTestimonial(index, 'location', e.target.value)}
                    placeholder="Bangalore"
                  />
                </div>

                <div className="form-group">
                  <label>Review / Testimonial Text</label>
                  <textarea
                    value={testimonial.text}
                    onChange={(e) => updateTestimonial(index, 'text', e.target.value)}
                    placeholder="Enter customer review..."
                    rows="5"
                  />
                </div>

                <div className="form-group">
                  <label>Rating (1-5 stars)</label>
                  <div className="rating-selector">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        className={`star-btn ${testimonial.rating >= star ? 'active' : ''}`}
                        onClick={() => updateTestimonial(index, 'rating', star)}
                      >
                        ⭐
                      </button>
                    ))}
                    <span className="rating-text">{testimonial.rating} star{testimonial.rating !== 1 ? 's' : ''}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={testimonial.useDefaultAvatar}
                      onChange={(e) => updateTestimonial(index, 'useDefaultAvatar', e.target.checked)}
                      className="checkbox-input"
                    />
                    {' '}Use Default Avatar Icon
                  </label>
                </div>

                {!testimonial.useDefaultAvatar && (
                  <ImageUploader
                    currentImage={testimonial.avatar}
                    onImageUploaded={(url) => updateTestimonial(index, 'avatar', url)}
                    storagePath={`testimonials/avatars/avatar${index + 1}`}
                    label="Customer Avatar / Photo"
                    aspectRatio="1/1"
                  />
                )}

                <div className="testimonial-preview">
                  <div className="preview-avatar">
                    {testimonial.useDefaultAvatar || !testimonial.avatar ? (
                      <i className="fas fa-user"></i>
                    ) : (
                      <img src={testimonial.avatar} alt={testimonial.name} />
                    )}
                  </div>
                  <div className="preview-info">
                    <h4>{testimonial.name || 'Customer Name'}</h4>
                    <p>📍 {testimonial.location || 'Location'}</p>
                    <div className="preview-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Save Button */}
        <div className="floating-save">
          <button onClick={handleSaveAll} className="save-btn-float" disabled={saving}>
            💾 {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default TestimonialsContent;
