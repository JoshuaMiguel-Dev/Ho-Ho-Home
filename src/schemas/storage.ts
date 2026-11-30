import { z } from 'zod';
import { DECORATIONS } from '../content/decorations';
import {
  CAT_HAT_IDS,
  DECORATION_IDS,
  PLACEABLE_IDS,
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  ROOM_IDS,
  SKY_MOOD_IDS,
  STORAGE_VERSION,
  TREE_STYLE_IDS,
  WALLPAPER_IDS,
  type AppState,
  type DecorationId,
  type DoorDay,
  type PlacedItem,
  type RoomCosmetics,
  type RoomLayouts,
} from '../types/app';

export const MAX_IMPORT_BYTES = 64 * 1024; // 64 KB
export const MIN_NAME_LENGTH = 1;
export const MAX_NAME_LENGTH = 20;
export const MAX_GIFTS = 100;
export const MAX_GIFT_BUDGET = 100_000;

const DECORATION_DAY_MAP = new Map<DecorationId, DoorDay>(
  DECORATIONS.map((item) => [item.id, item.day]),
);

const DECORATION_ID_SET = new Set<string>(DECORATION_IDS);

export const userNameSchema = z
  .string()
  .trim()
  .min(MIN_NAME_LENGTH, 'Please enter a name (1 to 20 characters).')
  .max(MAX_NAME_LENGTH, 'Name must be 20 characters or fewer.');

export const decorationIdSchema = z.enum(DECORATION_IDS);
export const placeableIdSchema = z.enum(PLACEABLE_IDS);
export const roomIdSchema = z.enum(ROOM_IDS);

export const doorDaySchema = z
  .number()
  .int()
  .min(1)
  .max(24)
  .transform((value) => value as DoorDay);

export const placedItemSchema = z
  .object({
    itemId: placeableIdSchema,
    col: z.number().int().min(0).max(ROOM_GRID_COLS - 1),
    row: z.number().int().min(0).max(ROOM_GRID_ROWS - 1),
  })
  .strict();

function roomPlacementArraySchema() {
  return z
    .array(placedItemSchema)
    .max(PLACEABLE_IDS.length)
    .refine(
      (items) => new Set(items.map((item) => item.itemId)).size === items.length,
      { message: 'Each item can only be placed once per room.' },
    )
    .refine(
      (items) =>
        new Set(items.map((item) => `${item.col},${item.row}`)).size ===
        items.length,
      { message: 'Two items cannot occupy the same grid spot.' },
    );
}

export const roomLayoutsSchema: z.ZodType<RoomLayouts> = z
  .object({
    living: roomPlacementArraySchema(),
    bedroom: roomPlacementArraySchema(),
    kitchen: roomPlacementArraySchema(),
    garden: roomPlacementArraySchema(),
  })
  .strict();

export const roomCosmeticsSchema: z.ZodType<RoomCosmetics> = z
  .object({
    wallpaper: z.enum(WALLPAPER_IDS),
    treeStyle: z.enum(TREE_STYLE_IDS),
    skyMood: z.enum(SKY_MOOD_IDS),
    catHat: z.enum(CAT_HAT_IDS),
  })
  .strict();

export const giftInputSchema = z
  .object({
    person: z
      .string()
      .trim()
      .min(1, 'Please enter who this gift is for.')
      .max(40, 'Person name must be 40 characters or fewer.'),
    idea: z
      .string()
      .trim()
      .min(1, 'Please enter a gift idea.')
      .max(80, 'Gift idea must be 80 characters or fewer.'),
    budget: z
      .number()
      .finite('Budget must be a valid number.')
      .min(0, 'Budget cannot be negative.')
      .max(MAX_GIFT_BUDGET, `Budget must be ${MAX_GIFT_BUDGET} or less.`),
  })
  .strict();

export const giftItemSchema = z
  .object({
    id: z.string().min(1).max(64),
    person: z.string().trim().min(1).max(40),
    idea: z.string().trim().min(1).max(80),
    budget: z.number().finite().min(0).max(MAX_GIFT_BUDGET),
    bought: z.boolean(),
  })
  .strict();

export const userSettingsSchema = z
  .object({
    snowEnabled: z.boolean(),
    soundEnabled: z.boolean(),
  })
  .strict();

