import { Board } from "./types";

export const BOARD_SIZE = 9;
export const BLOCK_SIZE = 3;

export function isBoardShapeValid(board: unknown): board is Board {
  if (!Array.isArray(board) || board.length !== BOARD_SIZE) {
    return false;
  }

  return board.every(
    (row) =>
      Array.isArray(row) &&
      row.length === BOARD_SIZE &&
      row.every((value) => Number.isInteger(value) && value >= 0 && value <= 9)
  );
}

export function hasInitialConflicts(board: Board): boolean {
  for (let i = 0; i < BOARD_SIZE; i += 1) {
    if (hasDuplicatesWithoutZero(board[i])) {
      return true;
    }

    const column = board.map((row) => row[i]);
    if (hasDuplicatesWithoutZero(column)) {
      return true;
    }
  }

  for (let row = 0; row < BOARD_SIZE; row += BLOCK_SIZE) {
    for (let col = 0; col < BOARD_SIZE; col += BLOCK_SIZE) {
      const blockValues: number[] = [];

      for (let r = row; r < row + BLOCK_SIZE; r += 1) {
        for (let c = col; c < col + BLOCK_SIZE; c += 1) {
          blockValues.push(board[r][c]);
        }
      }

      if (hasDuplicatesWithoutZero(blockValues)) {
        return true;
      }
    }
  }

  return false;
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

export function isBoardComplete(board: Board): boolean {
  return board.every((row) => row.every((value) => value !== 0));
}

export function getConflictingCells(board: Board): Set<string> {
  const conflicts = new Set<string>();

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    addDuplicatePositions(
      board[row].map((value, col) => ({ value, row, col })),
      conflicts
    );
  }

  for (let col = 0; col < BOARD_SIZE; col += 1) {
    addDuplicatePositions(
      board.map((valueRow, row) => ({ value: valueRow[col], row, col })),
      conflicts
    );
  }

  for (let startRow = 0; startRow < BOARD_SIZE; startRow += BLOCK_SIZE) {
    for (let startCol = 0; startCol < BOARD_SIZE; startCol += BLOCK_SIZE) {
      const blockCells: Array<{ value: number; row: number; col: number }> = [];

      for (let row = startRow; row < startRow + BLOCK_SIZE; row += 1) {
        for (let col = startCol; col < startCol + BLOCK_SIZE; col += 1) {
          blockCells.push({ value: board[row][col], row, col });
        }
      }

      addDuplicatePositions(blockCells, conflicts);
    }
  }

  return conflicts;
}

export function getCellKey(row: number, col: number): string {
  return `${row}-${col}`;
}

function hasDuplicatesWithoutZero(values: number[]): boolean {
  const filtered = values.filter((value) => value !== 0);
  return new Set(filtered).size !== filtered.length;
}

function addDuplicatePositions(
  cells: Array<{ value: number; row: number; col: number }>,
  conflicts: Set<string>
): void {
  const byValue = new Map<number, Array<{ row: number; col: number }>>();

  for (const cell of cells) {
    if (cell.value === 0) {
      continue;
    }

    const positions = byValue.get(cell.value) ?? [];
    positions.push({ row: cell.row, col: cell.col });
    byValue.set(cell.value, positions);
  }

  for (const positions of byValue.values()) {
    if (positions.length < 2) {
      continue;
    }

    for (const position of positions) {
      conflicts.add(getCellKey(position.row, position.col));
    }
  }
}
