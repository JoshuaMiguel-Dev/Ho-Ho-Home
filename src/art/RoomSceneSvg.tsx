import { defaultCosmetics } from '../schemas/storage';
import type { RoomCosmetics, RoomId } from '../types/app';

interface RoomSceneSvgProps {
  room?: RoomId;
  cosmetics?: RoomCosmetics;
}

const WALL_PALETTE = {
  'cream-stripe': { base: '#FFF8EC', stripe: '#F2E4CE', lower: '#F6E8D2' },
  'pine-tartan': { base: '#E3EFE6', stripe: '#CFE1D4', lower: '#D8E7DC' },
  'snow-stars': { base: '#EBF4FB', stripe: '#DCEBF5', lower: '#E1EEF8' },
  'cocoa-wood': { base: '#F2E2CE', stripe: '#E4CEB2', lower: '#E6CFAF' },
  'cranberry-stripe': { base: '#FCF0EE', stripe: '#F1D0CE', lower: '#F5DFDC' },
  'gingerbread-check': { base: '#F7E7D0', stripe: '#E7CCA7', lower: '#EDD7BA' },
  'midnight-gold': { base: '#273E52', stripe: '#E8B04B', lower: '#1F3345' },
} as const;

const SKY_PALETTE = {
  'twilight-snow': { sky: '#DCEBF5', moon: '#E8B04B', star: '#FFF8EC', hill: '#FFF8EC', aurora: false },
  'starry-night': { sky: '#28455C', moon: '#E8B04B', star: '#FFF8EC', hill: '#DCEBF5', aurora: false },
  'morning-frost': { sky: '#EAF4FA', moon: '#E8B04B', star: '#B3262E', hill: '#FFF8EC', aurora: false },
  'cozy-sunrise': { sky: '#F6D8B8', moon: '#FFF8EC', star: '#E8B04B', hill: '#FFF8EC', aurora: false },
  'berry-sunset': { sky: '#E8B7B2', moon: '#FFF8EC', star: '#E8B04B', hill: '#F7ECE6', aurora: false },
  'aurora-glow': { sky: '#183834', moon: '#E8B04B', star: '#E8B04B', hill: '#DCEBF5', aurora: true },
} as const;

function WallBackdrop({ wallpaper }: { wallpaper: RoomCosmetics['wallpaper'] }) {
  const colors = WALL_PALETTE[wallpaper];
  return (
    <>
      <rect x="0" y="0" width="700" height="365" fill={colors.base} />
      {wallpaper === 'snow-stars' || wallpaper === 'midnight-gold' ? (
        <g fill={colors.stripe} opacity={wallpaper === 'midnight-gold' ? 0.85 : 1}>
          <circle cx="70" cy="70" r="5.5" />
          <circle cx="205" cy="95" r="4.5" />
          <circle cx="345" cy="65" r="5.5" />
          <circle cx="495" cy="92" r="4.5" />
          <circle cx="635" cy="72" r="5.5" />
          <circle cx="135" cy="185" r="4.5" />
          <circle cx="430" cy="170" r="4.5" />
          <circle cx="620" cy="195" r="5.5" />
        </g>
      ) : wallpaper === 'gingerbread-check' ? (
        <g opacity="0.45" fill={colors.stripe}>
          <rect x="0" y="0" width="700" height="24" />
          <rect x="0" y="72" width="700" height="24" />
          <rect x="0" y="144" width="700" height="24" />
          <rect x="0" y="216" width="700" height="24" />
          <rect x="40" y="0" width="24" height="300" />
          <rect x="140" y="0" width="24" height="300" />
          <rect x="240" y="0" width="24" height="300" />
          <rect x="340" y="0" width="24" height="300" />
          <rect x="440" y="0" width="24" height="300" />
          <rect x="540" y="0" width="24" height="300" />
          <rect x="640" y="0" width="24" height="300" />
        </g>
      ) : (
        <g opacity="0.48">
          <rect x="35" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="105" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="175" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="245" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="315" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="385" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="455" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="525" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="595" y="0" width="24" height="365" fill={colors.stripe} />
          <rect x="665" y="0" width="24" height="365" fill={colors.stripe} />
        </g>
      )}
      <rect x="0" y="295" width="700" height="70" fill={colors.lower} />
      <line x1="0" y1="295" x2="700" y2="295" stroke="#4A2F27" strokeWidth="3.5" />
      <rect x="0" y="352" width="700" height="14" fill="#EBD7BC" />
      <line x1="0" y1="352" x2="700" y2="352" stroke="#4A2F27" strokeWidth="3" />
    </>
  );
}

