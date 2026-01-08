import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import './ContactContent.css';

function ContactContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionHeader, setSectionHeader] = useState({
    title: 'Contact Us',
    description: 'Get in touch with us for your construction needs'
  });

  const [contactInfo, setContactInfo] = useState({
    getInTouchTitle: 'Get In Touch',
    getInTouchDescription: 'We\'d love to hear from you. Our team is always here to help with your construction projects.',
    address: {
      title: 'Address',
      line1: '1st floor, sadha shivnagar, RG complex, BH Rd',
      line2: 'Binnamangla, Sadashiva Nagara, Nagarur',
      line3: 'Karnataka 562123'
    },
    phones: {
      title: 'Phone',
      numbers: ['+91 8310751011', '+91 7483183724', '+91 9113588865']
    },
    emails: {
      title: 'Email',
      addresses: ['imprimisbuilders@gmail.com', 'support@imprimisconstruction.com']
    },
    workingHours: {
      title: 'Working Hours',
      weekdays: 'Monday - Saturday: 10:00 AM - 6:30 PM',
      weekend: 'Sunday: Closed'
    },
    whatsapp: {
      number: '918310751011',
      displayText: 'Chat on WhatsApp'
    }
  });

  const [formSettings, setFormSettings] = useState({
    formTitle: 'Send Us A Message',
    showNameField: true,
    showEmailField: true,
    showPhoneField: true,
    showMessageField: true,
    submitButtonText: 'Send Message',
    successMessage: 'Thank you for contacting us! We will get back to you soon.'
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Contact page content...');
      
      const dbRef = ref(database, 'contactContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded contact content from Realtime Database:', data);
        
        if (data.sectionHeader) setSectionHeader(data.sectionHeader);
        if (data.contactInfo) setContactInfo(data.contactInfo);
        if (data.formSettings) setFormSettings(data.formSettings);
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

  const updatePhoneNumber = (index, value) => {
    const updated = [...contactInfo.phones.numbers];
    updated[index] = value;
    setContactInfo({
      ...contactInfo,
      phones: { ...contactInfo.phones, numbers: updated }
    });
  };

  const addPhoneNumber = () => {
    setContactInfo({
      ...contactInfo,
      phones: {
        ...contactInfo.phones,
        numbers: [...contactInfo.phones.numbers, '']
      }
    });
  };

  const removePhoneNumber = (index) => {
    const updated = contactInfo.phones.numbers.filter((_, i) => i !== index);
    setContactInfo({
      ...contactInfo,
      phones: { ...contactInfo.phones, numbers: updated }
    });
  };

  const updateEmail = (index, value) => {
    const updated = [...contactInfo.emails.addresses];
    updated[index] = value;
    setContactInfo({
      ...contactInfo,
      emails: { ...contactInfo.emails, addresses: updated }
    });
  };

  const addEmail = () => {
    setContactInfo({
      ...contactInfo,
      emails: {
        ...contactInfo.emails,
        addresses: [...contactInfo.emails.addresses, '']
      }
    });
  };

  const removeEmail = (index) => {
    const updated = contactInfo.emails.addresses.filter((_, i) => i !== index);
    setContactInfo({
      ...contactInfo,
      emails: { ...contactInfo.emails, addresses: updated }
    });
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'contactContent/content');
      
      await set(dbRef, {
        sectionHeader,
        contactInfo,
        formSettings,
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
        <div className="contact-content-manager">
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
      <div className="contact-content-manager">
        <div className="manager-header">
          <div>
            <h1>Contact Page Content</h1>
            <p>Manage contact information and form settings</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Section Header */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📋 Section Header</h2>
            <p className="section-description">Main title and description for Contact section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                placeholder="Contact Us"
              />
            </div>

            <div className="form-group">
              <label>Section Description</label>
              <textarea
                value={sectionHeader.description}
                onChange={(e) => setSectionHeader({ ...sectionHeader, description: e.target.value })}
                placeholder="Get in touch with us for your construction needs"
                rows="2"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📞 Contact Information</h2>
            <p className="section-description">Manage your business contact details</p>
          </div>

          <div className="content-card">
            <h3>Get In Touch Section</h3>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={contactInfo.getInTouchTitle}
                onChange={(e) => setContactInfo({ ...contactInfo, getInTouchTitle: e.target.value })}
                placeholder="Get In Touch"
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={contactInfo.getInTouchDescription}
                onChange={(e) => setContactInfo({ ...contactInfo, getInTouchDescription: e.target.value })}
                placeholder="Description text..."
                rows="3"
              />
            </div>
          </div>

          {/* Address */}
          <div className="content-card">
            <h3>📍 Address</h3>
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={contactInfo.address.title}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  address: { ...contactInfo.address, title: e.target.value }
                })}
                placeholder="Address"
              />
            </div>

            <div className="form-group">
              <label>Address Line 1</label>
              <input
                type="text"
                value={contactInfo.address.line1}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  address: { ...contactInfo.address, line1: e.target.value }
                })}
                placeholder="Street, Building, Floor"
              />
            </div>

            <div className="form-group">
              <label>Address Line 2</label>
              <input
                type="text"
                value={contactInfo.address.line2}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  address: { ...contactInfo.address, line2: e.target.value }
                })}
                placeholder="Area, Locality"
              />
            </div>

            <div className="form-group">
              <label>Address Line 3</label>
              <input
                type="text"
                value={contactInfo.address.line3}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  address: { ...contactInfo.address, line3: e.target.value }
                })}
                placeholder="City, State, PIN Code"
              />
            </div>
          </div>

          {/* Phone Numbers */}
          <div className="content-card">
            <div className="card-header-actions">
              <h3>📱 Phone Numbers</h3>
              <button onClick={addPhoneNumber} className="add-item-btn">
                ➕ Add Phone
              </button>
            </div>

            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={contactInfo.phones.title}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  phones: { ...contactInfo.phones, title: e.target.value }
                })}
                placeholder="Phone"
              />
            </div>

            {contactInfo.phones.numbers.map((phone, index) => (
              <div key={index} className="input-with-delete">
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => updatePhoneNumber(index, e.target.value)}
                  placeholder="+91 1234567890"
                />
                <button 
                  onClick={() => removePhoneNumber(index)} 
                  className="delete-item-btn"
                  disabled={contactInfo.phones.numbers.length === 1}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Email Addresses */}
          <div className="content-card">
            <div className="card-header-actions">
              <h3>📧 Email Addresses</h3>
              <button onClick={addEmail} className="add-item-btn">
                ➕ Add Email
              </button>
            </div>

            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={contactInfo.emails.title}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  emails: { ...contactInfo.emails, title: e.target.value }
                })}
                placeholder="Email"
              />
            </div>

            {contactInfo.emails.addresses.map((email, index) => (
              <div key={index} className="input-with-delete">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => updateEmail(index, e.target.value)}
                  placeholder="email@example.com"
                />
                <button 
                  onClick={() => removeEmail(index)} 
                  className="delete-item-btn"
                  disabled={contactInfo.emails.addresses.length === 1}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Working Hours */}
          <div className="content-card">
            <h3>🕐 Working Hours</h3>
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={contactInfo.workingHours.title}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  workingHours: { ...contactInfo.workingHours, title: e.target.value }
                })}
                placeholder="Working Hours"
              />
            </div>

            <div className="form-group">
              <label>Weekdays</label>
              <input
                type="text"
                value={contactInfo.workingHours.weekdays}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  workingHours: { ...contactInfo.workingHours, weekdays: e.target.value }
                })}
                placeholder="Monday - Saturday: 10:00 AM - 6:30 PM"
              />
            </div>

            <div className="form-group">
              <label>Weekend</label>
              <input
                type="text"
                value={contactInfo.workingHours.weekend}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  workingHours: { ...contactInfo.workingHours, weekend: e.target.value }
                })}
                placeholder="Sunday: Closed"
              />
            </div>
          </div>

          {/* WhatsApp */}
          <div className="content-card">
            <h3>💬 WhatsApp</h3>
            <div className="form-group">
              <label>WhatsApp Number (with country code, no spaces or +)</label>
              <input
                type="text"
                value={contactInfo.whatsapp.number}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  whatsapp: { ...contactInfo.whatsapp, number: e.target.value }
                })}
                placeholder="918310751011"
              />
              <small>Example: 918310751011 (for +91 8310751011)</small>
            </div>

            <div className="form-group">
              <label>Button Text</label>
              <input
                type="text"
                value={contactInfo.whatsapp.displayText}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  whatsapp: { ...contactInfo.whatsapp, displayText: e.target.value }
                })}
                placeholder="Chat on WhatsApp"
              />
            </div>

            <div className="whatsapp-preview">
              <a 
                href={`https://wa.me/${contactInfo.whatsapp.number}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="preview-whatsapp-btn"
              >
                <i className="fab fa-whatsapp"></i>
                {contactInfo.whatsapp.displayText}
              </a>
            </div>
          </div>
        </div>

        {/* Form Settings */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📝 Contact Form Settings</h2>
            <p className="section-description">Customize the contact form appearance</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Form Title</label>
              <input
                type="text"
                value={formSettings.formTitle}
                onChange={(e) => setFormSettings({ ...formSettings, formTitle: e.target.value })}
                placeholder="Send Us A Message"
              />
            </div>

            <div className="form-group">
              <label>Submit Button Text</label>
              <input
                type="text"
                value={formSettings.submitButtonText}
                onChange={(e) => setFormSettings({ ...formSettings, submitButtonText: e.target.value })}
                placeholder="Send Message"
              />
            </div>

            <div className="form-group">
              <label>Success Message</label>
              <textarea
                value={formSettings.successMessage}
                onChange={(e) => setFormSettings({ ...formSettings, successMessage: e.target.value })}
                placeholder="Thank you for contacting us!"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formSettings.showNameField}
                  onChange={(e) => setFormSettings({ ...formSettings, showNameField: e.target.checked })}
                />
                Show Name Field
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formSettings.showEmailField}
                  onChange={(e) => setFormSettings({ ...formSettings, showEmailField: e.target.checked })}
                />
                Show Email Field
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formSettings.showPhoneField}
                  onChange={(e) => setFormSettings({ ...formSettings, showPhoneField: e.target.checked })}
                />
                Show Phone Field
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formSettings.showMessageField}
                  onChange={(e) => setFormSettings({ ...formSettings, showMessageField: e.target.checked })}
                />
                Show Message Field
              </label>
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

export default ContactContent;
