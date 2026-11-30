import { useRef, useState } from 'react';
import { CompanionCatSvg } from '../art/CompanionCatSvg';
import { PlaceableArt } from '../art/FurnitureArt';
import { RoomSceneSvg } from '../art/RoomSceneSvg';
import { appName } from '../config/app';
import { getPlaceableMetrics, ROOMS } from '../content/furniture';
import { useAppState } from '../context/AppStateContext';
import type { RoomId } from '../types/app';

type CardThemeId = 'pine' | 'cranberry' | 'cream';

const CARD_THEMES: ReadonlyArray<{
  id: CardThemeId;
  label: string;
  bg: string;
  text: string;
  accent: string;
  subtext: string;
}> = [
  {
    id: 'pine',
    label: 'Pine Green',
    bg: '#1F4D3A',
    text: '#FFF8EC',
    accent: '#E8B04B',
    subtext: '#DCEBF5',
  },
  {
    id: 'cranberry',
    label: 'Cranberry',
    bg: '#B3262E',
    text: '#FFFFFF',
    accent: '#E8B04B',
    subtext: '#FFF8EC',
  },
  {
    id: 'cream',
    label: 'Warm Cream',
    bg: '#FFF8EC',
    text: '#4A2F27',
    accent: '#1F4D3A',
    subtext: '#1F4D3A',
  },
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  lines.push(current);
  return lines.slice(0, maxLines);
}

