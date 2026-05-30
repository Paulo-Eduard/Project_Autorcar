if(!localStorage.getItem("carros")){

    const carros = [
    {
    id: 1,
    nome: "BMW M4",
    preco: 650000,
    imagem: "assets/bmw.jpg"
    },
    {
    id: 2,
    nome: "Audi RS6",
    preco: 890000,
    imagem: "assets/audi.jpg"
    },
    {
    id: 3,
    nome: "Porsche 911",
    preco: 1100000,
    imagem: "assets/porsche.jpg"
    }
    ];
    
    localStorage.setItem("carros", JSON.stringify(carros));
    
    }
    
    // FUNÇÃO GLOBAL PRA USAR EM QUALQUER ARQUIVO
    function getCarros(){
    return JSON.parse(localStorage.getItem("carros")) || [];
    }
    
    function salvarCarros(lista){
    localStorage.setItem("carros", JSON.stringify(lista));
    }