function WoodFloor() {
  return (
    <>
      <rect x="0" y="365" width="700" height="135" fill="#D9B48F" />
      <line x1="0" y1="365" x2="700" y2="365" stroke="#4A2F27" strokeWidth="4" />
      <g stroke="#4A2F27" strokeWidth="2" opacity="0.32">
        <line x1="0" y1="402" x2="700" y2="402" />
        <line x1="0" y1="440" x2="700" y2="440" />
        <line x1="0" y1="478" x2="700" y2="478" />
        <line x1="120" y1="365" x2="120" y2="402" />
        <line x1="360" y1="365" x2="360" y2="402" />
        <line x1="580" y1="365" x2="580" y2="402" />
        <line x1="220" y1="402" x2="220" y2="440" />
        <line x1="490" y1="402" x2="490" y2="440" />
      </g>
    </>
  );
}

function TreeVisual({
  cx,
  baseY,
  scale = 1,
  treeStyle,
}: {
  cx: number;
  baseY: number;
  scale?: number;
  treeStyle: RoomCosmetics['treeStyle'];
}) {
  const leafFill =
    treeStyle === 'frosted-mint'
      ? '#4D8A73'
      : treeStyle === 'snow-frosted'
        ? '#2A5E49'
        : '#1F4D3A';
  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
      <rect x="-14" y="-32" width="28" height="32" rx="4" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4" />
      <path d="M-40 -6 H40 L32 38 H-32 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="4" strokeLinejoin="round" />
      <rect x="-46" y="-14" width="92" height="14" rx="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="4" />
      <path d="M0 -146 L86 -26 C62 -14 30 -14 0 -18 C-30 -14 -62 -14 -86 -26 Z" fill={leafFill} stroke="#4A2F27" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M0 -208 L70 -104 C46 -94 22 -94 0 -98 C-22 -94 -46 -94 -70 -104 Z" fill={leafFill} stroke="#4A2F27" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M0 -264 L52 -174 C34 -166 16 -166 0 -169 C-16 -166 -34 -166 -52 -174 Z" fill={leafFill} stroke="#4A2F27" strokeWidth="4.5" strokeLinejoin="round" />

      {treeStyle === 'snow-frosted' ? (
        <>
          <path d="M-46 -174 Q 0 -160 46 -174" stroke="#DCEBF5" strokeWidth="9" strokeLinecap="round" />
          <path d="M-64 -104 Q 0 -88 64 -104" stroke="#DCEBF5" strokeWidth="9" strokeLinecap="round" />
          <path d="M-78 -26 Q 0 -10 78 -26" stroke="#DCEBF5" strokeWidth="9" strokeLinecap="round" />
        </>
      ) : treeStyle === 'golden-glow' ? (
        <>
          <circle cx="-18" cy="-196" r="5" fill="#E8B04B" />
          <circle cx="22" cy="-184" r="5" fill="#FFF8EC" />
          <circle cx="-30" cy="-126" r="5.5" fill="#E8B04B" />
          <circle cx="6" cy="-134" r="5" fill="#FFF8EC" />
          <circle cx="38" cy="-118" r="5.5" fill="#E8B04B" />
          <circle cx="-44" cy="-54" r="6" fill="#E8B04B" />
          <circle cx="0" cy="-64" r="5.5" fill="#FFF8EC" />
          <circle cx="44" cy="-50" r="6" fill="#E8B04B" />
        </>
      ) : treeStyle === 'berry-ribbon' ? (
        <>
          <path d="M-36 -184 Q 0 -170 38 -188" stroke="#B3262E" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M-54 -116 Q 0 -98 56 -122" stroke="#B3262E" strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <path d="M-68 -44 Q 0 -24 70 -50" stroke="#B3262E" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="-22" cy="-178" r="4.5" fill="#E8B04B" />
          <circle cx="20" cy="-182" r="4.5" fill="#E8B04B" />
          <circle cx="0" cy="-106" r="5" fill="#E8B04B" />
          <circle cx="-36" cy="-42" r="5" fill="#E8B04B" />
          <circle cx="36" cy="-44" r="5" fill="#E8B04B" />
        </>
      ) : treeStyle === 'frosted-mint' ? (
        <>
          <path d="M-42 -176 Q 0 -164 42 -176" stroke="#FFF8EC" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M-58 -106 Q 0 -92 58 -106" stroke="#FFF8EC" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M-72 -28 Q 0 -14 72 -28" stroke="#FFF8EC" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="-18" cy="-130" r="5" fill="#E8B04B" />
          <circle cx="24" cy="-60" r="5.5" fill="#B3262E" />
          <circle cx="-28" cy="-54" r="5.5" fill="#E8B04B" />
        </>
      ) : (
        <>
          <path d="M-26 -182 Q 0 -174 26 -182" stroke="#DCEBF5" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          <path d="M-44 -112 Q 0 -102 44 -112" stroke="#DCEBF5" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        </>
      )}
    </g>
  );
}

