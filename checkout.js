
if (localStorage.getItem("logado") !== "sim") {

    alert("Você precisa fazer login para acessar o checkout.");

    window.location.href = "login.html";

}

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function mostrarCheckout() {

    let lista = document.getElementById("listaCheckout");

    let subtotal = 0;

    let texto = "";


    // Verifica se o carrinho está vazio

    if (carrinho.length == 0) {

        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";

        document.getElementById("subtotal").innerText = "R$ 0,00";

        document.getElementById("desconto").innerText = "R$ 0,00";

        document.getElementById("total").innerText = "R$ 0,00";

        return;

    }

    for (let i = 0; i < carrinho.length; i++) {

        let produto = carrinho[i];

        let valorProduto =
            produto.preco * produto.quantidade;


        subtotal = subtotal + valorProduto;


        texto +=
            "<div class='item-checkout'>" +

                "<div class='item-info'>" +

                    "<strong>" +
                        produto.nome +
                    "</strong>" +

                    "<span>" +
                        produto.quantidade +
                        " unidade(s) × R$ " +
                        produto.preco.toFixed(2) +
                    "</span>" +

                "</div>" +

                "<div class='item-preco'>" +

                    "R$ " +
                    valorProduto.toFixed(2) +

                "</div>" +

            "</div>";

    }

    let desconto = 0;


    if (subtotal > 120) {

        desconto = subtotal * 0.10;

    }


    let total = subtotal - desconto;

    lista.innerHTML = texto;


    document.getElementById("subtotal").innerText =
        "R$ " + subtotal.toFixed(2);


    document.getElementById("desconto").innerText =
        "R$ " + desconto.toFixed(2);


    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);

}

function finalizarPedido() {

    let nome =
        document.getElementById("nome").value;


    let cpf =
        document.getElementById("cpf").value;


    let endereco =
        document.getElementById("endereco").value;


    let cidade =
        document.getElementById("cidade").value;


    let cep =
        document.getElementById("cep").value;


    let pagamento =
        document.querySelector(
            'input[name="pagamento"]:checked'
        );

    if (nome == "") {

        alert("Digite seu nome.");

        return;

    }

    if (cpf == "") {

        alert("Digite seu CPF.");

        return;

    }

    if (endereco == "") {

        alert("Digite seu endereço.");

        return;

    }

    if (cidade == "") {

        alert("Digite sua cidade.");

        return;

    }

    if (cep == "") {

        alert("Digite seu CEP.");

        return;

    }

    if (pagamento == null) {

        alert("Escolha uma forma de pagamento.");

        return;

    }

    if (carrinho.length == 0) {

        alert("Seu carrinho está vazio.");

        window.location.href = "index.html";

        return;

    }

    alert(
        "Pedido realizado com sucesso!\n\n" +
        "Obrigado pela compra, " +
        nome +
        "!"
    );

    localStorage.removeItem("carrinho");

    window.location.href = "index.html";

}


mostrarCheckout();