const carros = getCarros();

function render(){

const lista = document.getElementById("lista");

lista.innerHTML = "";

carros.forEach(c=>{

lista.innerHTML += `
<div class="card">

<img src="${c.imagem}">

<h3>${c.nome}</h3>

<p>R$ ${c.preco.toLocaleString("pt-BR")}</p>

<a href="carro.html?id=${c.id}">
Ver
</a>

</div>
`;

});

}

render();