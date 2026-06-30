// comando script para fazer o button "Adicionar ao Carrinho" ser funcional
let carrinho =
JSON.parse(localStorage.getItem("carrinho")) || [];
// Declarando a variável
let total = carrinho.reduce(
    (soma, item) => soma + item.price,
    0
);
// Criação da função para pegar as infromações dos itens
function adicionarCarrinho(title_item, price){

    carrinho.push({
        title_item,
        price
    });

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarCarrinho();
}
// Função para listar os itens do carrinho
function atualizarCarrinho(){

    const lista =
    document.getElementById("lista-carrinho");

    const totalTexto =
    document.getElementById("total");

    if(!lista || !totalTexto){
        return;
    }

    lista.innerHTML = "";

    total = 0;

    carrinho.forEach(item => {

        total += item.price;

        const li =
        document.createElement("li");

        li.textContent =
        `${item.title_item} - R$ ${item.price.toFixed(2)}`;

        lista.appendChild(li);
    });

    totalTexto.textContent =
    `Total: R$ ${total.toFixed(2)}`;
}

window.onload = function(){
    atualizarCarrinho();
};

// final


// Verificação de cadastro

const formCliente =
document.getElementById("cadastro-cliente");

if(formCliente){
    formCliente.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Cadastro realizado com sucesso!");
    });
}

const formFornecedor =
document.getElementById("cadastro-fornecedor");

if(formCliente){
    formCliente.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Cadastro realizado com sucesso!");
    });
}