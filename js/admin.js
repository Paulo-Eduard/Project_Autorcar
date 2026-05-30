let carros = getCarros();

function adicionar(){

carros.push({
id: Date.now(),
nome: document.getElementById("nome").value,
preco: Number(document.getElementById("preco").value),
imagem: document.getElementById("img").value
});

salvarCarros(carros);

render();

}

function remover(id){

carros = carros.filter(c => c.id !== id);

salvarCarros(carros);

render();

}