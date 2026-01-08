import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './Home.css';

function Home() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [heroSection, setHeroSection] = useState({
    backgroundImage: '',
    titlePart1: 'Welcome to',
    titlePart2: 'IMPRIMIS BUILDERS DESIGNS & CONSTRUCTIONS',
    subtitle: 'We build your love',
    buttonText: 'Get Started'
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Home page content...');
      
      const dbRef = ref(database, 'home/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded home data from Realtime Database:', data);
        
        if (data.heroSection) setHeroSection(data.heroSection);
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

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'home/content');
      
      await set(dbRef, {
        heroSection,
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
        <div className="home-manager">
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
      <div className="home-manager">
        <div className="manager-header">
          <div>
            <h1>Home Page Content</h1>
            <p>Manage hero section, background image, and call-to-action</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Hero Section */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🎬 Hero Section</h2>
            <p className="section-description">Main banner on the home page</p>
          </div>

          <div className="content-card">
            <ImageUploader
              currentImage={heroSection.backgroundImage}
              onImageUploaded={(url) => setHeroSection({ ...heroSection, backgroundImage: url })}
              storagePath="home/hero"
              label="Hero Background Image"
              aspectRatio="16/9"
            />

            <div className="form-group">
              <label>Title - Part 1 (Normal Text)</label>
              <input
                type="text"
                value={heroSection.titlePart1}
                onChange={(e) => setHeroSection({ ...heroSection, titlePart1: e.target.value })}
                placeholder="Welcome to"
              />
              <small className="helper-text">This appears before the highlighted company name</small>
            </div>

            <div className="form-group">
              <label>Title - Part 2 (Highlighted Company Name)</label>
              <input
                type="text"
                value={heroSection.titlePart2}
                onChange={(e) => setHeroSection({ ...heroSection, titlePart2: e.target.value })}
                placeholder="IMPRIMIS BUILDERS DESIGNS & CONSTRUCTIONS"
              />
              <small className="helper-text">This appears in a highlighted color (span tag)</small>
            </div>

            <div className="form-group">
              <label>Subtitle / Tagline</label>
              <input
                type="text"
                value={heroSection.subtitle}
                onChange={(e) => setHeroSection({ ...heroSection, subtitle: e.target.value })}
                placeholder="We build your love"
              />
            </div>

            <div className="form-group">
              <label>Call-to-Action Button Text</label>
              <input
                type="text"
                value={heroSection.buttonText}
                onChange={(e) => setHeroSection({ ...heroSection, buttonText: e.target.value })}
                placeholder="Get Started"
              />
            </div>

            <div className="preview-card">
              <h4>🔍 Preview</h4>
              <div className="hero-preview">
                <h1>
                  {heroSection.titlePart1} <span className="highlight">{heroSection.titlePart2}</span>
                </h1>
                <p>{heroSection.subtitle}</p>
                <button className="preview-btn">{heroSection.buttonText}</button>
              </div>
            </div>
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

export default Home;
