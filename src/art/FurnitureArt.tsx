import type { ReactNode } from 'react';
import {
  FURNITURE_IDS,
  type DecorationId,
  type FurnitureId,
  type PlaceableId,
} from '../types/app';
import { DecorationArt } from './DecorationArt';

const STROKE = '#4A2F27';
const FURNITURE_SET = new Set<string>(FURNITURE_IDS);

export function isFurnitureId(id: PlaceableId): id is FurnitureId {
  return FURNITURE_SET.has(id);
}

/**
 * All 12 original furniture & garden SVGs share a consistent y=70 ground
 * baseline with a soft contact shadow so they sit naturally in rooms/garden.
 */
function renderFurniturePaths(id: FurnitureId): ReactNode {
  switch (id) {
    case 'armchair':
      return (
        <>
          <ellipse cx="40" cy="72" rx="28" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="20" y="60" width="8" height="10" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="52" y="60" width="8" height="10" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="17" y="16" width="46" height="34" rx="14" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="21" y="44" width="38" height="18" rx="8" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <rect x="11" y="34" width="14" height="29" rx="7" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="55" y="34" width="14" height="29" rx="7" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="31" r="3.2" fill="#E8B04B" />
        </>
      );

    case 'bookshelf':
      return (
        <>
          <ellipse cx="40" cy="72" rx="27" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="15" y="10" width="50" height="60" rx="7" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <rect x="21" y="16" width="38" height="15" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <rect x="21" y="35" width="38" height="15" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <rect x="21" y="54" width="38" height="12" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <rect x="24" y="19" width="7" height="12" rx="1.5" fill="#B3262E" stroke={STROKE} strokeWidth="2" />
          <rect x="32" y="18" width="7" height="13" rx="1.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2" />
          <rect x="40" y="20" width="7" height="11" rx="1.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          <rect x="48" y="19" width="7" height="12" rx="1.5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2" />
          <rect x="25" y="38" width="8" height="12" rx="1.5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2" />
          <rect x="34" y="37" width="7" height="13" rx="1.5" fill="#B3262E" stroke={STROKE} strokeWidth="2" />
          <rect x="45" y="39" width="10" height="11" rx="1.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2" />
          <circle cx="40" cy="60" r="3.8" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'coffee-table':
      return (
        <>
          <ellipse cx="40" cy="72" rx="29" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="21" y="42" width="8" height="28" rx="3.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.2" />
          <rect x="51" y="42" width="8" height="28" rx="3.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.2" />
          <rect x="23" y="57" width="34" height="6" rx="3" fill="#A16A47" stroke={STROKE} strokeWidth="2.6" />
          <ellipse cx="40" cy="39" rx="31" ry="13" fill="#C68955" stroke={STROKE} strokeWidth="3.5" />
          <rect x="32" y="28" width="16" height="22" rx="3" fill="#B3262E" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="40" cy="39" r="3.5" fill="#E8B04B" />
        </>
      );

    case 'floor-lamp':
      return (
        <>
          <ellipse cx="40" cy="72" rx="20" ry="4.5" fill={STROKE} opacity="0.16" />
          <ellipse cx="40" cy="68" rx="17" ry="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <line x1="40" y1="35" x2="40" y2="66" stroke={STROKE} strokeWidth="4.8" strokeLinecap="round" />
          <path d="M21 37 L28 11 H52 L59 37 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M24 31 H56" stroke="#FFF8EC" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="47" y1="37" x2="47" y2="46" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="47" cy="47" r="2.8" fill="#B3262E" stroke={STROKE} strokeWidth="1.8" />
        </>
      );

    case 'cat-bed':
      return (
        <>
          <ellipse cx="40" cy="71" rx="31" ry="4.5" fill={STROKE} opacity="0.16" />
          <ellipse cx="40" cy="54" rx="30" ry="17" fill="#C68955" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="40" cy="49" rx="24" ry="13" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="40" cy="49" rx="16" ry="8.5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <path d="M16 58 Q 40 68 64 58" stroke="#8C5A3C" strokeWidth="3.2" strokeDasharray="5 4" fill="none" />
          <circle cx="40" cy="49" r="3.8" fill="#E8B04B" />
        </>
      );

    case 'rocking-chair':
      return (
        <>
          <ellipse cx="40" cy="72" rx="28" ry="4" fill={STROKE} opacity="0.16" />
          <path d="M13 64 Q 40 74 67 64" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <line x1="25" y1="47" x2="22" y2="66" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="55" y1="47" x2="58" y2="66" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="22" y="12" width="36" height="32" rx="8" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <line x1="33" y1="15" x2="33" y2="42" stroke="#FFF8EC" strokeWidth="3" />
          <line x1="47" y1="15" x2="47" y2="42" stroke="#FFF8EC" strokeWidth="3" />
          <rect x="18" y="42" width="44" height="11" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
        </>
      );

    case 'garden-bench':
      return (
        <>
          <ellipse cx="40" cy="72" rx="31" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="11" y="25" width="58" height="17" rx="5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <rect x="9" y="44" width="62" height="12" rx="4" fill="#A16A47" stroke={STROKE} strokeWidth="3.5" />
          <line x1="18" y1="56" x2="18" y2="70" stroke={STROKE} strokeWidth="4.8" strokeLinecap="round" />
          <line x1="62" y1="56" x2="62" y2="70" stroke={STROKE} strokeWidth="4.8" strokeLinecap="round" />
          <path d="M13 25 Q 26 19 40 24 Q 54 19 67 25" stroke="#DCEBF5" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        </>
      );

    case 'lamp-post':
      return (
        <>
          <ellipse cx="40" cy="72" rx="18" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="28" y="62" width="24" height="8" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <line x1="40" y1="30" x2="40" y2="62" stroke={STROKE} strokeWidth="5.2" strokeLinecap="round" />
          <rect x="27" y="14" width="26" height="19" rx="4" fill="#E8B04B" stroke={STROKE} strokeWidth="3.2" />
          <path d="M23 15 L40 6 L57 15 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="40" cy="23.5" r="4.5" fill="#FFF8EC" />
          <path d="M30 44 H50" stroke="#B3262E" strokeWidth="4.8" strokeLinecap="round" />
        </>
      );

    case 'birdhouse':
      return (
        <>
          <ellipse cx="40" cy="72" rx="18" ry="4" fill={STROKE} opacity="0.16" />
          <line x1="40" y1="52" x2="40" y2="70" stroke={STROKE} strokeWidth="5.2" strokeLinecap="round" />
          <rect x="20" y="27" width="40" height="29" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <path d="M14 29 L40 10 L66 29 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M18 26 L40 11 L62 26" stroke="#DCEBF5" strokeWidth="4.8" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="39" r="7" fill={STROKE} />
          <circle cx="40" cy="50" r="3" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'mailbox':
      return (
        <>
          <ellipse cx="40" cy="72" rx="18" ry="4" fill={STROKE} opacity="0.16" />
          <rect x="35" y="42" width="10" height="28" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.2" />
          <rect x="17" y="20" width="46" height="24" rx="11" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="22" y="25" width="13" height="14" rx="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.6" />
          <path d="M49 32 V17 H60 V24 H53" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
        </>
      );

    case 'potted-holly':
      return (
        <>
          <ellipse cx="40" cy="72" rx="20" ry="4.5" fill={STROKE} opacity="0.16" />
          <path d="M24 48 H56 L51 70 H29 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="21" y="43" width="38" height="8" rx="4" fill="#E8B04B" stroke={STROKE} strokeWidth="3" />
          <circle cx="40" cy="28" r="19" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="32" cy="24" r="3.2" fill="#B3262E" />
          <circle cx="48" cy="23" r="3.2" fill="#B3262E" />
          <circle cx="41" cy="34" r="3.2" fill="#B3262E" />
          <circle cx="36" cy="18" r="2.4" fill="#DCEBF5" />
        </>
      );

    case 'firewood-rack':
      return (
        <>
          <ellipse cx="40" cy="72" rx="29" ry="4.5" fill={STROKE} opacity="0.16" />
          <path d="M14 70 V29 M66 70 V29 M14 67 H66" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="27" cy="56" r="9.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="27" cy="56" r="4.5" fill="#EBD7BC" />
          <circle cx="43" cy="56" r="9.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="43" cy="56" r="4.5" fill="#EBD7BC" />
          <circle cx="56" cy="56" r="8.5" fill="#A16A47" stroke={STROKE} strokeWidth="3" />
          <circle cx="34" cy="41" r="9.5" fill="#A16A47" stroke={STROKE} strokeWidth="3" />
          <circle cx="34" cy="41" r="4.5" fill="#EBD7BC" />
          <circle cx="50" cy="42" r="9" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="50" cy="42" r="4" fill="#EBD7BC" />
          <path d="M24 32 Q 40 26 57 33" stroke="#DCEBF5" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
      );

    case 'plush-sofa':
      return (
        <>
          <ellipse cx="40" cy="72" rx="34" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="13" y="61" width="7" height="9" rx="2.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="2.8" />
          <rect x="60" y="61" width="7" height="9" rx="2.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="2.8" />
          <rect x="12" y="21" width="56" height="30" rx="13" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="28" cy="34" r="2.6" fill="#E8B04B" />
          <circle cx="52" cy="34" r="2.6" fill="#E8B04B" />
          <rect x="14" y="45" width="52" height="17" rx="7" fill="#2A5E49" stroke={STROKE} strokeWidth="3.2" />
          <rect x="6" y="36" width="12" height="27" rx="6" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <rect x="62" y="36" width="12" height="27" rx="6" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <rect x="44" y="34" width="16" height="14" rx="5" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
          <circle cx="52" cy="41" r="2.4" fill="#FFF8EC" />
        </>
      );

    case 'cocoa-bar':
      return (
        <>
          <ellipse cx="40" cy="72" rx="31" ry="4.5" fill={STROKE} opacity="0.16" />
          <rect x="12" y="34" width="56" height="34" rx="6" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <rect x="8" y="30" width="64" height="9" rx="4" fill="#C68955" stroke={STROKE} strokeWidth="3.2" />
          <line x1="40" y1="39" x2="40" y2="68" stroke={STROKE} strokeWidth="3" />
          <circle cx="33" cy="52" r="2.5" fill="#E8B04B" />
          <circle cx="47" cy="52" r="2.5" fill="#E8B04B" />
          {/* Cookie jar & steaming cocoa mug on top */}
          <rect x="17" y="14" width="16" height="16" rx="4" fill="#DCEBF5" stroke={STROKE} strokeWidth="2.6" />
          <rect x="19" y="10" width="12" height="5" rx="2" fill="#B3262E" stroke={STROKE} strokeWidth="2.2" />
          <circle cx="25" cy="23" r="3.5" fill="#C68955" />
          <rect x="45" y="17" width="15" height="13" rx="3.5" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
          <path d="M60 20 C65 20 65 27 60 27" stroke={STROKE} strokeWidth="2.5" fill="none" />
          <path d="M50 13 Q 52 9 50 6 M56 13 Q 58 9 56 6" stroke="#FFF8EC" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'vintage-radio':
      return (
        <>
          <ellipse cx="40" cy="72" rx="28" ry="4.5" fill={STROKE} opacity="0.16" />
          <path d="M26 26 C26 16 54 16 54 26" stroke={STROKE} strokeWidth="3.8" strokeLinecap="round" fill="none" />
          <rect x="12" y="26" width="56" height="42" rx="10" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="18" y="34" width="26" height="24" rx="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.6" />
          <line x1="22" y1="41" x2="40" y2="41" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="22" y1="47" x2="40" y2="47" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="22" y1="53" x2="40" y2="53" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="48" y="34" width="14" height="10" rx="3" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="52" cy="53" r="4" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.2" />
          <circle cx="60" cy="53" r="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'gift-stack':
      return (
        <>
          <ellipse cx="40" cy="72" rx="31" ry="4.5" fill={STROKE} opacity="0.16" />
          {/* Bottom large green box */}
          <rect x="13" y="45" width="38" height="25" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
          <rect x="29" y="45" width="6" height="25" fill="#E8B04B" />
          <rect x="13" y="55" width="38" height="5" fill="#E8B04B" />
          {/* Side cranberry box */}
          <rect x="46" y="50" width="22" height="20" rx="4" fill="#B3262E" stroke={STROKE} strokeWidth="3.2" />
          <rect x="55" y="50" width="4.5" height="20" fill="#FFF8EC" />
          {/* Top snow-blue gift with bow */}
          <rect x="21" y="23" width="28" height="22" rx="5" fill="#DCEBF5" stroke={STROKE} strokeWidth="3.2" />
          <rect x="33" y="23" width="5" height="22" fill="#B3262E" />
          <ellipse cx="30" cy="19" rx="6" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.5" />
          <ellipse cx="40" cy="19" rx="6" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="35" cy="19" r="3" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'cuckoo-clock':
      return (
        <>
          {/* Pendulum & chains */}
          <line x1="33" y1="53" x2="33" y2="68" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="47" y1="53" x2="47" y2="66" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="33" cy="70" r="4.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
          <path d="M44 65 H50 L47 73 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.2" />
          {/* Chalet house clock */}
          <rect x="21" y="24" width="38" height="31" rx="6" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <path d="M13 27 L40 8 L67 27 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M18 24 L40 10 L62 24" stroke="#DCEBF5" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="40" r="11" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.8" />
          <path d="M40 33 V40 H45" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="36" y="18" width="8" height="7" rx="3" fill="#E8B04B" stroke={STROKE} strokeWidth="2.2" />
        </>
      );

    case 'snow-arch':
      return (
        <>
          <ellipse cx="40" cy="72" rx="33" ry="4.5" fill={STROKE} opacity="0.16" />
          <path
            d="M16 70 V34 C16 14 64 14 64 34 V70"
            stroke="#1F4D3A"
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 70 V34 C16 14 64 14 64 34 V70"
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M22 22 Q 40 12 58 22" stroke="#DCEBF5" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <ellipse cx="34" cy="18" rx="6.5" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.4" />
          <ellipse cx="46" cy="18" rx="6.5" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="40" cy="18" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          <circle cx="17" cy="44" r="3" fill="#E8B04B" />
          <circle cx="63" cy="44" r="3" fill="#E8B04B" />
        </>
      );

    case 'garden-snowman':
      return (
        <>
          <ellipse cx="40" cy="72" rx="24" ry="4.5" fill={STROKE} opacity="0.16" />
          <circle cx="40" cy="54" r="17" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="30" r="12" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.5" />
          {/* Pine scarf */}
          <rect x="29" y="38" width="22" height="6.5" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.4" />
          <rect x="44" y="42" width="6" height="12" rx="2.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2.4" />
          {/* Top hat */}
          <rect x="29" y="17" width="22" height="4.5" rx="2" fill={STROKE} />
          <rect x="33" y="8" width="14" height="10" rx="2.5" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
          {/* Face & buttons */}
          <circle cx="36" cy="28" r="2" fill={STROKE} />
          <circle cx="44" cy="28" r="2" fill={STROKE} />
          <path d="M40 31 L48 33 L40 35 Z" fill="#E8A55C" stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="40" cy="51" r="2.2" fill={STROKE} />
          <circle cx="40" cy="59" r="2.2" fill={STROKE} />
          {/* Twig arms */}
          <path d="M24 49 L12 42 M56 49 L68 42" stroke="#8C5A3C" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );

    case 'wooden-sled':
      return (
        <>
          <ellipse cx="40" cy="72" rx="33" ry="4.5" fill={STROKE} opacity="0.16" />
          {/* Golden runners */}
          <path d="M12 68 H62 C70 68 72 56 64 54" stroke="#E8B04B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M12 68 H62 C70 68 72 56 64 54" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <line x1="22" y1="53" x2="22" y2="66" stroke={STROKE} strokeWidth="3.5" />
          <line x1="52" y1="53" x2="52" y2="66" stroke={STROKE} strokeWidth="3.5" />
          {/* Wooden deck */}
          <rect x="11" y="42" width="54" height="12" rx="5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <line x1="15" y1="48" x2="61" y2="48" stroke="#EBD7BC" strokeWidth="2.4" strokeLinecap="round" />
          {/* Festive ribbon bow */}
          <ellipse cx="32" cy="37" rx="6" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.4" />
          <ellipse cx="42" cy="37" rx="6" ry="4" fill="#B3262E" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="37" cy="37" r="3" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );
  }
}

export function FurnitureArt({
  id,
  className = 'h-12 w-12',
  label,
}: {
  id: FurnitureId;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {renderFurniturePaths(id)}
    </svg>
  );
}

export function PlaceableArt({
  id,
  className = 'h-12 w-12',
  label,
}: {
  id: PlaceableId;
  className?: string;
  label?: string;
}) {
  if (id === 'aurora-crystal-tree') {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className={className}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      >
        <ellipse cx="40" cy="72" rx="22" ry="4.5" fill={STROKE} opacity="0.18" />
        {/* Golden crystal pedestal */}
        <path
          d="M22 61 H58 L62 70 H18 Z"
          fill="#E8B04B"
          stroke={STROKE}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Glowing crystal snow globe */}
        <circle
          cx="40"
          cy="38"
          r="25"
          fill="#28455C"
          stroke={STROKE}
          strokeWidth="3.5"
        />
        {/* Aurora ribbon inside globe */}
        <path
          d="M20 34 Q 34 22 44 32 Q 52 40 60 28"
          stroke="#DCEBF5"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Golden crystal tree */}
        <path
          d="M40 19 L52 48 H28 Z"
          fill="#1F4D3A"
          stroke="#E8B04B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="18" r="4" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        <circle cx="30" cy="27" r="2.2" fill="#FFF8EC" />
        <circle cx="51" cy="24" r="2.4" fill="#E8B04B" />
        <circle cx="27" cy="41" r="2" fill="#FFF8EC" />
        <circle cx="53" cy="39" r="2.2" fill="#FFF8EC" />
      </svg>
    );
  }
  if (isFurnitureId(id)) {
    return <FurnitureArt id={id} className={className} label={label} />;
  }
  return (
    <DecorationArt
      id={id as DecorationId}
      className={className}
      label={label}
    />
  );
}