function allPlacedDecorationsUnlocked(
  openedDoors: readonly DoorDay[],
  placements: readonly PlacedItem[],
): boolean {
  const openedSet = new Set(openedDoors);
  return placements.every((item) => {
    if (!DECORATION_ID_SET.has(item.itemId)) return true;
    const requiredDay = DECORATION_DAY_MAP.get(item.itemId as DecorationId);
    return requiredDay !== undefined && openedSet.has(requiredDay);
  });
}

export const appStateV2Schema: z.ZodType<AppState> = z
  .object({
    version: z.literal(STORAGE_VERSION),
    name: userNameSchema.nullable(),
    openedDoors: z
      .array(doorDaySchema)
      .max(24)
      .refine((days) => new Set(days).size === days.length, {
        message: 'Opened doors cannot contain duplicates.',
      }),
    activeRoom: roomIdSchema,
    roomLayouts: roomLayoutsSchema,
    cosmetics: roomCosmeticsSchema,
    gifts: z
      .array(giftItemSchema)
      .max(MAX_GIFTS)
      .refine(
        (items) => new Set(items.map((g) => g.id)).size === items.length,
        { message: 'Gift IDs must be unique.' },
      ),
    settings: userSettingsSchema,
  })
  .strict()
  .refine(
    (state) =>
      ROOM_IDS.every((roomId) =>
        allPlacedDecorationsUnlocked(state.openedDoors, state.roomLayouts[roomId]),
      ),
    {
      message: 'Placed advent decorations must belong to opened doors.',
    },
  );

// Legacy v1 schema for automatic migration to v2
const legacyV1PlacementSchema = z
  .object({
    decorationId: decorationIdSchema,
    col: z.number().int().min(0).max(ROOM_GRID_COLS - 1),
    row: z.number().int().min(0).max(ROOM_GRID_ROWS - 1),
  })
  .strict();

const appStateV1Schema = z
  .object({
    version: z.literal(1),
    name: userNameSchema.nullable(),
    openedDoors: z
      .array(doorDaySchema)
      .max(24)
      .refine((days) => new Set(days).size === days.length),
    placements: z
      .array(legacyV1PlacementSchema)
      .max(DECORATION_IDS.length)
      .refine(
        (items) =>
          new Set(items.map((i) => i.decorationId)).size === items.length,
      )
      .refine(
        (items) =>
          new Set(items.map((i) => `${i.col},${i.row}`)).size === items.length,
      ),
    settings: userSettingsSchema,
  })
  .strict()
  .refine((state) => {
    const openedSet = new Set(state.openedDoors);
    return state.placements.every((item) => {
      const requiredDay = DECORATION_DAY_MAP.get(item.decorationId);
      return requiredDay !== undefined && openedSet.has(requiredDay);
    });
  });

export function defaultCosmetics(): RoomCosmetics {
  return {
    wallpaper: 'cream-stripe',
    treeStyle: 'classic-pine',
    skyMood: 'twilight-snow',
    catHat: 'santa',
  };
}

export function defaultRoomLayouts(): RoomLayouts {
  return {
    living: [],
    bedroom: [],
    kitchen: [],
    garden: [],
  };
}

/**
 * Validates either current v2 state or legacy v1 state,
 * migrating v1 saves/backups seamlessly into v2.
 */
export function parseAndMigrateAppState(
  input: unknown,
): { success: true; data: AppState; migrated: boolean } | { success: false } {
  const v2 = appStateV2Schema.safeParse(input);
  if (v2.success) {
    return { success: true, data: v2.data, migrated: false };
  }

  const v1 = appStateV1Schema.safeParse(input);
  if (v1.success) {
    const migratedState: AppState = {
      version: STORAGE_VERSION,
      name: v1.data.name,
      openedDoors: v1.data.openedDoors,
      activeRoom: 'living',
      roomLayouts: {
        ...defaultRoomLayouts(),
        living: v1.data.placements.map((p) => ({
          itemId: p.decorationId,
          col: p.col,
          row: p.row,
        })),
      },
      cosmetics: defaultCosmetics(),
      gifts: [],
      settings: v1.data.settings,
    };
    return { success: true, data: migratedState, migrated: true };
  }

  return { success: false };
}

export const appStateSchema = appStateV2Schema;
