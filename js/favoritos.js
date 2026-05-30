const favoritos =
JSON.parse(
localStorage.getItem(
"favoritos"
)
) || [];

const div =
document.getElementById(
"favoritos"
);

favoritos.forEach(carro=>{

div.innerHTML += `

<div class="card">

<h2>${carro.nome}</h2>

<p>${carro.preco}</p>

</div>

`;

});