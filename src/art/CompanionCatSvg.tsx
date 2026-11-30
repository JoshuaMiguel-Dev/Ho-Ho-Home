import type { CompanionCatState } from '../types/app';

export type CatActivity =
  | 'idle'
  | 'walking'
  | 'zoomies'
  | 'napping'
  | 'stretching';

interface CompanionCatSvgProps {
  cat: Pick<CompanionCatState, 'coat' | 'hat' | 'outfit'>;
  activity?: CatActivity;
  isHappy?: boolean;
  facingLeft?: boolean;
  className?: string;
  label?: string;
}

const STROKE = '#4A2F27';

const COAT_STYLES = {
  cream: { body: '#FFF8EC', belly: '#F6E8D2', stripe: '#C68955' },
  ginger: { body: '#E8A55C', belly: '#FFF8EC', stripe: '#B86B2B' },
  tuxedo: { body: '#5A4138', belly: '#FFF8EC', stripe: '#3E2B24' },
  snow: { body: '#FFFFFF', belly: '#DCEBF5', stripe: '#DCEBF5' },
  calico: { body: '#FFF8EC', belly: '#FFFFFF', stripe: '#E8A55C' },
  'silver-tabby': { body: '#C6D4DF', belly: '#F2F7FB', stripe: '#6B7E8C' },
} as const;

