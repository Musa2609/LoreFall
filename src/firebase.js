import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDAYb0McBdyFOapZ-_6LSgpLpE0RUIlAIs",
  authDomain: "lorefall-d147a.firebaseapp.com",
  projectId: "lorefall-d147a",
  storageBucket: "lorefall-d147a.firebasestorage.app",
  messagingSenderId: "903213475343",
  appId: "1:903213475343:web:1295b32f39cd7a9d00657a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
