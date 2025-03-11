import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJn9aJT9LCnKec9hAXAYMhjrPcmyU-qZI",
  authDomain: "bbc-website-8719f.firebaseapp.com",
  projectId: "bbc-website-8719f",
  storageBucket: "bbc-website-8719f.firebasestorage.app",
  messagingSenderId: "649415647435",
  appId: "1:649415647435:web:47b480459a56a043d5fb4e",
  measurementId: "G-V1HMEB5QQW"
};

export default firebaseConfig

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);