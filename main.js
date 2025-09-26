function CalcularAmor() {
    let nome1 = document.getElementById("nome1").Value.trim();
    let nome2 = document.getElementById("nome2").Value.trim();
    let resultado = document.getElementById("resultado");


    if(nome1 === "" || nome2 === ""){
        resultado.innerHTML = "digite os dois nomes"
        return
    }

    let somaNome = 0;
    let combinarNome = nome1.toLowerCase() + nome2.toLowerCase();

    for(let i = 0; 1 <nome1.length; i++){
        somaNome += nome1.charCodeAt(i);
    }

    for(let i = 0; 1 <nome2.length; i++){
        somaNome += nome2.charCodeAt(i);
    }

    let porcentagem = somaNome % 10;

    resultado.innerHTML = '${nome1} ❤️ ${nome2} = ${porcentagem} % de compatibilidade'

}