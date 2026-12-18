// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiM0SKgcR2gTbgzbRuYuezoJs0n0r1nBA",
  authDomain: "netflixgpt-d54fc.firebaseapp.com",
  projectId: "netflixgpt-d54fc",
  storageBucket: "netflixgpt-d54fc.firebasestorage.app",
  messagingSenderId: "561925639040",
  appId: "1:561925639040:web:a93cf7b5e0ad04e8994f65",
  measurementId: "G-X1FKTFG8P4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();