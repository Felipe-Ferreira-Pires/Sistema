import { auth, db } from "./firebase.js"; //firebase ta bugado
import{
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js"


import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// -- CADASTRO -- //

const cadastroForm = document.getElementById("cadastro-form");

if (cadastroForm) {
 cadastroForm.addEventListener("submit", async (e)=>{
    e.preventDefault()
    const nome = document.getElementById("nome").value.trim()
    const email = document.getElementById("email").value.trim()
    const senha = document.getElementById("senha").value.trim()

    try{
        //alert("enviando")
        const cred= await createUserWithEmailAndPassword(auth,email,senha)
        //alert("usuario criado com UID: ", cred.user.uid)
        console.log("usuario criado com UID: ", cred.user.uid)

        await updateProfile (cred.user, {display:nome})
        console.log ("Perfil Atualizado", )
       // alert ("Perfil Atualizado")

        // FIRE-STORE
        
       // alert("tentando criar documento no firestore")
        await setDoc(doc(db,"Users",cred.user.uid), {
            nome,
            email,
            role: "user",
            createAt: new Date()

        })

        window.location.href = "dashboard.html"

        //alert ("Documento criado no firestore")
    } catch (err){
        console.error("erro no cadastro", err)
        //alert("erro no cadastro"+ err.mensage)

    }
 })
}

const loginForm = document.getElementById ("loginForm")

if (loginForm) {
    loginForm.addEventListener ("submit", async (e) => {
        e.preventDefault()
        const email = document.getElementById ("email").value.trim()
        const senha = document.getElementById ("senha").value.trim()


        try {
            await signInWithEmailAndPassword(auth,email,senha);

            alert ("Login Realizado com sucesso")

            window.location.href = "dashboard.html"
        } catch {
            console.error (err);
            alert("erro no Login: " + err.message)
        }

    })

}

onAuthStateChanged(auth,user => {
    if (user && (window.location.pathname.endsWith(login.html))){
        window.location.href = "dashboard.html"
    }
})