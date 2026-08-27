function cadastrar() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("emailCadastro").value;
    let senha = document.getElementById("senhaCadastro").value;

    if (nome == "" || email == "" || senha == "") {

        alert("Preencha todos os campos.");

        return;
    }

    localStorage.setItem("nome", nome);
    localStorage.setItem("email", email);
    localStorage.setItem("senha", senha);

    alert("Cadastro realizado com sucesso!");

    document.getElementById("nome").value = "";
    document.getElementById("emailCadastro").value = "";
    document.getElementById("senhaCadastro").value = "";
}


function login() {

    let email = document.getElementById("emailLogin").value;
    let senha = document.getElementById("senhaLogin").value;

    let emailSalvo = localStorage.getItem("email");
    let senhaSalva = localStorage.getItem("senha");

    if (email == emailSalvo && senha == senhaSalva) {

        localStorage.setItem("logado", "sim");

        alert("Login realizado com sucesso!");

        window.location.href = "index.html";

    } else {

        alert("E-mail ou senha incorretos.");

    }
}

logado = "sim"
localStorage.clear()

function sair() {

    localStorage.removeItem("logado");

    window.location.href = "login.html";
}

localStorage.setItem("logado", "sim");

if (email == emailSalvo && senha == senhaSalva) {

    localStorage.setItem("logado", "sim");

    alert("Login realizado com sucesso!");

    window.location.href = "index.html";
}