// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

export default defineNuxtPlugin(()=>{

  const firebaseConfig = {
    apiKey: "AIzaSyDQUJ0ovrUQfnQmeLS4LeQsTQ-BFcs6J20",
    authDomain: "vt-web-b0b24.firebaseapp.com",
    projectId: "vt-web-b0b24",
    storageBucket: "vt-web-b0b24.firebasestorage.app",
    messagingSenderId: "126159086084",
    appId: "1:126159086084:web:a5745647fb58947d09cb51"
  };
  
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
})