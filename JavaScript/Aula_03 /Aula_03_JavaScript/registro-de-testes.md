# Registro de Testes — Calculadora de Média

| Caso | Entrada (Nome / Notas) | Resultado Esperado | Resultado Obtido | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1. Campos vazios** | Nome: `""` / Notas: `8, 7, 9` | `Preencha todos os campos.` | `Preencha todos os campos.` | Passou |
| **2. Nota fora do intervalo** | Nome: `Mariana` / Notas: `-1, 8, 11` | `Use notas entre 0 e 10.` | `Use notas entre 0 e 10.` | Passou |
| **3. Média exatamente 5** | Nome: `Carlos` / Notas: `5, 5, 5` | `Carlos: média 5.0. Situação: Recuperação.` | `Carlos: média 5.0. Situação: Recuperação.` | Passou |
| **4. Média exatamente 7** | Nome: `Ana` / Notas: `7, 7, 7` | `Ana: média 7.0. Situação: Aprovado.` | `Ana: média 7.0. Situação: Aprovado.` | Passou |
| **5. Média abaixo de 5** | Nome: `João` / Notas: `4, 3, 5` | `João: média 4.0. Situação: Reprovado.` | `João: média 4.0. Situação: Reprovado.` | Passou |