function LivingRoomContent({ cosmetics }: { cosmetics: RoomCosmetics }) {
  const sky = SKY_PALETTE[cosmetics.skyMood];
  return (
    <>
      <WallBackdrop wallpaper={cosmetics.wallpaper} />
      <WoodFloor />

      {/* Braided oval hearth rug */}
      <ellipse cx="350" cy="438" rx="168" ry="42" fill="#B3262E" stroke="#4A2F27" strokeWidth="4" />
      <ellipse cx="350" cy="438" rx="132" ry="31" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3" />
      <ellipse cx="350" cy="438" rx="92" ry="21" fill="#1F4D3A" stroke="#4A2F27" strokeWidth="3" />

      {/* Top pine wall garland */}
      <path d="M-6 20 Q 115 62 235 24 Q 350 62 465 24 Q 585 62 706 20" stroke="#1F4D3A" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M-6 20 Q 115 62 235 24 Q 350 62 465 24 Q 585 62 706 20" stroke="#4A2F27" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="115" cy="40" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="235" cy="24" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="350" cy="42" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="465" cy="24" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="585" cy="40" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />

      {/* Snowy arched winter window */}
      <g>
        <path d="M52 135 C52 84 184 84 184 135 L184 268 L52 268 Z" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M64 138 C64 98 172 98 172 138 L172 256 L64 256 Z" fill={sky.sky} stroke="#4A2F27" strokeWidth="3.5" />
        <path d="M64 232 Q 100 208 134 228 Q 156 218 172 228 L172 256 L64 256 Z" fill={sky.hill} />
        <path d="M90 226 L98 202 L106 226 Z" fill="#1F4D3A" />
        <path d="M142 228 L151 198 L160 228 Z" fill="#1F4D3A" />
        <circle cx="144" cy="134" r="10" fill={sky.moon} />
        <circle cx="88" cy="142" r="3" fill={sky.star} />
        <circle cx="114" cy="160" r="2.5" fill={sky.star} />
        <circle cx="152" cy="174" r="3" fill={sky.star} />
        <circle cx="96" cy="186" r="2.5" fill={sky.star} />
        <line x1="118" y1="104" x2="118" y2="256" stroke="#4A2F27" strokeWidth="4" />
        <line x1="64" y1="184" x2="172" y2="184" stroke="#4A2F27" strokeWidth="4" />
        <rect x="42" y="264" width="152" height="16" rx="6" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4" />
        <path d="M44 92 L74 92 C70 144 64 185 48 205 L44 205 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M192 92 L162 92 C166 144 172 185 188 205 L192 205 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="3.5" strokeLinejoin="round" />
        <line x1="38" y1="92" x2="198" y2="92" stroke="#4A2F27" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Fireplace */}
      <g>
        <rect x="266" y="96" width="168" height="112" fill="#F5E5CD" stroke="#4A2F27" strokeWidth="4" />
        <rect x="244" y="214" width="212" height="156" rx="8" fill="#E5CBB0" stroke="#4A2F27" strokeWidth="4.5" />
        <rect x="256" y="232" width="28" height="12" rx="3" fill="#D9B48F" />
        <rect x="416" y="246" width="28" height="12" rx="3" fill="#D9B48F" />
        <rect x="230" y="196" width="240" height="24" rx="8" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4.5" />
        <path d="M294 370 L294 282 C294 252 406 252 406 282 L406 370 Z" fill="#4A2F27" stroke="#4A2F27" strokeWidth="4" />
        <ellipse cx="350" cy="340" rx="44" ry="26" fill="#E8B04B" opacity="0.32" />
        <rect x="312" y="346" width="76" height="16" rx="8" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="3.5" />
        <rect x="322" y="336" width="56" height="14" rx="7" fill="#A16A47" stroke="#4A2F27" strokeWidth="3.5" />
        <g className="hearth-flame">
          <path d="M350 282 C368 302 374 326 350 342 C326 326 332 302 350 282 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="3" />
          <path d="M350 300 C361 314 364 330 350 340 C336 330 339 314 350 300 Z" fill="#E8B04B" />
          <path d="M350 318 C355 326 356 334 350 339 C344 334 345 326 350 318 Z" fill="#FFF8EC" />
        </g>
        <rect x="232" y="364" width="236" height="16" rx="6" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4" />
      </g>

      <TreeVisual cx={582} baseY={360} treeStyle={cosmetics.treeStyle} />
    </>
  );
}

