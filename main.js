function mostrarCuriosidade() {

    let curiosidades = [
        "Patrick Jane nunca foi um médium de verdade.",
        "Seu maior inimigo é Red John.",
        "Ele possui uma memória extraordinária.",
        "Sua principal habilidade é observar pequenos detalhes.",
        "Ele resolve casos usando psicologia e linguagem corporal."
    ];

    let numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("curiosidade").textContent = curiosidades[numero];
}