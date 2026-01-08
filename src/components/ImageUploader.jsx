import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase/config';
import './ImageUploader.css';

const ImageUploader = ({ currentImage, onImageUploaded, storagePath, label, aspectRatio = '16/9' }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage || '');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    try {
      setUploading(true);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Upload to Firebase Storage
      const timestamp = Date.now();
      const fileName = `${timestamp}_${file.name}`;
      const storageRef = ref(storage, `${storagePath}/${fileName}`);
      
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      // Notify parent component
      onImageUploaded(downloadURL);
      setPreview(downloadURL);

      console.log('✅ Image uploaded successfully:', downloadURL);
    } catch (error) {
      console.error('❌ Upload error:', error);
      alert('Failed to upload image: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="image-uploader">
      <label className="uploader-label">{label}</label>
      
      <div className="upload-container">
        {(preview || currentImage) && (
          <div className="image-preview" style={{ aspectRatio }}>
            <img src={preview || currentImage} alt="Preview" />
          </div>
        )}

        <div className="upload-controls">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            id={`file-${storagePath}`}
            className="file-input"
          />
          <label htmlFor={`file-${storagePath}`} className="upload-btn">
            {uploading ? '⏳ Uploading...' : '📤 Upload Image'}
          </label>
          
          {(preview || currentImage) && (
            <button
              type="button"
              className="remove-btn"
              onClick={() => {
                setPreview('');
                onImageUploaded('');
              }}
              disabled={uploading}
            >
              🗑️ Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
