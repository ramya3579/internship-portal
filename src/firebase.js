import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCUlPxM3BikEwdUxj0mVToMlOII3RYg1rk",
  authDomain: "internportal-2ddb6.firebaseapp.com",
  projectId: "internportal-2ddb6",
  storageBucket: "internportal-2ddb6.firebasestorage.app",
  messagingSenderId: "115263346336",
  appId: "1:115263346336:web:1f6613f3f0678dae211bc5",
  measurementId: "G-92DSSBLWW6"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
