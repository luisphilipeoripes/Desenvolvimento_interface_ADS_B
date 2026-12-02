const campo = document.getElementById("idade");
const saida = document.getElementById("resultado");

document.getElementById("verificar").addEventListener("click", () => {
   
    const texto = campo.value.trim();

    if (texto === "") {
        saida.textContent = "Informe a idade.";
        return;
    }

    const idade = Number(texto);

    if (!Number.isInteger(idade) || idade < 0 || idade > 120) {
        saida.textContent = "Idade inválida.";
        return;
    }

    if (idade >= 18) {
        saida.textContent = "Maior de idade";
    } else {
        saida.textContent = "Menor de idade";
    }
});