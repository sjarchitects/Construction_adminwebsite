import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import './FooterContent.css';

function FooterContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [companySection, setCompanySection] = useState({
    title: 'IMPRIMIS Construction',
    description: 'Building your dreams with quality, professionalism, and affordability. Your trusted partner in construction excellence.'
  });

  const [socialLinks, setSocialLinks] = useState({
    facebook: 'https://facebook.com',
    instagram: 'https://www.instagram.com/imprimisbuilders?utm_source=qr&igsh=c2c0Ync5NHRmMW1q',
    youtube: 'https://youtube.com/@imprimisbuilders?si=UV0OADBu6zlJPA35',
    linkedin: 'https://linkedin.com'
  });

  const [quickLinks, setQuickLinks] = useState({
    title: 'Quick Links',
    links: [
      { text: 'Home', sectionId: 'home' },
      { text: 'About Us', sectionId: 'about' },
      { text: 'Services', sectionId: 'services' },
      { text: 'Projects', sectionId: 'projects' }
    ]
  });

  const [servicesLinks, setServicesLinks] = useState({
    title: 'Our Services',
    services: [
      { text: 'Residential Construction', sectionId: 'services' },
      { text: 'Commercial Construction', sectionId: 'services' },
      { text: 'Architectural Designing', sectionId: 'services' },
      { text: 'Structural Design', sectionId: 'services' }
    ]
  });

  const [contactInfo, setContactInfo] = useState({
    title: 'Contact Info',
    items: [
      { icon: '●', text: '1st floor, sadha shivnagar, RG complex, BH Rd, Binnamangla, Sadashiva Nagara, Nagarur, Karnataka 562123' },
      { icon: '☎', text: '+91 8310751011' },
      { icon: '☎', text: '+91 7483183724' },
      { icon: '☎', text: '+91 9113588865' },
      { icon: '✉', text: 'imprimisbuilders@gmail.com' },
      { icon: '◔', text: 'Mon - Sat: 10:00 AM - 6:30 PM' }
    ]
  });

  const [footerBottom, setFooterBottom] = useState({
    copyright: '2025 IMPRIMIS Construction. All rights reserved.',
    designedBy: 'Designed & Developed with ♥'
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Footer content...');
      
      const dbRef = ref(database, 'footerContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded footer content from Realtime Database:', data);
        
        if (data.companySection) setCompanySection(data.companySection);
        if (data.socialLinks) setSocialLinks(data.socialLinks);
        if (data.quickLinks) setQuickLinks(data.quickLinks);
        if (data.servicesLinks) setServicesLinks(data.servicesLinks);
        if (data.contactInfo) setContactInfo(data.contactInfo);
        if (data.footerBottom) setFooterBottom(data.footerBottom);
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

  const updateQuickLink = (index, field, value) => {
    const updated = [...quickLinks.links];
    updated[index] = { ...updated[index], [field]: value };
    setQuickLinks({ ...quickLinks, links: updated });
  };

  const addQuickLink = () => {
    setQuickLinks({
      ...quickLinks,
      links: [...quickLinks.links, { text: '', sectionId: '' }]
    });
  };

  const deleteQuickLink = (index) => {
    const updated = quickLinks.links.filter((_, i) => i !== index);
    setQuickLinks({ ...quickLinks, links: updated });
  };

  const updateServiceLink = (index, field, value) => {
    const updated = [...servicesLinks.services];
    updated[index] = { ...updated[index], [field]: value };
    setServicesLinks({ ...servicesLinks, services: updated });
  };

  const addServiceLink = () => {
    setServicesLinks({
      ...servicesLinks,
      services: [...servicesLinks.services, { text: '', sectionId: '' }]
    });
  };

  const deleteServiceLink = (index) => {
    const updated = servicesLinks.services.filter((_, i) => i !== index);
    setServicesLinks({ ...servicesLinks, services: updated });
  };

  const updateContactItem = (index, field, value) => {
    const updated = [...contactInfo.items];
    updated[index] = { ...updated[index], [field]: value };
    setContactInfo({ ...contactInfo, items: updated });
  };

  const addContactItem = () => {
    setContactInfo({
      ...contactInfo,
      items: [...contactInfo.items, { icon: '●', text: '' }]
    });
  };

  const deleteContactItem = (index) => {
    const updated = contactInfo.items.filter((_, i) => i !== index);
    setContactInfo({ ...contactInfo, items: updated });
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'footerContent/content');
      
      await set(dbRef, {
        companySection,
        socialLinks,
        quickLinks,
        servicesLinks,
        contactInfo,
        footerBottom,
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
        <div className="footer-content-manager">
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
      <div className="footer-content-manager">
        <div className="manager-header">
          <div>
            <h1>Footer Content</h1>
            <p>Manage footer section content and links</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Company Section */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🏢 Company Section</h2>
            <p className="section-description">Main company information in footer</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Company Title</label>
              <input
                type="text"
                value={companySection.title}
                onChange={(e) => setCompanySection({ ...companySection, title: e.target.value })}
                placeholder="IMPRIMIS Construction"
              />
            </div>

            <div className="form-group">
              <label>Company Description</label>
              <textarea
                value={companySection.description}
                onChange={(e) => setCompanySection({ ...companySection, description: e.target.value })}
                placeholder="Building your dreams..."
                rows="3"
              />
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🌐 Social Media Links</h2>
            <p className="section-description">Manage social media profile URLs</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>
                <i className="fab fa-facebook-f"></i> Facebook URL
              </label>
              <input
                type="url"
                value={socialLinks.facebook}
                onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })}
                placeholder="https://facebook.com/yourpage"
              />
            </div>

            <div className="form-group">
              <label>
                <i className="fab fa-instagram"></i> Instagram URL
              </label>
              <input
                type="url"
                value={socialLinks.instagram}
                onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
                placeholder="https://instagram.com/yourprofile"
              />
            </div>

            <div className="form-group">
              <label>
                <i className="fab fa-youtube"></i> YouTube URL
              </label>
              <input
                type="url"
                value={socialLinks.youtube}
                onChange={(e) => setSocialLinks({ ...socialLinks, youtube: e.target.value })}
                placeholder="https://youtube.com/@yourchannel"
              />
            </div>

            <div className="form-group">
              <label>
                <i className="fab fa-linkedin-in"></i> LinkedIn URL
              </label>
              <input
                type="url"
                value={socialLinks.linkedin}
                onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
                placeholder="https://linkedin.com/company/yourcompany"
              />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🔗 Quick Links</h2>
            <p className="section-description">Manage quick navigation links</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={quickLinks.title}
                onChange={(e) => setQuickLinks({ ...quickLinks, title: e.target.value })}
                placeholder="Quick Links"
              />
            </div>

            <div className="card-header-actions">
              <h3>Links</h3>
              <button onClick={addQuickLink} className="add-item-btn">
                ➕ Add Link
              </button>
            </div>

            {quickLinks.links.map((link, index) => (
              <div key={index} className="link-item">
                <div className="link-fields">
                  <div className="form-group">
                    <label>Link Text</label>
                    <input
                      type="text"
                      value={link.text}
                      onChange={(e) => updateQuickLink(index, 'text', e.target.value)}
                      placeholder="Home"
                    />
                  </div>
                  <div className="form-group">
                    <label>Section ID</label>
                    <input
                      type="text"
                      value={link.sectionId}
                      onChange={(e) => updateQuickLink(index, 'sectionId', e.target.value)}
                      placeholder="home"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => deleteQuickLink(index)} 
                  className="delete-item-btn"
                  disabled={quickLinks.links.length === 1}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Our Services Links */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">⚙️ Our Services Links</h2>
            <p className="section-description">Manage service navigation links</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={servicesLinks.title}
                onChange={(e) => setServicesLinks({ ...servicesLinks, title: e.target.value })}
                placeholder="Our Services"
              />
            </div>

            <div className="card-header-actions">
              <h3>Service Links</h3>
              <button onClick={addServiceLink} className="add-item-btn">
                ➕ Add Service Link
              </button>
            </div>

            {servicesLinks.services.map((service, index) => (
              <div key={index} className="link-item">
                <div className="link-fields">
                  <div className="form-group">
                    <label>Service Name</label>
                    <input
                      type="text"
                      value={service.text}
                      onChange={(e) => updateServiceLink(index, 'text', e.target.value)}
                      placeholder="Residential Construction"
                    />
                  </div>
                  <div className="form-group">
                    <label>Section ID</label>
                    <input
                      type="text"
                      value={service.sectionId}
                      onChange={(e) => updateServiceLink(index, 'sectionId', e.target.value)}
                      placeholder="services"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => deleteServiceLink(index)} 
                  className="delete-item-btn"
                  disabled={servicesLinks.services.length === 1}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📞 Contact Info</h2>
            <p className="section-description">Manage contact information displayed in footer</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={contactInfo.title}
                onChange={(e) => setContactInfo({ ...contactInfo, title: e.target.value })}
                placeholder="Contact Info"
              />
            </div>

            <div className="card-header-actions">
              <h3>Contact Items</h3>
              <button onClick={addContactItem} className="add-item-btn">
                ➕ Add Contact Item
              </button>
            </div>

            {contactInfo.items.map((item, index) => (
              <div key={index} className="contact-item">
                <div className="contact-fields">
                  <div className="form-group icon-field">
                    <label>Icon</label>
                    <input
                      type="text"
                      value={item.icon}
                      onChange={(e) => updateContactItem(index, 'icon', e.target.value)}
                      placeholder="●"
                      maxLength="2"
                    />
                  </div>
                  <div className="form-group text-field">
                    <label>Contact Information</label>
                    <input
                      type="text"
                      value={item.text}
                      onChange={(e) => updateContactItem(index, 'text', e.target.value)}
                      placeholder="Enter contact info..."
                    />
                  </div>
                </div>
                <button 
                  onClick={() => deleteContactItem(index)} 
                  className="delete-item-btn"
                  disabled={contactInfo.items.length === 1}
                >
                  🗑️
                </button>
              </div>
            ))}

            <div className="icon-suggestions">
              <p><strong>Common Icons:</strong></p>
              <span>● (location)</span>
              <span>☎ (phone)</span>
              <span>✉ (email)</span>
              <span>◔ (time)</span>
              <span>🏢 (office)</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">©️ Footer Bottom</h2>
            <p className="section-description">Copyright and credits section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Copyright Text</label>
              <input
                type="text"
                value={footerBottom.copyright}
                onChange={(e) => setFooterBottom({ ...footerBottom, copyright: e.target.value })}
                placeholder="2025 IMPRIMIS Construction. All rights reserved."
              />
            </div>

            <div className="form-group">
              <label>Designed By Text</label>
              <input
                type="text"
                value={footerBottom.designedBy}
                onChange={(e) => setFooterBottom({ ...footerBottom, designedBy: e.target.value })}
                placeholder="Designed & Developed with ♥"
              />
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

export default FooterContent;
