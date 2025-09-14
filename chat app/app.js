import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { collection, addDoc, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Signup
window.signup = async function() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await createUserWithEmailAndPassword(auth, email, password);
  alert("Signup successful!");
}

// Login
window.login = async function() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await signInWithEmailAndPassword(auth, email, password);
  alert("Login successful!");
}

// Send Message
window.sendMessage = async function() {
  const msg = document.getElementById("message").value;
  await addDoc(collection(db, "messages"), {
    text: msg,
    createdAt: serverTimestamp()
  });
  document.getElementById("message").value = "";
}

// Listen for Messages
const messagesList = document.getElementById("messages");
onSnapshot(collection(db, "messages"), (snapshot) => {
  messagesList.innerHTML = "";
  snapshot.forEach(doc => {
    const li = document.createElement("li");
    li.textContent = doc.data().text;
    messagesList.appendChild(li);
  });
});
