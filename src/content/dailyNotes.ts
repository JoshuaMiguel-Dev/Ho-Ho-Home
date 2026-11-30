export interface DailyNote {
  title: string;
  message: string;
  tinyAction: string;
}

/**
 * 31 original, warm everyday-living & motivational notes.
 * December 1–25 have seasonal warmth; any other day cycles gently
 * by day-of-year so every single day until Christmas feels fresh.
 */
const DECEMBER_NOTES: Record<number, DailyNote> = {
  1: {
    title: 'A Fresh December Morning',
    message:
      'You do not have to do everything at once. Small, steady steps still carry you all the way home.',
    tinyAction: 'Drink a full glass of water and unclench your jaw.',
  },
  2: {
    title: 'Gentle Pace',
    message:
      'Rest is not something you have to earn at the end of exhaustion—it is part of living well.',
    tinyAction: 'Take two slow breaths before checking your next message.',
  },
  3: {
    title: 'Kindness Counts Twice',
    message:
      'A tiny kindness given freely warms the person who receives it and softens the heart that gave it.',
    tinyAction: 'Send a quick thank-you to someone who helped you lately.',
  },
  4: {
    title: 'Quiet Progress',
    message:
      'Even on days that feel ordinary, you are growing in ways that only show up when you look back.',
    tinyAction: 'Write down one small win from the last 24 hours.',
  },
  5: {
    title: 'Make Room for Joy',
    message:
      'Cozy moments rarely announce themselves—notice the warm mug, the soft light, or a good laugh.',
    tinyAction: 'Savor one meal or snack today without rushing.',
  },
  6: {
    title: 'Let Go of Perfect',
    message:
      'Done with warmth beats perfect and stressful every single time.',
    tinyAction: 'Pick one tiny task you avoided and do just the first two minutes.',
  },
  7: {
    title: 'Check Your Shoulders',
    message:
      'Half of our tiredness comes from carrying tomorrow’s worries inside today’s hours.',
    tinyAction: 'Drop your shoulders, roll your neck, and stretch your hands.',
  },
  8: {
    title: 'Be Your Own Friend',
    message:
      'Speak to yourself today with the same patience you would offer a tired friend.',
    tinyAction: 'Replace one harsh thought today with "I am learning as I go."',
  },
  9: {
    title: 'Little Rituals',
    message:
      'Lighting a small spark each day builds a bright habit before you even realize it.',
    tinyAction: 'Tidy one small surface so your eyes have a calm place to land.',
  },
  10: {
    title: 'Notice the Good',
    message:
      'Your attention is precious—give a little more of it to what is steady, kind, and true.',
    tinyAction: 'Spot three things in the room right now that you appreciate.',
  },
  11: {
    title: 'Energy Is Seasonal',
    message:
      'Not every day is meant for sprinting. Winter reminds us that slowing down is natural.',
    tinyAction: 'Plan one calm 10-minute break for tonight.',
  },
  12: {
    title: 'Halfway Warmth',
    message:
      'Look how far you have come this year—even the bumpy chapters taught you resilience.',
    tinyAction: 'Put on your favorite cozy song while you move around.',
  },
  13: {
    title: 'Honest Boundaries',
    message:
      'Saying "not right now" to something draining is saying "yes" to your peace.',
    tinyAction: 'Protect 15 minutes of screen-free quiet today.',
  },
  14: {
    title: 'Warm Connections',
    message:
      'People remember how safe and welcome they felt around you far longer than any gift.',
    tinyAction: 'Ask a friend how they are really doing today.',
  },
  15: {
    title: 'Fresh Air Reset',
    message:
      'When your thoughts feel tangled, changing your scenery for five minutes works wonders.',
    tinyAction: 'Look out a window or step outside and notice the sky.',
  },
  16: {
    title: 'Curiosity Over Worry',
    message:
      'Instead of asking "what if it goes wrong?", try asking "what might go surprisingly right?"',
    tinyAction: 'Try one tiny new thing—a recipe, song, or route.',
  },
  17: {
    title: 'Lighten the Load',
    message:
      'You are allowed to set down expectations that no longer fit who you are becoming.',
    tinyAction: 'Cross off or postpone one non-essential chore guilt-free.',
  },
  18: {
    title: 'Gratitude Anchors',
    message:
      'Joy grows faster when we name it out loud, even when the moment is small.',
    tinyAction: 'Tell someone one specific thing you admire about them.',
  },
  19: {
    title: 'Keep Your Spark',
    message:
      'Playfulness is not just for kids—making room for silly, cute things keeps life bright.',
    tinyAction: 'Give your cozy cat a pet and rearrange one corner for fun.',
  },
  20: {
    title: 'Steady Heart',
    message:
      'Busy weeks pass faster when you focus on one caring thing right in front of you.',
    tinyAction: 'Prepare one small comfort for tomorrow morning.',
  },
  21: {
    title: 'Longest Night, Brightest Lights',
    message:
      'Even the shortest winter days hold plenty of room for warmth, laughter, and hope.',
    tinyAction: 'Turn on a warm lamp and let yourself unwind early tonight.',
  },
  22: {
    title: 'Enough Already',
    message:
      'You do not need a grand gesture to make the season meaningful—your presence is already enough.',
    tinyAction: 'Take five slow breaths and enjoy being right where you are.',
  },
  23: {
    title: 'Almost There',
    message:
      'Let the final rush soften. The best holiday memories usually happen in the quiet pauses.',
    tinyAction: 'Send a warm holiday greeting to someone far away.',
  },
  24: {
    title: 'Christmas Eve Glow',
    message:
      'Ho ho, pause and soak it in—you made it through another whole year with heart.',
    tinyAction: 'Dim the lights, sip something warm, and enjoy the calm.',
  },
  25: {
    title: 'Merry Christmas!',
    message:
      'Wishing you peace, good food, warm company, and a heart full of gentle cheer today.',
    tinyAction: 'Share a genuine hug, smile, or kind message with someone you love.',
  },
};

