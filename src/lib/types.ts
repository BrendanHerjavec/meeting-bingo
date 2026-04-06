export type MeetingMode = 'generic' | 'allHands' | 'standup' | 'salesCall' | 'boardMeeting' | 'custom';

export interface BingoSquare {
  phrase: string;
  marked: boolean;
  isFree: boolean;
}

export type BingoBoard = BingoSquare[];

export interface WinResult {
  won: boolean;
  winningIndices: number[];
}

export type UploadStep = 'idle' | 'uploading' | 'transcribing' | 'analyzing' | 'done' | 'error';
