import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAVj49WSp3NXVwqyzIpaO7ov0319G7fcCQ",
    authDomain: "online-examination-syste-fbe55.firebaseapp.com",
    projectId: "online-examination-syste-fbe55",
    storageBucket: "online-examination-syste-fbe55.firebasestorage.app",
    messagingSenderId: "764394851216",
    appId: "1:764394851216:web:04c3379d7d55a3943cc115",
    measurementId: "G-W0BZSZ9ZM1"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };