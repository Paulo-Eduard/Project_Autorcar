const carros = JSON.parse(localStorage.getItem("carros")) || [];

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const carro = carros.find(c => c.id === id);

if(!carro){
document.getElementById("carroInfo").innerHTML =
"<h2>Carro não encontrado</h2>";
}else{

document.getElementById("carroInfo").innerHTML = `
<h1>${carro.nome}</h1>
<h2>R$ ${carro.preco.toLocaleString("pt-BR")}</h2>
<img src="${carro.imagem}" width="300">
`;
}