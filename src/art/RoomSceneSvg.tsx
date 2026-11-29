/**
 * Cozy storybook-kawaii room diorama SVG (700x500, matching the 7x5 grid).
 * Features a snowy arched window, warm brick fireplace with hearth glow,
 * wooden floorboards + braided rug, and a bare plump pine tree ready to decorate.
 */
export function RoomSceneSvg() {
  return (
    <svg
      viewBox="0 0 700 500"
      fill="none"
      className="h-full w-full block select-none"
      role="img"
      aria-label="Cozy Christmas room with a snowy window, glowing fireplace, rug, and pine tree"
    >
      {/* Cream cottage wall */}
      <rect x="0" y="0" width="700" height="365" fill="#FFF8EC" />

      {/* Subtle cozy vertical wallpaper stripes */}
      <g opacity="0.35">
        <rect x="35" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="105" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="175" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="245" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="315" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="385" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="455" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="525" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="595" y="0" width="24" height="365" fill="#F2E4CE" />
        <rect x="665" y="0" width="24" height="365" fill="#F2E4CE" />
      </g>

      {/* Lower wall wainscoting & trim */}
      <rect x="0" y="295" width="700" height="70" fill="#F6E8D2" />
      <line x1="0" y1="295" x2="700" y2="295" stroke="#4A2F27" strokeWidth="3.5" />
      <rect x="0" y="352" width="700" height="14" fill="#EBD7BC" />
      <line x1="0" y1="352" x2="700" y2="352" stroke="#4A2F27" strokeWidth="3" />

      {/* Wooden plank floor */}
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
        <line x1="150" y1="440" x2="150" y2="478" />
        <line x1="420" y1="440" x2="420" y2="478" />
      </g>

      {/* Cozy oval braided hearth rug */}
      <ellipse
        cx="350"
        cy="438"
        rx="168"
        ry="42"
        fill="#B3262E"
        stroke="#4A2F27"
        strokeWidth="4"
      />
      <ellipse
        cx="350"
        cy="438"
        rx="132"
        ry="31"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="3"
      />
      <ellipse
        cx="350"
        cy="438"
        rx="92"
        ry="21"
        fill="#1F4D3A"
        stroke="#4A2F27"
        strokeWidth="3"
      />

      {/* Top pine wall garland */}
      <path
        d="M-6 20 Q 115 62 235 24 Q 350 62 465 24 Q 585 62 706 20"
        stroke="#1F4D3A"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-6 20 Q 115 62 235 24 Q 350 62 465 24 Q 585 62 706 20"
        stroke="#4A2F27"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="115" cy="40" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="235" cy="24" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="350" cy="42" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="465" cy="24" r="6" fill="#E8B04B" stroke="#4A2F27" strokeWidth="2.5" />
      <circle cx="585" cy="40" r="5.5" fill="#B3262E" stroke="#4A2F27" strokeWidth="2.5" />

      {/* Snowy arched winter window (left) */}
      <g>
        {/* Outer frame */}
        <path
          d="M52 135 C52 84 184 84 184 135 L184 268 L52 268 Z"
          fill="#FFF8EC"
          stroke="#4A2F27"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Winter sky */}
        <path
          d="M64 138 C64 98 172 98 172 138 L172 256 L64 256 Z"
          fill="#DCEBF5"
          stroke="#4A2F27"
          strokeWidth="3.5"
        />
        {/* Distant snowy hills */}
        <path
          d="M64 232 Q 100 208 134 228 Q 156 218 172 228 L172 256 L64 256 Z"
          fill="#FFF8EC"
        />
        {/* Tiny outdoor pines */}
        <path d="M90 226 L98 202 L106 226 Z" fill="#1F4D3A" />
        <path d="M142 228 L151 198 L160 228 Z" fill="#1F4D3A" />
        {/* Moon & snow dots */}
        <circle cx="144" cy="134" r="10" fill="#E8B04B" />
        <circle cx="88" cy="142" r="3" fill="#FFF8EC" />
        <circle cx="114" cy="160" r="2.5" fill="#FFF8EC" />
        <circle cx="152" cy="174" r="3" fill="#FFF8EC" />
        <circle cx="96" cy="186" r="2.5" fill="#FFF8EC" />
        <circle cx="132" cy="196" r="2.5" fill="#FFF8EC" />
        {/* Window muntin bars */}
        <line x1="118" y1="104" x2="118" y2="256" stroke="#4A2F27" strokeWidth="4" />
        <line x1="64" y1="184" x2="172" y2="184" stroke="#4A2F27" strokeWidth="4" />
        {/* Window sill */}
        <rect
          x="42"
          y="264"
          width="152"
          height="16"
          rx="6"
          fill="#FFF8EC"
          stroke="#4A2F27"
          strokeWidth="4"
        />
        {/* Cozy cranberry side curtains */}
        <path
          d="M44 92 L74 92 C70 144 64 185 48 205 L44 205 Z"
          fill="#B3262E"
          stroke="#4A2F27"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M192 92 L162 92 C166 144 172 185 188 205 L192 205 Z"
          fill="#B3262E"
          stroke="#4A2F27"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <line x1="38" y1="92" x2="198" y2="92" stroke="#4A2F27" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Cozy central fireplace */}
      <g>
        {/* Chimney breast */}
        <rect
          x="266"
          y="96"
          width="168"
          height="112"
          fill="#F5E5CD"
          stroke="#4A2F27"
          strokeWidth="4"
        />
        {/* Main brick body */}
        <rect
          x="244"
          y="214"
          width="212"
          height="156"
          rx="8"
          fill="#E5CBB0"
          stroke="#4A2F27"
          strokeWidth="4.5"
        />
        {/* Subtle brick accents */}
        <rect x="256" y="232" width="28" height="12" rx="3" fill="#D9B48F" />
        <rect x="416" y="246" width="28" height="12" rx="3" fill="#D9B48F" />
        <rect x="260" y="314" width="26" height="12" rx="3" fill="#D9B48F" />
        <rect x="414" y="302" width="26" height="12" rx="3" fill="#D9B48F" />
        {/* Wooden mantel shelf */}
        <rect
          x="230"
          y="196"
          width="240"
          height="24"
          rx="8"
          fill="#8C5A3C"
          stroke="#4A2F27"
          strokeWidth="4.5"
        />
        {/* Hearth opening */}
        <path
          d="M294 370 L294 282 C294 252 406 252 406 282 L406 370 Z"
          fill="#4A2F27"
          stroke="#4A2F27"
          strokeWidth="4"
        />
        {/* Warm hearth glow */}
        <ellipse cx="350" cy="340" rx="44" ry="26" fill="#E8B04B" opacity="0.32" />
        {/* Logs */}
        <rect
          x="312"
          y="346"
          width="76"
          height="16"
          rx="8"
          fill="#8C5A3C"
          stroke="#4A2F27"
          strokeWidth="3.5"
        />
        <rect
          x="322"
          y="336"
          width="56"
          height="14"
          rx="7"
          fill="#A16A47"
          stroke="#4A2F27"
          strokeWidth="3.5"
        />
        {/* Cozy animated-friendly hearth flame */}
        <g className="hearth-flame">
          <path
            d="M350 282 C368 302 374 326 350 342 C326 326 332 302 350 282 Z"
            fill="#B3262E"
            stroke="#4A2F27"
            strokeWidth="3"
          />
          <path
            d="M350 300 C361 314 364 330 350 340 C336 330 339 314 350 300 Z"
            fill="#E8B04B"
          />
          <path
            d="M350 318 C355 326 356 334 350 339 C344 334 345 326 350 318 Z"
            fill="#FFF8EC"
          />
        </g>
        {/* Hearth slab */}
        <rect
          x="232"
          y="364"
          width="236"
          height="16"
          rx="6"
          fill="#FFF8EC"
          stroke="#4A2F27"
          strokeWidth="4"
        />
      </g>

      {/* Bare plump Christmas tree (right) — ready for user decorations */}
      <g>
        {/* Tree trunk */}
        <rect
          x="568"
          y="328"
          width="28"
          height="32"
          rx="4"
          fill="#8C5A3C"
          stroke="#4A2F27"
          strokeWidth="4"
        />
        {/* Cranberry tree pot */}
        <path
          d="M542 354 H622 L614 398 H550 Z"
          fill="#B3262E"
          stroke="#4A2F27"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect
          x="536"
          y="346"
          width="92"
          height="14"
          rx="6"
          fill="#E8B04B"
          stroke="#4A2F27"
          strokeWidth="4"
        />
        {/* Bottom pine tier */}
        <path
          d="M582 214 L668 334 C644 346 612 346 582 342 C552 346 520 346 496 334 Z"
          fill="#1F4D3A"
          stroke="#4A2F27"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Middle pine tier */}
        <path
          d="M582 152 L652 256 C628 266 604 266 582 262 C560 266 536 266 512 256 Z"
          fill="#1F4D3A"
          stroke="#4A2F27"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Top pine tier */}
        <path
          d="M582 96 L634 186 C616 194 598 194 582 191 C566 194 548 194 530 186 Z"
          fill="#1F4D3A"
          stroke="#4A2F27"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Soft snow-kissed needle highlights */}
        <path
          d="M556 178 Q 582 186 608 178"
          stroke="#DCEBF5"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M538 248 Q 582 258 626 248"
          stroke="#DCEBF5"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>
    </svg>
  );
}
