import type {
  CatHatId,
  FurnitureId,
  PlaceableId,
  RoomId,
  SkyMoodId,
  TreeStyleId,
  WallpaperId,
} from '../types/app';

export interface FurnitureItem {
  id: FurnitureId;
  name: string;
  category: 'indoor' | 'garden';
  description: string;
}

export const FURNITURE_ITEMS: readonly FurnitureItem[] = [
  {
    id: 'armchair',
    name: 'Cozy Armchair',
    category: 'indoor',
    description: 'A plump cranberry reading chair made for warm blankets.',
  },
  {
    id: 'bookshelf',
    name: 'Pine Bookshelf',
    category: 'indoor',
    description: 'A neat wooden shelf packed with winter storybooks.',
  },
  {
    id: 'coffee-table',
    name: 'Tea Table',
    category: 'indoor',
    description: 'A round wooden table just right for cocoa and cookies.',
  },
  {
    id: 'floor-lamp',
    name: 'Warm Lamp',
    category: 'indoor',
    description: 'A glowing gold shade lamp to soften chilly evenings.',
  },
  {
    id: 'cat-bed',
    name: 'Cat Basket',
    category: 'indoor',
    description: 'A braided cushion basket for afternoon cat naps.',
  },
  {
    id: 'rocking-chair',
    name: 'Rocking Chair',
    category: 'indoor',
    description: 'A classic cottage rocker for slow snowy nights.',
  },
  {
    id: 'garden-bench',
    name: 'Snowy Bench',
    category: 'garden',
    description: 'A frost-dusted garden bench overlooking the cottage.',
  },
  {
    id: 'lamp-post',
    name: 'Garden Lantern',
    category: 'garden',
    description: 'A cozy iron post with a glowing golden snow lantern.',
  },
  {
    id: 'birdhouse',
    name: 'Birdhouse',
    category: 'garden',
    description: 'A painted pine house welcoming little winter robins.',
  },
  {
    id: 'mailbox',
    name: 'Holiday Mailbox',
    category: 'garden',
    description: 'A cranberry postbox waiting for holiday cards.',
  },
  {
    id: 'potted-holly',
    name: 'Potted Holly',
    category: 'garden',
    description: 'A round evergreen shrub dotted with bright berries.',
  },
  {
    id: 'firewood-rack',
    name: 'Firewood Stack',
    category: 'garden',
    description: 'Split birch and oak logs stacked neat for the hearth.',
  },
] as const;

const FURNITURE_BY_ID = new Map<FurnitureId, FurnitureItem>(
  FURNITURE_ITEMS.map((item) => [item.id, item]),
);

export function getFurnitureById(id: FurnitureId): FurnitureItem {
  const found = FURNITURE_BY_ID.get(id);
  if (!found) {
    throw new Error(`Unknown furniture id: ${id}`);
  }
  return found;
}

export interface RoomMeta {
  id: RoomId;
  label: string;
  title: string;
  subtitle: string;
}

export const ROOMS: readonly RoomMeta[] = [
  {
    id: 'living',
    label: 'Living',
    title: 'Cozy Living Room',
    subtitle: 'Hearth glow, snowy window, and your holiday tree.',
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    title: 'Attic Loft Bedroom',
    subtitle: 'Quilted blankets, warm lamp, and frosted attic window.',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    title: 'Baking Kitchen',
    subtitle: 'Warm oven, cottage shelves, and cinnamon-sweet vibes.',
  },
  {
    id: 'garden',
    label: 'Garden',
    title: 'Snowy Front Garden',
    subtitle: 'Fresh snowbanks, cottage porch, and outdoor pine.',
  },
] as const;

export const WALLPAPER_OPTIONS: ReadonlyArray<{
  id: WallpaperId;
  label: string;
  swatch: string;
}> = [
  { id: 'cream-stripe', label: 'Cream Stripe', swatch: '#FFF8EC' },
  { id: 'pine-tartan', label: 'Pine Cottage', swatch: '#DCE7DD' },
  { id: 'snow-stars', label: 'Snowy Stars', swatch: '#DCEBF5' },
  { id: 'cocoa-wood', label: 'Warm Timber', swatch: '#EAD6BC' },
];

export const TREE_STYLE_OPTIONS: ReadonlyArray<{
  id: TreeStyleId;
  label: string;
  swatch: string;
}> = [
  { id: 'classic-pine', label: 'Classic Pine', swatch: '#1F4D3A' },
  { id: 'snow-frosted', label: 'Snow Frosted', swatch: '#DCEBF5' },
  { id: 'golden-glow', label: 'Golden Sparkle', swatch: '#E8B04B' },
];

export const SKY_MOOD_OPTIONS: ReadonlyArray<{
  id: SkyMoodId;
  label: string;
  swatch: string;
  rewardOnly?: boolean;
}> = [
  { id: 'twilight-snow', label: 'Winter Dusk', swatch: '#DCEBF5' },
  { id: 'starry-night', label: 'Starry Night', swatch: '#28455C' },
  { id: 'morning-frost', label: 'Frosty Morning', swatch: '#EAF4FA' },
  {
    id: 'aurora-glow',
    label: 'Aurora Sky',
    swatch: '#1F4D3A',
    rewardOnly: true,
  },
];

export const CAT_HAT_OPTIONS: ReadonlyArray<{
  id: CatHatId;
  label: string;
}> = [
  { id: 'santa', label: 'Santa Hat' },
  { id: 'reindeer-beanie', label: 'Pine Beanie' },
  { id: 'gold-crown', label: 'Star Crown' },
  { id: 'cozy-scarf', label: 'Cozy Bow' },
  { id: 'none', label: 'No Hat' },
];

export interface PlaceableDisplayMetrics {
  /** Multiplier relative to one 100x100 room grid cell */
  scale: number;
  /** Floor/surface items anchor to cell bottom; hanging items center */
  anchor: 'bottom' | 'center';
}

const HANGING_OR_WALL_ITEMS = new Set<PlaceableId>([
  'star-topper',
  'fairy-lights',
  'red-stocking',
  'green-stocking',
  'holly-wreath',
  'knitted-mitten',
  'paper-lantern',
]);

const PLACEABLE_SCALE_MAP: Partial<Record<PlaceableId, number>> = {
  // Tall standing furniture & garden posts
  bookshelf: 1.42,
  'floor-lamp': 1.42,
  'lamp-post': 1.45,
  'aurora-crystal-tree': 1.24,
  // Medium floor & yard furniture
  armchair: 1.28,
  'rocking-chair': 1.28,
  'garden-bench': 1.28,
  birdhouse: 1.22,
  mailbox: 1.22,
  'potted-holly': 1.16,
  'firewood-rack': 1.15,
  'coffee-table': 1.15,
  'cat-bed': 1.05,
  // Small tabletop & tree keepsakes
  'cocoa-mug': 0.76,
  'cookie-plate': 0.78,
  'pillar-candle': 0.78,
  'candy-cane': 0.8,
  'snow-globe': 0.8,
  'jingle-bell': 0.76,
  pinecone: 0.76,
  'robin-bird': 0.78,
};

export function getPlaceableMetrics(id: PlaceableId): PlaceableDisplayMetrics {
  return {
    scale: PLACEABLE_SCALE_MAP[id] ?? 0.96,
    anchor: HANGING_OR_WALL_ITEMS.has(id) ? 'center' : 'bottom',
  };
}
