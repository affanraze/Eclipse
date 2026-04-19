import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7W8pqHwWDwmE3F0A4itqcJXmIC_MIRsQ",
  authDomain: "eclipse-timepieces.firebaseapp.com",
  projectId: "eclipse-timepieces",
  storageBucket: "eclipse-timepieces.firebasestorage.app",
  messagingSenderId: "530623510913",
  appId: "1:530623510913:web:947b1780219356dbe89080"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
