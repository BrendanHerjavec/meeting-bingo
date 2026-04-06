import { MeetingMode, BingoBoard } from './types';

interface Phrase {
  text: string;
  categories: MeetingMode[];
}

const PHRASES: Phrase[] = [
  // Universal / Generic
  { text: "Let's circle back", categories: ['generic', 'allHands', 'standup', 'salesCall', 'boardMeeting'] },
  { text: "Synergies", categories: ['generic', 'allHands', 'salesCall', 'boardMeeting'] },
  { text: "Take this offline", categories: ['generic', 'allHands', 'standup'] },
  { text: "Move the needle", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Low-hanging fruit", categories: ['generic', 'allHands', 'salesCall'] },
  { text: "Deep dive", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Align on this", categories: ['generic', 'allHands', 'standup'] },
  { text: "Per my last email", categories: ['generic'] },
  { text: "Bandwidth", categories: ['generic', 'standup'] },
  { text: "Pivot", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Action items", categories: ['generic', 'allHands', 'standup'] },
  { text: "EOD", categories: ['generic', 'standup'] },
  { text: "Touch base", categories: ['generic', 'salesCall'] },
  { text: "Unpack that", categories: ['generic', 'allHands'] },
  { text: "On my radar", categories: ['generic', 'standup'] },
  { text: "Net-net", categories: ['generic', 'boardMeeting'] },
  { text: "Boil the ocean", categories: ['generic', 'boardMeeting'] },
  { text: "Parking lot this", categories: ['generic', 'allHands'] },
  { text: "Run it up the flagpole", categories: ['generic', 'allHands'] },
  { text: "Hard stop", categories: ['generic', 'allHands', 'standup'] },
  { text: "Double-click on that", categories: ['generic', 'allHands'] },
  { text: "Leverage", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Stakeholder alignment", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Value-add", categories: ['generic', 'salesCall'] },
  { text: "Thought leadership", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Best practice", categories: ['generic', 'allHands'] },
  { text: "Deliverables", categories: ['generic', 'standup', 'allHands'] },
  { text: "KPIs", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Drill down", categories: ['generic', 'allHands'] },
  { text: "Cross-functional", categories: ['generic', 'allHands'] },
  { text: "Optics", categories: ['generic', 'boardMeeting'] },
  { text: "Guardrails", categories: ['generic', 'boardMeeting'] },
  { text: "Ecosystem", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Scalable", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Agile", categories: ['generic', 'standup'] },
  { text: "Bleeding edge", categories: ['generic', 'salesCall'] },
  { text: "Table stakes", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "North star", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Skin in the game", categories: ['generic', 'boardMeeting'] },
  { text: "Tiger team", categories: ['generic', 'allHands'] },
  { text: "Swim lane", categories: ['generic', 'standup'] },
  { text: "Cadence", categories: ['generic', 'standup', 'allHands'] },
  { text: "Unlock value", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Strategic initiative", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Let's not reinvent the wheel", categories: ['generic', 'standup'] },
  { text: "I'll ping you", categories: ['generic', 'standup'] },
  { text: "Close the loop", categories: ['generic', 'allHands'] },
  { text: "Lean in", categories: ['generic', 'allHands'] },
  { text: "Thought partner", categories: ['generic', 'allHands'] },

  // Meeting-specific / Virtual
  { text: "Can you see my screen?", categories: ['generic', 'allHands'] },
  { text: "You're on mute", categories: ['generic', 'allHands', 'standup'] },
  { text: "Sorry, go ahead", categories: ['generic'] },
  { text: "Can everyone see my screen?", categories: ['generic', 'allHands'] },
  { text: "Let's timebox this", categories: ['generic', 'standup'] },
  { text: "What does success look like?", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Who owns this?", categories: ['generic', 'standup', 'allHands'] },
  { text: "I have a hard stop at...", categories: ['generic', 'allHands'] },
  { text: "Let's take a step back", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Just to piggyback on that", categories: ['generic', 'allHands'] },
  { text: "Great question", categories: ['generic', 'allHands', 'salesCall'] },
  { text: "That's a great call-out", categories: ['generic', 'allHands'] },
  { text: "I want to be mindful of time", categories: ['generic', 'allHands'] },
  { text: "Let me share my screen", categories: ['generic', 'allHands'] },
  { text: "Can you repeat that?", categories: ['generic'] },
  { text: "Sorry I was on mute", categories: ['generic', 'allHands', 'standup'] },
  { text: "Next steps", categories: ['generic', 'allHands', 'standup'] },
  { text: "Accountability", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Robust", categories: ['generic', 'salesCall', 'boardMeeting'] },
  { text: "Holistic approach", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Move fast and break things", categories: ['generic', 'standup'] },
  { text: "Data-driven", categories: ['generic', 'allHands', 'boardMeeting'] },
  { text: "Customer-centric", categories: ['generic', 'salesCall'] },
  { text: "Win-win", categories: ['generic', 'salesCall'] },
  { text: "Quick wins", categories: ['generic', 'standup', 'salesCall'] },
  { text: "Game changer", categories: ['generic', 'salesCall'] },

  // Standup-heavy
  { text: "Blocker", categories: ['standup'] },
  { text: "Sprint velocity", categories: ['standup'] },
  { text: "Story points", categories: ['standup'] },
  { text: "Backlog grooming", categories: ['standup'] },
  { text: "Tech debt", categories: ['standup'] },
  { text: "Ship it", categories: ['standup'] },
  { text: "Scope creep", categories: ['standup', 'generic'] },
  { text: "Retro action item", categories: ['standup'] },
  { text: "CI/CD pipeline", categories: ['standup'] },
  { text: "Pull request", categories: ['standup'] },
  { text: "Code review", categories: ['standup'] },
  { text: "Hotfix", categories: ['standup'] },

  // Sales-heavy
  { text: "Pipeline", categories: ['salesCall'] },
  { text: "Close the deal", categories: ['salesCall'] },
  { text: "ARR / MRR", categories: ['salesCall', 'boardMeeting'] },
  { text: "Upsell opportunity", categories: ['salesCall'] },
  { text: "Land and expand", categories: ['salesCall'] },
  { text: "Champion", categories: ['salesCall'] },
  { text: "Decision maker", categories: ['salesCall'] },
  { text: "ROI", categories: ['salesCall', 'boardMeeting'] },
  { text: "Pain point", categories: ['salesCall'] },
  { text: "Use case", categories: ['salesCall'] },
  { text: "Competitive landscape", categories: ['salesCall', 'boardMeeting'] },
  { text: "Go-to-market", categories: ['salesCall', 'boardMeeting'] },

  // Board Meeting / All Hands heavy
  { text: "Fiduciary duty", categories: ['boardMeeting'] },
  { text: "Runway", categories: ['boardMeeting'] },
  { text: "Burn rate", categories: ['boardMeeting'] },
  { text: "Capital allocation", categories: ['boardMeeting'] },
  { text: "Market penetration", categories: ['boardMeeting', 'salesCall'] },
  { text: "EBITDA", categories: ['boardMeeting'] },
  { text: "Headcount", categories: ['boardMeeting', 'allHands'] },
  { text: "Quarterly targets", categories: ['boardMeeting', 'allHands'] },
  { text: "Risk mitigation", categories: ['boardMeeting'] },
  { text: "Due diligence", categories: ['boardMeeting'] },
  { text: "Exit strategy", categories: ['boardMeeting'] },

  // All Hands extras
  { text: "Company culture", categories: ['allHands'] },
  { text: "Core values", categories: ['allHands'] },
  { text: "Org chart changes", categories: ['allHands'] },
  { text: "Town hall", categories: ['allHands'] },
  { text: "Employee engagement", categories: ['allHands'] },
  { text: "OKRs", categories: ['allHands', 'boardMeeting'] },
  { text: "Mission-critical", categories: ['allHands', 'boardMeeting'] },
];

export function getPhrasesForMode(mode: MeetingMode): string[] {
  if (mode === 'custom') return [];
  if (mode === 'generic') {
    return PHRASES.map(p => p.text);
  }
  const modePhrases = PHRASES.filter(p => p.categories.includes(mode)).map(p => p.text);
  // If we don't have enough for a mode, pad with generic
  if (modePhrases.length < 24) {
    const generic = PHRASES.filter(p => p.categories.includes('generic')).map(p => p.text);
    const extra = generic.filter(p => !modePhrases.includes(p));
    return [...modePhrases, ...shuffleArray(extra).slice(0, 24 - modePhrases.length)];
  }
  return modePhrases;
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateBoard(phrases: string[]): BingoBoard {
  const shuffled = shuffleArray(phrases);
  const selected = shuffled.slice(0, 24);

  const board: BingoBoard = [];
  let phraseIdx = 0;
  for (let i = 0; i < 25; i++) {
    if (i === 12) {
      board.push({ phrase: 'FREE', marked: true, isFree: true });
    } else {
      board.push({ phrase: selected[phraseIdx], marked: false, isFree: false });
      phraseIdx++;
    }
  }
  return board;
}

export function getRandomPhrase(mode: MeetingMode, exclude: string[]): string {
  const all = mode === 'generic' ? PHRASES.map(p => p.text) : getPhrasesForMode(mode);
  const available = all.filter(p => !exclude.includes(p));
  if (available.length === 0) return PHRASES[Math.floor(Math.random() * PHRASES.length)].text;
  return available[Math.floor(Math.random() * available.length)];
}
