import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  catNameSchema,
  giftInputSchema,
  MAX_GIFTS,
  userNameSchema,
} from '../schemas/storage';
import {
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  type AppState,
  type CompanionCatState,
  type DoorDay,
  type GiftItem,
  type PlaceableId,
  type RoomCosmetics,
  type RoomId,
  type UserSettings,
} from '../types/app';
import { isDoorUnlocked } from '../utils/dates';
import {
  clearAppState,
  createDefaultState,
  loadAppState,
  saveAppState,
} from '../utils/storage';
import { addLitDate, toLocalDateKey } from '../utils/streak';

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
  setActiveRoom: (room: RoomId) => void;
  placeItem: (itemId: PlaceableId, col: number, row: number) => void;
  removeItem: (itemId: PlaceableId) => void;
  updateCosmetics: (partial: Partial<RoomCosmetics>) => void;
  setCatName: (rawName: string) => ActionResult;
  updateCat: (partial: Partial<Omit<CompanionCatState, 'name' | 'petCount'>>) => void;
  petCat: () => void;
  openDailyNote: () => void;
  lightTodaysBulb: () => void;
  claimStreakReward: () => void;
  addGift: (input: { person: string; idea: string; budget: number }) => ActionResult;
  toggleGiftBought: (giftId: string) => void;
  deleteGift: (giftId: string) => void;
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

function createGiftId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `gift-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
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

  const setActiveRoom = useCallback(
    (room: RoomId) => {
      commitState((prev) =>
        prev.activeRoom === room ? prev : { ...prev, activeRoom: room },
      );
    },
    [commitState],
  );

  const placeItem = useCallback(
    (itemId: PlaceableId, col: number, row: number) => {
      const safeCol = Math.max(0, Math.min(ROOM_GRID_COLS - 1, Math.round(col)));
      const safeRow = Math.max(0, Math.min(ROOM_GRID_ROWS - 1, Math.round(row)));

      commitState((prev) => {
        const room = prev.activeRoom;
        const current = prev.roomLayouts[room];
        const existingItem = current.find((item) => item.itemId === itemId);
        const occupant = current.find(
          (item) =>
            item.col === safeCol &&
            item.row === safeRow &&
            item.itemId !== itemId,
        );

        const nextRoomItems = current.filter(
          (item) =>
            item.itemId !== itemId && item.itemId !== occupant?.itemId,
        );

        nextRoomItems.push({ itemId, col: safeCol, row: safeRow });

        if (occupant && existingItem) {
          nextRoomItems.push({
            itemId: occupant.itemId,
            col: existingItem.col,
            row: existingItem.row,
          });
        }

        return {
          ...prev,
          roomLayouts: {
            ...prev.roomLayouts,
            [room]: nextRoomItems,
          },
        };
      });
    },
    [commitState],
  );

  const removeItem = useCallback(
    (itemId: PlaceableId) => {
      commitState((prev) => {
        const room = prev.activeRoom;
        return {
          ...prev,
          roomLayouts: {
            ...prev.roomLayouts,
            [room]: prev.roomLayouts[room].filter(
              (item) => item.itemId !== itemId,
            ),
          },
        };
      });
    },
    [commitState],
  );

  const updateCosmetics = useCallback(
    (partial: Partial<RoomCosmetics>) => {
      commitState((prev) => ({
        ...prev,
        cosmetics: { ...prev.cosmetics, ...partial },
        cat:
          partial.catHat !== undefined
            ? { ...prev.cat, hat: partial.catHat }
            : prev.cat,
      }));
    },
    [commitState],
  );

  const setCatName = useCallback(
    (rawName: string): ActionResult => {
      const parsed = catNameSchema.safeParse(rawName);
      if (!parsed.success) {
        return {
          ok: false,
          error: parsed.error.issues[0]?.message ?? 'Please enter a valid cat name.',
        };
      }
      commitState((prev) => ({
        ...prev,
        cat: { ...prev.cat, name: parsed.data },
      }));
      return { ok: true };
    },
    [commitState],
  );

  const updateCat = useCallback(
    (partial: Partial<Omit<CompanionCatState, 'name' | 'petCount'>>) => {
      commitState((prev) => ({
        ...prev,
        cat: { ...prev.cat, ...partial },
        cosmetics:
          partial.hat !== undefined
            ? { ...prev.cosmetics, catHat: partial.hat }
            : prev.cosmetics,
      }));
    },
    [commitState],
  );

  const petCat = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      cat: { ...prev.cat, petCount: Math.min(1_000_000, prev.cat.petCount + 1) },
    }));
  }, [commitState]);

  const openDailyNote = useCallback(() => {
    const todayKey = toLocalDateKey(now);
    commitState((prev) => ({
      ...prev,
      streak: {
        ...prev.streak,
        lastOpenedNoteDate: todayKey,
        litDates: addLitDate(prev.streak.litDates, todayKey),
      },
    }));
  }, [commitState, now]);

  const lightTodaysBulb = useCallback(() => {
    const todayKey = toLocalDateKey(now);
    commitState((prev) => ({
      ...prev,
      streak: {
        ...prev.streak,
        litDates: addLitDate(prev.streak.litDates, todayKey),
      },
    }));
  }, [commitState, now]);

  const claimStreakReward = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      streak: {
        ...prev.streak,
        rewardClaimed: true,
      },
    }));
  }, [commitState]);

  const addGift = useCallback(
    (input: { person: string; idea: string; budget: number }): ActionResult => {
      if (state.gifts.length >= MAX_GIFTS) {
        return {
          ok: false,
          error: `You can store up to ${MAX_GIFTS} gifts in your list.`,
        };
      }
      const parsed = giftInputSchema.safeParse(input);
      if (!parsed.success) {
        return {
          ok: false,
          error:
            parsed.error.issues[0]?.message ?? 'Please check the gift details.',
        };
      }
      const newGift: GiftItem = {
        id: createGiftId(),
        person: parsed.data.person,
        idea: parsed.data.idea,
        budget: Math.round(parsed.data.budget * 100) / 100,
        bought: false,
      };
      commitState((prev) => ({
        ...prev,
        gifts: [newGift, ...prev.gifts],
      }));
      return { ok: true };
    },
    [commitState, state.gifts.length],
  );

  const toggleGiftBought = useCallback(
    (giftId: string) => {
      commitState((prev) => ({
        ...prev,
        gifts: prev.gifts.map((gift) =>
          gift.id === giftId ? { ...gift, bought: !gift.bought } : gift,
        ),
      }));
    },
    [commitState],
  );

  const deleteGift = useCallback(
    (giftId: string) => {
      commitState((prev) => ({
        ...prev,
        gifts: prev.gifts.filter((gift) => gift.id !== giftId),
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
      setActiveRoom,
      placeItem,
      removeItem,
      updateCosmetics,
      setCatName,
      updateCat,
      petCat,
      openDailyNote,
      lightTodaysBulb,
      claimStreakReward,
      addGift,
      toggleGiftBought,
      deleteGift,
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
      setActiveRoom,
      placeItem,
      removeItem,
      updateCosmetics,
      setCatName,
      updateCat,
      petCat,
      openDailyNote,
      lightTodaysBulb,
      claimStreakReward,
      addGift,
      toggleGiftBought,
      deleteGift,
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
