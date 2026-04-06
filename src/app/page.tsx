'use client';

import { useState, useCallback, useEffect } from 'react';
import { MeetingMode, BingoBoard as BoardType, WinResult } from '@/lib/types';
import { getPhrasesForMode, generateBoard } from '@/lib/phrases';
import { checkWin } from '@/lib/winDetection';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ModeSelector from '@/components/ModeSelector';
import BingoCard from '@/components/BingoCard';
import ShareButton from '@/components/ShareButton';
import CelebrationOverlay from '@/components/CelebrationOverlay';
import UploadZone from '@/components/UploadZone';

export default function Home() {
  const [mode, setMode] = useState<MeetingMode>('generic');
  const [board, setBoard] = useState<BoardType>([]);
  const [winResult, setWinResult] = useState<WinResult>({ won: false, winningIndices: [] });
  const [showCelebration, setShowCelebration] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [isCustomCard, setIsCustomCard] = useState(false);
  const [customPhrases, setCustomPhrases] = useState<string[]>([]);

  // Generate initial board
  useEffect(() => {
    newCard('generic');
  }, []);

  const newCard = useCallback((newMode: MeetingMode, phrases?: string[]) => {
    const pool = phrases || getPhrasesForMode(newMode);
    const newBoard = generateBoard(pool);
    setBoard(newBoard);
    setWinResult({ won: false, winningIndices: [] });
    setShowCelebration(false);
    setHasWon(false);
  }, []);

  const handleModeChange = (newMode: MeetingMode) => {
    setMode(newMode);
    setIsCustomCard(false);
    if (newMode !== 'custom') {
      newCard(newMode);
    }
  };

  const handleCustomPhrases = (phrases: string[]) => {
    setCustomPhrases(phrases);
    setIsCustomCard(true);
    newCard('custom', phrases);
  };

  const handleToggle = (index: number) => {
    setBoard(prev => {
      const updated = prev.map((sq, i) =>
        i === index ? { ...sq, marked: !sq.marked } : sq
      );
      const result = checkWin(updated);
      setWinResult(result);
      if (result.won && !hasWon) {
        setShowCelebration(true);
        setHasWon(true);
      }
      return updated;
    });
  };

  const handleNewCard = () => {
    if (isCustomCard && customPhrases.length >= 24) {
      newCard('custom', customPhrases);
    } else {
      newCard(mode);
    }
  };

  const handleShare = async () => {
    const winPhrases = winResult.winningIndices
      .map(i => board[i]?.phrase)
      .filter(p => p && p !== 'FREE')
      .map(p => `'${p}'`)
      .join(', ');

    const text = isCustomCard
      ? `\uD83C\uDFAF CUSTOM MEETING BINGO! My team actually says these things. Winning squares: ${winPhrases}`
      : `\uD83C\uDFAF MEETING BINGO! I got BINGO in today's meeting. Winning squares: ${winPhrases}`;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Silent fail
    }
  };

  if (board.length === 0) return null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Header />

      <main className="flex-1 flex flex-col items-center gap-5 pb-8">
        <ModeSelector mode={mode} onModeChange={handleModeChange} />

        {mode === 'custom' && !isCustomCard && (
          <UploadZone onPhrasesGenerated={handleCustomPhrases} />
        )}

        {(mode !== 'custom' || isCustomCard) && (
          <>
            {isCustomCard && (
              <p className="text-xs text-violet-600 dark:text-violet-400 font-medium px-4 text-center">
                {'\uD83C\uDFA4'} Custom card from your team&apos;s meeting habits
              </p>
            )}

            <div className="w-full px-3 sm:px-4">
              <BingoCard
                board={board}
                winningIndices={winResult.winningIndices}
                onToggle={handleToggle}
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleNewCard}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 bg-violet-600 text-white hover:bg-violet-700 shadow-md shadow-violet-400/20"
              >
                New Card
              </button>
              <ShareButton
                board={board}
                hasWon={hasWon}
                winningIndices={winResult.winningIndices}
                isCustomCard={isCustomCard}
              />
              {isCustomCard && (
                <button
                  onClick={() => { setIsCustomCard(false); setMode('custom'); }}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-violet-100 dark:hover:bg-violet-900/40"
                >
                  Upload New
                </button>
              )}
            </div>
          </>
        )}
      </main>

      <Footer />

      {showCelebration && (
        <CelebrationOverlay
          isCustomCard={isCustomCard}
          winningPhrases={winResult.winningIndices.map(i => board[i]?.phrase || '').filter(p => p !== 'FREE')}
          onDismiss={() => setShowCelebration(false)}
          onShare={handleShare}
        />
      )}
    </div>
  );
}
