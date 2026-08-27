let mouse = 30;
let teclado = 90;
let monitor = 350;

let carrinho = [];

function adicionarProduto(produto) {

    let quantidade;
    let nome;
    let preco;

    if (produto == 1) {
        nome = "Mouse Gamer";
        preco = mouse;
        quantidade = Number(document.getElementById("qtdMouse").value);
    }

    if (produto == 2) {
        nome = "Teclado Gamer";
        preco = teclado;
        quantidade = Number(document.getElementById("qtdTeclado").value);
    }

    if (produto == 3) {
        nome = "Monitor Gamer";
        preco = monitor;
        quantidade = Number(document.getElementById("qtdMonitor").value);
    }

    if (quantidade <= 0) {
        alert("Digite uma quantidade válida.");
        return;
    }

    carrinho.push({
        nome: nome,
        preco: preco,
        quantidade: quantidade
    });

    mostrarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

function mostrarCarrinho() {

    let resultado = document.getElementById("resultado");
    let texto = "";
    let total = 0;

    if (carrinho.length == 0) {
        resultado.innerHTML = "<p>Seu carrinho está vazio.</p>";
        return;
    }

    for (let i = 0; i < carrinho.length; i++) {

        let subtotal = carrinho[i].preco * carrinho[i].quantidade;

        total = total + subtotal;

        texto += "<p>" +
            carrinho[i].nome + " - " +
            carrinho[i].quantidade + " unidade(s) - R$ " +
            subtotal.toFixed(2) +
            "</p>";
    }

    let desconto = 0;

    if (total > 120) {
        desconto = total * 0.10;
        total = total - desconto;
    }

    texto += "<hr>";
    texto += "<p>Desconto: R$ " + desconto.toFixed(2) + "</p>";
    texto += "<h3>Total: R$ " + total.toFixed(2) + "</h3>";

    resultado.innerHTML = texto;
}

function finalizarCompra() {

    if (localStorage.getItem("logado") !== "sim") {

        alert("Você precisa fazer login para finalizar a compra.");

        window.location.href = "login.html";

        return;
    }


    if (carrinho.length == 0) {

        alert("Seu carrinho está vazio.");

        return;
    }


    // Garante que o carrinho está salvo
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );


    window.location.href = "checkout.html";
}