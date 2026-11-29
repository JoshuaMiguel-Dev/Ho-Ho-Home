import type { DecorationId, DoorDay } from '../types/app';

export interface DecorationItem {
  day: DoorDay;
  id: DecorationId;
  name: string;
  description: string;
  adventMessage: string;
}

export const DECORATIONS: readonly DecorationItem[] = [
  {
    day: 1,
    id: 'santa-cat',
    name: 'Santa Hat Cat',
    description: 'A plump little house cat wearing a floppy holiday hat.',
    adventMessage:
      'Ho ho, welcome to December! Stretch your shoulders and sip something warm today.',
  },
  {
    day: 2,
    id: 'fairy-lights',
    name: 'Twinkle Lights',
    description: 'Five glowing bulbs strung along a cozy cord.',
    adventMessage:
      'Text someone you miss—even a quick "thinking of you" brightens a whole afternoon.',
  },
  {
    day: 3,
    id: 'red-stocking',
    name: 'Cranberry Stocking',
    description: 'A knitted red stocking with a soft cream cuff.',
    adventMessage:
      'Write down one small thing that made you smile this week.',
  },
  {
    day: 4,
    id: 'cocoa-mug',
    name: 'Hot Cocoa Mug',
    description: 'Steaming cocoa topped with three tiny marshmallows.',
    adventMessage:
      'Make yourself your favorite warm drink and take five quiet minutes with no phone.',
  },
  {
    day: 5,
    id: 'holly-wreath',
    name: 'Holly Wreath',
    description: 'Pine greens tied with a cheerful cranberry bow.',
    adventMessage:
      'Give a sincere compliment to the next friend or coworker you talk to.',
  },
  {
    day: 6,
    id: 'gingerbread',
    name: 'Gingerbread Friend',
    description: 'A sweet spiced cookie pal with neat cream icing.',
    adventMessage:
      'Play a song that makes you feel cozy while you tidy one tiny corner.',
  },
  {
    day: 7,
    id: 'pillar-candle',
    name: 'Warm Candle',
    description: 'A soft cream candle with a gentle golden flame.',
    adventMessage:
      'Pause and take three slow breaths—December does not need to be rushed.',
  },
  {
    day: 8,
    id: 'candy-cane',
    name: 'Candy Cane',
    description: 'A striped peppermint cane tied with a tiny pine ribbon.',
    adventMessage:
      'Treat yourself to a little sweet snack today—no occasion required.',
  },
  {
    day: 9,
    id: 'snowman',
    name: 'Cozy Snowman',
    description: 'A round snowman bundled up in a cranberry scarf.',
    adventMessage:
      'Step outside for two minutes of fresh air and notice the sky.',
  },
  {
    day: 10,
    id: 'green-stocking',
    name: 'Pine Stocking',
    description: 'A forest-green stocking ready for the fireplace mantel.',
    adventMessage:
      'Leave a nice note or voice message for a friend who always shows up for you.',
  },
  {
    day: 11,
    id: 'cookie-plate',
    name: 'Cookie Plate',
    description: 'A snow-blue saucer piled with iced holiday cookies.',
    adventMessage:
      'Share a snack, a recipe, or a good meme with the group chat today.',
  },
  {
    day: 12,
    id: 'knitted-mitten',
    name: 'Knitted Mitten',
    description: 'A chunky stitched mitten made for chilly walks.',
    adventMessage:
      'Halfway through the calendar! Put on your comfiest socks tonight.',
  },
  {
    day: 13,
    id: 'jingle-bell',
    name: 'Golden Bell',
    description: 'A bright brass bell tucked into two pine leaves.',
    adventMessage:
      'Celebrate one small task you finished recently that felt tricky.',
  },
  {
    day: 14,
    id: 'snow-globe',
    name: 'Mini Snow Globe',
    description: 'A tiny pine tree inside a frosty glass dome.',
    adventMessage:
      'Look back at a favorite photo from this year and remember how it felt.',
  },
  {
    day: 15,
    id: 'ribbon-present',
    name: 'Ribbon Present',
    description: 'A cream parcel wrapped up with a bouncy cranberry bow.',
    adventMessage:
      'Do one tiny favor for tomorrow-you before heading to bed tonight.',
  },
  {
    day: 16,
    id: 'robin-bird',
    name: 'Winter Robin',
    description: 'A round little robin perched with a pine sprig.',
    adventMessage:
      'Check in on a friend you have not heard from in a little while.',
  },
  {
    day: 17,
    id: 'pinecone',
    name: 'Frosted Pinecone',
    description: 'A woodland pinecone dusted with fresh snow.',
    adventMessage:
      'Take a slow walk without hurrying anywhere—let your mind wander.',
  },
  {
    day: 18,
    id: 'cozy-cushion',
    name: 'Plaid Cushion',
    description: 'A squishy holiday throw pillow with gold corner tassels.',
    adventMessage:
      'Claim the softest spot on the couch tonight and queue up a comfort watch.',
  },
  {
    day: 19,
    id: 'paper-lantern',
    name: 'Star Lantern',
    description: 'A warm folded paper star ready to hang by the window.',
    adventMessage:
      'Turn off the harsh overhead lights for an hour and enjoy a softer glow.',
  },
  {
    day: 20,
    id: 'wooden-train',
    name: 'Tiny Toy Train',
    description: 'A painted wooden locomotive with golden wheels.',
    adventMessage:
      'Make a playful wish for the new year—even a tiny, silly one counts.',
  },
  {
    day: 21,
    id: 'nutcracker',
    name: 'Little Nutcracker',
    description: 'A friendly toy guard in pine green and cranberry.',
    adventMessage:
      'Stand tall and give yourself credit for everything you handled this year.',
  },
  {
    day: 22,
    id: 'polka-present',
    name: 'Polka-Dot Present',
    description: 'A tall pine gift box dotted with cheerful gold spots.',
    adventMessage:
      'Think of one kind thing someone did for you this year and thank them.',
  },
  {
    day: 23,
    id: 'mini-sled',
    name: 'Wooden Sled',
    description: 'A little winter sled carrying a tied-up parcel.',
    adventMessage:
      'Almost Christmas Eve! Slow down, dim the lights, and enjoy the cozy buzz.',
  },
  {
    day: 24,
    id: 'star-topper',
    name: 'Golden Star',
    description: 'A smiling gold star made to crown the Christmas tree.',
    adventMessage:
      'Ho ho home at last! Place the golden star and have the warmest Christmas Eve.',
  },
] as const;

const DECORATION_BY_ID = new Map<DecorationId, DecorationItem>(
  DECORATIONS.map((item) => [item.id, item]),
);

const DECORATION_BY_DAY = new Map<DoorDay, DecorationItem>(
  DECORATIONS.map((item) => [item.day, item]),
);

export function getDecorationById(id: DecorationId): DecorationItem {
  const item = DECORATION_BY_ID.get(id);
  if (!item) {
    throw new Error(`Unknown decoration id: ${id}`);
  }
  return item;
}

export function getDecorationForDay(day: DoorDay): DecorationItem {
  const item = DECORATION_BY_DAY.get(day);
  if (!item) {
    throw new Error(`Unknown advent day: ${day}`);
  }
  return item;
}

export function getUnlockedDecorations(
  openedDoors: readonly DoorDay[],
): DecorationItem[] {
  const openedSet = new Set(openedDoors);
  return DECORATIONS.filter((item) => openedSet.has(item.day));
}
