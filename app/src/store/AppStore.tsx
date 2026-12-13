// The demo's only "backend": one state object, saved to localStorage on the phone.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ReadingNotification } from '../native/readingNotification';

export type ChatMsg = { kind: 'mine'; text: string };
export type Timer = { startedAt: number | null; accMs: number; /** Reading in the built-in e-reader rather than a paper book. */ ebook?: boolean };
export type Session = { minutes: number; pages: number; fromPage: number; toPage: number; finished: boolean; goalJustMet: boolean; streakUp: boolean };
export type NewGroup = { name: string; metric: string; days: number; members: string[] };
export type BookRef = { t: string; a: string; bg: string; fg: string; ac: string; m: string };
export type NewClub = { name: string; book: BookRef; members: number; isPublic: boolean; mine: boolean };
export type NewGoal = { kind: string; target: number; period: string };
/** A user-made library shelf (folder): a name and the titles in it. */
export type Shelf = { id: string; name: string; books: string[] };
export type NewLangGoal = { lang: string; title: string; target: number; unit: string };

export type AppState = {
  minutesToday: number;
  goalMinutes: number;
  streak: number;
  streakCountedToday: boolean;
  /** Current page in the book being read (Letters to a Quiet Harbour). */
  page: number;
  bookPages: number;
  /** Your minutes in the Winter Sprint group. */
  sprintMinutes: number;
  timer: Timer | null;
  lastSession: Session | null;
  badgeSeen: boolean;
  chats: Record<string, ChatMsg[]>;
  groups: NewGroup[];
  clubVote: string | null;
  /** Name of the challenge whose leaderboard is open. */
  openChallenge: string | null;
  /** Clubs you joined or created. */
  clubs: NewClub[];
  /** Club opened from the Clubs list (null = the seeded club). */
  openClub: NewClub | null;
  goals: NewGoal[];
  langGoals: NewLangGoal[];
  shelves: Shelf[];
  /** Event ids you joined in the Events tab. */
  joinedEvents: string[];
  /** Section open in the Compete tab. */
  competeView: 'feed' | 'challenges' | 'clubs';
  /** Section open in the Goals tab. */
  goalsView: 'reading' | 'languages' | 'badges';
  /** Feed posts you liked. */
  liked: string[];
};

export const BOOK = { t: 'Letters to a Quiet Harbour', a: 'Maya Ellison', bg: '#EBC1B0', fg: '#4A1E22', ac: '#C24A1A', m: 'wave' };

export const SEED: AppState = {
  minutesToday: 18,
  goalMinutes: 30,
  streak: 12,
  streakCountedToday: false,
  page: 280,
  bookPages: 304,
  sprintMinutes: 398,
  timer: null,
  lastSession: null,
  badgeSeen: false,
  chats: {},
  groups: [],
  clubVote: null,
  openChallenge: null,
  clubs: [],
  openClub: null,
  goals: [],
  langGoals: [],
  shelves: [{ id: 'fav', name: 'Favourites', books: ['Summer at Casa Azul', 'The Salt Orchard', 'Pride and Prejudice'] }],
  joinedEvents: [],
  competeView: 'feed',
  goalsView: 'reading',
  liked: [],
};

const KEY = 'readchamp:v1';

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...SEED, ...JSON.parse(raw) };
  } catch {
    /* corrupted storage: fall back to seed */
  }
  return SEED;
}

export const elapsedMs = (t: Timer | null, now = Date.now()) => (t ? t.accMs + (t.startedAt ? now - t.startedAt : 0) : 0);

export const clock = (ms: number) => {
  const sec = Math.floor(ms / 1000);
  const h = Math.floor(sec / 3600);
  const mm = String(Math.floor((sec % 3600) / 60)).padStart(h ? 2 : 2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return (h ? h + ':' : '') + mm + ':' + ss;
};

function makeApi(state: AppState, set: (fn: (s: AppState) => AppState) => void) {
  const notifyText = `${BOOK.t} · ${BOOK.a}`;
  return {
    state,
    set,
    get goalMet() {
      return state.minutesToday >= state.goalMinutes;
    },
    startTimer(ebook = false) {
      if (state.timer) return;
      const now = Date.now();
      set((s) => ({ ...s, timer: { startedAt: now, accMs: 0, ebook } }));
      ReadingNotification.start({ title: 'Reading', text: notifyText, startedAt: now });
    },
    togglePause() {
      const t = state.timer;
      if (!t) return;
      const now = Date.now();
      if (t.startedAt) {
        const accMs = elapsedMs(t, now);
        set((s) => ({ ...s, timer: { ...t, startedAt: null, accMs } }));
        ReadingNotification.pause({ title: 'Paused · ' + clock(accMs), text: notifyText });
      } else {
        set((s) => ({ ...s, timer: { ...t, startedAt: now } }));
        ReadingNotification.start({ title: 'Reading', text: notifyText, startedAt: now - t.accMs });
      }
    },
    /** Stop the timer and log the session. Minutes round to at least 1 so a quick demo still counts. */
    finishSession(toPage: number) {
      const ms = elapsedMs(state.timer);
      const minutes = Math.max(1, Math.round(ms / 60000));
      ReadingNotification.stop();
      set((s) => {
        const before = s.minutesToday >= s.goalMinutes;
        const minutesToday = s.minutesToday + minutes;
        const goalJustMet = !before && minutesToday >= s.goalMinutes;
        const streakUp = minutesToday >= s.goalMinutes && !s.streakCountedToday;
        return {
          ...s,
          timer: null,
          minutesToday,
          sprintMinutes: s.sprintMinutes + minutes,
          streak: s.streak + (streakUp ? 1 : 0),
          streakCountedToday: s.streakCountedToday || streakUp,
          page: toPage,
          lastSession: { minutes, pages: Math.max(0, toPage - s.page), fromPage: s.page, toPage, finished: toPage >= s.bookPages, goalJustMet, streakUp },
        };
      });
    },
    sendChat(chatId: string, text: string) {
      set((s) => ({ ...s, chats: { ...s.chats, [chatId]: [...(s.chats[chatId] ?? []), { kind: 'mine', text }] } }));
    },
    reset() {
      ReadingNotification.stop();
      set(() => SEED);
    },
  };
}

export type AppApi = ReturnType<typeof makeApi>;

const Ctx = createContext<AppApi | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);
  const set = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);
  const api = useMemo(() => makeApi(state, set), [state, set]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useApp() {
  const api = useContext(Ctx);
  if (!api) throw new Error('useApp outside AppProvider');
  return api;
}

/** Re-render every `ms` while `active`, for ticking clocks. */
export function useTick(active: boolean, ms = 1000) {
  const [, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setN((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [active, ms]);
}
