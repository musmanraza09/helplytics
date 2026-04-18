import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnHrjzUHzzEBbhvpXJKeh3urB2ckMoNuE",
  authDomain: "helplytics-smit-hackathon.firebaseapp.com",
  projectId: "helplytics-smit-hackathon",
  storageBucket: "helplytics-smit-hackathon.firebasestorage.app",
  messagingSenderId: "908551501379",
  appId: "1:908551501379:web:99af1eaf631f0b5d2146f6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);