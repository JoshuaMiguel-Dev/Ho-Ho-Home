export const STORAGE_VERSION = 1 as const;
export const ROOM_GRID_COLS = 7 as const;
export const ROOM_GRID_ROWS = 5 as const;

export const DECORATION_IDS = [
  'santa-cat',
  'snowman',
  'gingerbread',
  'star-topper',
  'fairy-lights',
  'red-stocking',
  'green-stocking',
  'ribbon-present',
  'polka-present',
  'pillar-candle',
  'holly-wreath',
  'cocoa-mug',
  'candy-cane',
  'snow-globe',
  'knitted-mitten',
  'jingle-bell',
  'cookie-plate',
  'pinecone',
  'wooden-train',
  'nutcracker',
  'robin-bird',
  'paper-lantern',
  'cozy-cushion',
  'mini-sled',
] as const;

export type DecorationId = (typeof DECORATION_IDS)[number];

export type DoorDay =
  | 1 | 2 | 3 | 4 | 5 | 6
  | 7 | 8 | 9 | 10 | 11 | 12
  | 13 | 14 | 15 | 16 | 17 | 18
  | 19 | 20 | 21 | 22 | 23 | 24;

export interface PlacedDecoration {
  decorationId: DecorationId;
  col: number;
  row: number;
}

export interface UserSettings {
  snowEnabled: boolean;
  soundEnabled: boolean;
}

export interface AppState {
  version: typeof STORAGE_VERSION;
  name: string | null;
  openedDoors: DoorDay[];
  placements: PlacedDecoration[];
  settings: UserSettings;
}

export type DoorAvailability = 'opened' | 'unlocked' | 'locked';

export interface DoorStatusInfo {
  day: DoorDay;
  status: DoorAvailability;
  unlockDate: Date;
  isToday: boolean;
  formattedDate: string;
}

export type CountdownPhase = 'before-christmas' | 'christmas' | 'after-christmas';

export interface CountdownInfo {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  year: number;
}
