// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-9BrSLDlOMZUMf9JN-ByEYkdjKww5gVI",
  authDomain: "aula-3b010.firebaseapp.com",
  projectId: "aula-3b010",
  storageBucket: "aula-3b010.firebasestorage.app",
  messagingSenderId: "295716662983",
  appId: "1:295716662983:web:294e0061ecd7c3dc0218e2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
