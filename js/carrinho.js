const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let total = 0;

const div = document.getElementById("lista");

carrinho.forEach(c => {

total += c.preco;

div.innerHTML += `
<p>${c.nome} - R$ ${c.preco}</p>
`;

});

document.getElementById("total").innerText =
"Total: R$ " + total.toLocaleString("pt-BR");

function finalizar(){
alert("Compra finalizada!");
localStorage.removeItem("carrinho");
location.reload();
}