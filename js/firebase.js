import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";


// === Cole sua configuração do Firebase aqui ===
const firebaseConfig = {
  apiKey: "AIzaSyDqLJ2Dcsd66aQEvEO68iHvRDYwx3LX6T8",
  authDomain: "sistema-4b737.firebaseapp.com",
  projectId: "sistema-4b737",
  storageBucket: "sistema-4b737.firebasestorage.app",
  messagingSenderId: "365088847813",
  appId: "1:365088847813:web:88a1951c8ebc7316933dac"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { app, auth, db };
