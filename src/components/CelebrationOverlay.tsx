'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface Props {
  isCustomCard: boolean;
  winningPhrases: string[];
  onDismiss: () => void;
  onShare: () => void;
}

export default function CelebrationOverlay({ isCustomCard, winningPhrases, onDismiss, onShare }: Props) {
  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#7c3aed', '#f59e0b', '#10b981', '#ec4899'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#7c3aed', '#f59e0b', '#10b981', '#ec4899'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 mx-4 text-center shadow-2xl max-w-sm w-full animate-bounce-in">
        <div className="text-6xl mb-4">
          {'\uD83C\uDF89'}
        </div>
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500 bg-clip-text text-transparent mb-2">
          BINGO!
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
          {isCustomCard ? 'Your team actually says these things.' : 'Corporate buzzword champion!'}
        </p>
        <div className="flex flex-wrap justify-center gap-1 my-4">
          {winningPhrases.map((p, i) => (
            <span key={i} className="px-2 py-0.5 bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 rounded-full text-xs font-medium">
              {p}
            </span>
          ))}
        </div>
        <div className="flex gap-3 justify-center mt-6">
          <button
            onClick={onShare}
            className="px-5 py-2.5 bg-violet-600 text-white rounded-full text-sm font-semibold hover:bg-violet-700 transition-colors shadow-md"
          >
            Share Win
          </button>
          <button
            onClick={onDismiss}
            className="px-5 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Keep Playing
          </button>
        </div>
      </div>
    </div>
  );
}