function BedroomContent({ cosmetics }: { cosmetics: RoomCosmetics }) {
  const sky = SKY_PALETTE[cosmetics.skyMood];
  return (
    <>
      <WallBackdrop wallpaper={cosmetics.wallpaper} />
      <WoodFloor />

      {/* Slanted cozy attic ceiling beams */}
      <path d="M0 0 L150 0 L0 115 Z" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4" />
      <path d="M700 0 L550 0 L700 115 Z" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4" />
      <rect x="110" y="0" width="480" height="22" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4" />

      {/* Round attic porthole window */}
      <circle cx="180" cy="156" r="68" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4.5" />
      <circle cx="180" cy="156" r="56" fill={sky.sky} stroke="#4A2F27" strokeWidth="3.5" />
      <circle cx="200" cy="134" r="11" fill={sky.moon} />
      <circle cx="152" cy="136" r="3" fill={sky.star} />
      <circle cx="166" cy="166" r="2.5" fill={sky.star} />
      <circle cx="206" cy="170" r="3" fill={sky.star} />
      <path d="M128 182 Q 180 165 232 182 A 56 56 0 0 1 128 182 Z" fill={sky.hill} />
      <line x1="180" y1="100" x2="180" y2="212" stroke="#4A2F27" strokeWidth="4" />
      <line x1="124" y1="156" x2="236" y2="156" stroke="#4A2F27" strokeWidth="4" />

      {/* Soft round bedside rug */}
      <ellipse cx="420" cy="436" rx="150" ry="38" fill="#DCEBF5" stroke="#4A2F27" strokeWidth="4" />
      <ellipse cx="420" cy="436" rx="112" ry="26" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3" />

      {/* Cozy quilted cottage bed */}
      <g>
        {/* Headboard */}
        <rect x="332" y="210" width="230" height="128" rx="18" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4.5" />
        {/* Pillows */}
        <rect x="354" y="248" width="84" height="44" rx="14" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3.5" />
        <rect x="454" y="248" width="84" height="44" rx="14" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3.5" />
        {/* Mattress & festive quilt */}
        <rect x="316" y="286" width="262" height="96" rx="14" fill="#B3262E" stroke="#4A2F27" strokeWidth="4.5" />
        <rect x="316" y="286" width="262" height="24" rx="10" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3.5" />
        {/* Patchwork stripe on quilt */}
        <rect x="318" y="330" width="258" height="22" fill="#1F4D3A" stroke="#4A2F27" strokeWidth="3" />
        <circle cx="360" cy="341" r="5" fill="#E8B04B" />
        <circle cx="447" cy="341" r="5" fill="#E8B04B" />
        <circle cx="534" cy="341" r="5" fill="#E8B04B" />
        {/* Bed legs */}
        <rect x="328" y="378" width="16" height="24" rx="4" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="3.5" />
        <rect x="550" y="378" width="16" height="24" rx="4" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="3.5" />
      </g>

      {/* Bedside nightstand + tiny glowing lamp */}
      <g>
        <rect x="596" y="302" width="74" height="84" rx="8" fill="#A16A47" stroke="#4A2F27" strokeWidth="4" />
        <line x1="596" y1="342" x2="670" y2="342" stroke="#4A2F27" strokeWidth="3.5" />
        <circle cx="633" cy="322" r="4" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2" />
        <circle cx="633" cy="364" r="4" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2" />
        <line x1="633" y1="278" x2="633" y2="302" stroke="#4A2F27" strokeWidth="4" />
        <path d="M612 280 L621 252 H645 L654 280 Z" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3.5" strokeLinejoin="round" />
      </g>
    </>
  );
}

