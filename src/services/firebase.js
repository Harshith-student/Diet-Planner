import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJ8JYhiXBdXUfjc9izhEeEh1BsjNVR0Pk",
  authDomain: "diet-planner-cd9d1.firebaseapp.com",
  projectId: "diet-planner-cd9d1",
  storageBucket: "diet-planner-cd9d1.firebasestorage.app",
  messagingSenderId: "884697914663",
  appId: "1:884697914663:web:d22117d7b9f6eb77c11d02"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
