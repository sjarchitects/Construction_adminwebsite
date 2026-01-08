# Admin Login Setup Guide

## 🎯 Quick Setup Steps

### Step 1: Create Your Admin Account in Firebase

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**: `erpneet-f86b5`
3. **Navigate to Authentication** → **Users** tab
4. **Click "Add user"** button
5. **Create your admin account**:
   - Email: `your-email@example.com` (your preferred email)
   - Password: Create a strong password (min 6 characters)
   - Click **Add user**

### Step 2: Login to Admin Panel

1. **Start your development server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Open the admin panel**: http://localhost:5173/login

3. **Login with your credentials**:
   - Email: The email you created in Step 1
   - Password: The password you created in Step 1

### Step 3: Grant Admin Access (One-Time Setup)

After logging in for the first time:

1. **Go to Settings page** (from sidebar)
2. **Look for "Admin Access" card** at the top
3. **Click "🔐 Grant Admin Access"** button
4. **Wait for success message**
5. **Reload the page** (F5 or Ctrl+R)
6. **Admin access is now active!** ✅

## 🔐 Authentication Features

Your admin panel includes:

- ✅ **Email/Password Authentication** (enabled)
- ✅ **Session Persistence** (stays logged in after browser close)
- ✅ **Admin Verification** (only authorized users can access)
- ✅ **Protected Routes** (automatic redirect to login)
- ✅ **Better Error Messages** (clear feedback on login issues)

## 📋 Current Authentication Providers (Firebase)

According to your Firebase console, you have enabled:

1. **Email/Password** ✅ - Used for admin login
2. **Phone** ✅ - Can be used for customer authentication
3. **Google** ✅ - Can be added as optional admin login

## 🛡️ Security Features

### Admin Verification
- Users are checked against `admins` collection in Firestore
- Only verified admins can access the panel
- Unauthorized users are automatically logged out

### Session Management
- Login sessions persist across browser restarts
- Automatic logout on unauthorized access
- Token refresh handled by Firebase

### Error Handling
- Invalid credentials detection
- Account not found alerts
- Too many attempts protection
- Network error handling

## 🔧 Advanced: Adding Another Admin

To add another admin user:

1. **Create the user in Firebase Authentication**
2. **Get their User UID** from Firebase Console → Authentication → Users
3. **Add to admins collection manually**:
   - Go to Firestore Database
   - Create/go to `admins` collection
   - Add document with UID as document ID
   - Fields:
     ```json
     {
       "email": "admin@example.com",
       "name": "Admin Name",
       "role": "admin",
       "active": true,
       "createdAt": "2026-01-07T12:00:00.000Z"
     }
     ```

## 🚀 Alternative: Using Phone or Google Login

If you want to add Phone or Google authentication for admins:

### For Phone Authentication:
Contact me and I can help integrate Firebase Phone Auth with OTP verification.

### For Google Sign-In:
Contact me and I can help add Google OAuth login as an alternative to email/password.

## 📝 Firestore Structure

```
admins/
  {userId}/
    - email: string
    - name: string
    - role: "admin"
    - active: boolean
    - createdAt: timestamp
```

## ⚠️ Important Notes

1. **First Login**: You must grant yourself admin access on first login
2. **Reload Required**: After granting admin access, reload the page
3. **Security**: Keep your admin credentials secure
4. **Production**: In production, disable the auto-approve feature in AuthContext.jsx

## 🔍 Troubleshooting

### "Invalid email or password"
- Double-check credentials
- Ensure user exists in Firebase Authentication

### "Unauthorized: Admin access required"
- Go to Settings and grant admin access
- Ensure you're in the admins Firestore collection

### "Too many failed attempts"
- Wait 15-30 minutes before trying again
- Firebase temporarily blocks after multiple failed attempts

### Not redirecting after login
- Check browser console for errors
- Clear browser cache and cookies
- Try in incognito mode

## 🎉 Success!

Once setup is complete, you'll have:
- ✅ Secure admin login
- ✅ Protected admin panel
- ✅ Full access to all features
- ✅ Session persistence
- ✅ Admin verification

---

**Need Help?** Check the error messages in the browser console or Firebase Console logs.
