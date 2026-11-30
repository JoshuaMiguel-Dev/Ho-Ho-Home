import { z } from 'zod';
import { DECORATIONS } from '../content/decorations';
import {
  CAT_COAT_IDS,
  CAT_HAT_IDS,
  CAT_OUTFIT_IDS,
  CAT_PERSONALITY_IDS,
  DECORATION_IDS,
  PLACEABLE_IDS,
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  ROOM_IDS,
  SKY_MOOD_IDS,
  SPECIAL_REWARD_IDS,
  STORAGE_VERSION,
  TREE_STYLE_IDS,
  WALLPAPER_IDS,
  type AppState,
  type CompanionCatState,
  type DecorationId,
  type DoorDay,
  type PlacedItem,
  type RoomCosmetics,
  type RoomLayouts,
  type StreakState,
} from '../types/app';

export const MAX_IMPORT_BYTES = 64 * 1024; // 64 KB
export const MIN_NAME_LENGTH = 1;
export const MAX_NAME_LENGTH = 20;
export const MAX_CAT_NAME_LENGTH = 16;
export const MAX_GIFTS = 100;
export const MAX_GIFT_BUDGET = 100_000;

const DECORATION_DAY_MAP = new Map<DecorationId, DoorDay>(
  DECORATIONS.map((item) => [item.id, item.day]),
);

const DECORATION_ID_SET = new Set<string>(DECORATION_IDS);
const SPECIAL_REWARD_SET = new Set<string>(SPECIAL_REWARD_IDS);
const ISO_DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const userNameSchema = z
  .string()
  .trim()
  .min(MIN_NAME_LENGTH, 'Please enter a name (1 to 20 characters).')
  .max(MAX_NAME_LENGTH, 'Name must be 20 characters or fewer.');

export const catNameSchema = z
  .string()
  .trim()
  .min(1, 'Please give your cat a name (1 to 16 characters).')
  .max(MAX_CAT_NAME_LENGTH, 'Cat name must be 16 characters or fewer.');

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

export const companionCatSchema: z.ZodType<CompanionCatState> = z
  .object({
    name: catNameSchema,
    coat: z.enum(CAT_COAT_IDS),
    hat: z.enum(CAT_HAT_IDS),
    outfit: z.enum(CAT_OUTFIT_IDS),
    personality: z.enum(CAT_PERSONALITY_IDS),
    petCount: z.number().int().min(0).max(1_000_000),
  })
  .strict();

export const streakStateSchema: z.ZodType<StreakState> = z
  .object({
    litDates: z
      .array(z.string().regex(ISO_DATE_KEY_REGEX))
      .max(400)
      .refine((dates) => new Set(dates).size === dates.length, {
        message: 'Streak dates must be unique.',
      }),
    lastOpenedNoteDate: z.string().regex(ISO_DATE_KEY_REGEX).nullable(),
    rewardClaimed: z.boolean(),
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

function allPlacedItemsAllowed(
  openedDoors: readonly DoorDay[],
  rewardUnlocked: boolean,
  placements: readonly PlacedItem[],
): boolean {
  const openedSet = new Set(openedDoors);
  return placements.every((item) => {
    if (SPECIAL_REWARD_SET.has(item.itemId)) return rewardUnlocked;
    if (!DECORATION_ID_SET.has(item.itemId)) return true;
    const requiredDay = DECORATION_DAY_MAP.get(item.itemId as DecorationId);
    return requiredDay !== undefined && openedSet.has(requiredDay);
  });
}

export const appStateV3Schema: z.ZodType<AppState> = z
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
    cat: companionCatSchema,
    streak: streakStateSchema,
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
    (state) => {
      const rewardUnlocked =
        state.streak.rewardClaimed || state.streak.litDates.length >= 7;
      return ROOM_IDS.every((roomId) =>
        allPlacedItemsAllowed(
          state.openedDoors,
          rewardUnlocked,
          state.roomLayouts[roomId],
        ),
      );
    },
    {
      message: 'Placed decorations must be unlocked first.',
    },
  );

// Legacy v2 schema for seamless migration to v3
const legacyV2Schema = z
  .object({
    version: z.literal(2),
    name: userNameSchema.nullable(),
    openedDoors: z
      .array(doorDaySchema)
      .max(24)
      .refine((days) => new Set(days).size === days.length),
    activeRoom: roomIdSchema,
    roomLayouts: roomLayoutsSchema,
    cosmetics: z
      .object({
        wallpaper: z.enum(WALLPAPER_IDS),
        treeStyle: z.enum(TREE_STYLE_IDS),
        skyMood: z.enum(['twilight-snow', 'starry-night', 'morning-frost']),
        catHat: z.enum(['santa', 'reindeer-beanie', 'gold-crown', 'cozy-scarf']),
      })
      .strict(),
    gifts: z.array(giftItemSchema).max(MAX_GIFTS),
    settings: userSettingsSchema,
  })
  .strict();

// Legacy v1 schema for seamless migration to v3
const legacyV1PlacementSchema = z
  .object({
    decorationId: decorationIdSchema,
    col: z.number().int().min(0).max(6),
    row: z.number().int().min(0).max(4),
  })
  .strict();

const legacyV1Schema = z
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

export function defaultCompanionCat(): CompanionCatState {
  return {
    name: 'Mochi',
    coat: 'cream',
    hat: 'santa',
    outfit: 'cranberry-scarf',
    personality: 'playful',
    petCount: 0,
  };
}

export function defaultStreakState(): StreakState {
  return {
    litDates: [],
    lastOpenedNoteDate: null,
    rewardClaimed: false,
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
 * Validates v3 state or migrates legacy v2 / v1 saves & backups into v3.
 */
export function parseAndMigrateAppState(
  input: unknown,
): { success: true; data: AppState; migrated: boolean } | { success: false } {
  const v3 = appStateV3Schema.safeParse(input);
  if (v3.success) {
    return { success: true, data: v3.data, migrated: false };
  }

  const v2 = legacyV2Schema.safeParse(input);
  if (v2.success) {
    const migrated: AppState = {
      version: STORAGE_VERSION,
      name: v2.data.name,
      openedDoors: v2.data.openedDoors,
      activeRoom: v2.data.activeRoom,
      roomLayouts: v2.data.roomLayouts,
      cosmetics: v2.data.cosmetics,
      cat: {
        ...defaultCompanionCat(),
        hat: v2.data.cosmetics.catHat,
      },
      streak: defaultStreakState(),
      gifts: v2.data.gifts,
      settings: v2.data.settings,
    };
    const checked = appStateV3Schema.safeParse(migrated);
    if (checked.success) {
      return { success: true, data: checked.data, migrated: true };
    }
  }

  const v1 = legacyV1Schema.safeParse(input);
  if (v1.success) {
    const migrated: AppState = {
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
      cat: defaultCompanionCat(),
      streak: defaultStreakState(),
      gifts: [],
      settings: v1.data.settings,
    };
    return { success: true, data: migrated, migrated: true };
  }

  return { success: false };
}

export const appStateSchema = appStateV3Schema;
