import { z } from 'zod';
import { DECORATIONS } from '../content/decorations';
import {
  DECORATION_IDS,
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  STORAGE_VERSION,
  type AppState,
  type DecorationId,
  type DoorDay,
} from '../types/app';

const DECORATION_DAY_MAP = new Map<DecorationId, DoorDay>(
  DECORATIONS.map((item) => [item.id, item.day]),
);

export const MAX_IMPORT_BYTES = 64 * 1024; // 64 KB
export const MIN_NAME_LENGTH = 1;
export const MAX_NAME_LENGTH = 20;

export const userNameSchema = z
  .string()
  .trim()
  .min(MIN_NAME_LENGTH, 'Please enter a name (1 to 20 characters).')
  .max(MAX_NAME_LENGTH, 'Name must be 20 characters or fewer.');

export const decorationIdSchema = z.enum(DECORATION_IDS);

export const doorDaySchema = z
  .number()
  .int()
  .min(1)
  .max(24)
  .transform((value) => value as DoorDay);

export const placedDecorationSchema = z
  .object({
    decorationId: decorationIdSchema,
    col: z.number().int().min(0).max(ROOM_GRID_COLS - 1),
    row: z.number().int().min(0).max(ROOM_GRID_ROWS - 1),
  })
  .strict();

export const userSettingsSchema = z
  .object({
    snowEnabled: z.boolean(),
    soundEnabled: z.boolean(),
  })
  .strict();

export const appStateSchema: z.ZodType<AppState> = z
  .object({
    version: z.literal(STORAGE_VERSION),
    name: userNameSchema.nullable(),
    openedDoors: z
      .array(doorDaySchema)
      .max(24)
      .refine((days) => new Set(days).size === days.length, {
        message: 'Opened doors cannot contain duplicates.',
      }),
    placements: z
      .array(placedDecorationSchema)
      .max(DECORATION_IDS.length)
      .refine(
        (items) =>
          new Set(items.map((item) => item.decorationId)).size === items.length,
        {
          message: 'Each decoration can only be placed once.',
        },
      )
      .refine(
        (items) =>
          new Set(items.map((item) => `${item.col},${item.row}`)).size ===
          items.length,
        {
          message: 'Two decorations cannot occupy the same grid spot.',
        },
      ),
    settings: userSettingsSchema,
  })
  .strict()
  .refine(
    (state) => {
      const openedSet = new Set(state.openedDoors);
      return state.placements.every((item) => {
        const requiredDay = DECORATION_DAY_MAP.get(item.decorationId);
        return requiredDay !== undefined && openedSet.has(requiredDay);
      });
    },
    {
      message: 'Placed decorations must belong to opened advent doors.',
    },
  );