export function CompanionCatSvg({
  cat,
  activity = 'idle',
  isHappy = false,
  facingLeft = false,
  className = 'h-16 w-20',
  label,
}: CompanionCatSvgProps) {
  const colors = COAT_STYLES[cat.coat];
  const isWalking = activity === 'walking';
  const isZoomies = activity === 'zoomies';
  const isNapping = activity === 'napping';
  const isStretching = activity === 'stretching';

  const bodyMotionClass = isZoomies
    ? 'cat-zoom-bob'
    : isWalking
      ? 'cat-walk-bob'
      : isStretching
        ? 'cat-stretch'
        : 'cat-breathe';

  const tailClass = isZoomies || isHappy ? 'cat-tail-fast' : 'cat-tail';
  const backPawClass = isZoomies
    ? 'cat-paw-fast-back'
    : isWalking
      ? 'cat-paw-back'
      : undefined;
  const frontPawClass = isZoomies
    ? 'cat-paw-fast-front'
    : isWalking
      ? 'cat-paw-front'
      : undefined;

  return (
    <svg
      viewBox="0 0 96 84"
      fill="none"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={facingLeft ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Ground shadow */}
      <ellipse cx="48" cy="76" rx={isNapping ? 31 : 28} ry="5" fill={STROKE} opacity="0.18" />

      <g className={bodyMotionClass}>
        {/* Special Streak Reward: fluttering Starlight Wings */}
        {cat.outfit === 'starlight-wings' && (
          <g className="cat-wing">
            <path
              d="M36 44 C18 24 8 34 16 48 C10 54 20 62 34 54 Z"
              fill="#E8B04B"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M42 40 C28 18 16 24 22 39"
              stroke="#FFF8EC"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Animated curly tail */}
        <path
          d="M24 56 C10 52 9 34 20 33 C26 33 25 40 20 42"
          stroke={colors.body}
          strokeWidth="8.5"
          strokeLinecap="round"
          className={tailClass}
        />
        <path
          d="M24 56 C10 52 9 34 20 33 C26 33 25 40 20 42"
          stroke={STROKE}
          strokeWidth="3"
          strokeLinecap="round"
          className={tailClass}
        />

        {/* Little paws (tucked when napping, trotting when walking/zoomies) */}
        {isNapping ? (
          <g>
            <rect x="34" y="64" width="14" height="9" rx="4.5" fill={colors.belly} stroke={STROKE} strokeWidth="3" />
            <rect x="52" y="64" width="14" height="9" rx="4.5" fill={colors.body} stroke={STROKE} strokeWidth="3" />
          </g>
        ) : (
          <>
            <g className={backPawClass}>
              <rect x="27" y="61" width="10" height="13" rx="5" fill={colors.belly} stroke={STROKE} strokeWidth="3" />
              <rect x="52" y="61" width="10" height="13" rx="5" fill={colors.belly} stroke={STROKE} strokeWidth="3" />
            </g>
            <g className={frontPawClass}>
              <rect x="35" y="62" width="10" height="13" rx="5" fill={colors.body} stroke={STROKE} strokeWidth="3" />
              <rect x="59" y="62" width="10" height="13" rx="5" fill={colors.body} stroke={STROKE} strokeWidth="3" />
            </g>
          </>
        )}

        {/* Plump body */}
        <rect
          x="22"
          y={isNapping ? 44 : 40}
          width="48"
          height={isNapping ? 25 : 28}
          rx="14"
          fill={colors.body}
          stroke={STROKE}
          strokeWidth="3.5"
        />
        <ellipse cx="48" cy={isNapping ? 59 : 57} rx="14" ry="8" fill={colors.belly} />

        {(cat.coat === 'cream' || cat.coat === 'ginger' || cat.coat === 'silver-tabby') && (
          <path
            d={
              isNapping
                ? 'M34 45 V52 M41 45 V50 M48 45 V51'
                : 'M34 41 V49 M41 41 V47 M48 41 V48'
            }
            stroke={colors.stripe}
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {cat.coat === 'calico' && (
          <g>
            <ellipse cx="34" cy={isNapping ? 52 : 49} rx="7" ry="5.5" fill="#E8A55C" />
            <ellipse cx="52" cy={isNapping ? 50 : 47} rx="6" ry="5" fill="#5A4138" />
          </g>
        )}

        {/* Outfit: Pine Sweater */}
        {cat.outfit === 'pine-sweater' && (
          <g>
            <rect
              x="25"
              y={isNapping ? 45 : 41}
              width="42"
              height={isNapping ? 21 : 24}
              rx="11"
              fill="#1F4D3A"
              stroke={STROKE}
              strokeWidth="3"
            />
            <path
              d={isNapping ? 'M29 56 H63' : 'M29 53 H63'}
              stroke="#E8B04B"
              strokeWidth="4"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Outfit: Cranberry Scarf */}
        {cat.outfit === 'cranberry-scarf' && (
          <g>
            <rect
              x="44"
              y={isNapping ? 44 : 40}
              width="28"
              height="10"
              rx="5"
              fill="#B3262E"
              stroke={STROKE}
              strokeWidth="2.8"
            />
            <rect
              x="55"
              y={isNapping ? 51 : 47}
              width="9"
              height="14"
              rx="3.5"
              fill="#B3262E"
              stroke={STROKE}
              strokeWidth="2.8"
            />
          </g>
        )}

        {/* Outfit: Bell Collar */}
        {cat.outfit === 'bell-collar' && (
          <g>
            <path
              d={isNapping ? 'M46 47 Q 59 54 72 47' : 'M46 43 Q 59 50 72 43'}
              stroke="#B3262E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle
              cx="63"
              cy={isNapping ? 55 : 51}
              r="5.5"
              fill="#E8B04B"
              stroke={STROKE}
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* Outfit: Winter Cape */}
        {cat.outfit === 'winter-cape' && (
          <g>
            <path
              d={
                isNapping
                  ? 'M26 48 Q 48 42 66 47 L60 63 Q 42 66 24 61 Z'
                  : 'M26 44 Q 48 38 66 43 L60 59 Q 42 63 24 57 Z'
              }
              fill="#B3262E"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d={isNapping ? 'M25 60 Q 42 65 59 62' : 'M25 56 Q 42 61 59 58'}
              stroke="#FFF8EC"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="59" cy={isNapping ? 48 : 44} r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2" />
          </g>
        )}

        {/* Outfit: Baker Apron */}
        {cat.outfit === 'baker-apron' && (
          <g>
            <rect
              x="30"
              y={isNapping ? 47 : 43}
              width="34"
              height={isNapping ? 19 : 21}
              rx="8"
              fill="#FFF8EC"
              stroke={STROKE}
              strokeWidth="2.8"
            />
            <rect
              x="38"
              y={isNapping ? 54 : 51}
              width="16"
              height="9"
              rx="3"
              fill="#DCEBF5"
              stroke={STROKE}
              strokeWidth="2.2"
            />
            <line
              x1="49"
              y1={isNapping ? 53 : 50}
              x2="52"
              y2={isNapping ? 46 : 43}
              stroke="#8C5A3C"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Head group (dips slightly when napping) */}
        <g transform={isNapping ? 'translate(0, 6)' : undefined}>
          {/* Cat Ears (left ear twitches gently!) */}
          <path
            d="M48 25 L46 11 L58 19 Z"
            fill={colors.body}
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
            className="cat-ear-left"
          />
          <path
            d="M78 25 L80 11 L68 19 Z"
            fill={colors.body}
            stroke={STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Round Head */}
          <circle
            cx="63"
            cy="33"
            r="19"
            fill={colors.body}
            stroke={STROKE}
            strokeWidth="3.5"
          />
          {cat.coat === 'tuxedo' && (
            <ellipse cx="64" cy="40" rx="11" ry="8" fill="#FFF8EC" />
          )}

          {/* Rosy cheeks */}
          <ellipse cx="51" cy="37" rx="3.5" ry="2.2" fill="#E8B04B" opacity="0.75" />
          <ellipse cx="75" cy="37" rx="3.5" ry="2.2" fill="#E8B04B" opacity="0.75" />

          {/* Eyes: happy ^ ^, sleepy - -, or blinking o o */}
          {isHappy ? (
            <>
              <path d="M53 33 Q 56 29 59 33" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M67 33 Q 70 29 73 33" stroke={STROKE} strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : isNapping ? (
            <>
              <path d="M53 33 Q 56 35.5 59 33" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M67 33 Q 70 35.5 73 33" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <g className="cat-eyes-blink">
              <circle cx="56" cy="32" r="2.7" fill={STROKE} />
              <circle cx="70" cy="32" r="2.7" fill={STROKE} />
              <circle cx="57" cy="31" r="0.9" fill="#FFF8EC" />
              <circle cx="71" cy="31" r="0.9" fill="#FFF8EC" />
            </g>
          )}

          {/* Nose & smile */}
          <path d="M61 36 H66 L63.5 38.8 Z" fill="#B3262E" />
          <path
            d="M59 40 C60.5 42.5 62.5 42.5 63.5 40 C64.5 42.5 66.5 42.5 68 40"
            stroke={STROKE}
            strokeWidth="2.3"
            strokeLinecap="round"
          />

          {/* Whiskers */}
          <path
            d="M46 34 L39 32 M46 39 L39 40 M80 34 L87 32 M80 39 L87 40"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Headgear */}
          {cat.hat === 'santa' && (
            <g>
              <path
                d="M47 21 C51 7 69 4 81 14 C77 19 72 21 76 22 H47 Z"
                fill="#B3262E"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect x="45" y="17" width="35" height="7" rx="3.5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.8" />
              <circle cx="83" cy="14" r="5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.8" />
            </g>
          )}

          {cat.hat === 'reindeer-beanie' && (
            <g>
              <path
                d="M47 21 C49 7 77 7 79 21 Z"
                fill="#1F4D3A"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect x="45" y="17" width="36" height="6.5" rx="3.2" fill="#E8B04B" stroke={STROKE} strokeWidth="2.6" />
              <circle cx="63" cy="7" r="4.8" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
            </g>
          )}

          {cat.hat === 'gold-crown' && (
            <path
              d="M50 20 L48 8 L57 14 L63 5 L69 14 L78 8 L76 20 Z"
              fill="#E8B04B"
              stroke={STROKE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          )}

          {cat.hat === 'cozy-scarf' && (
            <g>
              <ellipse cx="57" cy="17" rx="7" ry="4.5" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
              <ellipse cx="69" cy="17" rx="7" ry="4.5" fill="#B3262E" stroke={STROKE} strokeWidth="2.6" />
              <circle cx="63" cy="17" r="3.5" fill="#E8B04B" stroke={STROKE} strokeWidth="2.2" />
            </g>
          )}

          {cat.hat === 'elf-cap' && (
            <g>
              <path
                d="M47 20 C52 6 73 4 84 14 C78 19 73 20 77 21 Z"
                fill="#1F4D3A"
                stroke={STROKE}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M46 21 L52 15 L58 21 L64 15 L70 21 L76 15 L80 21 Z"
                fill="#B3262E"
                stroke={STROKE}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="85" cy="14" r="4.2" fill="#E8B04B" stroke={STROKE} strokeWidth="2.4" />
            </g>
          )}

          {cat.hat === 'chef-toque' && (
            <g>
              <path
                d="M48 18 C43 8 52 2 58 6 C61 0 69 0 71 6 C77 2 84 8 78 18 Z"
                fill="#FFF8EC"
                stroke={STROKE}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <rect x="49" y="15" width="28" height="6.5" rx="2.5" fill="#FFF8EC" stroke={STROKE} strokeWidth="2.6" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
