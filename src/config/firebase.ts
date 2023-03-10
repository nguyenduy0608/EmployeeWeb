import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAhf1Ahyvt6JNr5MbMl_QsuWtAApWz0AQ0",
  authDomain: "codebase-cd8d8.firebaseapp.com",
  projectId: "codebase-cd8d8",
  storageBucket: "codebase-cd8d8.appspot.com",
  messagingSenderId: "581060141830",
  appId: "1:581060141830:web:ebb3cf5eab6f83fefdf487",
  measurementId: "G-ELG0VVZ64Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export {db};