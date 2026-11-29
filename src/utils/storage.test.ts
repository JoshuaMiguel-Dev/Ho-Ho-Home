import { describe, expect, it } from 'vitest';
import { MAX_IMPORT_BYTES, userNameSchema } from '../schemas/storage';
import { STORAGE_VERSION, type AppState } from '../types/app';
import {
  clearAppState,
  createDefaultState,
  exportAppState,
  importAppState,
  loadAppState,
  parseImportJson,
  saveAppState,
  STORAGE_KEY,
} from './storage';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

const sampleState: AppState = {
  version: STORAGE_VERSION,
  name: 'Mina',
  openedDoors: [1, 9],
  placements: [
    { decorationId: 'santa-cat', col: 2, row: 3 },
    { decorationId: 'snowman', col: 4, row: 4 },
  ],
  settings: {
    snowEnabled: true,
    soundEnabled: false,
  },
};

describe('userNameSchema', () => {
  it('trims valid names and rejects empty or overly long names', () => {
    expect(userNameSchema.parse('  Joy  ')).toBe('Joy');
    expect(userNameSchema.safeParse('   ').success).toBe(false);
    expect(userNameSchema.safeParse('a'.repeat(21)).success).toBe(false);
    expect(userNameSchema.safeParse('a'.repeat(20)).success).toBe(true);
  });
});

describe('storage module', () => {
  it('returns default state when storage is empty', () => {
    const storage = createMemoryStorage();
    const result = loadAppState(storage);

    expect(result.ok).toBe(true);
    expect(result.state).toEqual(createDefaultState());
  });

  it('saves, loads, and clears valid app state', () => {
    const storage = createMemoryStorage();
    expect(saveAppState(sampleState, storage)).toEqual({ ok: true });

    const loaded = loadAppState(storage);
    expect(loaded.ok).toBe(true);
    expect(loaded.state).toEqual(sampleState);

    clearAppState(storage);
    expect(loadAppState(storage).state).toEqual(createDefaultState());
  });

  it('recovers gracefully from corrupted JSON or invalid schema in storage', () => {
    const storage = createMemoryStorage();
    storage.setItem(STORAGE_KEY, '{not valid json');

    const corruptResult = loadAppState(storage);
    expect(corruptResult.ok).toBe(false);
    expect(corruptResult.state).toEqual(createDefaultState());

    storage.setItem(STORAGE_KEY, JSON.stringify({ ...sampleState, version: 99 }));
    const wrongVersion = loadAppState(storage);
    expect(wrongVersion.ok).toBe(false);
    expect(wrongVersion.state).toEqual(createDefaultState());
  });
});

describe('export and import validation', () => {
  it('round-trips a valid export JSON back into storage', () => {
    const storage = createMemoryStorage();
    const exported = exportAppState(sampleState);
    const imported = importAppState(exported, undefined, storage);

    expect(imported.ok).toBe(true);
    expect(imported.state).toEqual(sampleState);
    expect(loadAppState(storage).state).toEqual(sampleState);
  });

  it('rejects oversized files and leaves existing storage untouched', () => {
    const storage = createMemoryStorage();
    saveAppState(sampleState, storage);

    const oversized = parseImportJson('{}', MAX_IMPORT_BYTES + 1);
    expect(oversized.ok).toBe(false);
    expect(oversized.error).toMatch(/too large/i);

    const attempt = importAppState('{"bad":true}', MAX_IMPORT_BYTES + 10, storage);
    expect(attempt.ok).toBe(false);
    expect(loadAppState(storage).state).toEqual(sampleState);
  });

  it('rejects invalid payloads (duplicates, bad grid coords, unknown items, extra keys) without changing storage', () => {
    const storage = createMemoryStorage();
    saveAppState(sampleState, storage);

    const badPayloads: unknown[] = [
      { ...sampleState, openedDoors: [1, 1] },
      { ...sampleState, openedDoors: [25] },
      { ...sampleState, placements: [{ decorationId: 'unknown-item', col: 0, row: 0 }] },
      { ...sampleState, placements: [{ decorationId: 'santa-cat', col: 99, row: 0 }] },
      {
        ...sampleState,
        placements: [
          { decorationId: 'santa-cat', col: 1, row: 1 },
          { decorationId: 'snowman', col: 1, row: 1 },
        ],
      },
      { ...sampleState, extraInjectedField: 'nope' },
      {
        ...sampleState,
        openedDoors: [1],
        placements: [{ decorationId: 'star-topper', col: 0, row: 0 }],
      },
    ];

    for (const payload of badPayloads) {
      const result = importAppState(JSON.stringify(payload), undefined, storage);
      expect(result.ok).toBe(false);
    }

    expect(loadAppState(storage).state).toEqual(sampleState);
  });
});
