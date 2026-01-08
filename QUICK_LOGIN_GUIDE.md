# 🚀 Quick Start - Admin Login

## 1️⃣ Create Admin Account (Firebase Console)
```
https://console.firebase.google.com/project/erpneet-f86b5/authentication/users

Click "Add user"
Email: your-email@example.com
Password: YourStrongPassword123
```

## 2️⃣ Login to Panel
```bash
npm run dev
```
Go to: http://localhost:5173/login

Login with your Firebase credentials

## 3️⃣ Grant Admin Access (One-Time)
1. Click **Settings** in sidebar
2. Click **"🔐 Grant Admin Access"** button
3. Wait for success message
4. **Reload page** (F5)
5. Done! ✅

---

## 🎯 What's New

### Enhanced Authentication:
- ✅ Email/Password login (Firebase)
- ✅ Admin verification system
- ✅ Session persistence (stays logged in)
- ✅ Better error messages
- ✅ Protected routes with loading state
- ✅ One-click admin access setup

### Security Features:
- Only verified admins can access
- Automatic session management
- Firestore-based admin whitelist
- Unauthorized users auto-logged out

---

## 📁 Files Modified

- [src/context/AuthContext.jsx](src/context/AuthContext.jsx) - Admin verification & persistence
- [src/pages/Login.jsx](src/pages/Login.jsx) - Better error handling
- [src/components/PrivateRoute.jsx](src/components/PrivateRoute.jsx) - Admin checking
- [src/pages/Settings.jsx](src/pages/Settings.jsx) - Admin setup button
- [src/utils/adminSetup.js](src/utils/adminSetup.js) - Admin management utilities

---

## ⚡ Troubleshooting

**"Invalid email or password"**
→ Check Firebase Console for created user

**"Unauthorized: Admin access required"**
→ Go to Settings → Grant Admin Access → Reload

**Not staying logged in**
→ Clear cache, try again (persistence now enabled)

---

✨ **Ready to use!** Your admin panel now has proper authentication with admin verification.
