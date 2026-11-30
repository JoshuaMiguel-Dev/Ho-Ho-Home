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
  { id: 'calico', label: 'Calico', swatch: '#E8A55C' },
  { id: 'silver-tabby', label: 'Silver Mist', swatch: '#C6D4DF' },
];

const HAT_OPTIONS: ReadonlyArray<{ id: CatHatId; label: string }> = [
  { id: 'santa', label: 'Santa Hat' },
  { id: 'reindeer-beanie', label: 'Pine Beanie' },
  { id: 'gold-crown', label: 'Star Crown' },
  { id: 'cozy-scarf', label: 'Festive Bow' },
  { id: 'elf-cap', label: 'Elf Cap' },
  { id: 'chef-toque', label: 'Baker Hat' },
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
  { id: 'winter-cape', label: 'Winter Cape' },
  { id: 'baker-apron', label: 'Baker Apron' },
  { id: 'starlight-wings', label: 'Starlight Wings', rewardOnly: true },
];

const PERSONALITY_OPTIONS: ReadonlyArray<{ id: CatPersonalityId; label: string }> = [
  { id: 'playful', label: 'Playful' },
  { id: 'sleepy', label: 'Sleepy' },
  { id: 'snack-lover', label: 'Snack Lover' },
  { id: 'tree-guard', label: 'Tree Guard' },
];

interface CatWardrobeDrawerProps {
  embedded?: boolean;
}

export function CatWardrobeDrawer({ embedded = false }: CatWardrobeDrawerProps) {
  const { state, now, setCatName, updateCat, petCat } = useAppState();
  const [open, setOpen] = useState(embedded);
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

  const controlsContent = (
    <div className="space-y-3">
      {/* Coat Color */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-pine">
          Fur Coat
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {COAT_OPTIONS.map((opt) => {
            const active = state.cat.coat === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => updateCat({ coat: opt.id })}
                className={[
                  'min-h-[36px] rounded-full border-2 border-cocoa shadow-[0_1.5px_0_#4A2F27] inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold cursor-pointer',
                  active ? 'bg-pine text-cream' : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-full border-2 border-cocoa"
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
        <p className="text-[11px] font-bold uppercase tracking-wider text-pine">
          Hat
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {HAT_OPTIONS.map((opt) => {
            const active = state.cat.hat === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => updateCat({ hat: opt.id })}
                className={[
                  'min-h-[36px] rounded-full border-2 border-cocoa shadow-[0_1.5px_0_#4A2F27] px-3 py-1 text-xs font-bold cursor-pointer',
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
        <p className="text-[11px] font-bold uppercase tracking-wider text-pine">
          Outfit &amp; Accessories
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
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
                  'min-h-[36px] rounded-full border-2 border-cocoa shadow-[0_1.5px_0_#4A2F27] inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold',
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
                  {locked ? ' (7-day Streak)' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Personality */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-pine">
          Personality
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {PERSONALITY_OPTIONS.map((opt) => {
            const active = state.cat.personality === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => updateCat({ personality: opt.id })}
                className={[
                  'min-h-[36px] rounded-full border-2 border-cocoa shadow-[0_1.5px_0_#4A2F27] px-3 py-1 text-xs font-bold cursor-pointer',
                  active ? 'bg-pine text-cream' : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rename Cat */}
      <form onSubmit={handleNameSave} noValidate className="space-y-1">
        <label
          htmlFor="cat-name-input"
          className="block text-[11px] font-bold uppercase tracking-wider text-pine"
        >
          Cat Name (1–{MAX_CAT_NAME_LENGTH} chars)
        </label>
        <div className="flex gap-1.5">
          <input
            id="cat-name-input"
            type="text"
            maxLength={MAX_CAT_NAME_LENGTH}
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value);
              if (nameMessage) setNameMessage(null);
            }}
            className="min-h-[38px] flex-1 rounded-xl border-2 border-cocoa bg-cream px-3 py-1 text-sm text-cocoa"
          />
          <button
            type="submit"
            className="min-h-[38px] rounded-full border-2 border-cocoa bg-pine px-4 py-1 text-xs font-bold text-cream shadow-[0_1.5px_0_#4A2F27] cursor-pointer"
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
    </div>
  );

  if (embedded) {
    return (
      <div
        aria-label="Cat companion wardrobe"
        className="flex flex-1 min-h-0 flex-col overflow-hidden"
      >
        {/* Pinned Live Close-Up Cat Preview Bar (never scrolls away!) */}
        <div className="shrink-0 flex items-center justify-between gap-2 border-b-2 border-cocoa/20 bg-cream/95 px-2.5 py-1">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-cocoa bg-snow">
              <CompanionCatSvg cat={state.cat} className="h-9 w-11" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold leading-tight text-pine">
                {state.cat.name}
              </p>
              <p className="text-[10px] text-cocoa/80 leading-tight">
                {state.cat.petCount}{' '}
                {state.cat.petCount === 1 ? 'pet' : 'pets'} · live preview
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={petCat}
            className="min-h-[34px] shrink-0 rounded-full border-2 border-cocoa bg-cranberry px-3 py-0.5 text-xs font-bold text-white shadow-[0_1.5px_0_#4A2F27] cursor-pointer"
          >
            Pet {state.cat.name}
          </button>
        </div>

        {/* Scrollable Wardrobe Controls */}
        <div className="studio-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-2">
          {controlsContent}
        </div>
      </div>
    );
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
        <div className="mt-4 border-t-2 border-cocoa/15 pt-4">
          {controlsContent}
        </div>
      )}
    </section>
  );
}
