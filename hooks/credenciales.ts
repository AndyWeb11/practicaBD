// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBTNGPxBro0TazwD-V2YHFihkia-aSshx0",
  authDomain: "apppractica-1a37e.firebaseapp.com",
  projectId: "apppractica-1a37e",
  storageBucket: "apppractica-1a37e.firebasestorage.app",
  messagingSenderId: "656691070397",
  appId: "1:656691070397:web:e16668a6656760fbedbed4"
};

// Initialize Firebase
// Export the initialized Firebase app so other modules can use it
export const appFirebase = initializeApp(firebaseConfig);

// (optional) default export for convenience
export default appFirebase;