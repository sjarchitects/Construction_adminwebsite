import { useState, useEffect } from 'react';
import { ref, get, set } from 'firebase/database';
import { database } from '../firebase/config';
import Layout from '../components/Layout';
import ImageUploader from '../components/ImageUploader';
import './ProjectsContent.css';

function ProjectsContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [sectionHeader, setSectionHeader] = useState({
    title: 'Our Projects',
    description: 'Showcasing our completed construction projects with excellence'
  });

  const [categories, setCategories] = useState([
    { id: 'cat1', name: 'All' },
    { id: 'cat2', name: 'Plan and Elevation' },
    { id: 'cat3', name: 'Interior' },
    { id: 'cat4', name: 'Working Projects' }
  ]);

  const [projects, setProjects] = useState([
    {
      id: 'project1',
      image: '',
      title: 'Modern Villa Design',
      category: 'Plan and Elevation',
      location: 'Bangalore',
      area: '3200 sq.ft'
    },
    {
      id: 'project2',
      image: '',
      title: 'Luxury Home Plan',
      category: 'Plan and Elevation',
      location: 'Hyderabad',
      area: '2800 sq.ft'
    },
    {
      id: 'project3',
      image: '',
      title: 'Contemporary Living Room',
      category: 'Interior',
      location: 'Chennai',
      area: '3500 sq.ft'
    }
  ]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      console.log('🔍 Loading Projects page content...');
      
      const dbRef = ref(database, 'projectsContent/content');
      const snapshot = await get(dbRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('✅ Loaded projects content from Realtime Database:', data);
        
        if (data.sectionHeader) setSectionHeader(data.sectionHeader);
        if (data.categories) setCategories(data.categories);
        if (data.projects) setProjects(data.projects);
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

  const updateProject = (index, field, value) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    setProjects(updated);
  };

  const addNewProject = () => {
    const newProject = {
      id: `project${Date.now()}`,
      image: '',
      title: '',
      category: categories.length > 1 ? categories[1].name : 'All',
      location: '',
      area: ''
    };
    setProjects([...projects, newProject]);
  };

  const deleteProject = (index) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updated = projects.filter((_, i) => i !== index);
      setProjects(updated);
    }
  };

  const updateCategory = (index, value) => {
    const updated = [...categories];
    updated[index] = { ...updated[index], name: value };
    setCategories(updated);
  };

  const addNewCategory = () => {
    const newCategory = {
      id: `cat${Date.now()}`,
      name: ''
    };
    setCategories([...categories, newCategory]);
  };

  const deleteCategory = (index) => {
    if (index === 0) {
      alert('Cannot delete "All" category');
      return;
    }
    if (window.confirm('Are you sure you want to delete this category?')) {
      const updated = categories.filter((_, i) => i !== index);
      setCategories(updated);
    }
  };

  const handleSaveAll = async () => {
    try {
      setSaving(true);
      const dbRef = ref(database, 'projectsContent/content');
      
      await set(dbRef, {
        sectionHeader,
        categories,
        projects,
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
        <div className="projects-content-manager">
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
      <div className="projects-content-manager">
        <div className="manager-header">
          <div>
            <h1>Projects Page Content</h1>
            <p>Manage projects section, categories, and project items</p>
          </div>
          <button onClick={handleSaveAll} className="save-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : '💾 Save All Changes'}
          </button>
        </div>

        {/* Section Header */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">📋 Section Header</h2>
            <p className="section-description">Main title and description for Projects section</p>
          </div>

          <div className="content-card">
            <div className="form-group">
              <label>Section Title</label>
              <input
                type="text"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                placeholder="Our Projects"
              />
            </div>

            <div className="form-group">
              <label>Section Description</label>
              <textarea
                value={sectionHeader.description}
                onChange={(e) => setSectionHeader({ ...sectionHeader, description: e.target.value })}
                placeholder="Showcasing our completed construction projects..."
                rows="2"
              />
            </div>
          </div>
        </div>

        {/* Categories / Filter Buttons */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🏷️ Project Categories</h2>
            <p className="section-description">Filter buttons for project categories</p>
          </div>

          <button onClick={addNewCategory} className="add-service-btn">
            ➕ Add New Category
          </button>

          <div className="categories-list">
            {categories.map((cat, index) => (
              <div key={cat.id} className="category-item">
                <input
                  type="text"
                  value={cat.name}
                  onChange={(e) => updateCategory(index, e.target.value)}
                  placeholder="Category Name"
                  disabled={index === 0}
                  className="category-input"
                />
                {index !== 0 && (
                  <button 
                    onClick={() => deleteCategory(index)} 
                    className="delete-small-btn"
                  >
                    🗑️
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-heading">🏗️ Project Items</h2>
            <p className="section-description">Manage project gallery - add, edit, or remove projects</p>
          </div>

          <button onClick={addNewProject} className="add-service-btn">
            ➕ Add New Project
          </button>

          <div className="grid-3">
            {projects.map((project, index) => (
              <div key={project.id} className="content-card">
                <div className="card-header-actions">
                  <h3>Project {index + 1}</h3>
                  <button 
                    onClick={() => deleteProject(index)} 
                    className="delete-card-btn"
                    title="Delete Project"
                  >
                    🗑️
                  </button>
                </div>

                <ImageUploader
                  currentImage={project.image}
                  onImageUploaded={(url) => updateProject(index, 'image', url)}
                  storagePath={`projects/items/project${index + 1}`}
                  label="Project Image"
                  aspectRatio="4/3"
                />

                <div className="form-group">
                  <label>Project Title</label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(index, 'title', e.target.value)}
                    placeholder="Modern Villa Design"
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={project.category}
                    onChange={(e) => updateProject(index, 'category', e.target.value)}
                    className="category-select"
                  >
                    {categories.filter(cat => cat.name !== 'All').map(cat => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={project.location}
                    onChange={(e) => updateProject(index, 'location', e.target.value)}
                    placeholder="Bangalore"
                  />
                </div>

                <div className="form-group">
                  <label>Area</label>
                  <input
                    type="text"
                    value={project.area}
                    onChange={(e) => updateProject(index, 'area', e.target.value)}
                    placeholder="3200 sq.ft"
                  />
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

export default ProjectsContent;
