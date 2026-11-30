import { describe, expect, it } from 'vitest';
import {
  catNameSchema,
  defaultCompanionCat,
  defaultCosmetics,
  defaultRoomLayouts,
  defaultStreakState,
  giftInputSchema,
  MAX_IMPORT_BYTES,
  userNameSchema,
} from '../schemas/storage';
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
  activeRoom: 'garden',
  roomLayouts: {
    ...defaultRoomLayouts(),
    living: [
      { itemId: 'santa-cat', col: 2, row: 3 },
      { itemId: 'armchair', col: 7, row: 5 },
    ],
    garden: [
      { itemId: 'snowman', col: 4, row: 4 },
      { itemId: 'lamp-post', col: 1, row: 3 },
    ],
  },
  cosmetics: {
    ...defaultCosmetics(),
    wallpaper: 'pine-tartan',
    catHat: 'gold-crown',
  },
  cat: {
    ...defaultCompanionCat(),
    name: 'Koko',
    coat: 'ginger',
    outfit: 'pine-sweater',
    petCount: 5,
  },
  streak: {
    ...defaultStreakState(),
    litDates: ['2026-12-01', '2026-12-02'],
    lastOpenedNoteDate: '2026-12-02',
  },
  gifts: [
    {
      id: 'gift-1',
      person: 'Alex',
      idea: 'Warm wool scarf',
      budget: 550,
      bought: false,
    },
  ],
  settings: {
    snowEnabled: true,
    soundEnabled: true,
  },
};

describe('userNameSchema, catNameSchema & giftInputSchema', () => {
  it('trims valid names and rejects empty or overly long names', () => {
    expect(userNameSchema.parse('  Joy  ')).toBe('Joy');
    expect(userNameSchema.safeParse('   ').success).toBe(false);
    expect(userNameSchema.safeParse('a'.repeat(21)).success).toBe(false);
    expect(catNameSchema.parse('  Mochi  ')).toBe('Mochi');
    expect(catNameSchema.safeParse('').success).toBe(false);
    expect(catNameSchema.safeParse('a'.repeat(17)).success).toBe(false);
  });

  it('validates gift entries and rejects negative budgets or empty fields', () => {
    expect(
      giftInputSchema.safeParse({
        person: '  Sam ',
        idea: 'Cocoa mug',
        budget: 350,
      }).success,
    ).toBe(true);
    expect(
      giftInputSchema.safeParse({ person: '', idea: 'Mug', budget: 150 }).success,
    ).toBe(false);
    expect(
      giftInputSchema.safeParse({ person: 'Sam', idea: 'Mug', budget: -5 })
        .success,
    ).toBe(false);
  });
});

describe('storage module (v3 & v1/v2 migration)', () => {
  it('returns default state when storage is empty', () => {
    const storage = createMemoryStorage();
    const result = loadAppState(storage);

    expect(result.ok).toBe(true);
    expect(result.state).toEqual(createDefaultState());
  });

  it('saves, loads, and clears valid v3 app state including 8x6 room coordinates, cat, and streak', () => {
    const storage = createMemoryStorage();
    expect(saveAppState(sampleState, storage)).toEqual({ ok: true });

    const loaded = loadAppState(storage);
    expect(loaded.ok).toBe(true);
    expect(loaded.state).toEqual(sampleState);

    clearAppState(storage);
    expect(loadAppState(storage).state).toEqual(createDefaultState());
  });

  it('automatically migrates legacy v2 storage into v3 without data loss', () => {
    const storage = createMemoryStorage();
    const legacyV2 = {
      version: 2,
      name: 'Bea',
      openedDoors: [1],
      activeRoom: 'kitchen',
      roomLayouts: {
        ...defaultRoomLayouts(),
        kitchen: [{ itemId: 'coffee-table', col: 3, row: 4 }],
      },
      cosmetics: {
        wallpaper: 'snow-stars',
        treeStyle: 'snow-frosted',
        skyMood: 'starry-night',
        catHat: 'gold-crown',
      },
      gifts: [
        { id: 'g1', person: 'Lia', idea: 'Candle', budget: 400, bought: true },
      ],
      settings: { snowEnabled: true, soundEnabled: false },
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(legacyV2));

    const loaded = loadAppState(storage);
    expect(loaded.ok).toBe(true);
    expect(loaded.migrated).toBe(true);
    expect(loaded.state.version).toBe(STORAGE_VERSION);
    expect(loaded.state.cat.hat).toBe('gold-crown');
    expect(loaded.state.gifts).toHaveLength(1);
    expect(loaded.state.streak.litDates).toEqual([]);
  });

  it('automatically migrates legacy v1 storage into v3 without data loss', () => {
    const storage = createMemoryStorage();
    const legacyV1 = {
      version: 1,
      name: 'Kai',
      openedDoors: [1, 9],
      placements: [
        { decorationId: 'santa-cat', col: 2, row: 3 },
        { decorationId: 'snowman', col: 5, row: 4 },
      ],
      settings: { snowEnabled: false, soundEnabled: true },
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(legacyV1));

    const loaded = loadAppState(storage);
    expect(loaded.ok).toBe(true);
    expect(loaded.migrated).toBe(true);
    expect(loaded.state.version).toBe(STORAGE_VERSION);
    expect(loaded.state.name).toBe('Kai');
    expect(loaded.state.roomLayouts.living).toEqual([
      { itemId: 'santa-cat', col: 2, row: 3 },
      { itemId: 'snowman', col: 5, row: 4 },
    ]);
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
  it('round-trips a valid v3 export JSON back into storage', () => {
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

  it('rejects invalid payloads (duplicates, locked special rewards, out-of-bounds coords) without changing storage', () => {
    const storage = createMemoryStorage();
    saveAppState(sampleState, storage);

    const badPayloads: unknown[] = [
      { ...sampleState, openedDoors: [1, 1] },
      {
        ...sampleState,
        roomLayouts: {
          ...defaultRoomLayouts(),
          living: [{ itemId: 'armchair', col: 8, row: 0 }], // col max is 7
        },
      },
      {
        ...sampleState,
        roomLayouts: {
          ...defaultRoomLayouts(),
          garden: [{ itemId: 'aurora-crystal-tree', col: 2, row: 4 }], // reward not yet unlocked
        },
      },
      { ...sampleState, extraInjectedField: 'nope' },
    ];

    for (const payload of badPayloads) {
      const result = importAppState(JSON.stringify(payload), undefined, storage);
      expect(result.ok).toBe(false);
    }

    expect(loadAppState(storage).state).toEqual(sampleState);
  });
});
