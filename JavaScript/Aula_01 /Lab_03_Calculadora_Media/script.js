const btnCalcular = document.getElementById('calcular');
const divResultado = document.getElementById('resultado');

btnCalcular.addEventListener('click', () => {
    const val1 = document.getElementById('nota1').value.trim();
    const val2 = document.getElementById('nota2').value.trim();
    const val3 = document.getElementById('nota3').value.trim();

    // 1. Rejeição de campos vazios
    if (val1 === '' || val2 === '' || val3 === '') {
        divResultado.textContent = "Erro: preencha todas as notas.";
        divResultado.className = "erro";
        return;
    }

    const n1 = Number(val1);
    const n2 = Number(val2);
    const n3 = Number(val3);

    // 2. Validação de intervalo (somente entre 0 e 10) e valores numéricos válidos
    if (
        isNaN(n1) || isNaN(n2) || isNaN(n3) ||
        n1 < 0 || n1 > 10 ||
        n2 < 0 || n2 > 10 ||
        n3 < 0 || n3 > 10
    ) {
        divResultado.textContent = "Erro: as notas devem estar entre 0 e 10.";
        divResultado.className = "erro";
        return;
    }

    // 3. Cálculo da média aritmética
    const media = (n1 + n2 + n3) / 3;

    // Formata para exibir inteiro se for exato (ex: 8) ou até 2 casas decimais se quebrado (ex: 8.33)
    const mediaFormatada = Number.isInteger(media) ? media : media.toFixed(2);

    divResultado.textContent = `Média ${mediaFormatada}`;
    divResultado.className = "sucesso";
});