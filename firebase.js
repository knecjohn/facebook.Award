<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAthQbGd6MG40bzytcRi8sveLYb4jT8xME",
  authDomain: "knec-48ac1.firebaseapp.com",
  projectId: "knec-48ac1",
  storageBucket: "knec-48ac1.appspot.com",
  messagingSenderId: "884023224058",
  appId: "1:884023224058:web:2c93e9ac4cb129f0b1cb43"
};

const app = initializeApp(firebaseConfig);

// Make Firebase instances global
window.auth = getAuth(app);
window.db = getFirestore(app);
window.storage = getStorage(app);
</script>