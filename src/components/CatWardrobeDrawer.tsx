import { useState, type FormEvent } from 'react';
import { CompanionCatSvg } from '../art/CompanionCatSvg';
import { useAppState } from '../context/AppStateContext';
import { MAX_CAT_NAME_LENGTH } from '../schemas/storage';
import type {
  CatCoatId,
  CatHatId,
  CatOutfitId,
  CatPersonalityId,
} from '../types/app';
import { getStreakSummary } from '../utils/streak';
import { LockIcon, SparkleIcon } from './NavIcons';

const COAT_OPTIONS: ReadonlyArray<{ id: CatCoatId; label: string; swatch: string }> = [
  { id: 'cream', label: 'Cream', swatch: '#FFF8EC' },
  { id: 'ginger', label: 'Ginger', swatch: '#E8A55C' },
  { id: 'tuxedo', label: 'Tuxedo', swatch: '#5A4138' },
  { id: 'snow', label: 'Snow', swatch: '#FFFFFF' },
];

const HAT_OPTIONS: ReadonlyArray<{ id: CatHatId; label: string }> = [
  { id: 'santa', label: 'Santa Hat' },
  { id: 'reindeer-beanie', label: 'Pine Beanie' },
  { id: 'gold-crown', label: 'Star Crown' },
  { id: 'cozy-scarf', label: 'Festive Bow' },
  { id: 'none', label: 'No Hat' },
];

const OUTFIT_OPTIONS: ReadonlyArray<{
  id: CatOutfitId;
  label: string;
  rewardOnly?: boolean;
}> = [
  { id: 'none', label: 'No Outfit' },
  { id: 'cranberry-scarf', label: 'Red Scarf' },
  { id: 'pine-sweater', label: 'Pine Sweater' },
  { id: 'bell-collar', label: 'Bell Collar' },
  { id: 'starlight-wings', label: 'Starlight Wings', rewardOnly: true },
];

const PERSONALITY_OPTIONS: ReadonlyArray<{ id: CatPersonalityId; label: string }> = [
  { id: 'playful', label: 'Playful' },
  { id: 'sleepy', label: 'Sleepy' },
  { id: 'snack-lover', label: 'Snack Lover' },
  { id: 'tree-guard', label: 'Tree Guard' },
];

export function CatWardrobeDrawer() {
  const { state, now, setCatName, updateCat, petCat } = useAppState();
  const [open, setOpen] = useState(false);
  const [nameInput, setNameInput] = useState(state.cat.name);
  const [nameMessage, setNameMessage] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);

  const streakSummary = getStreakSummary(state.streak, now);
  const wingsUnlocked = streakSummary.rewardUnlocked;

  function handleNameSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const res = setCatName(nameInput);
    if (!res.ok) {
      setNameMessage({ kind: 'err', text: res.error ?? 'Invalid cat name.' });
      return;
    }
    setNameInput(nameInput.trim());
    setNameMessage({ kind: 'ok', text: `Say hi to ${nameInput.trim()}!` });
  }

  return (
    <section
      aria-label="Cat companion wardrobe"
      className="diorama-card bg-snow p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex min-h-[44px] flex-1 items-center gap-2.5 text-left cursor-pointer"
        >
          <CompanionCatSvg cat={state.cat} className="h-11 w-13 shrink-0" />
          <div>
            <p className="font-display text-[18px] font-semibold text-pine">
              {state.cat.name} the Cat
            </p>
            <p className="text-xs text-cocoa/85">
              Dress up, rename &amp; pet ({state.cat.petCount}{' '}
              {state.cat.petCount === 1 ? 'pet' : 'pets'})
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={petCat}
            className="diorama-btn bg-cranberry px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
          >
            Pet {state.cat.name}
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="diorama-btn bg-cream px-3 py-1.5 text-xs font-bold text-pine cursor-pointer"
          >
            {open ? 'Hide' : 'Dress Up'}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 space-y-4 border-t-2 border-cocoa/15 pt-4">
          {/* Rename Cat */}
          <form onSubmit={handleNameSave} noValidate className="space-y-1.5">
            <label
              htmlFor="cat-name-input"
              className="block text-xs font-bold uppercase tracking-wider text-pine"
            >
              Cat Name (1–{MAX_CAT_NAME_LENGTH} chars)
            </label>
            <div className="flex gap-2">
              <input
                id="cat-name-input"
                type="text"
                maxLength={MAX_CAT_NAME_LENGTH}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (nameMessage) setNameMessage(null);
                }}
                className="min-h-[44px] flex-1 rounded-xl border-2 border-cocoa bg-cream px-3 py-1.5 text-sm text-cocoa"
              />
              <button
                type="submit"
                className="diorama-btn bg-pine px-4 py-1.5 text-xs font-bold text-cream cursor-pointer"
              >
                Save
              </button>
            </div>
            {nameMessage && (
              <p
                role={nameMessage.kind === 'err' ? 'alert' : 'status'}
                className={[
                  'text-xs font-bold',
                  nameMessage.kind === 'err' ? 'text-cranberry' : 'text-pine',
                ].join(' ')}
              >
                {nameMessage.text}
              </p>
            )}
          </form>

          {/* Coat Color */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Fur Coat
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {COAT_OPTIONS.map((opt) => {
                const active = state.cat.coat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCat({ coat: opt.id })}
                    className={[
                      'diorama-btn inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold cursor-pointer',
                      active ? 'bg-pine text-cream' : 'bg-cream text-cocoa',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border-2 border-cocoa"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hat */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Hat
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {HAT_OPTIONS.map((opt) => {
                const active = state.cat.hat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCat({ hat: opt.id })}
                    className={[
                      'diorama-btn px-3 py-1.5 text-xs font-bold cursor-pointer',
                      active ? 'bg-cranberry text-white' : 'bg-cream text-cocoa',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Outfit */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Outfit &amp; Accessories
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {OUTFIT_OPTIONS.map((opt) => {
                const locked = opt.rewardOnly && !wingsUnlocked;
                const active = state.cat.outfit === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={locked}
                    aria-pressed={active}
                    onClick={() => updateCat({ outfit: opt.id })}
                    className={[
                      'diorama-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold',
                      locked
                        ? 'bg-cream/65 text-cocoa/60 cursor-not-allowed'
                        : active
                          ? 'bg-pine text-gold cursor-pointer'
                          : 'bg-cream text-cocoa cursor-pointer',
                    ].join(' ')}
                  >
                    {locked ? (
                      <LockIcon className="h-3.5 w-3.5" />
                    ) : opt.rewardOnly ? (
                      <SparkleIcon className="h-3.5 w-3.5" />
                    ) : null}
                    <span>
                      {opt.label}
                      {locked ? ' (7-day Light Streak)' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personality */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pine">
              Personality
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PERSONALITY_OPTIONS.map((opt) => {
                const active = state.cat.personality === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateCat({ personality: opt.id })}
                    className={[
                      'diorama-btn px-3 py-1.5 text-xs font-bold cursor-pointer',
                      active ? 'bg-pine text-cream' : 'bg-cream text-cocoa',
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
