const form = document.getElementById("form");
form.addEventListener("submit", function(e){
    e.preventDefault();

    const campoA = Number(document.getElementById("campoA").value);
    const campoB = Number(document.getElementById("campoB").value);

    const mensagem = document.getElementById("mensagem")

    if (campoB > campoA) {
        mensagem.textContent = "O formulário é valido!!! Parabéns"
    } else {
        mensagem.textContent = "O formulário é inválido!! Péssima escolha"
    }
})