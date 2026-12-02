const inputNota1 = document.getElementById("nota1");
const inputNota2 = document.getElementById("nota2");
const inputNota3 = document.getElementById("nota3");
const botao = document.getElementById("calcular");
const elementoResultado = document.getElementById("resultado");

botao.addEventListener("click", function () {
    
    const n1 = Number(inputNota1.value);
    const n2 = Number(inputNota2.value);
    const n3 = Number(inputNota3.value);

    if (n1 > 10 || n2 > 10 || n3 > 10) {
        elementoResultado.textContent = "A nota máxima precisa ser 10";
    } else {
        const media = (n1 + n2 + n3) / 3;
        elementoResultado.textContent = `A média é: ${media.toFixed(1)}`;
    }
});
