import { useState } from 'react';
import { AppLogoSvg } from '../art/AppLogoSvg';
import {
  CAT_HAT_OPTIONS,
  SKY_MOOD_OPTIONS,
  TREE_STYLE_OPTIONS,
  WALLPAPER_OPTIONS,
} from '../content/furniture';
import { useAppState } from '../context/AppStateContext';
import { getStreakSummary } from '../utils/streak';
import { LockIcon, SparkleIcon } from './NavIcons';

export function CosmeticsDrawer() {
  const { state, now, updateCosmetics } = useAppState();
  const [open, setOpen] = useState(false);
  const auroraUnlocked = getStreakSummary(state.streak, now).rewardUnlocked;

  return (
    <section
      aria-label="Home cosmetics"
      className="diorama-card bg-cream p-4"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <AppLogoSvg
            catHat={state.cosmetics.catHat}
            className="h-9 w-9 shrink-0"
          />
          <div>
            <p className="font-display text-[18px] font-semibold text-pine flex items-center gap-1.5">
              <span>Home Style &amp; Cosmetics</span>
              <SparkleIcon className="h-4 w-4 text-cranberry" />
            </p>
            <p className="text-xs text-cocoa/80">
              Wallpaper, tree style, winter sky, and mascot hat
            </p>
          </div>
        </div>
        <span className="rounded-full bg-snow px-3 py-1 text-xs font-bold text-pine border-2 border-cocoa">
          {open ? 'Hide' : 'Customize'}
        </span>
      </button>

      {open && (
        <div className="mt-4 space-y-4 border-t-2 border-cocoa/15 pt-4">
          {/* Wallpaper */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Indoor Wallpaper
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {WALLPAPER_OPTIONS.map((opt) => {
                const active = state.cosmetics.wallpaper === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCosmetics({ wallpaper: opt.id })}
                    className={[
                      'diorama-btn inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold cursor-pointer',
                      active
                        ? 'bg-pine text-cream'
                        : 'bg-cream text-cocoa hover:bg-snow',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border-2 border-cocoa shrink-0"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tree Style */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Tree Finish
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TREE_STYLE_OPTIONS.map((opt) => {
                const active = state.cosmetics.treeStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCosmetics({ treeStyle: opt.id })}
                    className={[
                      'diorama-btn inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold cursor-pointer',
                      active
                        ? 'bg-pine text-cream'
                        : 'bg-cream text-cocoa hover:bg-snow',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border-2 border-cocoa shrink-0"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sky Mood */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Window &amp; Garden Sky
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKY_MOOD_OPTIONS.map((opt) => {
                const locked = opt.rewardOnly && !auroraUnlocked;
                const active = state.cosmetics.skyMood === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={locked}
                    aria-pressed={active}
                    onClick={() => updateCosmetics({ skyMood: opt.id })}
                    className={[
                      'diorama-btn inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold',
                      locked
                        ? 'bg-cream/65 text-cocoa/60 cursor-not-allowed'
                        : active
                          ? 'bg-pine text-cream cursor-pointer'
                          : 'bg-cream text-cocoa hover:bg-snow cursor-pointer',
                    ].join(' ')}
                  >
                    {locked ? (
                      <LockIcon className="h-3.5 w-3.5" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 rounded-full border-2 border-cocoa shrink-0"
                        style={{ backgroundColor: opt.swatch }}
                      />
                    )}
                    <span>
                      {opt.label}
                      {locked ? ' (7-day Light Streak)' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cat Mascot Hat */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Cat Mascot Hat
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CAT_HAT_OPTIONS.map((opt) => {
                const active = state.cosmetics.catHat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCosmetics({ catHat: opt.id })}
                    className={[
                      'diorama-btn px-3.5 py-1.5 text-xs font-bold cursor-pointer',
                      active
                        ? 'bg-cranberry text-white'
                        : 'bg-cream text-cocoa hover:bg-snow',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
