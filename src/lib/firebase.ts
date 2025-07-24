
import { initializeApp, getApps, getApp } from "firebase/app";

// Your web app's Firebase configuration is now hardcoded here for simplicity
const firebaseConfig = {
  apiKey: "AIzaSyA6UZoE5PzEECIi9RMzap7mKDQHbBMP6vM",
  authDomain: "studio-2m91f.firebaseapp.com",
  projectId: "studio-2m91f",
  storageBucket: "studio-2m91f.firebasestorage.app",
  messagingSenderId: "906335624864",
  appId: "1:906335624864:web:788e80c54672843990f3c5"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