export function CardMakerPage() {
  const { state } = useAppState();
  const [selectedRoom, setSelectedRoom] = useState<RoomId>(state.activeRoom);
  const [themeId, setThemeId] = useState<CardThemeId>('pine');
  const [message, setMessage] = useState(
    'Wishing you a warm, cozy holiday filled with cocoa and good company!',
  );
  const [signature, setSignature] = useState(
    `From ${state.name ?? 'a friend'}`,
  );
  const [status, setStatus] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportSvgRef = useRef<SVGSVGElement | null>(null);
  const theme =
    CARD_THEMES.find((t) => t.id === themeId) ?? CARD_THEMES[0];
  const placements = state.roomLayouts[selectedRoom];
  const roomMeta =
    ROOMS.find((r) => r.id === selectedRoom) ?? ROOMS[0];

  async function handleDownloadPng() {
    const svgEl = exportSvgRef.current;
    if (!svgEl) return;

    setIsExporting(true);
    setStatus(null);

    let svgUrl: string | null = null;
    try {
      const serializer = new XMLSerializer();
      const svgMarkup = serializer.serializeToString(svgEl);
      const svgBlob = new Blob([svgMarkup], {
        type: 'image/svg+xml;charset=utf-8',
      });
      svgUrl = URL.createObjectURL(svgBlob);

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Could not render scene image.'));
        image.src = svgUrl!;
      });

      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable.');

      // Background
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Decorative cocoa outer border
      ctx.strokeStyle = '#4A2F27';
      ctx.lineWidth = 18;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

      // Soft decorative snow dots along corners
      ctx.fillStyle = theme.id === 'cream' ? '#DCEBF5' : 'rgba(220,235,245,0.45)';
      const dots: Array<[number, number, number]> = [
        [86, 86, 12],
        [994, 86, 12],
        [136, 124, 7],
        [942, 124, 7],
        [92, 1255, 10],
        [988, 1255, 10],
      ];
      for (const [x, y, r] of dots) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Header title
      ctx.fillStyle = theme.accent;
      ctx.font = '600 54px "Fredoka", ui-rounded, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(appName, canvas.width / 2, 124);

      // Framed scene box (880 x 660, exact 4:3 ratio for 8x6 room)
      const sceneX = 100;
      const sceneY = 170;
      const sceneW = 880;
      const sceneH = 660;

      // Offset paper-cut shadow
      ctx.fillStyle = '#4A2F27';
      ctx.fillRect(sceneX + 10, sceneY + 12, sceneW, sceneH);

      ctx.fillStyle = '#FFF8EC';
      ctx.fillRect(sceneX, sceneY, sceneW, sceneH);
      ctx.drawImage(img, sceneX, sceneY, sceneW, sceneH);

      ctx.strokeStyle = '#4A2F27';
      ctx.lineWidth = 10;
      ctx.strokeRect(sceneX, sceneY, sceneW, sceneH);

      // Greeting message (safe plain text, word-wrapped)
      ctx.fillStyle = theme.text;
      ctx.font = '500 38px "DM Sans", system-ui, sans-serif';
      const lines = wrapCanvasText(
        ctx,
        message || 'Warm holiday wishes!',
        880,
        4,
      );
      let cursorY = 935;
      for (const line of lines) {
        ctx.fillText(line, canvas.width / 2, cursorY);
        cursorY += 54;
      }

      // Signature
      if (signature.trim()) {
        ctx.fillStyle = theme.accent;
        ctx.font = '600 40px "Fredoka", ui-rounded, system-ui, sans-serif';
        ctx.fillText(signature.trim(), canvas.width / 2, 1215);
      }

      // Tiny footer stamp
      ctx.fillStyle = theme.subtext;
      ctx.font = '500 24px "DM Sans", system-ui, sans-serif';
      ctx.fillText(roomMeta.title, canvas.width / 2, 1278);

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `ho-ho-home-card-${selectedRoom}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus('Card PNG downloaded! Ready to share with friends.');
    } catch {
      setStatus('Could not generate the PNG card in this browser.');
    } finally {
      if (svgUrl) URL.revokeObjectURL(svgUrl);
      setIsExporting(false);
    }
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-[28px] font-semibold text-pine">
          Christmas Card Maker
        </h1>
        <p className="mt-1 text-base text-cocoa">
          Turn any decorated room or garden into a downloadable PNG holiday card—made right on your device.
        </p>
      </div>

      {/* Live Card Preview */}
      <div
        className="diorama-card p-5 text-center space-y-4"
        style={{ backgroundColor: theme.bg, color: theme.text }}
      >
        <p
          className="font-display text-xl font-semibold"
          style={{ color: theme.accent }}
        >
          {appName}
        </p>

        <div className="mx-auto overflow-hidden rounded-xl border-[2.5px] border-cocoa bg-cream shadow-[0_3px_0_#4A2F27]">
          {/* Composite SVG used for both live preview and crisp PNG rasterization */}
          <svg
            ref={exportSvgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 800 600"
            className="block h-auto w-full"
            role="img"
            aria-label={`Card preview featuring ${roomMeta.title} with ${placements.length} placed items and ${state.cat.name} the cat`}
          >
            <svg x="0" y="0" width="800" height="600">
              <RoomSceneSvg room={selectedRoom} cosmetics={state.cosmetics} />
            </svg>
            {[...placements]
              .sort((a, b) => a.row - b.row)
              .map((item) => {
                const { scale, anchor } = getPlaceableMetrics(item.itemId);
                const clampedScale = item.row === 0 ? Math.min(scale, 1.05) : scale;
                const size = Math.round(100 * clampedScale);
                const x = Math.max(
                  0,
                  Math.min(800 - size, item.col * 100 + (100 - size) / 2),
                );
                const y =
                  anchor === 'bottom'
                    ? Math.max(0, (item.row + 1) * 100 - size)
                    : Math.max(
                        0,
                        Math.min(600 - size, item.row * 100 + (100 - size) / 2),
                      );
                return (
                  <svg
                    key={item.itemId}
                    x={x}
                    y={y}
                    width={size}
                    height={size}
                    viewBox="0 0 80 80"
                  >
                    <PlaceableArt id={item.itemId} className="h-full w-full" />
                  </svg>
                );
              })}
            <svg x="96" y="484" width="114" height="100" viewBox="0 0 96 84">
              <CompanionCatSvg cat={state.cat} className="h-full w-full" />
            </svg>
          </svg>
        </div>

        <p className="mx-auto max-w-[36ch] text-base font-medium leading-snug">
          {message.trim() || 'Warm holiday wishes!'}
        </p>
        {signature.trim() && (
          <p
            className="font-display text-lg font-semibold"
            style={{ color: theme.accent }}
          >
            {signature.trim()}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="diorama-card bg-snow p-5 space-y-4">
        <div>
          <p className="text-sm font-bold text-pine">1. Pick a Scene</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ROOMS.map((room) => {
              const active = selectedRoom === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedRoom(room.id)}
                  className={[
                    'diorama-btn px-3 py-2 text-xs font-bold cursor-pointer',
                    active
                      ? 'bg-pine text-cream'
                      : 'bg-cream text-cocoa hover:bg-cream/80',
                  ].join(' ')}
                >
                  {room.label} ({state.roomLayouts[room.id].length})
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-pine">2. Card Frame Color</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CARD_THEMES.map((opt) => {
              const active = themeId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setThemeId(opt.id)}
                  className={[
                    'diorama-btn inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold cursor-pointer',
                    active
                      ? 'bg-pine text-cream'
                      : 'bg-cream text-cocoa',
                  ].join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full border-2 border-cocoa"
                    style={{ backgroundColor: opt.bg }}
                  />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="card-message"
            className="block text-sm font-bold text-pine"
          >
            3. Holiday Message ({message.length}/140)
          </label>
          <textarea
            id="card-message"
            rows={3}
            maxLength={140}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a warm note..."
            className="mt-1.5 w-full rounded-xl border-[2.5px] border-cocoa bg-cream p-3 text-base text-cocoa"
          />
        </div>

        <div>
          <label
            htmlFor="card-signature"
            className="block text-sm font-bold text-pine"
          >
            4. Signature ({signature.length}/40)
          </label>
          <input
            id="card-signature"
            type="text"
            maxLength={40}
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder={`From ${state.name ?? 'me'}`}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
          />
        </div>

        <button
          type="button"
          disabled={isExporting}
          onClick={handleDownloadPng}
          className="diorama-btn w-full bg-cranberry px-6 py-3 text-base font-bold text-white cursor-pointer disabled:opacity-60"
        >
          {isExporting ? 'Creating PNG Card...' : 'Download Card as PNG'}
        </button>

        {status && (
          <p role="status" className="text-sm font-bold text-pine text-center">
            {status}
          </p>
        )}
      </div>
    </section>
  );
}
