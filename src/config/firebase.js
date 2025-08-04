// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
import { getAnalytics } from "firebase/analytics"

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyA0YMcgq-RYRUL_gb0ia1fBMw5XjUczq6A",
    authDomain: "spotnave.firebaseapp.com",
    projectId: "spotnave",
    storageBucket: "spotnave.firebasestorage.app",
    messagingSenderId: "869071247901",
    appId: "1:869071247901:web:e4fda189cf9944104944f4",
    measurementId: "G-CWRYGZ5RPG",
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase services
export const db = getFirestore(app)
export const auth = getAuth(app)
export const analytics = getAnalytics(app)

export default app
