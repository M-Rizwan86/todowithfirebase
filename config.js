// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import { getFirestore,getDocs,addDoc,collection, setDoc, doc,deleteDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBwTEAMPdYPVNqb2Y8qMxYtlspgqVJt8P8",
    authDomain: "loginsignup-88249.firebaseapp.com",
    projectId: "loginsignup-88249",
    storageBucket: "loginsignup-88249.firebasestorage.app",
    messagingSenderId: "170707397317",
    appId: "1:170707397317:web:13fc12e5053e1973965eac",
    measurementId: "G-HXPGJF7CBJ"
};
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service


// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export{

db,
addDoc,
collection,
setDoc,
doc,
deleteDoc,
getDocs
}
