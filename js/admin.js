import { auth, db } from "./firebase.js"; //firebase ta bugado
import{
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js"

import {
    collection,
    doc,
    getDocs,
    updateDoc,
    deleteDoc,
    onSnapshot // IMPLEMENTADO: adicionado apenas para ouvir a mudança
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// IMPLEMENTADO: bloqueio contra reload infinito
let lastRefreshValue = null;

onSnapshot(doc(db, "config", "globalRefresh"), (snap) => {
    const data = snap.data();
    if (!data) return;

    // primeira leitura → não recarrega
    if (lastRefreshValue === null) {
        lastRefreshValue = data.refresh;
        return;
    }

    // só recarrega se o valor REALMENTE mudar
    if (data.refresh !== lastRefreshValue) {
        lastRefreshValue = data.refresh;
        location.reload();
    }
});



const listaUsuarios = document.getElementById ("listaUsuarios");



async function renderUsuarios() {
    listaUsuarios.innerHTML = "Carregando..."
    try {
        const snapshot = await getDocs (collection(db,"Users"))
        if (snapshot.empty) {
            listaUsuarios.innerHTML = "<p> Nenhum User encontrado.</p>"
            return
        }

        const rows = [];
        snapshot.forEach(docSnap =>{
            const u = docSnap.data()
            const id = docSnap.id;
            rows.push({id, ...u})

        })

        listaUsuarios.innerHTML = rows.map(u=>`
            <div class="card mb-2">
                <div class="card-body d-flex justify-content-between align-items-center">
                    <div>

                    <b>${u.nome || "_"} </b> <br>
                    <small>${u.email} </small> <br>
                    <small>Papel: <span id="role=${u.id}">${u.role || 'user'} </span></small>


                    </div>
                </div>

                <div>
                <button class= "btn btn-sm btn-outline-primary me-1" data-action="toggleRole"  data-id="${u.id}"> 
                ${u.role === "admin" ? "Remover Admin": "Tornar Admin"}
                </button>

                <button class ="btn btn-sm btn-danger" data-action="delete" data-id="${u.id}"> Remover </button>
                </div>
                </div>
            </div>
            `).join("")


            listaUsuarios.querySelectorAll("button").forEach(btn => {
                btn.addEventListener ("click", async (e) => {
                    const action = btn.getAttribute("data-action")
                    const uid = btn.getAttribute("data-id")
                    if (action=="toggleRole")
                        await toggleRole(uid)
                    else if (action === "delete") {
                        if (confirm("Tem certeza que deseja excluir este usuário?")) {
                            await deleteDoc(doc(db,"Users",uid))
                            alert ("Usuario removido com sucesso")

                            // IMPLEMENTADO: dispara F5 global
                            await updateDoc(doc(db, "config", "globalRefresh"), {
                                refresh: Date.now()
                            });

                            renderUsuarios()
                        }
                    }
                })
            })

    } catch (err) {
        console.error (err)
        listaUsuarios.innerHTML = "<p> Erro ao carregar usuários.. </p>"
    }
    
}

async function toggleRole(uid) {
    try {
        const userRef = doc(db, "Users", uid)
        const snap = await getDocs(collection(db,"Users"))
        const roleU = document.getElementById (`role-${uid}`);
        const userDoc = await(await import("https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js")).getDoc(userRef)
        const data = userDoc.exists () ? userDoc.data():null
        const newRole = (data && data.role === "admin") ? "user" : "admin";
        await updateDoc (userRef, {role: newRole})

        // IMPLEMENTADO: dispara F5 global
        await updateDoc(doc(db, "config", "globalRefresh"), {
            refresh: Date.now()
        });

        if (roleU) roleU.textContent = newRole; 
        alert ("Cargo atualizado para "+newRole)
        renderUsuarios()
    } catch (err) {
        console.error(err) 
        alert ("erro ao atualizar o papel:" +err.message)
    }
}

onAuthStateChanged (auth, async (user)=> {
    if (!user) {
        window.location.href = "login.html";
        return
    }

    try {

        const userDoc = await(await import("https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js")).getDoc(doc(db,"Users", user.uid))
        const data = userDoc.exists () ? userDoc.data():null

        if (!data || data.role !=="admin") {
            alert ("Acesso negado: você precisa ser admin. ")
            window.location.href = "dashboard.html";
            return
        }

        renderUsuarios ()
    } catch (err) {
        console.error(err) 
        //alert("Erros ao verificar informações")
        //window.location.href = "dashboard.html"
    }
})