function KitchenContent({ cosmetics }: { cosmetics: RoomCosmetics }) {
  const sky = SKY_PALETTE[cosmetics.skyMood];
  return (
    <>
      <WallBackdrop wallpaper={cosmetics.wallpaper} />

      {/* Warm cream & pine checkerboard kitchen floor */}
      <rect x="0" y="365" width="700" height="135" fill="#FFF8EC" />
      <g fill="#DCE7DD">
        <rect x="0" y="365" width="70" height="45" />
        <rect x="140" y="365" width="70" height="45" />
        <rect x="280" y="365" width="70" height="45" />
        <rect x="420" y="365" width="70" height="45" />
        <rect x="560" y="365" width="70" height="45" />
        <rect x="70" y="410" width="70" height="45" />
        <rect x="210" y="410" width="70" height="45" />
        <rect x="350" y="410" width="70" height="45" />
        <rect x="490" y="410" width="70" height="45" />
        <rect x="630" y="410" width="70" height="45" />
        <rect x="0" y="455" width="70" height="45" />
        <rect x="140" y="455" width="70" height="45" />
        <rect x="280" y="455" width="70" height="45" />
        <rect x="420" y="455" width="70" height="45" />
        <rect x="560" y="455" width="70" height="45" />
      </g>
      <line x1="0" y1="365" x2="700" y2="365" stroke="#4A2F27" strokeWidth="4" />

      {/* Cozy kitchen window above counter */}
      <rect x="46" y="72" width="164" height="134" rx="12" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4.5" />
      <rect x="58" y="84" width="140" height="110" rx="6" fill={sky.sky} stroke="#4A2F27" strokeWidth="3.5" />
      <path d="M58 172 Q 116 154 198 170 L198 194 L58 194 Z" fill={sky.hill} />
      <line x1="128" y1="84" x2="128" y2="194" stroke="#4A2F27" strokeWidth="3.5" />
      <line x1="58" y1="140" x2="198" y2="140" stroke="#4A2F27" strokeWidth="3.5" />
      <path d="M46 72 H210 V98 Q 182 110 154 98 Q 128 110 102 98 Q 74 110 46 98 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="3.5" />

      {/* Wall shelves with spice jars & bowls */}
      <rect x="454" y="108" width="206" height="14" rx="5" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="3.5" />
      <rect x="474" y="74" width="28" height="34" rx="6" fill="#DCEBF5" stroke="#4A2F27" strokeWidth="3" />
      <rect x="478" y="68" width="20" height="8" rx="3" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <rect x="518" y="80" width="26" height="28" rx="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3" />
      <rect x="562" y="72" width="32" height="36" rx="6" fill="#1F4D3A" stroke="#4A2F27" strokeWidth="3" />
      <path d="M610 108 C610 86 644 86 644 108 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="3" />

      {/* Kitchen cabinets & wood countertop */}
      <rect x="26" y="238" width="648" height="134" rx="8" fill="#1F4D3A" stroke="#4A2F27" strokeWidth="4.5" />
      <rect x="18" y="226" width="664" height="20" rx="7" fill="#C68955" stroke="#4A2F27" strokeWidth="4" />

      {/* Central baking oven with glowing gingerbread tray inside */}
      <rect x="252" y="246" width="196" height="126" rx="6" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4" />
      <circle cx="282" cy="264" r="6" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="306" cy="264" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="394" cy="264" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="418" cy="264" r="6" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <rect x="282" y="282" width="136" height="72" rx="10" fill="#4A2F27" stroke="#4A2F27" strokeWidth="3.5" />
      <rect x="292" y="292" width="116" height="52" rx="6" fill="#E8B04B" opacity="0.35" />
      {/* Tiny baking tray */}
      <line x1="302" y1="330" x2="398" y2="330" stroke="#FFF8EC" strokeWidth="4" strokeLinecap="round" />
      <circle cx="328" cy="322" r="7" fill="#B87A4B" stroke="#4A2F27" strokeWidth="2" />
      <circle cx="352" cy="322" r="7" fill="#B87A4B" stroke="#4A2F27" strokeWidth="2" />
      <circle cx="376" cy="322" r="7" fill="#B87A4B" stroke="#4A2F27" strokeWidth="2" />

      {/* Cabinet doors */}
      <rect x="52" y="266" width="166" height="86" rx="8" fill="#2A5E49" stroke="#4A2F27" strokeWidth="3.5" />
      <circle cx="200" cy="308" r="5" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2" />
      <rect x="482" y="266" width="166" height="86" rx="8" fill="#2A5E49" stroke="#4A2F27" strokeWidth="3.5" />
      <circle cx="500" cy="308" r="5" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2" />
    </>
  );
}

