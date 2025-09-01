// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlkoVPyDQ-NOBmK0wYwu7vizTrmYU-XzU",
  authDomain: "my-burger-8c105.firebaseapp.com",
  databaseURL: "https://my-burger-8c105-default-rtdb.firebaseio.com",
  projectId: "my-burger-8c105",
  storageBucket: "my-burger-8c105.firebasestorage.app",
  messagingSenderId: "629884573472",
  appId: "1:629884573472:web:375310d3c092a106b8e945",
  measurementId: "G-Q6Z6PV427T"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app)
const storage = getStorage(app);


export {db, storage};