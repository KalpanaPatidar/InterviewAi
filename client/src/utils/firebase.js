
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewai-c61e5.firebaseapp.com",
  projectId: "interviewai-c61e5",
  storageBucket: "interviewai-c61e5.firebasestorage.app",
  messagingSenderId: "189863051393",
  appId: "1:189863051393:web:d7b0d9f127ef099e024d80"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()
export {auth,provider}