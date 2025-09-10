// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK9tvc3d0IzNmbJftYeI9TRyE1rjLZyNo",
  authDomain: "rezervisiba-fc373.firebaseapp.com",
  projectId: "rezervisiba-fc373",
  storageBucket: "rezervisiba-fc373.appspot.com",
  messagingSenderId: "232604456506",
  appId: "1:232604456506:web:1775f5efd7450a31fe4703"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export {db}

export default app