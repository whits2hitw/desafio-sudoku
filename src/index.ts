import { readFileSync } from "node:fs";
import { hasInitialConflicts, isBoardShapeValid } from "./board";
import { solveSudoku } from "./solver";
import { Board, SolveResult } from "./types";

function main(): void {
  const inputFilePath = process.argv[2];

  if (!inputFilePath) {
    printResult({
      solved: false,
      error: "Informe um arquivo JSON. Exemplo: npm run dev -- examples/puzzle.json"
    });
    process.exit(1);
  }

  try {
    const fileContent = readFileSync(inputFilePath, "utf8");
    const parsed: unknown = JSON.parse(fileContent);

    if (!isBoardShapeValid(parsed)) {
      printResult({
        solved: false,
        error: "Entrada invalida: tabuleiro deve ser 9x9 com valores entre 0 e 9"
      });
      process.exit(1);
    }

    const board: Board = parsed;

    if (hasInitialConflicts(board)) {
      printResult({
        solved: false,
        error: "Entrada invalida: tabuleiro possui conflitos iniciais"
      });
      process.exit(1);
    }

    const result = solveSudoku(board);
    printResult(result);

    if (!result.solved) {
      process.exit(1);
    }
  } catch (error) {
    printResult({
      solved: false,
      error: error instanceof Error ? error.message : "Erro desconhecido"
    });
    process.exit(1);
  }
}

function printResult(result: SolveResult): void {
  console.log(JSON.stringify(result, null, 2));
}

main();
