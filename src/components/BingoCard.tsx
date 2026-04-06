'use client';

import { BingoBoard } from '@/lib/types';
import BingoSquare from './BingoSquare';

interface Props {
  board: BingoBoard;
  winningIndices: number[];
  onToggle: (index: number) => void;
}

export default function BingoCard({ board, winningIndices, onToggle }: Props) {
  return (
    <div className="grid grid-cols-5 gap-1.5 sm:gap-2 w-full max-w-lg mx-auto">
      {board.map((square, i) => (
        <BingoSquare
          key={i}
          square={square}
          index={i}
          isWinning={winningIndices.includes(i)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
