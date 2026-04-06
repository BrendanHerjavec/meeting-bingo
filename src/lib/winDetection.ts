import { BingoBoard, WinResult } from './types';

const WIN_LINES: number[][] = [
  // Rows
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],
  // Columns
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],
  // Diagonals
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
];

export function checkWin(board: BingoBoard): WinResult {
  for (const line of WIN_LINES) {
    if (line.every(idx => board[idx].marked)) {
      return { won: true, winningIndices: line };
    }
  }
  return { won: false, winningIndices: [] };
}
