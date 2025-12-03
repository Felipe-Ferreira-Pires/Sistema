import { auth, db } from "./firebase.js";
import{
    onAuthStateChanged,
    signOut
}from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

import {
    doc,
    getDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";


const logoutBtn = document.getElementById ("logoutBtn")
const nomeUsuario = document.getElementById ("nomeUsuario")
const papelUsuario = document.getElementById ("papelUsuario")
const linkAdmin = document.getElementById ("linkAdmin")

onAuthStateChanged(auth,async(user) =>{

    if (!user) {
        window.location.href = "login.html"
    }

    try {
        const userDoc = await getDoc(doc(db, "Users", user.uid))

        // IMPLEMENTADO: expulsar quem não existe no Firestore
        if (!userDoc.exists()) {
            alert("Você não está registrado no sistema.");
            window.location.href = "login.html";
            return;
        }

        const data = userDoc.data();

        const nome = user.displayName || data.nome || "Usuário"
        const role = data.role || "user"

        // IMPLEMENTADO: expulsar quem não é admin (se quiser)
        // if (role !== "admin") {
        //     alert("Acesso restrito. Apenas administradores podem entrar.");
        //     window.location.href = "login.html";
        //     return;
        // }

        if (nomeUsuario)  nomeUsuario.textContent = nome;
        if (papelUsuario) papelUsuario.textContent = `Papel: ${role}`;

        if (role === "admin"&&linkAdmin) {
            linkAdmin.classList.remove("d-none");
        }
    } catch(err) {

        console.log ("erro ao buscar dados do usuario",err)

    }
    

    if(logoutBtn){
        logoutBtn.addEventListener("click",async ()=>{
            try {
                await signOut (auth) 
                window.location.href = "login.html"
            } catch (err){
                console.log ("Erro ao sair:"+err.message)
            }
        })
    }
})
