# Firestore Database Structure

This document outlines the database structure for the Construction Admin Panel.

## Collections

### 1. projects
```javascript
{
  id: "auto-generated",
  title: "Modern Office Building",
  description: "A state-of-the-art commercial building...",
  category: "Commercial", // or "Residential", "Industrial", etc.
  location: "New York, NY",
  completionDate: "2024-12-15",
  imageUrl: "https://storage.googleapis.com/..."
}
```

### 2. services
```javascript
{
  id: "auto-generated",
  title: "General Construction",
  description: "Complete construction services from ground up...",
  icon: "🏗️", // or React icon name like "FaHammer"
  features: [
    "Project Planning",
    "Site Preparation",
    "Construction Management",
    "Quality Assurance"
  ]
}
```

### 3. packages
```javascript
{
  id: "auto-generated",
  name: "Basic Package",
  price: 5000, // Number
  duration: "3 months",
  description: "Perfect for small renovation projects...",
  features: [
    "Initial Consultation",
    "Basic Design",
    "Material Selection",
    "Project Management"
  ],
  popular: false // Boolean - marks as featured
}
```

### 4. testimonials
```javascript
{
  id: "auto-generated",
  name: "John Smith",
  position: "CEO",
  company: "Smith Enterprises",
  message: "Excellent service and quality workmanship...",
  rating: 5 // Number: 1-5
}
```

### 5. contacts
```javascript
{
  id: "auto-generated",
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "+1234567890",
  subject: "Project Inquiry",
  message: "I'm interested in your construction services...",
  status: "pending", // or "resolved"
  createdAt: timestamp // Firestore timestamp
}
```

## Firebase Storage Structure

```
projects/
  ├── 1234567890_image1.jpg
  ├── 1234567891_image2.png
  └── ...
```

## Security Rules

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public read access
    match /{document=**} {
      allow read: if true;
    }
    
    // Only authenticated users (admins) can write
    match /projects/{project} {
      allow write: if request.auth != null;
    }
    
    match /services/{service} {
      allow write: if request.auth != null;
    }
    
    match /packages/{package} {
      allow write: if request.auth != null;
    }
    
    match /testimonials/{testimonial} {
      allow write: if request.auth != null;
    }
    
    // Contacts can be created by anyone (public form)
    // But only admins can read/update/delete
    match /contacts/{contact} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Images can be read by anyone
    match /{allPaths=**} {
      allow read: if true;
    }
    
    // Only authenticated users can upload
    match /projects/{filename} {
      allow write: if request.auth != null
                   && request.resource.size < 5 * 1024 * 1024 // 5MB max
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```

## Indexes

For better query performance, create these indexes in Firestore:

### contacts collection
- Fields: `createdAt` (Descending), `status` (Ascending)
- Query: Order by creation date and filter by status

### projects collection
- Fields: `category` (Ascending), `completionDate` (Descending)
- Query: Filter by category and order by completion date

## Sample Data

Use the admin panel to add data, or import this sample data:

### Sample Project
```json
{
  "title": "Luxury Villa Construction",
  "description": "High-end residential construction with modern amenities and sustainable features.",
  "category": "Residential",
  "location": "Los Angeles, CA",
  "completionDate": "2025-06-30",
  "imageUrl": "https://example.com/villa.jpg"
}
```

### Sample Service
```json
{
  "title": "Renovation Services",
  "description": "Transform your existing space with our expert renovation services.",
  "icon": "🔨",
  "features": [
    "Kitchen Remodeling",
    "Bathroom Upgrades",
    "Room Extensions",
    "Exterior Renovations"
  ]
}
```

### Sample Package
```json
{
  "name": "Premium Package",
  "price": 15000,
  "duration": "6 months",
  "description": "Comprehensive construction solution for large-scale projects.",
  "features": [
    "Full Design Service",
    "Premium Materials",
    "Dedicated Project Manager",
    "24/7 Support",
    "Warranty Included"
  ],
  "popular": true
}
```

### Sample Testimonial
```json
{
  "name": "Sarah Johnson",
  "position": "Homeowner",
  "company": "Personal Project",
  "message": "The team exceeded our expectations. Our dream home is now a reality!",
  "rating": 5
}
```

## Migration Notes

If moving from another database:
1. Export existing data to JSON
2. Transform to match above structure
3. Import via Firebase Console or Admin SDK
4. Verify data in Firestore console
5. Test with admin panel

## Backup Strategy

1. **Automated Backups**: Enable Firebase automatic backups
2. **Manual Export**: Use Firebase CLI to export data
   ```bash
   firebase firestore:export gs://your-bucket/backups
   ```
3. **Schedule**: Daily backups recommended

## Data Validation

The admin panel includes client-side validation:
- Required fields must be filled
- Email format validation
- Number fields accept only numeric values
- File size limits for images
- Date format validation

For additional server-side validation, use Firebase Functions.
