# Firebase Setup Instructions

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Add a web app to your project

## Step 2: Enable Firebase Services

### Authentication
1. Go to Authentication > Sign-in method
2. Enable "Email/Password" provider
3. Add your admin user:
   - Email: admin@construction.com
   - Password: (your secure password)

### Firestore Database
1. Go to Firestore Database
2. Create database in production mode
3. Update security rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Storage
1. Go to Storage
2. Get Started
3. Update security rules:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env`
2. Fill in your Firebase credentials from Firebase Console > Project Settings > Your apps
3. Never commit `.env` to version control

## Step 4: Deploy (Optional)

```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```
