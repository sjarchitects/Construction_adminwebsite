import { doc, setDoc, getDoc } from 'firebase/firestore';
import { database } from '../firebase/config';

/**
 * Add a user to the admins collection
 * This should be run manually for your admin account
 */
export const addAdmin = async (uid, email, name = 'Admin') => {
  try {
    await setDoc(doc(db, 'admins', uid), {
      email,
      name,
      role: 'admin',
      createdAt: new Date().toISOString(),
      active: true
    });
    console.log('Admin added successfully');
    return true;
  } catch (error) {
    console.error('Error adding admin:', error);
    return false;
  }
};

/**
 * Check if a user is an admin
 */
export const isUserAdmin = async (uid) => {
  try {
    const adminDoc = await getDoc(doc(db, 'admins', uid));
    return adminDoc.exists() && adminDoc.data().active;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

/**
 * Remove admin access
 */
export const removeAdmin = async (uid) => {
  try {
    await setDoc(doc(db, 'admins', uid), {
      active: false
    }, { merge: true });
    console.log('Admin access removed');
    return true;
  } catch (error) {
    console.error('Error removing admin:', error);
    return false;
  }
};
