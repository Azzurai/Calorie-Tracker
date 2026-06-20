import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCQByG3SHo8LpZu3rxD_t_uzBemc7fIG-M",
  authDomain: "my-self-discovery-companion.firebaseapp.com",
  projectId: "my-self-discovery-companion",
  storageBucket: "my-self-discovery-companion.firebasestorage.app",
  messagingSenderId: "449585199337",
  appId: "1:449585199337:web:2ad9e393e443849de1d878",
  measurementId: "G-92P9YLZGXE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
