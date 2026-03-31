import { Board, SolveResult } from "./types";


function checkRow(board: Board, row: number, num: number): boolean {
  for (let col = 0; col < 9; col++) {
    if (board[row][col] === num) {
      return false;
    }
  }
  return true;
}

function checkCol(board: Board, col: number, num: number): boolean {
  for (let row = 0; row < 9; row++) {
    if (board[row][col] === num) {
      return false;
    }
  }
  return true;
}

function checkBlock(board: Board, row: number, col: number, num: number): boolean {
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[startRow + i][startCol + j] === num) {
        return false
      }
    }
  }

  return true;
}

export function isValidMove(board: Board, row: number, col: number, num: number): boolean {
  if (checkRow(board, row, num) && checkCol(board, col, num) && checkBlock(board, row, col, num)) {
    return true;
  }
  return false;
}

export function solveSudoku(board: Board): SolveResult {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] !== 0) {
        const num = board[row][col];
        board[row][col] = 0; 

        if (!isValidMove(board, row, col, num)) {
          board[row][col] = num; 
          return { solved: false, error: "Entrada inválida: conflito no tabuleiro inicial" };
        }

        board[row][col] = num; 
      }
    }
  }

  if (backtrack(board, 0, 0)) {
    return { solved: true, board };
  }

  return { solved: false, error: "Sudoku sem solução" };
}

function backtrack(board: Board, row: number, col: number): boolean {
  if (col === 9) {
    row++;
    col = 0;
  }

  if (row === 9) return true;

  if (board[row][col] !== 0) {
    return backtrack(board, row, col + 1);
  }

  for (let num = 1; num <= 9; num++) {
    if (isValidMove(board, row, col, num)) {
      board[row][col] = num;

      if (backtrack(board, row, col + 1)) return true;

      board[row][col] = 0;
    }
  }

  return false;
}
