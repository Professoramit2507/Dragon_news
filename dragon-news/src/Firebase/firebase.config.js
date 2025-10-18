// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuCN6PQIuJXxpRC5vf5BBtDZBMwBIVhvU",
  authDomain: "dragonnewsauth-5974f.firebaseapp.com",
  projectId: "dragonnewsauth-5974f",
  storageBucket: "dragonnewsauth-5974f.firebasestorage.app",
  messagingSenderId: "6074426185",
  appId: "1:6074426185:web:a721e50bd72e365b5e7098"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)