import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

export async function login(email, senha){

const user = await signInWithEmailAndPassword(auth, email, senha);

const role = localStorage.getItem("role");

if(role === "vendedor"){
window.location = "admin.html";
}else{
window.location = "index.html";
}

}