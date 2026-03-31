import "./styles.css";
import {
  BOARD_SIZE,
  cloneBoard,
  getCellKey,
  getConflictingCells,
  hasInitialConflicts,
  isBoardComplete
} from "./board";
import { examplePuzzle } from "./puzzles";
import { solveSudoku } from "./solver";
import { Board } from "./types";

type StatusTone = "neutral" | "success" | "error";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Elemento #app nao encontrado");
}

let templateBoard = cloneBoard(examplePuzzle);
let board = cloneBoard(examplePuzzle);
let fixedCells = getFixedCells(templateBoard);
let activeStatus: { tone: StatusTone; text: string } = {
  tone: "neutral",
  text: "Preencha o tabuleiro manualmente ou conecte seu solver no botao Resolver com algoritmo."
};

app.innerHTML = `
  <main class="layout">
    <section class="hero-card">
      <div class="hero-copy">
        <p class="eyebrow">Desafio de logica</p>
        <h1>Sudoku Studio</h1>
        <p class="hero-text">
          Resolva na mao, valide conflitos em tempo real e depois conecte seu proprio algoritmo
          de backtracking no botao final.
        </p>
      </div>
      <div class="hero-panel">
        <p class="hero-panel-label">Missao</p>
        <p class="hero-panel-title">Fazer o jogo funcionar antes de automatizar a solucao</p>
      </div>
    </section>

    <section class="workspace">
      <div class="board-panel">
        <div class="board-header">
          <div>
            <p class="section-label">Tabuleiro</p>
            <h2>Resolucao manual</h2>
          </div>
          <div class="legend">
            <span><i class="legend-swatch legend-fixed"></i>fixa</span>
            <span><i class="legend-swatch legend-editable"></i>editavel</span>
            <span><i class="legend-swatch legend-conflict"></i>conflito</span>
          </div>
        </div>
        <div id="status" class="status"></div>
        <div id="board" class="board" aria-label="Tabuleiro de sudoku"></div>
      </div>

      <aside class="side-panel">
        <div class="actions-card">
          <p class="section-label">Acoes</p>
          <div class="actions-grid">
            <button id="load-example" class="primary-button">Carregar exemplo</button>
            <button id="clear-board" class="secondary-button">Limpar jogaveis</button>
            <button id="validate-board" class="secondary-button">Validar tabuleiro</button>
            <button id="solve-board" class="accent-button">Resolver com algoritmo</button>
          </div>
        </div>

        <div class="guide-card">
          <p class="section-label">O que ja esta pronto</p>
          <ul>
            <li>Grade editavel com celulas fixas travadas</li>
            <li>Destaque de conflitos em linha, coluna e bloco</li>
            <li>Validacao manual por botao</li>
            <li>Puzzle inicial para jogar na tela</li>
          </ul>
        </div>

        <div class="guide-card todo-card">
          <p class="section-label">Ponto do desafio</p>
          <p>
            O botao Resolver chama <strong>solveSudoku</strong>. Hoje ele ainda dispara um TODO.
            O mentorado precisa implementar a regra de jogada e o backtracking em
            <strong>src/solver.ts</strong>.
          </p>
        </div>
      </aside>
    </section>
  </main>
`;

const boardElement = document.querySelector<HTMLDivElement>("#board");
const statusElement = document.querySelector<HTMLDivElement>("#status");

if (!boardElement || !statusElement) {
  throw new Error("Elementos principais da interface nao encontrados");
}

renderBoard();
updateStatus(activeStatus.tone, activeStatus.text);

const loadExampleButton = document.querySelector<HTMLButtonElement>("#load-example");
const clearBoardButton = document.querySelector<HTMLButtonElement>("#clear-board");
const validateBoardButton = document.querySelector<HTMLButtonElement>("#validate-board");
const solveBoardButton = document.querySelector<HTMLButtonElement>("#solve-board");

loadExampleButton?.addEventListener("click", () => {
  templateBoard = cloneBoard(examplePuzzle);
  board = cloneBoard(examplePuzzle);
  fixedCells = getFixedCells(templateBoard);
  renderBoard();
  updateStatus("neutral", "Puzzle de exemplo carregado. Agora vale resolver na tela ou testar sua logica.");
});

clearBoardButton?.addEventListener("click", () => {
  board = templateBoard.map((row) => row.map((value) => value));
  renderBoard();
  updateStatus("neutral", "Somente as casas editaveis foram limpas.");
});

