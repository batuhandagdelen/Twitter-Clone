import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyBDIF2qZzZPbwTJzs03U3DdvhQHJtvkFfI",
  authDomain: "twitter-b06ff.firebaseapp.com",
  projectId: "twitter-b06ff",
  storageBucket: "twitter-b06ff.firebasestorage.app",
  messagingSenderId: "712156155572",
  appId: "1:712156155572:web:ddd7e63c4f746d53e9d1e1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth un referansını al
export const auth = getAuth(app);

// google sağlayıcısının kurulumunu yap

export const provider = new GoogleAuthProvider();

// firestore db referansını al

export const db = getFirestore(app);

// storage ın referansını al

export const storage = getStorage(app);
