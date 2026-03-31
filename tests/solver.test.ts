import { describe, test, expect } from "vitest";
import { solveSudoku } from "../src/solver";
import { Board } from "../src/types";

describe("solveSudoku", () => {

  test("deve resolver um tabuleiro valido", () => {
    
    const board: Board = [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9]
    ];

    const result = solveSudoku(board);

    expect(result.solved).toBe(true);
    if (result.solved) {
      // Verifica se a primeira célula vazia (0,2) foi preenchida com 4
      expect(result.board![0][2]).toBe(4);
      // Verifica se não há mais zeros no tabuleiro
      const hasZeros = result.board!.some(row => row.includes(0));
      expect(hasZeros).toBe(false);
    }
  });

  test("deve retornar erro quando a entrada for invalida (conflito inicial)", () => {
    // Criamos um tabuleiro 9x9 com dois números 5 na mesma linha
    const invalidBoard: Board = Array.from({ length: 9 }, () => Array(9).fill(0));
    invalidBoard[0][0] = 5;
    invalidBoard[0][1] = 5;

    const result = solveSudoku(invalidBoard);

    expect(result.solved).toBe(false);
    if (!result.solved) {
      expect(result.error).toBe("Entrada inválida: conflito no tabuleiro inicial");
    }
  });

  test("deve manter um tabuleiro ja resolvido", () => {
    // Um tabuleiro que já está completo e correto
    const solvedBoard: Board = [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9]
    ];

    const result = solveSudoku(solvedBoard);

    expect(result.solved).toBe(true);
    if (result.solved) {
      expect(result.board).toEqual(solvedBoard);
    }
  });

});