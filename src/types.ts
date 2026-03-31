export type Board = number[][];

export interface SolveResult {
  solved: boolean;
  board?: Board;
  error?: string;
}
