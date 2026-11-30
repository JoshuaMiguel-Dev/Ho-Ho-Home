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

function renderFurniturePaths(id: FurnitureId): ReactNode {
  switch (id) {
    case 'armchair':
      return (
        <>
          {/* Plump cranberry reading armchair */}
          <rect x="20" y="59" width="8" height="10" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="52" y="59" width="8" height="10" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="18" y="16" width="44" height="32" rx="14" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="22" y="42" width="36" height="18" rx="8" fill="#FFF8EC" stroke={STROKE} strokeWidth="3.2" />
          <rect x="12" y="34" width="13" height="28" rx="6.5" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="55" y="34" width="13" height="28" rx="6.5" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="40" cy="30" r="3" fill="#E8B04B" />
        </>
      );

    case 'bookshelf':
      return (
        <>
          <rect x="16" y="12" width="48" height="58" rx="7" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <rect x="22" y="18" width="36" height="14" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <rect x="22" y="36" width="36" height="14" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <rect x="22" y="54" width="36" height="11" rx="2" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          {/* Books */}
          <rect x="25" y="21" width="7" height="11" rx="1.5" fill="#B3262E" stroke={STROKE} strokeWidth="2" />
          <rect x="33" y="20" width="7" height="12" rx="1.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2" />
          <rect x="41" y="22" width="7" height="10" rx="1.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          <rect x="26" y="39" width="8" height="11" rx="1.5" fill="#DCEBF5" stroke={STROKE} strokeWidth="2" />
          <rect x="35" y="38" width="7" height="12" rx="1.5" fill="#B3262E" stroke={STROKE} strokeWidth="2" />
          <rect x="46" y="40" width="9" height="10" rx="1.5" fill="#1F4D3A" stroke={STROKE} strokeWidth="2" />
          <circle cx="40" cy="59" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'coffee-table':
      return (
        <>
          <rect x="24" y="42" width="7" height="24" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="49" y="42" width="7" height="24" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <rect x="24" y="54" width="32" height="5" rx="2" fill="#A16A47" stroke={STROKE} strokeWidth="2.5" />
          <ellipse cx="40" cy="39" rx="28" ry="11" fill="#C68955" stroke={STROKE} strokeWidth="3.5" />
          {/* Little holiday runner */}
          <rect x="33" y="30" width="14" height="18" rx="3" fill="#B3262E" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="40" cy="39" r="3" fill="#E8B04B" />
        </>
      );

    case 'floor-lamp':
      return (
        <>
          <ellipse cx="40" cy="67" rx="16" ry="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3" />
          <line x1="40" y1="35" x2="40" y2="65" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M24 37 L30 14 H50 L56 37 Z" fill="#E8B04B" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M27 32 H53" stroke="#FFF8EC" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="46" y1="37" x2="46" y2="45" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="46" cy="46" r="2.5" fill="#B3262E" stroke={STROKE} strokeWidth="1.8" />
        </>
      );

    case 'cat-bed':
      return (
        <>
          <ellipse cx="40" cy="52" rx="28" ry="15" fill="#C68955" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="40" cy="48" rx="22" ry="11" fill="#B3262E" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="40" cy="48" rx="15" ry="7" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.4" />
          <path d="M18 55 Q 40 64 62 55" stroke="#8C5A3C" strokeWidth="3" strokeDasharray="5 4" fill="none" />
          <circle cx="40" cy="48" r="3.5" fill="#E8B04B" />
        </>
      );

    case 'rocking-chair':
      return (
        <>
          <path d="M14 63 Q 40 73 66 63" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <line x1="26" y1="47" x2="23" y2="65" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="54" y1="47" x2="57" y2="65" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="24" y="14" width="32" height="30" rx="8" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <line x1="34" y1="16" x2="34" y2="42" stroke="#FFF8EC" strokeWidth="3" />
          <line x1="46" y1="16" x2="46" y2="42" stroke="#FFF8EC" strokeWidth="3" />
          <rect x="20" y="42" width="40" height="10" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.2" />
        </>
      );

    case 'garden-bench':
      return (
        <>
          <rect x="14" y="25" width="52" height="16" rx="5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.5" />
          <rect x="12" y="43" width="56" height="11" rx="4" fill="#A16A47" stroke={STROKE} strokeWidth="3.5" />
          <line x1="20" y1="54" x2="20" y2="68" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="54" x2="60" y2="68" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          {/* Snow drift on top */}
          <path d="M16 25 Q 28 19 40 24 Q 52 19 64 25" stroke="#DCEBF5" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      );

    case 'lamp-post':
      return (
        <>
          <rect x="30" y="62" width="20" height="8" rx="3" fill="#1F4D3A" stroke={STROKE} strokeWidth="3" />
          <line x1="40" y1="30" x2="40" y2="62" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
          <rect x="29" y="15" width="22" height="18" rx="4" fill="#E8B04B" stroke={STROKE} strokeWidth="3.2" />
          <path d="M25 16 L40 7 L55 16 Z" fill="#1F4D3A" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="40" cy="24" r="4" fill="#FFF8EC" />
          <path d="M31 44 H49" stroke="#B3262E" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );

    case 'birdhouse':
      return (
        <>
          <line x1="40" y1="52" x2="40" y2="70" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
          <rect x="22" y="28" width="36" height="28" rx="5" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <path d="M16 30 L40 12 L64 30 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M20 27 L40 13 L60 27" stroke="#DCEBF5" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="39" r="6.5" fill={STROKE} />
          <circle cx="40" cy="50" r="2.8" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
        </>
      );

    case 'mailbox':
      return (
        <>
          <rect x="36" y="42" width="8" height="28" rx="3" fill="#8C5A3C" stroke={STROKE} strokeWidth="3.2" />
          <path d="M18 44 V28 C18 18 32 18 32 28 H62 V44 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="20" y="22" width="42" height="22" rx="10" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" />
          <rect x="24" y="26" width="12" height="14" rx="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.5" />
          <path d="M48 33 V19 H58 V25 H52" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
        </>
      );

    case 'potted-holly':
      return (
        <>
          <path d="M26 48 H54 L50 68 H30 Z" fill="#B3262E" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="23" y="44" width="34" height="7" rx="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="3" />
          <circle cx="40" cy="29" r="17" fill="#1F4D3A" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="33" cy="25" r="3" fill="#B3262E" />
          <circle cx="47" cy="24" r="3" fill="#B3262E" />
          <circle cx="41" cy="34" r="3" fill="#B3262E" />
          <circle cx="37" cy="20" r="2.2" fill="#DCEBF5" />
        </>
      );

    case 'firewood-rack':
      return (
        <>
          <path d="M16 64 V30 M64 64 V30 M16 62 H64" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="29" cy="52" r="8" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="29" cy="52" r="4" fill="#EBD7BC" />
          <circle cx="44" cy="52" r="8" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="44" cy="52" r="4" fill="#EBD7BC" />
          <circle cx="54" cy="52" r="7" fill="#A16A47" stroke={STROKE} strokeWidth="3" />
          <circle cx="36" cy="39" r="8" fill="#A16A47" stroke={STROKE} strokeWidth="3" />
          <circle cx="36" cy="39" r="4" fill="#EBD7BC" />
          <circle cx="49" cy="40" r="7.5" fill="#8C5A3C" stroke={STROKE} strokeWidth="3" />
          <circle cx="49" cy="40" r="3.5" fill="#EBD7BC" />
          <path d="M27 32 Q 40 27 54 33" stroke="#DCEBF5" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
  if (isFurnitureId(id)) {
    return <FurnitureArt id={id} className={className} label={label} />;
  }
  return <DecorationArt id={id as DecorationId} className={className} label={label} />;
}
