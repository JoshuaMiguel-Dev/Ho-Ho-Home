import { describe, expect, it } from 'vitest';
import {
  defaultCosmetics,
  defaultRoomLayouts,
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
      { itemId: 'armchair', col: 0, row: 4 },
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
  gifts: [
    {
      id: 'gift-1',
      person: 'Alex',
      idea: 'Warm wool scarf',
      budget: 28.5,
      bought: false,
    },
  ],
  settings: {
    snowEnabled: true,
    soundEnabled: true,
  },
};

describe('userNameSchema & giftInputSchema', () => {
  it('trims valid names and rejects empty or overly long names', () => {
    expect(userNameSchema.parse('  Joy  ')).toBe('Joy');
    expect(userNameSchema.safeParse('   ').success).toBe(false);
    expect(userNameSchema.safeParse('a'.repeat(21)).success).toBe(false);
    expect(userNameSchema.safeParse('a'.repeat(20)).success).toBe(true);
  });

  it('validates gift entries and rejects negative budgets or empty fields', () => {
    expect(
      giftInputSchema.safeParse({
        person: '  Sam ',
        idea: 'Cocoa mug',
        budget: 15,
      }).success,
    ).toBe(true);
    expect(
      giftInputSchema.safeParse({ person: '', idea: 'Mug', budget: 15 }).success,
    ).toBe(false);
    expect(
      giftInputSchema.safeParse({ person: 'Sam', idea: 'Mug', budget: -5 })
        .success,
    ).toBe(false);
  });
});

describe('storage module (v2 & v1 migration)', () => {
  it('returns default state when storage is empty', () => {
    const storage = createMemoryStorage();
    const result = loadAppState(storage);

    expect(result.ok).toBe(true);
    expect(result.state).toEqual(createDefaultState());
  });

  it('saves, loads, and clears valid v2 app state with rooms, furniture, cosmetics, and gifts', () => {
    const storage = createMemoryStorage();
    expect(saveAppState(sampleState, storage)).toEqual({ ok: true });

    const loaded = loadAppState(storage);
    expect(loaded.ok).toBe(true);
    expect(loaded.state).toEqual(sampleState);

    clearAppState(storage);
    expect(loadAppState(storage).state).toEqual(createDefaultState());
  });

  it('automatically migrates legacy v1 storage into v2 without data loss', () => {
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
    expect(loaded.state.activeRoom).toBe('living');
    expect(loaded.state.roomLayouts.living).toEqual([
      { itemId: 'santa-cat', col: 2, row: 3 },
      { itemId: 'snowman', col: 5, row: 4 },
    ]);
    expect(loaded.state.roomLayouts.garden).toEqual([]);
    expect(loaded.state.settings.snowEnabled).toBe(false);
  });

  it('allows placing furniture items even when zero advent doors are opened', () => {
    const storage = createMemoryStorage();
    const stateWithFurniture: AppState = {
      ...createDefaultState(),
      name: 'Jo',
      roomLayouts: {
        ...defaultRoomLayouts(),
        garden: [{ itemId: 'garden-bench', col: 2, row: 4 }],
      },
    };
    expect(saveAppState(stateWithFurniture, storage)).toEqual({ ok: true });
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
  it('round-trips a valid v2 export JSON back into storage', () => {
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

  it('rejects invalid payloads (duplicates, bad grid coords, locked decorations, extra keys) without changing storage', () => {
    const storage = createMemoryStorage();
    saveAppState(sampleState, storage);

    const badPayloads: unknown[] = [
      { ...sampleState, openedDoors: [1, 1] },
      { ...sampleState, openedDoors: [25] },
      {
        ...sampleState,
        roomLayouts: {
          ...defaultRoomLayouts(),
          living: [{ itemId: 'unknown-item', col: 0, row: 0 }],
        },
      },
      {
        ...sampleState,
        roomLayouts: {
          ...defaultRoomLayouts(),
          living: [{ itemId: 'armchair', col: 99, row: 0 }],
        },
      },
      {
        ...sampleState,
        roomLayouts: {
          ...defaultRoomLayouts(),
          garden: [
            { itemId: 'armchair', col: 1, row: 1 },
            { itemId: 'lamp-post', col: 1, row: 1 },
          ],
        },
      },
      { ...sampleState, extraInjectedField: 'nope' },
      {
        ...sampleState,
        openedDoors: [1],
        roomLayouts: {
          ...defaultRoomLayouts(),
          bedroom: [{ itemId: 'star-topper', col: 0, row: 0 }],
        },
      },
    ];

    for (const payload of badPayloads) {
      const result = importAppState(JSON.stringify(payload), undefined, storage);
      expect(result.ok).toBe(false);
    }

    expect(loadAppState(storage).state).toEqual(sampleState);
  });
});
