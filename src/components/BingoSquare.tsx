'use client';

import { BingoSquare as BingoSquareType } from '@/lib/types';

interface Props {
  square: BingoSquareType;
  index: number;
  isWinning: boolean;
  onToggle: (index: number) => void;
}

export default function BingoSquare({ square, index, isWinning, onToggle }: Props) {
  const isFree = square.isFree;
  const isMarked = square.marked;

  return (
    <button
      onClick={() => !isFree && onToggle(index)}
      className={`
        relative flex items-center justify-center p-1 sm:p-2
        rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-medium
        transition-all duration-200 ease-out
        select-none cursor-pointer
        border-2 min-h-[56px] sm:min-h-[72px]
        ${isFree
          ? 'bg-amber-400 dark:bg-amber-500 border-amber-500 dark:border-amber-600 text-amber-900 dark:text-amber-950 cursor-default'
          : isMarked
            ? isWinning
              ? 'bg-emerald-400 dark:bg-emerald-500 border-emerald-500 dark:border-emerald-400 text-emerald-950 scale-105 shadow-lg shadow-emerald-400/30'
              : 'bg-violet-500 dark:bg-violet-600 border-violet-600 dark:border-violet-500 text-white shadow-md shadow-violet-400/20'
            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-violet-300 dark:hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30'
        }
        active:scale-95
      `}
      aria-label={`${square.phrase}${isMarked ? ' (marked)' : ''}`}
    >
      <span className="leading-tight text-center break-words hyphens-auto">
        {isFree ? (
          <span className="text-lg sm:text-xl font-bold">FREE</span>
        ) : (
          square.phrase
        )}
      </span>
      {isMarked && !isFree && (
        <span className="absolute top-0.5 right-0.5 text-[8px] sm:text-xs opacity-80">
          &#10003;
        </span>
      )}
    </button>
  );
}
