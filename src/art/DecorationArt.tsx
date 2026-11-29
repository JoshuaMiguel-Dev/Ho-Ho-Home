import type { ReactNode } from 'react';
import type { DecorationId } from '../types/app';

interface DecorationArtProps {
  id: DecorationId;
  className?: string;
  silhouette?: boolean;
  label?: string;
}

const STROKE = '#4A2F27';

function renderDecorationPaths(id: DecorationId): ReactNode {
  switch (id) {
    case 'santa-cat':
      return (
        <>
          <path d="M23 36 L21 20 L34 28 Z" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M57 36 L59 20 L46 28 Z" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="40" cy="48" r="22" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="28" cy="51" rx="4" ry="2.5" fill="#E8B04B" opacity="0.7" />
          <ellipse cx="52" cy="51" rx="4" ry="2.5" fill="#E8B04B" opacity="0.7" />
          <circle cx="32" cy="46" r="2.7" fill={STROKE} />
          <circle cx="48" cy="46" r="2.7" fill={STROKE} />
          <path d="M38 50 H42 L40 53 Z" fill="#B3262E" />
          <path d="M35 55 C37 57.5 39 57.5 40 55 C41 57.5 43 57.5 45 55" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M21 48 L13 46 M21 53 L13 55 M59 48 L67 46 M59 53 L67 55" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 31 C28 15 49 11 61 23 C55 28 51 30 56 32 H24 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="21" y="27" width="38" height="8" rx="4" fill="#FFF8EC" stroke={STROKE} strokeWidth="3" />
          <circle cx="63" cy="23" r="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="3" />
        </>
      );

    case 'snowman':
      return (
        <>
          <path d="M18 46 L10 38 M62 46 L70 38" stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="40" cy="54" r="18" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="28" r="13" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <rect x="27" y="36" width="26" height="8" rx="4" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <rect x="44" y="42" width="8" height="14" rx="3" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <circle cx="35" cy="26" r="2.2" fill={STROKE} />
          <circle cx="45" cy="26" r="2.2" fill={STROKE} />
          <path d="M40 29 L48 31 L40 33 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="40" cy="51" r="2.2" fill={STROKE} />
          <circle cx="40" cy="59" r="2.2" fill={STROKE} />
          <rect x="29" y="13" width="22" height="4.5" rx="2" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.5" />
          <rect x="33" y="6" width="14" height="8" rx="2" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.5" />
        </>
      );

    case 'gingerbread':
      return (
        <>
          <rect x="14" y="35" width="52" height="14" rx="7" fill="#B87A4B" stroke={STROKE} strokeWidth="3.5" />
          <rect x="25" y="44" width="13" height="26" rx="6.5" fill="#B87A4B" stroke={STROKE} strokeWidth="3.5" />
          <rect x="42" y="44" width="13" height="26" rx="6.5" fill="#B87A4B" stroke={STROKE} strokeWidth="3.5" />
          <rect x="26" y="34" width="28" height="24" rx="8" fill="#B87A4B" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="23" r="14" fill="#B87A4B" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="35" cy="21" r="2.2" fill={STROKE} />
          <circle cx="45" cy="21" r="2.2" fill={STROKE} />
          <path d="M35 27 Q 40 31 45 27" stroke="#FFF8EC" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M33 36 L40 39 L47 36 L47 42 L40 39 L33 42 Z" fill="#B3262E" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="40" cy="48" r="2.5" fill="#FFF8EC" />
          <circle cx="40" cy="55" r="2.5" fill="#1F4D3A" />
        </>
      );

    case 'star-topper':
      return (
        <>
          <path
            d="M40 9 L48.5 27 L68 29.5 L53.5 43 L57 63 L40 53.5 L23 63 L26.5 43 L12 29.5 L31.5 27 Z"
            fill="#E8B04B"
            stroke={STROKE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="39" r="2.4" fill={STROKE} />
          <circle cx="46" cy="39" r="2.4" fill={STROKE} />
          <path d="M36.5 44.5 Q 40 48 43.5 44.5" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 14 V20 M15 17 H21 M62 12 V18 M59 15 H65" stroke="#E8B04B" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'fairy-lights':
      return (
        <>
          <path d="M8 28 Q 40 50 72 28" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M16 34 C12 41 14 48 18 48 C22 48 24 41 20 34 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" />
          <path d="M29 40 C25 47 27 54 31 54 C35 54 37 47 33 40 Z" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
          <path d="M38 42 C34 49 36 56 40 56 C44 56 46 49 42 42 Z" fill="#DCEBF5" stroke={STROKE} strokeWidth="2.6" />
          <path d="M47 40 C43 47 45 54 49 54 C53 54 55 47 51 40 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" />
          <path d="M60 34 C56 41 58 48 62 48 C66 48 68 41 64 34 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.6" />
        </>
      );

    case 'red-stocking':
      return (
        <>
          <path
            d="M32 22 H54 V50 C54 62 44 69 30 69 C21 69 16 63 18 55 C20 48 28 46 32 46 Z"
            fill="#B3262E"
            stroke={STROKE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="28" y="13" width="30" height="12" rx="6" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <path d="M48 48 C48 54 44 58 38 58" stroke="#E8B04B" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="26" cy="58" r="5" fill="#FFF8EC" opacity="0.65" />
        </>
      );

    case 'green-stocking':
      return (
        <>
          <path
            d="M26 22 H48 V46 C52 46 60 48 62 55 C64 63 59 69 50 69 C36 69 26 62 26 50 Z"
            fill="#1F4D3A"
            stroke={STROKE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="22" y="13" width="30" height="12" rx="6" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <line x1="28" y1="34" x2="46" y2="34" stroke="#B3262E" strokeWidth="5" strokeLinecap="round" />
          <line x1="28" y1="43" x2="46" y2="43" stroke="#E8B04B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'ribbon-present':
      return (
        <>
          <rect x="16" y="30" width="48" height="38" rx="8" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <rect x="13" y="24" width="54" height="12" rx="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <rect x="35" y="24" width="10" height="44" fill="#B3262E" stroke={STROKE} strokeWidth="2.8" />
          <rect x="16" y="45" width="48" height="9" fill="#B3262E" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="32" cy="18" rx="9" ry="6" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="48" cy="18" rx="9" ry="6" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <circle cx="40" cy="20" r="4.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" />
        </>
      );

    case 'polka-present':
      return (
        <>
          <rect x="20" y="24" width="40" height="44" rx="8" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="29" cy="37" r="3" fill="#E8B04B" />
          <circle cx="51" cy="39" r="3" fill="#E8B04B" />
          <circle cx="30" cy="56" r="3" fill="#E8B04B" />
          <circle cx="50" cy="58" r="3" fill="#E8B04B" />
          <rect x="36" y="24" width="8" height="44" fill="#E8B04B" stroke={STROKE} strokeWidth="2.8" />
          <rect x="17" y="19" width="46" height="10" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <ellipse cx="33" cy="14" rx="8" ry="5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="47" cy="14" rx="8" ry="5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.8" />
        </>
      );

    case 'pillar-candle':
      return (
        <>
          <path d="M40 10 C46 18 46 25 40 27 C34 25 34 18 40 10 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="2.8" />
          <line x1="40" y1="27" x2="40" y2="31" stroke={STROKE} strokeWidth="2.6" />
          <rect x="27" y="31" width="26" height="31" rx="6" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <path d="M29 36 C33 43 37 36 41 42 C45 36 49 41 51 35" stroke="#DCEBF5" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="40" cy="64" rx="22" ry="6" fill="#B3262E" stroke={STROKE} strokeWidth="3.2" />
        </>
      );

    case 'holly-wreath':
      return (
        <>
          <circle cx="40" cy="40" r="24" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="40" r="11" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="21" r="3.5" fill="#B3262E" stroke={STROKE} strokeWidth="2" />
          <circle cx="22" cy="40" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          <circle cx="58" cy="40" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          <ellipse cx="33" cy="60" rx="8" ry="5" fill="#B3262E" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="47" cy="60" rx="8" ry="5" fill="#B3262E" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="40" cy="60" r="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
        </>
      );

    case 'cocoa-mug':
      return (
        <>
          <path d="M29 18 C27 13 31 11 30 8 M40 16 C38 11 42 9 41 6 M50 18 C48 13 52 11 51 8" stroke="#4A2F27" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          <path d="M56 36 H63 C68 36 68 54 63 54 H56" stroke={STROKE} strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="18" y="30" width="38" height="36" rx="10" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="37" cy="31" rx="17" ry="5.5" fill="#4A2F27" stroke={STROKE} strokeWidth="3" />
          <rect x="26" y="25" width="8" height="7" rx="3" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.2" />
          <rect x="37" y="24" width="8" height="7" rx="3" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.2" />
          <path d="M26 48 H48" stroke="#E8B04B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'candy-cane':
      return (
        <>
          <path
            d="M46 66 V28 C46 16 26 16 26 28"
            stroke={STROKE}
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 66 V28 C46 16 26 16 26 28"
            stroke="#FFF8EC"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 66 V28 C46 16 26 16 26 28"
            stroke="#B3262E"
            strokeWidth="10"
            strokeDasharray="7 8"
            strokeLinecap="butt"
            fill="none"
          />
          <ellipse cx="38" cy="42" rx="7" ry="4.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.6" />
          <ellipse cx="54" cy="42" rx="7" ry="4.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.6" />
          <circle cx="46" cy="42" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
        </>
      );

    case 'snow-globe':
      return (
        <>
          <circle cx="40" cy="36" r="23" fill="#DCEBF5" stroke={STROKE} strokeWidth="3.5" />
          <path d="M40 21 L52 46 H28 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="30" cy="27" r="2.2" fill="#FFF8EC" />
          <circle cx="50" cy="29" r="2.2" fill="#FFF8EC" />
          <circle cx="26" cy="39" r="2" fill="#FFF8EC" />
          <circle cx="53" cy="40" r="2" fill="#FFF8EC" />
          <path d="M21 55 H59 L63 67 H17 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="28" y="59" width="24" height="4" rx="2" fill="#E8B04B" />
        </>
      );

    case 'knitted-mitten':
      return (
        <>
          <path
            d="M27 25 C27 13 53 13 53 25 V44 C53 50 49 54 44 54 H27 V46 L17 41 C13 38 15 31 20 32 L27 35 Z"
            fill="#B3262E"
            stroke={STROKE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="25" y="52" width="30" height="12" rx="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <path d="M40 24 L46 32 L40 40 L34 32 Z" fill="#1F4D3A" stroke="#FFF8EC" strokeWidth="2" />
        </>
      );

    case 'jingle-bell':
      return (
        <>
          <ellipse cx="32" cy="19" rx="10" ry="5.5" transform="rotate(-20 32 19)" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" />
          <ellipse cx="48" cy="19" rx="10" ry="5.5" transform="rotate(20 48 19)" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="40" cy="44" r="21" fill="#E8B04B" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="21" r="5" fill="#B3262E" stroke={STROKE} strokeWidth="2.8" />
          <path d="M26 48 H54" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="48" r="4.5" fill={STROKE} />
          <path d="M30 34 C33 30 38 29 41 30" stroke="#FFF8EC" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );

    case 'cookie-plate':
      return (
        <>
          <ellipse cx="40" cy="54" rx="28" ry="13" fill="#DCEBF5" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="40" cy="53" rx="19" ry="7" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.2" />
          <circle cx="29" cy="45" r="8" fill="#C68955" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="29" cy="45" r="3" fill="#B3262E" />
          <path d="M48 31 L56 49 H40 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="48" cy="41" r="2" fill="#E8B04B" />
          <circle cx="40" cy="51" r="7.5" fill="#C68955" stroke={STROKE} strokeWidth="2.8" />
          <path d="M36 51 H44 M40 47 V55" stroke="#FFF8EC" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    case 'pinecone':
      return (
        <>
          <path d="M24 22 L40 16 L56 22" stroke="#1F4D3A" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="40" cy="45" rx="18" ry="22" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <path d="M26 36 Q 40 44 54 36 M24 46 Q 40 54 56 46 M28 56 Q 40 62 52 56" stroke={STROKE} strokeWidth="3" fill="none" />
          <path d="M31 32 Q 40 36 49 32 M28 42 Q 40 46 52 42" stroke="#DCEBF5" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      );

    case 'wooden-train':
      return (
        <>
          <circle cx="24" cy="18" r="5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="33" cy="14" r="3.5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2.2" />
          <rect x="20" y="24" width="9" height="14" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="3" />
          <rect x="14" y="36" width="32" height="20" rx="6" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="40" y="24" width="24" height="32" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <rect x="46" y="30" width="12" height="10" rx="2.5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="24" cy="59" r="7" fill="#E8B04B" stroke={STROKE} strokeWidth="3" />
          <circle cx="44" cy="59" r="7" fill="#E8B04B" stroke={STROKE} strokeWidth="3" />
          <circle cx="58" cy="59" r="7" fill="#E8B04B" stroke={STROKE} strokeWidth="3" />
        </>
      );

    case 'nutcracker':
      return (
        <>
          <rect x="28" y="10" width="24" height="16" rx="4" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <line x1="28" y1="22" x2="52" y2="22" stroke="#E8B04B" strokeWidth="4" />
          <rect x="29" y="26" width="22" height="17" rx="6" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="35" cy="33" r="2" fill={STROKE} />
          <circle cx="45" cy="33" r="2" fill={STROKE} />
          <path d="M33 38 Q 40 41 47 38" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="26" y="43" width="28" height="18" rx="5" fill="#B3262E" stroke={STROKE} strokeWidth="3.2" />
          <line x1="26" y1="53" x2="54" y2="53" stroke="#E8B04B" strokeWidth="4" />
          <rect x="29" y="61" width="9" height="9" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" />
          <rect x="42" y="61" width="9" height="9" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.8" />
        </>
      );

    case 'robin-bird':
      return (
        <>
          <path d="M16 58 L64 58" stroke="#1F4D3A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="40" cy="40" rx="20" ry="18" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="46" cy="44" rx="12" ry="11" fill="#B3262E" />
          <path d="M22 39 L12 33 L16 44 Z" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <path d="M58 34 L68 37 L58 41 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="50" cy="33" r="2.5" fill={STROKE} />
          <path d="M29 37 C35 33 43 37 40 45 C34 47 28 43 29 37 Z" fill="#6F452E" stroke={STROKE} strokeWidth="2.5" />
        </>
      );

    case 'paper-lantern':
      return (
        <>
          <line x1="40" y1="6" x2="40" y2="18" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
          <path
            d="M40 16 L47 32 L64 34 L51 46 L55 64 L40 55 L25 64 L29 46 L16 34 L33 32 Z"
            fill="#FFF8EC"
            stroke={STROKE}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="42" r="10" fill="#E8B04B" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="40" cy="42" r="3.5" fill="#FFF8EC" />
        </>
      );

    case 'cozy-cushion':
      return (
        <>
          <rect x="16" y="18" width="48" height="44" rx="12" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="33" y="18" width="14" height="44" fill="#1F4D3A" opacity="0.85" />
          <rect x="16" y="34" width="48" height="12" fill="#1F4D3A" opacity="0.85" />
          <line x1="40" y1="18" x2="40" y2="62" stroke="#E8B04B" strokeWidth="3" />
          <line x1="16" y1="40" x2="64" y2="40" stroke="#E8B04B" strokeWidth="3" />
          <rect x="16" y="18" width="48" height="44" rx="12" fill="none" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="15" cy="18" r="4" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="65" cy="18" r="4" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="15" cy="62" r="4" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="65" cy="62" r="4" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
        </>
      );

    case 'mini-sled':
      return (
        <>
          <rect x="30" y="24" width="24" height="18" rx="4" fill="#1F4D3A" stroke={STROKE} strokeWidth="3" />
          <line x1="42" y1="24" x2="42" y2="42" stroke="#E8B04B" strokeWidth="3.5" />
          <rect x="18" y="42" width="46" height="9" rx="4" fill="#B87A4B" stroke={STROKE} strokeWidth="3.2" />
          <line x1="27" y1="51" x2="27" y2="60" stroke={STROKE} strokeWidth="3.5" />
          <line x1="53" y1="51" x2="53" y2="60" stroke={STROKE} strokeWidth="3.5" />
          <path d="M12 52 C12 60 18 61 24 61 H64" stroke="#B3262E" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M12 52 C12 60 18 61 24 61 H64" stroke={STROKE} strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );
  }
}

export function DecorationArt({
  id,
  className = 'h-12 w-12',
  silhouette = false,
  label,
}: DecorationArtProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={
        silhouette
          ? { filter: 'brightness(0) saturate(100%) opacity(0.24)' }
          : undefined
      }
    >
      {renderDecorationPaths(id)}
    </svg>
  );
}
