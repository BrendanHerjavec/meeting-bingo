'use client';

import { MeetingMode } from '@/lib/types';

interface Props {
  mode: MeetingMode;
  onModeChange: (mode: MeetingMode) => void;
}

const MODES: { value: MeetingMode; label: string; emoji: string }[] = [
  { value: 'generic', label: 'Generic', emoji: '\uD83C\uDFB2' },
  { value: 'allHands', label: 'All Hands', emoji: '\uD83C\uDFE2' },
  { value: 'standup', label: 'Standup', emoji: '\uD83D\uDCBB' },
  { value: 'salesCall', label: 'Sales Call', emoji: '\uD83D\uDCB0' },
  { value: 'boardMeeting', label: 'Board Meeting', emoji: '\uD83D\uDCC8' },
  { value: 'custom', label: 'Custom', emoji: '\uD83C\uDFA4' },
];

export default function ModeSelector({ mode, onModeChange }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2 px-4">
      {MODES.map(m => (
        <button
          key={m.value}
          onClick={() => onModeChange(m.value)}
          className={`
            px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200
            ${mode === m.value
              ? 'bg-violet-600 text-white shadow-md shadow-violet-400/20'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-violet-100 dark:hover:bg-violet-950/40 hover:text-violet-700 dark:hover:text-violet-300'
            }
          `}
        >
          <span className="mr-1">{m.emoji}</span>
          {m.label}
        </button>
      ))}
    </div>
  );
}
