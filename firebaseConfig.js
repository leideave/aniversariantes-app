// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyD_-ZZpNP7vQ6G2AoVtefUwsF-eVYKPIxw",
  authDomain: "sdh-aniversariantes.firebaseapp.com",
  projectId: "sdh-aniversariantes",
  storageBucket: "sdh-aniversariantes.firebasestorage.app",
  messagingSenderId: "643087624185",
  appId: "1:643087624185:web:9a7a1f3f493d7f5e33bf28"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };









