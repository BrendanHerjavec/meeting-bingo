'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('meeting-bingo-dark');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored ? stored === 'true' : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('meeting-bingo-dark', String(next));
  };

  return (
    <header className="text-center py-6 sm:py-8 px-4">
      <div className="flex items-center justify-center gap-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500 bg-clip-text text-transparent">
          Meeting Bingo
        </h1>
        <button
          onClick={toggleDark}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-lg"
          aria-label="Toggle dark mode"
        >
          {dark ? '\u2600\uFE0F' : '\uD83C\uDF19'}
        </button>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
        Survive any meeting. One buzzword at a time.
      </p>
    </header>
  );
}
