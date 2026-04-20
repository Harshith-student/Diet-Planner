import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../services/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  async function signup(email, password) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCredential.user.uid), {
      email,
      createdAt: new Date().toISOString(),
      profileComplete: false
    });
    return userCredential;
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  async function fetchUserProfile(uid) {
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserProfile({ id: uid, ...docSnap.data() });
      } else {

        setUserProfile({ id: uid, profileComplete: false });
      }
    } catch (e) {
      console.error("Error fetching user profile:", e);

      setUserProfile({ id: uid, profileComplete: false, error: true });
    }
  }

  async function updateProfile(uid, data) {
    try {

      setUserProfile(prev => ({ ...prev, ...data }));

      setDoc(doc(db, "users", uid), data, { merge: true }).catch(e => console.error(e));
    } catch (error) {
      console.error("Failed to update profile", error);
      throw error;
    }
  }

  async function updateWeeklyPlan(uid, weeklyPlan) {
    try {
      setUserProfile(prev => ({ ...prev, weeklyPlan }));
      setDoc(doc(db, "users", uid), { weeklyPlan }, { merge: true }).catch(e => console.error(e));
    } catch (error) {
      console.error("Failed to update weekly plan", error);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        fetchUserProfile(user.uid);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    updateProfile,
    updateWeeklyPlan,
    fetchUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="flex h-screen items-center justify-center bg-slate-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}
