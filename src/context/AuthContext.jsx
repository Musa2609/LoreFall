import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          // Fetch or create user data
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setUserData(userSnap.data());
          } else {
            const newUserData = {
              displayName: user.displayName || 'Traveler',
              email: user.email,
              xp: 0,
              level: 1,
              streak: 1,
              unlockedEras: [1, 2]
            };
            await setDoc(userRef, newUserData);
            setUserData(newUserData);
          }
        } catch (error) {
          console.error("Error fetching or creating user data:", error);
          // Still allow them to use the app with default data if DB fails
          setUserData({
            displayName: user.displayName || 'Traveler',
            email: user.email,
            xp: 0, level: 1, streak: 1, unlockedEras: [1, 2]
          });
        } finally {
          setLoading(false);
        }
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
