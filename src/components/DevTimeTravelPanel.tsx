import { useMemo, useState } from 'react';
import { useAppState } from '../context/AppStateContext';

/**
 * Development-only hidden time-travel panel for testing advent doors
 * and Christmas states locally. Guarded by import.meta.env.DEV so Vite
 * strips this code from production builds.
 */
export function DevTimeTravelPanel() {
  const { devDateOverride, setDevDateOverride } = useAppState();
  const [expanded, setExpanded] = useState(false);

  const presets = useMemo(() => {
    const year = new Date().getFullYear();
    return [
      { label: 'Nov 30', value: `${year}-11-30` },
      { label: 'Dec 1', value: `${year}-12-01` },
      { label: 'Dec 12', value: `${year}-12-12` },
      { label: 'Dec 24', value: `${year}-12-24` },
      { label: 'Dec 25', value: `${year}-12-25` },
      { label: 'Dec 26', value: `${year}-12-26` },
      { label: 'Jan 1 Next Yr', value: `${year + 1}-01-01` },
    ];
  }, []);

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <section
      aria-label="Development time-travel tools"
      className="rounded-2xl border-2 border-dashed border-cocoa/60 bg-snow/70 p-4"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-bold text-pine cursor-pointer"
      >
        <span>Dev Tools: Time-Travel Clock (localhost only)</span>
        <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs text-cocoa border border-cocoa">
          {expanded ? 'Hide' : devDateOverride ?? 'Real clock'}
        </span>
      </button>

      {expanded && (
        <div className="mt-3 space-y-3 border-t border-cocoa/25 pt-3">
          <p className="text-xs text-cocoa">
            Override the local date in development to test all 24 doors,
            Christmas Day, and year changes. Excluded from production builds.
          </p>

          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setDevDateOverride(preset.value)}
                className={[
                  'min-h-[44px] rounded-full border-2 border-cocoa px-3 py-1 text-xs font-bold cursor-pointer',
                  devDateOverride === preset.value
                    ? 'bg-pine text-gold'
                    : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="dev-date-input" className="text-xs font-bold text-pine">
              Custom date:
            </label>
            <input
              id="dev-date-input"
              type="date"
              value={devDateOverride ?? ''}
              onChange={(e) => setDevDateOverride(e.target.value || null)}
              className="min-h-[44px] rounded-xl border-2 border-cocoa bg-cream px-3 py-1 text-sm text-cocoa"
            />
            <button
              type="button"
              onClick={() => setDevDateOverride(null)}
              className="min-h-[44px] rounded-full border-2 border-cocoa bg-cranberry px-3.5 py-1 text-xs font-bold text-white cursor-pointer"
            >
              Use real date
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
