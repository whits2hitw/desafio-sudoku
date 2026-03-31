# Desafio Técnico - Sudoku Solver com Backtracking

## Contexto

Neste desafio, você deve implementar um resolvedor de Sudoku 9x9 usando backtracking.
O objetivo principal é avaliar sua capacidade de raciocínio lógico, decomposição de problema e cuidado com casos de borda.

## Objetivo

Dado um tabuleiro parcialmente preenchido, sua aplicação deve:

1. Validar se a entrada é estruturalmente válida.
2. Tentar resolver o Sudoku.
3. Retornar o tabuleiro resolvido quando houver solução.
4. Retornar erro claro quando a entrada for inválida ou não houver solução.

## Regras do Sudoku

Um tabuleiro válido deve respeitar:

1. Cada linha contém números de 1 a 9 sem repetição.
2. Cada coluna contém números de 1 a 9 sem repetição.
3. Cada bloco 3x3 contém números de 1 a 9 sem repetição.

## Requisitos obrigatórios

1. Implementar a função de validação de jogada (exemplo: `isValid(board, row, col, num)`).
2. Implementar o algoritmo de resolução com backtracking (exemplo: `solveSudoku(board)`).
3. Validar entrada antes de resolver.
4. Tratar erros de forma explícita e legível.
5. Adicionar testes automatizados cobrindo cenários principais.

## Formato de input

Você pode escolher uma destas formas (deixe isso documentado no projeto):

1. CLI lendo JSON via arquivo.
2. Função exportada que recebe matriz 9x9.

Formato esperado da matriz:

- Matriz 9x9 de inteiros.
- `0` representa célula vazia.
- Valores permitidos: de `0` a `9`.

Exemplo de input (JSON):

```json
[
  [5,3,0,0,7,0,0,0,0],
  [6,0,0,1,9,5,0,0,0],
  [0,9,8,0,0,0,0,6,0],
  [8,0,0,0,6,0,0,0,3],
  [4,0,0,8,0,3,0,0,1],
  [7,0,0,0,2,0,0,0,6],
  [0,6,0,0,0,0,2,8,0],
  [0,0,0,4,1,9,0,0,5],
  [0,0,0,0,8,0,0,7,9]
]
```

## Formato de output

### Caso com solução

Retornar:

- `solved: true`
- `board`: matriz resolvida

Exemplo:

```json
{
  "solved": true,
  "board": [
    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],
    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],
    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
  ]
}
```

### Caso sem solução

Retornar:

```json
{
  "solved": false,
  "error": "Sudoku sem solução"
}
```

### Caso de entrada inválida

Retornar:

```json
{
  "solved": false,
  "error": "Entrada inválida: tabuleiro deve ser 9x9 com valores entre 0 e 9"
}
```

## Critérios de aceitação

1. O algoritmo resolve corretamente o caso base fornecido no enunciado.
2. O algoritmo não viola regras do Sudoku durante o processo.
3. Entradas inválidas são rejeitadas com mensagem de erro clara.
4. Casos sem solução retornam resposta adequada (sem travar).
5. Código está organizado em funções pequenas e legíveis.
6. Há testes automatizados cobrindo no mínimo:
   - tabuleiro válido e resolvível;
   - tabuleiro inválido;
   - tabuleiro sem solução;
   - tabuleiro já resolvido.

## Bônus

1. Detectar múltiplas soluções e informar no output.
2. Implementar heurística MRV (escolher célula com menos candidatos) para melhorar performance.
3. Expor modo verboso para mostrar passos de decisão/backtracking.
4. Medir e exibir métricas de execução:
   - número de tentativas;
   - número de retrocessos;
   - tempo total.
5. Criar uma interface simples (web ou terminal formatado) para visualizar tabuleiro antes/depois.

## Restrições

1. Não usar bibliotecas prontas que já resolvem Sudoku.
2. A solução principal deve ser sua implementação de backtracking.

## Entrega esperada

1. Repositório com código-fonte.
2. README com instruções para rodar.
3. Instruções para executar testes.
4. Breve seção "Decisões técnicas" explicando:
   - estratégia usada;
   - complexidade aproximada;
   - principais trade-offs.

## O que será avaliado

1. Lógica e corretude da solução.
2. Capacidade de tratar casos de borda.
3. Clareza de código e comunicação técnica.
4. Qualidade dos testes.
5. Qualidade da documentação de execução.

## Template inicial (já preparado)

Este desafio já conta com um template para acelerar o início e deixar o foco na lógica:

1. Estrutura TypeScript pronta.
2. Interface web para jogar manualmente.
3. Validação estrutural do tabuleiro (9x9, valores de 0 a 9).
4. Validação de conflitos iniciais (linhas, colunas e blocos).
5. CLI para leitura de arquivo JSON.
6. Testes iniciais com Vitest.

### Estrutura

- `src/main.ts`: entrada da interface web.
- `src/index.ts`: entrada da aplicação (CLI).
- `src/board.ts`: validações de entrada e conflitos.
- `src/solver.ts`: local onde a lógica de backtracking deve ser implementada.
- `src/puzzles.ts`: puzzle inicial carregado na interface.
- `tests/board.test.ts`: testes já implementados para validações.
- `tests/solver.test.ts`: testes TODO para serem implementados junto com o solver.
- `examples/puzzle.json`: input de exemplo.

### Como rodar

1. Instalar dependências:

```bash
npm install
```

2. Subir a interface web:

```bash
npm run dev
```

3. Rodar testes:

```bash
npm test
```

4. Executar a versão CLI:

```bash
npm run cli:dev
```

### O que falta implementar (parte do desafio)

No arquivo `src/solver.ts`:

1. `isValidMove(board, row, col, num)`
2. `solveSudoku(board)` com backtracking recursivo

Na interface web:

1. O tabuleiro já pode ser resolvido manualmente.
2. O botão `Resolver com algoritmo` já existe, mas depende da implementação do solver.

Sugestão de ordem:

1. Implementar `isValidMove`.
2. Criar/ativar testes do solver.
3. Implementar backtracking mínimo para passar nos testes.
4. Refatorar mantendo todos os testes verdes.
