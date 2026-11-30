export const STORAGE_VERSION = 3 as const;
export const ROOM_GRID_COLS = 8 as const;
export const ROOM_GRID_ROWS = 6 as const;

export const ROOM_IDS = ['living', 'bedroom', 'kitchen', 'garden'] as const;
export type RoomId = (typeof ROOM_IDS)[number];

export const WALLPAPER_IDS = [
  'cream-stripe',
  'pine-tartan',
  'snow-stars',
  'cocoa-wood',
  'cranberry-stripe',
  'gingerbread-check',
  'midnight-gold',
] as const;
export type WallpaperId = (typeof WALLPAPER_IDS)[number];

export const TREE_STYLE_IDS = [
  'classic-pine',
  'snow-frosted',
  'golden-glow',
  'berry-ribbon',
  'frosted-mint',
] as const;
export type TreeStyleId = (typeof TREE_STYLE_IDS)[number];

export const SKY_MOOD_IDS = [
  'twilight-snow',
  'starry-night',
  'morning-frost',
  'cozy-sunrise',
  'berry-sunset',
  'aurora-glow',
] as const;
export type SkyMoodId = (typeof SKY_MOOD_IDS)[number];

export const CAT_HAT_IDS = [
  'santa',
  'reindeer-beanie',
  'gold-crown',
  'cozy-scarf',
  'elf-cap',
  'chef-toque',
  'none',
] as const;
export type CatHatId = (typeof CAT_HAT_IDS)[number];

export const CAT_COAT_IDS = [
  'cream',
  'ginger',
  'tuxedo',
  'snow',
  'calico',
  'silver-tabby',
] as const;
export type CatCoatId = (typeof CAT_COAT_IDS)[number];

export const CAT_OUTFIT_IDS = [
  'none',
  'cranberry-scarf',
  'pine-sweater',
  'bell-collar',
  'winter-cape',
  'baker-apron',
  'starlight-wings',
] as const;
export type CatOutfitId = (typeof CAT_OUTFIT_IDS)[number];

export const CAT_PERSONALITY_IDS = [
  'playful',
  'sleepy',
  'snack-lover',
  'tree-guard',
] as const;
export type CatPersonalityId = (typeof CAT_PERSONALITY_IDS)[number];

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

export const FURNITURE_IDS = [
  'armchair',
  'plush-sofa',
  'bookshelf',
  'coffee-table',
  'cocoa-bar',
  'floor-lamp',
  'vintage-radio',
  'gift-stack',
  'cuckoo-clock',
  'cat-bed',
  'rocking-chair',
  'garden-bench',
  'snow-arch',
  'garden-snowman',
  'wooden-sled',
  'lamp-post',
  'birdhouse',
  'mailbox',
  'potted-holly',
  'firewood-rack',
] as const;

export type FurnitureId = (typeof FURNITURE_IDS)[number];

export const SPECIAL_REWARD_IDS = ['aurora-crystal-tree'] as const;
export type SpecialRewardId = (typeof SPECIAL_REWARD_IDS)[number];

export const PLACEABLE_IDS = [
  ...DECORATION_IDS,
  ...FURNITURE_IDS,
  ...SPECIAL_REWARD_IDS,
] as const;
export type PlaceableId = (typeof PLACEABLE_IDS)[number];

export type DoorDay =
  | 1 | 2 | 3 | 4 | 5 | 6
  | 7 | 8 | 9 | 10 | 11 | 12
  | 13 | 14 | 15 | 16 | 17 | 18
  | 19 | 20 | 21 | 22 | 23 | 24;

export interface PlacedItem {
  itemId: PlaceableId;
  col: number;
  row: number;
}

export type RoomLayouts = Record<RoomId, PlacedItem[]>;

export interface RoomCosmetics {
  wallpaper: WallpaperId;
  treeStyle: TreeStyleId;
  skyMood: SkyMoodId;
  catHat: CatHatId;
}

export interface CompanionCatState {
  name: string;
  coat: CatCoatId;
  hat: CatHatId;
  outfit: CatOutfitId;
  personality: CatPersonalityId;
  petCount: number;
}

export interface StreakState {
  /** Local ISO dates (YYYY-MM-DD) when the user lit their daily Christmas bulb */
  litDates: string[];
  /** Last local ISO date (YYYY-MM-DD) when the user opened the Daily Note */
  lastOpenedNoteDate: string | null;
  /** Whether the 7-day Christmas Lights Special Reward has been claimed */
  rewardClaimed: boolean;
}

export interface GiftItem {
  id: string;
  person: string;
  idea: string;
  budget: number;
  bought: boolean;
}

export interface UserSettings {
  snowEnabled: boolean;
  soundEnabled: boolean;
}

export interface AppState {
  version: typeof STORAGE_VERSION;
  name: string | null;
  openedDoors: DoorDay[];
  activeRoom: RoomId;
  roomLayouts: RoomLayouts;
  cosmetics: RoomCosmetics;
  cat: CompanionCatState;
  streak: StreakState;
  gifts: GiftItem[];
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

export interface NewYearCountdownInfo {
  isNewYearsDay: boolean;
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
}
