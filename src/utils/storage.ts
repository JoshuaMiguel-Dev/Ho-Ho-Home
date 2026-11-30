import {
  appStateV3Schema,
  defaultCompanionCat,
  defaultCosmetics,
  defaultRoomLayouts,
  defaultStreakState,
  MAX_IMPORT_BYTES,
  parseAndMigrateAppState,
} from '../schemas/storage';
import { STORAGE_VERSION, type AppState } from '../types/app';

export const STORAGE_KEY = 'ho-ho-home:state' as const;

export interface LoadStateResult {
  ok: boolean;
  state: AppState;
  migrated?: boolean;
  error?: string;
}

export interface SaveStateResult {
  ok: boolean;
  error?: string;
}

export interface ImportStateResult {
  ok: boolean;
  state?: AppState;
  migrated?: boolean;
  error?: string;
}

export function createDefaultState(): AppState {
  return {
    version: STORAGE_VERSION,
    name: null,
    openedDoors: [],
    activeRoom: 'living',
    roomLayouts: defaultRoomLayouts(),
    cosmetics: defaultCosmetics(),
    cat: defaultCompanionCat(),
    streak: defaultStreakState(),
    gifts: [],
    settings: {
      snowEnabled: true,
      soundEnabled: false,
    },
  };
}

function getDefaultStorage(): Storage | null {
  try {
    return typeof globalThis !== 'undefined' && 'localStorage' in globalThis
      ? globalThis.localStorage
      : null;
  } catch {
    return null;
  }
}

export function loadAppState(
  storage: Storage | null = getDefaultStorage(),
): LoadStateResult {
  if (!storage) {
    return {
      ok: false,
      state: createDefaultState(),
      error: 'Browser storage is unavailable.',
    };
  }

  let raw: string | null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return {
      ok: false,
      state: createDefaultState(),
      error: 'Could not read saved data from this browser.',
    };
  }

  if (raw === null) {
    return { ok: true, state: createDefaultState() };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {
      ok: false,
      state: createDefaultState(),
      error: 'Saved data was corrupted and could not be loaded.',
    };
  }

  const validated = parseAndMigrateAppState(parsed);
  if (!validated.success) {
    return {
      ok: false,
      state: createDefaultState(),
      error: 'Saved data did not match the expected format.',
    };
  }

  if (validated.migrated) {
    saveAppState(validated.data, storage);
  }

  return { ok: true, state: validated.data, migrated: validated.migrated };
}

export function saveAppState(
  state: AppState,
  storage: Storage | null = getDefaultStorage(),
): SaveStateResult {
  const validated = appStateV3Schema.safeParse(state);
  if (!validated.success) {
    return {
      ok: false,
      error: 'Could not save because the app state is invalid.',
    };
  }

  if (!storage) {
    return { ok: false, error: 'Browser storage is unavailable.' };
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(validated.data));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Could not save progress. Browser storage may be full or blocked.',
    };
  }
}

export function clearAppState(storage: Storage | null = getDefaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors during reset
  }
}

export function exportAppState(state: AppState): string {
  const validated = appStateV3Schema.parse(state);
  return JSON.stringify(validated, null, 2);
}

export function parseImportJson(rawText: string, byteSize?: number): ImportStateResult {
  const actualBytes = byteSize ?? new TextEncoder().encode(rawText).byteLength;
  if (actualBytes > MAX_IMPORT_BYTES) {
    return {
      ok: false,
      error: 'Backup file is too large (maximum size is 64 KB).',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: 'That file is not valid JSON.',
    };
  }

  const validated = parseAndMigrateAppState(parsed);
  if (!validated.success) {
    return {
      ok: false,
      error: 'Backup file format is invalid or from an unsupported version.',
    };
  }

  return { ok: true, state: validated.data, migrated: validated.migrated };
}

export function importAppState(
  rawText: string,
  byteSize?: number,
  storage: Storage | null = getDefaultStorage(),
): ImportStateResult {
  const parsed = parseImportJson(rawText, byteSize);
  if (!parsed.ok || !parsed.state) {
    return parsed;
  }

  const saved = saveAppState(parsed.state, storage);
  if (!saved.ok) {
    return { ok: false, error: saved.error };
  }

  return { ok: true, state: parsed.state, migrated: parsed.migrated };
}