const EVERYDAY_NOTES: readonly DailyNote[] = [
  {
    title: 'Start Softly',
    message:
      'Every good day begins with one small choice to be kind to yourself before the rush begins.',
    tinyAction: 'Drink a glass of water and stretch your arms overhead.',
  },
  {
    title: 'One Thing at a Time',
    message:
      'Multitasking steals peace; giving one small task your full calm focus feels lighter and faster.',
    tinyAction: 'Pick just one priority for the next hour.',
  },
  {
    title: 'Small Joys Add Up',
    message:
      'Happiness is rarely one giant event—it is stitched together from tiny warm moments.',
    tinyAction: 'Notice one small thing that smells, tastes, or looks nice today.',
  },
  {
    title: 'You Are Doing Better Than You Think',
    message:
      'You survived 100% of your tough days so far. Give yourself credit for your quiet strength.',
    tinyAction: 'Name one hard thing you handled well recently.',
  },
  {
    title: 'Breathe In Calm',
    message:
      'When your mind races ahead, your breath is always right here to bring you gently back.',
    tinyAction: 'Inhale for 4 counts, hold for 2, exhale slowly for 6.',
  },
  {
    title: 'Warmth Travels',
    message:
      'A sincere smile or short check-in text can completely turn around someone else’s afternoon.',
    tinyAction: 'Message a friend just to wish them a good day.',
  },
];

export function getDailyNoteForDate(date: Date): DailyNote {
  if (date.getMonth() === 11) {
    const decNote = DECEMBER_NOTES[date.getDate()];
    if (decNote) return decNote;
  }
  const daySeed =
    date.getFullYear() * 366 + date.getMonth() * 31 + date.getDate();
  return EVERYDAY_NOTES[daySeed % EVERYDAY_NOTES.length];
}
