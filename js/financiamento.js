function simular(){

    const preco = 650000;
    
    const entrada =
    Number(
    document.getElementById("entrada").value
    );
    
    const parcelas =
    Number(
    document.getElementById("parcelas").value
    );
    
    const saldo =
    preco - entrada;
    
    const juros = 0.015;
    
    const total =
    saldo *
    Math.pow(
    1 + juros,
    parcelas
    );
    
    const mensal =
    total / parcelas;
    
    document.getElementById(
    "resultado"
    ).innerHTML =
    
    `Parcela aproximada:
    R$ ${mensal.toFixed(2)}`;
    
    }