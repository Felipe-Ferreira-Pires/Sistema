# 📌 Sistema Firebase – Login, Cadastro, Dashboard e Painel Admin

Este projeto é um sistema completo utilizando **Firebase Authentication + Firestore**, com:

✔ Cadastro de Usuários  
✔ Login  
✔ Dashboard personalizado  
✔ Sistema de papéis (*role*: `"user"` e `"admin"`)  
✔ Painel Admin com gestão completa  
✔ Expulsão automática de usuários não registrados  
✔ Sistema de **F5 global** para atualizar todos os painéis em tempo real  
✔ Logout  
✔ Interface feita com **Bootstrap 5**  

---

## 📁 Estrutura do Projeto

```
/
├── index.html          → Página inicial
├── login.html          → Tela de login
├── cadastro.html       → Tela de cadastro
├── dashboard.html      → Painel do usuário autenticado
├── admin.html          → Painel administrativo (somente admins)
└── js/
    ├── firebase.js     → Configuração do Firebase
    ├── auth.js         → Cadastro, login e validações
    ├── admin.js        → Gerenciamento de usuários + F5 global
    └── dashboard.js    → Informações do usuário logado + logout
```

---

# 🔥 Tecnologias Utilizadas

- **Firebase Authentication**
- **Firebase Firestore**
- **Bootstrap 5**
- **JavaScript ES Modules**
- **HTML5**

---

# 🧠 Funcionamento do Sistema

## 🟢 firebase.js
Arquivo onde fica toda a configuração do Firebase:

```js
const firebaseConfig = {
  apiKey: "SUA_API",
  authDomain: "SEU_DOMÍNIO",
  projectId: "SEU_PROJETO",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

Exporta:

- app  
- auth  
- db  

---

## 🟣 Cadastro (auth.js)

Fluxo:

1. Cria conta com **createUserWithEmailAndPassword**
2. Atualiza nome com **updateProfile**
3. Cria documento no Firestore:

```js
await setDoc(doc(db, "Users", uid), {
    nome,
    email,
    role: "user",
    createAt: new Date()
});
```

4. Redireciona para dashboard.

---

## 🔵 Login (auth.js)

- Login com **signInWithEmailAndPassword**
- Redirecionamento automático  
- Impede ir para tela de login quando já está logado  

---

## 🟠 Dashboard (dashboard.js)

Responsável por:

✔ Exibir o nome do usuário  
✔ Exibir o papel (role)  
✔ Mostrar o botão do admin somente para `"admin"`  
✔ Logout  
✔ Expulsar automaticamente se não existir no Firestore  

---

## 🔴 Painel Admin (admin.js)

Funções:

- Listar usuários  
- Tornar Admin / Remover Admin  
- Remover usuário  
- Atualizar Firestore em tempo real  

### Sistema de F5 Global

Sempre que um admin altera algo:

```js
await updateDoc(doc(db, "config", "globalRefresh"), {
    refresh: Date.now()
});
```

Em todos os navegadores:

```js
onSnapshot(doc(db, "config", "globalRefresh"), () => location.reload());
```

🔄 **Todos os usuários atualizam automaticamente.**

### Segurança:

- Apenas admins acessam admin.html  
- Não-admins são expulsos e voltam ao dashboard  
- Usuários removidos são expulsos automaticamente  

---

# 🛠 Como Rodar no Seu PC

1️⃣ Clone o repositório:

```
git clone https://github.com/Felipe-Ferreira-Pires/Sistema.git
```

2️⃣ Abra o projeto no navegador  
(Não precisa servidor local)

3️⃣ Configure o Firebase em **firebase.js**

---

# 📚 Estrutura Necessária no Firestore

Coleções:

```
Users/UID
config/globalRefresh
```

### globalRefresh deve conter:

```json
{
  "refresh": 0
}
```

### Exemplo de documento de usuário:

```json
{
  "nome": "Fulano",
  "email": "exemplo@gmail.com",
  "role": "user",
  "createAt": "2025-01-01T00:00:00"
}
```

---

# 🛡 Segurança do Sistema

- Usuários não logados → redirecionados  
- Usuários sem documento no Firestore → expulsos  
- Somente admins acessam o painel admin  
- Alterações disparam atualização global  
- Firebase gerencia sessões com onAuthStateChanged  

---

# 👤 Autor

**Felipe Ferreira Pires**

Só pedir!
