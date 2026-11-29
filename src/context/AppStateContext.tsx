import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { userNameSchema } from '../schemas/storage';
import {
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  type AppState,
  type DecorationId,
  type DoorDay,
  type UserSettings,
} from '../types/app';
import { isDoorUnlocked } from '../utils/dates';
import {
  clearAppState,
  createDefaultState,
  loadAppState,
  saveAppState,
} from '../utils/storage';

interface ActionResult {
  ok: boolean;
  error?: string;
}

interface AppStateContextValue {
  state: AppState;
  now: Date;
  storageWarning: string | null;
  dismissStorageWarning: () => void;
  saveError: string | null;
  dismissSaveError: () => void;
  setName: (rawName: string) => ActionResult;
  openDoor: (day: DoorDay) => boolean;
  placeDecoration: (decorationId: DecorationId, col: number, row: number) => void;
  removeDecoration: (decorationId: DecorationId) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  replaceState: (nextState: AppState) => ActionResult;
  resetAll: () => void;
  devDateOverride: string | null;
  setDevDateOverride: (isoDate: string | null) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function parseLocalDateInput(value: string | null): Date | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const parsed = new Date(year, monthIndex, day, 12, 0, 0, 0);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== monthIndex ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const initialLoad = useMemo(() => loadAppState(), []);
  const [state, setState] = useState<AppState>(initialLoad.state);
  const [storageWarning, setStorageWarning] = useState<string | null>(
    initialLoad.ok ? null : (initialLoad.error ?? 'Could not load saved data.'),
  );
  const [saveError, setSaveError] = useState<string | null>(null);
  const [realNow, setRealNow] = useState<Date>(() => new Date());
  const [devDateOverride, setDevDateOverrideState] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRealNow(new Date());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const now = useMemo(() => {
    if (import.meta.env.DEV) {
      const overrideDate = parseLocalDateInput(devDateOverride);
      if (overrideDate) return overrideDate;
    }
    return realNow;
  }, [devDateOverride, realNow]);

  const commitState = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      const saved = saveAppState(next);
      setSaveError(saved.ok ? null : (saved.error ?? 'Could not save progress.'));
      return next;
    });
  }, []);

  const setName = useCallback(
    (rawName: string): ActionResult => {
      const parsed = userNameSchema.safeParse(rawName);
      if (!parsed.success) {
        return {
          ok: false,
          error: parsed.error.issues[0]?.message ?? 'Please enter a valid name.',
        };
      }
      commitState((prev) => ({ ...prev, name: parsed.data }));
      return { ok: true };
    },
    [commitState],
  );

  const openDoor = useCallback(
    (day: DoorDay): boolean => {
      if (!isDoorUnlocked(day, now)) return false;
      let didOpen = false;
      commitState((prev) => {
        if (prev.openedDoors.includes(day)) return prev;
        didOpen = true;
        return {
          ...prev,
          openedDoors: [...prev.openedDoors, day].sort((a, b) => a - b),
        };
      });
      return didOpen;
    },
    [commitState, now],
  );

  const placeDecoration = useCallback(
    (decorationId: DecorationId, col: number, row: number) => {
      const safeCol = Math.max(0, Math.min(ROOM_GRID_COLS - 1, Math.round(col)));
      const safeRow = Math.max(0, Math.min(ROOM_GRID_ROWS - 1, Math.round(row)));

      commitState((prev) => {
        const existingItem = prev.placements.find(
          (item) => item.decorationId === decorationId,
        );
        const occupant = prev.placements.find(
          (item) =>
            item.col === safeCol &&
            item.row === safeRow &&
            item.decorationId !== decorationId,
        );

        const nextPlacements = prev.placements.filter(
          (item) =>
            item.decorationId !== decorationId &&
            item.decorationId !== occupant?.decorationId,
        );

        nextPlacements.push({ decorationId, col: safeCol, row: safeRow });

        // If moving onto an occupied spot, swap the previous occupant to the old spot
        if (occupant && existingItem) {
          nextPlacements.push({
            decorationId: occupant.decorationId,
            col: existingItem.col,
            row: existingItem.row,
          });
        }

        return {
          ...prev,
          placements: nextPlacements,
        };
      });
    },
    [commitState],
  );

  const removeDecoration = useCallback(
    (decorationId: DecorationId) => {
      commitState((prev) => ({
        ...prev,
        placements: prev.placements.filter(
          (item) => item.decorationId !== decorationId,
        ),
      }));
    },
    [commitState],
  );

  const updateSettings = useCallback(
    (partial: Partial<UserSettings>) => {
      commitState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
    },
    [commitState],
  );

  const replaceState = useCallback((nextState: AppState): ActionResult => {
    const saved = saveAppState(nextState);
    if (!saved.ok) {
      setSaveError(saved.error ?? 'Could not save imported progress.');
      return { ok: false, error: saved.error };
    }
    setSaveError(null);
    setStorageWarning(null);
    setState(nextState);
    return { ok: true };
  }, []);

  const resetAll = useCallback(() => {
    clearAppState();
    setSaveError(null);
    setStorageWarning(null);
    setState(createDefaultState());
  }, []);

  const setDevDateOverride = useCallback((isoDate: string | null) => {
    if (!import.meta.env.DEV) return;
    setDevDateOverrideState(isoDate);
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      now,
      storageWarning,
      dismissStorageWarning: () => setStorageWarning(null),
      saveError,
      dismissSaveError: () => setSaveError(null),
      setName,
      openDoor,
      placeDecoration,
      removeDecoration,
      updateSettings,
      replaceState,
      resetAll,
      devDateOverride: import.meta.env.DEV ? devDateOverride : null,
      setDevDateOverride,
    }),
    [
      state,
      now,
      storageWarning,
      saveError,
      setName,
      openDoor,
      placeDecoration,
      removeDecoration,
      updateSettings,
      replaceState,
      resetAll,
      devDateOverride,
      setDevDateOverride,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
