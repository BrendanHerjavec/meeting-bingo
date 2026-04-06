'use client';

import { useState } from 'react';
import { BingoBoard } from '@/lib/types';

interface Props {
  board: BingoBoard;
  hasWon: boolean;
  winningIndices: number[];
  isCustomCard: boolean;
}

export default function ShareButton({ board, hasWon, winningIndices, isCustomCard }: Props) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    let text: string;
    if (hasWon) {
      const winPhrases = winningIndices
        .map(i => board[i].phrase)
        .filter(p => p !== 'FREE')
        .map(p => `'${p}'`)
        .join(', ');
      text = isCustomCard
        ? `\uD83C\uDFAF CUSTOM MEETING BINGO! My team actually says these things. Winning squares: ${winPhrases}`
        : `\uD83C\uDFAF MEETING BINGO! I got BINGO in today's meeting. Winning squares: ${winPhrases}`;
    } else {
      const marked = board
        .filter(s => s.marked && !s.isFree)
        .map(s => s.phrase);
      text = `\uD83C\uDFB2 Playing Meeting Bingo! ${marked.length}/24 squares marked so far.`;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-violet-100 dark:hover:bg-violet-900/40 hover:text-violet-700 dark:hover:text-violet-300"
    >
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}