validateBoardButton?.addEventListener("click", () => {
  const conflicts = getConflictingCells(board);

  if (conflicts.size > 0 || hasInitialConflicts(board)) {
    renderBoard();
    updateStatus("error", "Existem conflitos no tabuleiro. Revise linha, coluna ou bloco destacados.");
    return;
  }

  if (isBoardComplete(board)) {
    updateStatus("success", "Tabuleiro completo e sem conflitos. Boa indicacao de que a resolucao manual esta correta.");
    return;
  }

  updateStatus("success", "Sem conflitos ate agora. O tabuleiro ainda nao esta completo.");
});

solveBoardButton?.addEventListener("click", () => {
  if (getConflictingCells(board).size > 0) {
    updateStatus("error", "Corrija os conflitos antes de chamar o algoritmo.");
    return;
  }

  try {
    const result = solveSudoku(cloneBoard(board));

    if (!result.solved || !result.board) {
      updateStatus("error", result.error ?? "O algoritmo nao encontrou uma solucao.");
      return;
    }

    board = cloneBoard(result.board);
    renderBoard();
    updateStatus("success", "Tabuleiro resolvido pelo algoritmo implementado no desafio.");
  } catch (error) {
    updateStatus(
      "error",
      error instanceof Error
        ? error.message
        : "Erro inesperado ao executar o solver."
    );
  }
});

function renderBoard(): void {
  const conflicts = getConflictingCells(board);
  boardElement.innerHTML = "";

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const value = board[row][col];
      const key = getCellKey(row, col);
      const input = document.createElement("input");
      const isFixed = fixedCells.has(key);

      input.className = buildCellClassName(row, col, isFixed, conflicts.has(key));
      input.type = "text";
      input.inputMode = "numeric";
      input.maxLength = 1;
      input.value = value === 0 ? "" : String(value);
      input.placeholder = isFixed ? "" : "·";
      input.ariaLabel = `Linha ${row + 1}, coluna ${col + 1}`;
      input.dataset.cell = key;
      input.dataset.row = String(row);
      input.dataset.col = String(col);
      input.disabled = isFixed;

      if (!isFixed) {
        input.addEventListener("input", (event) => {
          const target = event.currentTarget as HTMLInputElement;
          const nextValue = normalizeCellValue(target.value);

          target.value = nextValue === 0 ? "" : String(nextValue);
          board[row][col] = nextValue;

          const currentConflicts = getConflictingCells(board);
          refreshCellStyles(currentConflicts);

          if (currentConflicts.size > 0) {
            updateStatus("error", "Ha conflitos em destaque. Ajuste os numeros antes de seguir.");
            return;
          }

          if (isBoardComplete(board)) {
            updateStatus("success", "Tabuleiro completo. Agora valide ou teste o botao Resolver com sua implementacao.");
            return;
          }

          updateStatus("neutral", "Tabuleiro atualizado. Continue preenchendo as casas vazias.");
        });
      }

      boardElement.appendChild(input);
    }
  }
}

function refreshCellStyles(conflicts: Set<string>): void {
  const inputs = boardElement.querySelectorAll<HTMLInputElement>("input[data-cell]");

  inputs.forEach((input) => {
    const row = Number(input.dataset.row);
    const col = Number(input.dataset.col);
    const key = getCellKey(row, col);
    const isFixed = fixedCells.has(key);

    input.className = buildCellClassName(row, col, isFixed, conflicts.has(key));
  });
}

function buildCellClassName(row: number, col: number, isFixed: boolean, isConflict: boolean): string {
  const classes = ["cell"];

  if ((col + 1) % 3 === 0 && col !== BOARD_SIZE - 1) {
    classes.push("cell-block-right");
  }

  if ((row + 1) % 3 === 0 && row !== BOARD_SIZE - 1) {
    classes.push("cell-block-bottom");
  }

  if (isFixed) {
    classes.push("cell-fixed");
  } else {
    classes.push("cell-editable");
  }

  if (isConflict) {
    classes.push("cell-conflict");
  }

  return classes.join(" ");
}

function updateStatus(tone: StatusTone, text: string): void {
  activeStatus = { tone, text };
  statusElement.className = `status status-${tone}`;
  statusElement.textContent = text;
}

function getFixedCells(sourceBoard: Board): Set<string> {
  const positions = new Set<string>();

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      if (sourceBoard[row][col] !== 0) {
        positions.add(getCellKey(row, col));
      }
    }
  }

  return positions;
}

function normalizeCellValue(rawValue: string): number {
  const digitsOnly = rawValue.replace(/[^0-9]/g, "");

  if (digitsOnly === "") {
    return 0;
  }

  const numericValue = Number(digitsOnly[digitsOnly.length - 1]);

  if (numericValue < 1 || numericValue > 9) {
    return 0;
  }

  return numericValue;
}
