// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCy6wyEnOqhQM87GrW1Ah06DeHniZ9t5eA",
  authDomain: "dailytracker2027.firebaseapp.com",
  projectId: "dailytracker2027",
  storageBucket: "dailytracker2027.firebasestorage.app",
  messagingSenderId: "314144842685",
  appId: "1:314144842685:web:5635253dbde13a2566a8d4",
  measurementId: "G-CWEBZ3811C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);