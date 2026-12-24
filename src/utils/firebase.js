// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABlMdnH1w-IqnKQVaRizIVlYtcVGE6Bro",
  authDomain: "moviegpt-80173.firebaseapp.com",
  projectId: "moviegpt-80173",
  storageBucket: "moviegpt-80173.firebasestorage.app",
  messagingSenderId: "1099101319432",
  appId: "1:1099101319432:web:d29138c350b594daadbcbd",
  measurementId: "G-KK5RW69NK6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);