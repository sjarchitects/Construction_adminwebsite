import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './PackagesContent.css';

function PackagesContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionHeader, setSectionHeader] = useState({
    title: 'Our Packages',
    description: 'Choose the perfect package for your dream home',
    note: 'Note: Prices may vary based on client requirements and location'
  });

  const [packageCards, setPackageCards] = useState([
    {
      id: 'package1',
      name: 'Basic Package',
      price: '₹1899/Sqft',
      icon: 'fas fa-home',
      iconImage: '',
      iconType: 'fontawesome',
      subtitle: '',
      buttonText: 'KNOW MORE'
    },
    {
      id: 'package2',
      name: 'Standard Package',
      price: '₹2299/Sqft',
      icon: 'fas fa-building',
      iconImage: '',
      iconType: 'fontawesome',
      subtitle: '',
      buttonText: 'KNOW MORE'
    },
    {
      id: 'package3',
      name: 'Premium Package',
      price: '₹3299/Sqft',
      icon: 'fas fa-crown',
      iconImage: '',
      iconType: 'fontawesome',
      subtitle: '',
      buttonText: 'KNOW MORE'
    }
  ]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Packages page content...');
      
      const dbRef = ref(database, 'packagesContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded packages content from Realtime Database:', data);
        
        if (data.sectionHeader) setSectionHeader(data.sectionHeader);
        if (data.packageCards) setPackageCards(data.packageCards);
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

  const updatePackageCard = (index, field, value) => {
    const updated = [...packageCards];
    updated[index] = { ...updated[index], [field]: value };
    setPackageCards(updated);
  };

  const addNewPackage = () => {
    const newPackage = {
      id: `package${Date.now()}`,
      name: '',
      price: '₹/Sqft',
      icon: 'fas fa-box',
      iconImage: '',
      iconType: 'fontawesome',
      subtitle: '',
      buttonText: 'KNOW MORE'
    };
    setPackageCards([...packageCards, newPackage]);
  };

  const deletePackage = (index) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      const updated = packageCards.filter((_, i) => i !== index);
      setPackageCards(updated);
    }
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'packagesContent/content');
      
      await set(dbRef, {
        sectionHeader,
        packageCards,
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
        <div className="packages-content-manager">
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
      <div className="packages-content-manager">
        <div className="manager-header">
          <div>
            <h1>Packages Page Content</h1>
            <p>Manage packages section header and package cards</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Section Header */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📋 Section Header</h2>
            <p className="section-description">Main title, description and note for Packages section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                placeholder="Our Packages"
              />
            </div>

            <div className="form-group">
              <label>Section Description</label>
              <textarea
                value={sectionHeader.description}
                onChange={(e) => setSectionHeader({ ...sectionHeader, description: e.target.value })}
                placeholder="Choose the perfect package for your dream home"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label>Section Note</label>
              <textarea
                value={sectionHeader.note}
                onChange={(e) => setSectionHeader({ ...sectionHeader, note: e.target.value })}
                placeholder="Note: Prices may vary based on client requirements..."
                rows="2"
              />
            </div>
          </div>
        </div>

        {/* Package Cards */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📦 Package Cards</h2>
            <p className="section-description">Manage package cards - add, edit, or remove</p>
          </div>

          <button onClick={addNewPackage} className="add-service-btn">
            ➕ Add New Package
          </button>

          <div className="grid-3">
            {packageCards.map((card, index) => (
              <div key={card.id} className="content-card">
                <div className="card-header-actions">
                  <h3>Package {index + 1}</h3>
                  <button 
                    onClick={() => deletePackage(index)} 
                    className="delete-card-btn"
                    title="Delete Package"
                  >
                    🗑️
                  </button>
                </div>

                <div className="form-group">
                  <label>Icon Type</label>
                  <select
                    value={card.iconType}
                    onChange={(e) => updatePackageCard(index, 'iconType', e.target.value)}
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
                      onChange={(e) => updatePackageCard(index, 'icon', e.target.value)}
                      placeholder="fas fa-home"
                    />
                    <small className="helper-text">
                      Visit <a href="https://fontawesome.com/icons" target="_blank" rel="noopener noreferrer">Font Awesome</a> for icon classes
                    </small>
                  </div>
                ) : (
                  <ImageUploader
                    currentImage={card.iconImage}
                    onImageUploaded={(url) => updatePackageCard(index, 'iconImage', url)}
                    storagePath={`packages/icons/package${index + 1}`}
                    label="Package Icon Image"
                    aspectRatio="1/1"
                  />
                )}

                <div className="form-group">
                  <label>Package Name</label>
                  <input
                    type="text"
                    value={card.name}
                    onChange={(e) => updatePackageCard(index, 'name', e.target.value)}
                    placeholder="Basic Package"
                  />
                </div>

                <div className="form-group">
                  <label>Price</label>
                  <input
                    type="text"
                    value={card.price}
                    onChange={(e) => updatePackageCard(index, 'price', e.target.value)}
                    placeholder="₹1899/Sqft"
                  />
                  <small className="helper-text">e.g., ₹1899/Sqft or Starts @ ₹50,000</small>
                </div>

                <div className="form-group">
                  <label>Subtitle (Optional)</label>
                  <input
                    type="text"
                    value={card.subtitle}
                    onChange={(e) => updatePackageCard(index, 'subtitle', e.target.value)}
                    placeholder="Most Popular"
                  />
                </div>

                <div className="form-group">
                  <label>Button Text</label>
                  <input
                    type="text"
                    value={card.buttonText}
                    onChange={(e) => updatePackageCard(index, 'buttonText', e.target.value)}
                    placeholder="KNOW MORE"
                  />
                </div>

                <div className="icon-preview">
                  {card.iconType === 'fontawesome' ? (
                    <i className={card.icon}></i>
                  ) : card.iconImage ? (
                    <img src={card.iconImage} alt="Package icon" className="package-icon-img" />
                  ) : (
                    <i className="fas fa-image"></i>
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

export default PackagesContent;
