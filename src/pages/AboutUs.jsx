import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './AboutUs.css';

function AboutUs() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [aboutSection, setAboutSection] = useState({
    sectionTitle: 'About Us',
    mainTitle: '"Building Excellence, Crafting Trust"',
    subtitle: 'AT IMPRIMIS BUILDERS DESIGNS & CONSTRUCTIONS',
    description1: 'We are more than just a construction company - we are your partners in bringing visions to life. With decades of experience, a commitment to quality, and a passion for innovation, we specialize in delivering exceptional construction solutions tailored to your unique needs.',
    description2: 'From groundbreaking designs to flawless execution, our team of skilled professionals ensures every project is built to the highest standards of craftsmanship, sustainability, and safety. Whether it\'s a custom home, a commercial space, from a custom detailed 2D, 3D floor plans, photorealistic Elevations, interior designs, Architectural plan, UHD walkthrough & Virtual Reality experience, Structural consultancy, project management, PEB structures and end to end solution for construction management requirements.',
    image: ''
  });

  const [services, setServices] = useState([
    {
      id: 'service1',
      icon: 'fas fa-pencil-ruler',
      title: 'Planning & Design',
      description: 'Innovative architectural planning and creative designs',
      buttonText: 'Book Now'
    },
    {
      id: 'service2',
      icon: 'fas fa-home',
      title: 'Residential Construction',
      description: 'Building beautiful homes tailored to your needs',
      buttonText: 'Book Now'
    },
    {
      id: 'service3',
      icon: 'fas fa-building',
      title: 'Commercial Projects',
      description: 'Professional commercial construction services',
      buttonText: 'Book Now'
    },
    {
      id: 'service4',
      icon: 'fas fa-tools',
      title: 'Renovation',
      description: 'Expert renovation and remodeling services',
      buttonText: 'Book Now'
    }
  ]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading About page content...');
      
      const dbRef = ref(database, 'about/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded about data from Realtime Database:', data);
        
        if (data.aboutSection) setAboutSection(data.aboutSection);
        if (data.services) setServices(data.services);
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

  const updateService = (index, field, value) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'about/content');
      
      await set(dbRef, {
        aboutSection,
        services,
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
        <div className="about-manager">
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
      <div className="about-manager">
      <div className="manager-header">
        <div>
          <h1>About Us Page Content</h1>
          <p>Manage about page sections, images, and services</p>
        </div>
        <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
          {saving ? 'Saving...' : '💾 Save All Changes'}
        </button>
      </div>

      {/* Main About Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">📋 Main About Section</h2>
          <p className="section-description">Main content and image for the About Us section</p>
        </div>

        <div className="content-card">
          <div className="form-group">
            <label>Section Title</label>
            <input
              type="text"
              value={aboutSection.sectionTitle}
              onChange={(e) => setAboutSection({ ...aboutSection, sectionTitle: e.target.value })}
              placeholder="About Us"
            />
          </div>

          <div className="form-group">
            <label>Main Title (Quote)</label>
            <input
              type="text"
              value={aboutSection.mainTitle}
              onChange={(e) => setAboutSection({ ...aboutSection, mainTitle: e.target.value })}
              placeholder='"Building Excellence, Crafting Trust"'
            />
          </div>

          <div className="form-group">
            <label>Subtitle</label>
            <input
              type="text"
              value={aboutSection.subtitle}
              onChange={(e) => setAboutSection({ ...aboutSection, subtitle: e.target.value })}
              placeholder="AT IMPRIMIS BUILDERS DESIGNS & CONSTRUCTIONS"
            />
          </div>

          <div className="form-group">
            <label>Description - Paragraph 1</label>
            <textarea
              value={aboutSection.description1}
              onChange={(e) => setAboutSection({ ...aboutSection, description1: e.target.value })}
              placeholder="First paragraph..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Description - Paragraph 2</label>
            <textarea
              value={aboutSection.description2}
              onChange={(e) => setAboutSection({ ...aboutSection, description2: e.target.value })}
              placeholder="Second paragraph..."
              rows="4"
            />
          </div>

          <ImageUploader
            currentImage={aboutSection.image}
            onImageUploaded={(url) => setAboutSection({ ...aboutSection, image: url })}
            storagePath="about/main"
            label="About Section Image"
            aspectRatio="1/1"
          />
        </div>
      </div>

      {/* Services Section */}
      <div className="content-section">
        <div className="section-header">
          <h2 className="section-heading">🛠️ What We Do - Services</h2>
          <p className="section-description">Manage the 4 service cards</p>
        </div>

        <div className="grid-2">
          {services.map((service, index) => (
            <div key={service.id} className="content-card">
              <h3>Service {index + 1}</h3>
              
              <div className="form-group">
                <label>Icon Class (Font Awesome)</label>
                <input
                  type="text"
                  value={service.icon}
                  onChange={(e) => updateService(index, 'icon', e.target.value)}
                  placeholder="fas fa-pencil-ruler"
                />
                <small className="helper-text">
                  Visit <a href="https://fontawesome.com/icons" target="_blank" rel="noopener noreferrer">Font Awesome</a> for icon classes
                </small>
              </div>

              <div className="form-group">
                <label>Service Title</label>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) => updateService(index, 'title', e.target.value)}
                  placeholder="Planning & Design"
                />
              </div>

              <div className="form-group">
                <label>Service Description</label>
                <textarea
                  value={service.description}
                  onChange={(e) => updateService(index, 'description', e.target.value)}
                  placeholder="Innovative architectural planning..."
                  rows="2"
                />
              </div>

              <div className="form-group">
                <label>Button Text</label>
                <input
                  type="text"
                  value={service.buttonText}
                  onChange={(e) => updateService(index, 'buttonText', e.target.value)}
                  placeholder="Book Now"
                />
              </div>

              <div className="icon-preview">
                <i className={service.icon}></i>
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

export default AboutUs;