function GardenContent({ cosmetics }: { cosmetics: RoomCosmetics }) {
  const sky = SKY_PALETTE[cosmetics.skyMood];
  return (
    <>
      {/* Winter outdoor sky */}
      <rect x="0" y="0" width="700" height="340" fill={sky.sky} />
      {sky.aurora && (
        <g opacity="0.6">
          <path d="M-20 115 Q 160 40 340 105 Q 520 165 720 80" stroke="#4D9E7A" strokeWidth="36" strokeLinecap="round" fill="none" />
          <path d="M-20 148 Q 200 72 390 132 Q 560 185 720 118" stroke="#E8B04B" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
      )}
      <circle cx="585" cy="76" r="24" fill={sky.moon} />
      <circle cx="96" cy="64" r="4" fill={sky.star} />
      <circle cx="218" cy="48" r="3.5" fill={sky.star} />
      <circle cx="364" cy="68" r="4" fill={sky.star} />
      <circle cx="484" cy="46" r="3.5" fill={sky.star} />
      <circle cx="648" cy="116" r="3.5" fill={sky.star} />

      {/* Distant snowy rolling hills */}
      <path d="M0 296 Q 170 232 340 282 Q 520 226 700 286 L700 365 L0 365 Z" fill="#DCEBF5" stroke="#4A2F27" strokeWidth="3.5" />
      <path d="M0 330 Q 220 294 450 326 Q 590 306 700 330 L700 500 L0 500 Z" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4" />

      {/* Wooden garden fence */}
      <g fill="#C68955" stroke="#4A2F27" strokeWidth="3.2">
        <rect x="0" y="302" width="700" height="10" />
        <rect x="0" y="328" width="700" height="10" />
        <rect x="28" y="280" width="18" height="72" rx="4" />
        <rect x="82" y="280" width="18" height="72" rx="4" />
        <rect x="136" y="280" width="18" height="72" rx="4" />
        <rect x="546" y="280" width="18" height="72" rx="4" />
        <rect x="600" y="280" width="18" height="72" rx="4" />
        <rect x="654" y="280" width="18" height="72" rx="4" />
      </g>

      {/* Cozy Ho Ho Home cottage exterior (center) */}
      <g>
        <rect x="218" y="182" width="264" height="172" rx="12" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="4.5" />
        <rect x="412" y="96" width="38" height="76" rx="6" fill="#B3262E" stroke="#4A2F27" strokeWidth="4" />
        {/* Cozy chimney puff */}
        <circle cx="436" cy="76" r="12" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="2.5" opacity="0.85" />
        <circle cx="452" cy="54" r="9" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="2.5" opacity="0.7" />
        {/* Pitched roof */}
        <path d="M188 194 L350 86 L512 194 Z" fill="#8C5A3C" stroke="#4A2F27" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M202 188 Q 250 202 298 188 Q 350 204 402 188 Q 450 202 498 188" stroke="#DCEBF5" strokeWidth="10" strokeLinecap="round" fill="none" />
        {/* Warm glowing cottage door & windows */}
        <path d="M318 354 V276 C318 256 382 256 382 276 V354 Z" fill="#B3262E" stroke="#4A2F27" strokeWidth="4" />
        <circle cx="366" cy="312" r="4.5" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2" />
        <rect x="242" y="236" width="54" height="52" rx="8" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3.5" />
        <line x1="269" y1="236" x2="269" y2="288" stroke="#4A2F27" strokeWidth="3" />
        <line x1="242" y1="262" x2="296" y2="262" stroke="#4A2F27" strokeWidth="3" />
        <rect x="404" y="236" width="54" height="52" rx="8" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3.5" />
        <line x1="431" y1="236" x2="431" y2="288" stroke="#4A2F27" strokeWidth="3" />
        <line x1="404" y1="262" x2="458" y2="262" stroke="#4A2F27" strokeWidth="3" />
      </g>

      {/* Stone garden path */}
      <ellipse cx="350" cy="382" rx="44" ry="12" fill="#D9B48F" stroke="#4A2F27" strokeWidth="3" />
      <ellipse cx="342" cy="422" rx="52" ry="14" fill="#D9B48F" stroke="#4A2F27" strokeWidth="3" />
      <ellipse cx="356" cy="466" rx="60" ry="16" fill="#D9B48F" stroke="#4A2F27" strokeWidth="3" />

      {/* Outdoor garden evergreen */}
      <TreeVisual cx={108} baseY={380} scale={0.78} treeStyle={cosmetics.treeStyle} />
    </>
  );
}

const ROOM_ARIA_LABELS: Record<RoomId, string> = {
  living: 'Cozy Christmas living room with snowy window, fireplace, rug, and pine tree',
  bedroom: 'Attic loft bedroom with round winter window, quilted bed, and bedside lamp',
  kitchen: 'Holiday baking kitchen with cozy window, spice shelves, and warm gingerbread oven',
  garden: 'Snowy front garden outside the Ho Ho Home cottage with wooden fence, stone path, and pine tree',
};

export function RoomSceneSvg({
  room = 'living',
  cosmetics = defaultCosmetics(),
}: RoomSceneSvgProps) {
  return (
    <svg
      viewBox="0 0 700 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="h-full w-full block select-none"
      role="img"
      aria-label={ROOM_ARIA_LABELS[room]}
    >
      {room === 'living' && <LivingRoomContent cosmetics={cosmetics} />}
      {room === 'bedroom' && <BedroomContent cosmetics={cosmetics} />}
      {room === 'kitchen' && <KitchenContent cosmetics={cosmetics} />}
      {room === 'garden' && <GardenContent cosmetics={cosmetics} />}
    </svg>
  );
}
