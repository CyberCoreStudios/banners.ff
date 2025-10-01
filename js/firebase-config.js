// Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDLESyn9MxaXT16hk2B20lP15im1gbQ1x0",
    authDomain: "posters-freefire.firebaseapp.com",
    projectId: "posters-freefire",
    storageBucket: "posters-freefire.firebasestorage.app",
    messagingSenderId: "1024247478971",
    appId: "1:1024247478971:web:e077aae128fa0fda25879e",
    measurementId: "G-BH8L1SQXBT"
  };

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export Firebase functions
window.firebase = {
    db,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    onSnapshot
};
