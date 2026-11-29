import type { SVGProps } from 'react';

interface AppLogoSvgProps extends SVGProps<SVGSVGElement> {
  label?: string;
}

/**
 * Original Ho Ho Home emblem: a round kawaii cat in a Santa hat
 * framed by a tiny cozy house silhouette.
 */
export function AppLogoSvg({ label, ...props }: AppLogoSvgProps) {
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
      {/* House chimney */}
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
      {/* House roof */}
      <path
        d="M12 56L60 16L108 56H12Z"
        fill="#1F4D3A"
        stroke="#4A2F27"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Snow trim on roof */}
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
      <path
        d="M57 77H63L60 80Z"
        fill="#B3262E"
      />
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
      {/* Santa hat */}
      <path
        d="M39 58C43 40 67 34 84 48C78 55 72 57 78 59H39Z"
        fill="#B3262E"
        stroke="#4A2F27"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Hat fluffy brim */}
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
      {/* Hat pom-pom */}
      <circle
        cx="86"
        cy="47"
        r="6.5"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="4"
      />
    </svg>
  );
}
