function login(){

    const email =
    document.getElementById("email").value;

    const senha =
    document.getElementById("senha").value;

    if(email && senha){

        alert("Login realizado");

        window.location =
        "index.html";

    }

}