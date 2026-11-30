import type { SVGProps } from 'react';
import type { CatHatId } from '../types/app';

interface AppLogoSvgProps extends SVGProps<SVGSVGElement> {
  label?: string;
  catHat?: CatHatId;
}

/**
 * Original Ho Ho Home emblem: a round kawaii cat with customizable
 * festive headgear framed by a tiny cozy house silhouette.
 */
export function AppLogoSvg({
  label,
  catHat = 'santa',
  ...props
}: AppLogoSvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    >
      {/* Tiny cozy house behind the cat */}
      <rect
        x="22"
        y="50"
        width="76"
        height="58"
        rx="12"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="4.5"
      />
      <rect
        x="78"
        y="24"
        width="14"
        height="24"
        rx="4"
        fill="#B3262E"
        stroke="#4A2F27"
        strokeWidth="4"
      />
      <path
        d="M12 56L60 16L108 56H12Z"
        fill="#1F4D3A"
        stroke="#4A2F27"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 53C24 59 34 59 40 53C46 59 56 59 60 53C64 59 74 59 80 53C86 59 96 59 102 53"
        stroke="#DCEBF5"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Round cat ears */}
      <path
        d="M37 64L34 48L48 56Z"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M83 64L86 48L72 56Z"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Round cat head */}
      <circle
        cx="60"
        cy="75"
        r="26"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="4.5"
      />
      {/* Rosy cheeks */}
      <ellipse cx="44" cy="79" rx="4.5" ry="3" fill="#E8B04B" opacity="0.7" />
      <ellipse cx="76" cy="79" rx="4.5" ry="3" fill="#E8B04B" opacity="0.7" />
      {/* Eyes */}
      <circle cx="50" cy="72" r="3" fill="#4A2F27" />
      <circle cx="70" cy="72" r="3" fill="#4A2F27" />
      {/* Nose & happy cat smile */}
      <path d="M57 77H63L60 80Z" fill="#B3262E" />
      <path
        d="M54 82C56 85 59 85 60 82C61 85 64 85 66 82"
        stroke="#4A2F27"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Whiskers */}
      <path
        d="M36 74L28 72M36 80L28 82M84 74L92 72M84 80L92 82"
        stroke="#4A2F27"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cosmetic headgear */}
      {catHat === 'santa' && (
        <>
          <path
            d="M39 58C43 40 67 34 84 48C78 55 72 57 78 59H39Z"
            fill="#B3262E"
            stroke="#4A2F27"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect
            x="36"
            y="52"
            width="48"
            height="10"
            rx="5"
            fill="#FFF8EC"
            stroke="#4A2F27"
            strokeWidth="4"
          />
          <circle
            cx="86"
            cy="47"
            r="6.5"
            fill="#FFF8EC"
            stroke="#4A2F27"
            strokeWidth="4"
          />
        </>
      )}

      {catHat === 'reindeer-beanie' && (
        <>
          <path
            d="M38 56 C40 37 80 37 82 56 Z"
            fill="#1F4D3A"
            stroke="#4A2F27"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect
            x="36"
            y="51"
            width="48"
            height="9"
            rx="4.5"
            fill="#E8B04B"
            stroke="#4A2F27"
            strokeWidth="3.5"
          />
          <circle
            cx="60"
            cy="37"
            r="6.5"
            fill="#B3262E"
            stroke="#4A2F27"
            strokeWidth="3.5"
          />
        </>
      )}

      {catHat === 'gold-crown' && (
        <path
          d="M42 56 L40 40 L52 48 L60 36 L68 48 L80 40 L78 56 Z"
          fill="#E8B04B"
          stroke="#4A2F27"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      )}

      {catHat === 'cozy-scarf' && (
        <>
          <ellipse cx="52" cy="52" rx="9" ry="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="3.5" />
          <ellipse cx="68" cy="52" rx="9" ry="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="3.5" />
          <circle cx="60" cy="52" r="4.5" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3" />
        </>
      )}

      {catHat === 'elf-cap' && (
        <>
          <path
            d="M38 56 C44 34 74 30 88 44 C78 52 72 54 78 56 Z"
            fill="#1F4D3A"
            stroke="#4A2F27"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M36 56 L44 48 L52 56 L60 48 L68 56 L76 48 L84 56 Z"
            fill="#B3262E"
            stroke="#4A2F27"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="44" r="5.5" fill="#E8B04B" stroke="#4A2F27" strokeWidth="3.2" />
        </>
      )}

      {catHat === 'chef-toque' && (
        <>
          <path
            d="M40 52 C34 38 46 30 53 35 C56 26 68 26 70 35 C78 30 88 38 80 52 Z"
            fill="#FFF8EC"
            stroke="#4A2F27"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <rect x="41" y="48" width="38" height="9" rx="3" fill="#FFF8EC" stroke="#4A2F27" strokeWidth="3.5" />
        </>
      )}
    </svg>
  );
}
