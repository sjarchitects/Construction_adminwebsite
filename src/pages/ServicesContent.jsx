import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './ServicesContent.css';

function ServicesContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionHeader, setSectionHeader] = useState({
    title: 'Our Services',
    description: 'Comprehensive construction solutions for all your building needs'
  });

  const [serviceCards, setServiceCards] = useState([
    {
      id: 'service1',
      icon: 'fa-solid fa-house',
      iconImage: '',
      iconType: 'fontawesome', // 'fontawesome' or 'image'
      title: 'Residential Construction',
      description: 'Complete residential construction services from foundation to finishing with quality craftsmanship'
    },
    {
      id: 'service2',
      icon: 'fa-solid fa-building',
      iconImage: '',
      iconType: 'fontawesome',
      title: 'Commercial Construction',
      description: 'Professional commercial building construction with modern techniques and standards'
    },
    {
      id: 'service3',
      icon: 'fa-solid fa-compass-drafting',
      iconImage: '',
      iconType: 'fontawesome',
      title: 'Architectural Designing',
      description: 'Innovative architectural design and planning services tailored to your vision'
    },
    {
      id: 'service4',
      icon: 'fa-solid fa-ruler-combined',
      iconImage: '',
      iconType: 'fontawesome',
      title: 'Structural Design',
      description: 'Expert structural design and engineering solutions for safe and durable buildings'
    }
  ]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Services page content...');
      
      const dbRef = ref(database, 'servicesContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded services content from Realtime Database:', data);
        
        if (data.sectionHeader) setSectionHeader(data.sectionHeader);
        if (data.serviceCards) setServiceCards(data.serviceCards);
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

  const updateServiceCard = (index, field, value) => {
    const updated = [...serviceCards];
    updated[index] = { ...updated[index], [field]: value };
    setServiceCards(updated);
  };

  const addNewService = () => {
    const newService = {
      id: `service${Date.now()}`,
      icon: 'fa-solid fa-tools',
      iconImage: '',
      iconType: 'fontawesome',
      title: '',
      description: ''
    };
    setServiceCards([...serviceCards, newService]);
  };

  const deleteService = (index) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      const updated = serviceCards.filter((_, i) => i !== index);
      setServiceCards(updated);
    }
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'servicesContent/content');
      
      await set(dbRef, {
        sectionHeader,
        serviceCards,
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
        <div className="services-content-manager">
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
      <div className="services-content-manager">
        <div className="manager-header">
          <div>
            <h1>Services Page Content</h1>
            <p>Manage services section header and service cards</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Section Header */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📋 Section Header</h2>
            <p className="section-description">Main title and description for Services section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                placeholder="Our Services"
              />
            </div>

            <div className="form-group">
              <label>Section Description</label>
              <textarea
                value={sectionHeader.description}
                onChange={(e) => setSectionHeader({ ...sectionHeader, description: e.target.value })}
                placeholder="Comprehensive construction solutions..."
                rows="2"
              />
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🛠️ Service Cards</h2>
            <p className="section-description">Manage service cards - add, edit, or remove</p>
          </div>

          <button onClick={addNewService} className="add-service-btn">
            ➕ Add New Service
          </button>

          <div className="grid-2">
            {serviceCards.map((card, index) => (
              <div key={card.id} className="content-card">
                <div className="card-header-actions">
                  <h3>Service Card {index + 1}</h3>
                  <button 
                    onClick={() => deleteService(index)} 
                    className="delete-card-btn"
                    title="Delete Service"
                  >
                    🗑️
                  </button>
                </div>

                <div className="form-group">
                  <label>Icon Type</label>
                  <select
                    value={card.iconType}
                    onChange={(e) => updateServiceCard(index, 'iconType', e.target.value)}
                    className="icon-type-select"
                  >
                    <option value="fontawesome">Font Awesome Icon</option>
                    <option value="image">Upload Image</option>
                  </select>
                </div>

                {card.iconType === 'fontawesome' ? (
                  <div className="form-group">
                    <label>Icon Class (Font Awesome)</label>
                    <input
                      type="text"
                      value={card.icon}
                      onChange={(e) => updateServiceCard(index, 'icon', e.target.value)}
                      placeholder="fa-solid fa-house"
                    />
                    <small className="helper-text">
                      Visit <a href="https://fontawesome.com/icons" target="_blank" rel="noopener noreferrer">Font Awesome</a> for icon classes
                    </small>
                  </div>
                ) : (
                  <ImageUploader
                    currentImage={card.iconImage}
                    onImageUploaded={(url) => updateServiceCard(index, 'iconImage', url)}
                    storagePath={`services/icons/service${index + 1}`}
                    label="Service Icon Image"
                    aspectRatio="1/1"
                  />
                )}
                
                <div className="form-group">
                  <label>Service Title</label>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => updateServiceCard(index, 'title', e.target.value)}
                    placeholder="Residential Construction"
                  />
                </div>

                <div className="form-group">
                  <label>Service Description</label>
                  <textarea
                    value={card.description}
                    onChange={(e) => updateServiceCard(index, 'description', e.target.value)}
                    placeholder="Complete residential construction services..."
                    rows="3"
                  />
                </div>

                <div className="icon-preview">
                  {card.iconType === 'fontawesome' ? (
                    <i className={card.icon}></i>
                  ) : card.iconImage ? (
                    <img src={card.iconImage} alt="Service icon" className="service-icon-img" />
                  ) : (
                    <i className="fa-solid fa-image"></i>
                  )}
                  <span>Icon Preview</span>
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

export default ServicesContent;
