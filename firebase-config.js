// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCAQsiefYdixrrtV49BV7sgPRPoG5KROXk",
  authDomain: "nbaapple-a6476.firebaseapp.com",
  projectId: "nbaapple-a6476",
  storageBucket: "nbaapple-a6476.firebasestorage.app",
  messagingSenderId: "647725760280",
  appId: "1:647725760280:web:8bdc603b97c4fef672286d",
  measurementId: "G-WTK34CD6KL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
