import { useMemo, useState, type FormEvent } from 'react';
import { CloseIcon } from '../components/NavIcons';
import { useAppState } from '../context/AppStateContext';

type GiftFilter = 'all' | 'todo' | 'bought';

function formatCurrency(amount: number): string {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function GiftsPage() {
  const { state, addGift, toggleGiftBought, deleteGift } = useAppState();
  const [person, setPerson] = useState('');
  const [idea, setIdea] = useState('');
  const [budgetText, setBudgetText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<GiftFilter>('all');

  const totals = useMemo(() => {
    let totalBudget = 0;
    let spent = 0;
    let boughtCount = 0;

    for (const gift of state.gifts) {
      totalBudget += gift.budget;
      if (gift.bought) {
        spent += gift.budget;
        boughtCount += 1;
      }
    }

    return {
      totalBudget,
      spent,
      remaining: Math.max(0, totalBudget - spent),
      boughtCount,
      totalCount: state.gifts.length,
    };
  }, [state.gifts]);

  const visibleGifts = useMemo(() => {
    if (filter === 'todo') return state.gifts.filter((g) => !g.bought);
    if (filter === 'bought') return state.gifts.filter((g) => g.bought);
    return state.gifts;
  }, [filter, state.gifts]);

  function handleAddGift(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericBudget =
      budgetText.trim() === '' ? 0 : Number(budgetText.trim());
    if (!Number.isFinite(numericBudget)) {
      setError('Please enter a valid budget number (or leave blank for ₱0).');
      return;
    }

    const result = addGift({
      person,
      idea,
      budget: numericBudget,
    });

    if (!result.ok) {
      setError(result.error ?? 'Could not add gift.');
      return;
    }

    setPerson('');
    setIdea('');
    setBudgetText('');
    setError(null);
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-[28px] font-semibold text-pine">Gift List</h1>
        <p className="mt-1 text-base text-cocoa">
          Keep track of gift ideas, budgets, and what is already wrapped—privately on this device.
        </p>
      </div>

      {/* Budget Totals Summary */}
      <div className="diorama-card bg-pine p-4 text-cream grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
            Total Budget
          </p>
          <p className="mt-0.5 font-display text-xl font-semibold text-cream">
            {formatCurrency(totals.totalBudget)}
          </p>
        </div>
        <div className="border-x border-cream/25">
          <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
            Bought
          </p>
          <p className="mt-0.5 font-display text-xl font-semibold text-cream">
            {formatCurrency(totals.spent)}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
            Progress
          </p>
          <p className="mt-0.5 font-display text-xl font-semibold text-cream">
            {totals.boughtCount}/{totals.totalCount}
          </p>
        </div>
      </div>

      {/* Add Gift Form */}
      <form
        onSubmit={handleAddGift}
        noValidate
        className="diorama-card bg-snow p-5 space-y-3"
      >
        <h2 className="text-[20px] font-semibold text-pine">Add a Gift Idea</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="gift-person"
              className="block text-sm font-bold text-cocoa"
            >
              For who?
            </label>
            <input
              id="gift-person"
              type="text"
              maxLength={40}
              value={person}
              onChange={(e) => {
                setPerson(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. Maya"
              className="mt-1 min-h-[46px] w-full rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
            />
          </div>

          <div>
            <label
              htmlFor="gift-budget"
              className="block text-sm font-bold text-cocoa"
            >
              Budget (₱)
            </label>
            <input
              id="gift-budget"
              type="number"
              inputMode="decimal"
              min="0"
              max="100000"
              step="0.01"
              value={budgetText}
              onChange={(e) => {
                setBudgetText(e.target.value);
                if (error) setError(null);
              }}
              placeholder="350.00"
              className="mt-1 min-h-[46px] w-full rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="gift-idea"
            className="block text-sm font-bold text-cocoa"
          >
            Gift idea
          </label>
          <input
            id="gift-idea"
            type="text"
            maxLength={80}
            value={idea}
            onChange={(e) => {
              setIdea(e.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g. Hand-knitted scarf or cozy mug"
            className="mt-1 min-h-[46px] w-full rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-bold text-cranberry">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="diorama-btn w-full sm:w-auto bg-cranberry px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
        >
          Add to Gift List
        </button>
      </form>

      {/* Filter Pills */}
      {state.gifts.length > 0 && (
        <div role="tablist" aria-label="Filter gifts" className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All (${totals.totalCount})` },
              {
                id: 'todo',
                label: `To Buy (${totals.totalCount - totals.boughtCount})`,
              },
              { id: 'bought', label: `Bought (${totals.boughtCount})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={[
                  'diorama-btn px-4 py-1.5 text-xs font-bold cursor-pointer',
                  active
                    ? 'bg-pine text-cream'
                    : 'bg-cream text-cocoa hover:bg-snow',
                ].join(' ')}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* List or Empty State */}
      {visibleGifts.length === 0 ? (
        <div className="diorama-card bg-cream p-6 text-center">
          <p className="font-display text-[20px] font-semibold text-pine">
            {state.gifts.length === 0
              ? 'No gifts on your list yet'
              : filter === 'bought'
                ? 'Nothing marked bought yet'
                : 'Every gift is bought!'}
          </p>
          <p className="mt-1 text-sm text-cocoa">
            {state.gifts.length === 0
              ? 'Add your first gift idea above to start tracking your holiday budget.'
              : filter === 'todo'
                ? 'Ho ho hooray — you finished your entire gift list!'
                : 'Check off gifts as you pick them up to track your total.'}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visibleGifts.map((gift) => (
            <li
              key={gift.id}
              className={[
                'diorama-card flex items-center justify-between gap-3 p-3.5 transition-colors',
                gift.bought ? 'bg-snow/85' : 'bg-cream',
              ].join(' ')}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={gift.bought}
                aria-label={`Mark ${gift.idea} for ${gift.person} as ${gift.bought ? 'not bought' : 'bought'}`}
                onClick={() => toggleGiftBought(gift.id)}
                className={[
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-cocoa font-bold cursor-pointer transition-colors',
                  gift.bought
                    ? 'bg-pine text-gold'
                    : 'bg-cream text-transparent',
                ].join(' ')}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 10.5 L8.2 14.2 L15.5 6.2"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={[
                    'font-bold text-base truncate',
                    gift.bought ? 'line-through text-cocoa/65' : 'text-pine',
                  ].join(' ')}
                >
                  {gift.person}
                </p>
                <p
                  className={[
                    'text-sm break-words',
                    gift.bought ? 'line-through text-cocoa/60' : 'text-cocoa',
                  ].join(' ')}
                >
                  {gift.idea}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded-full bg-snow px-2.5 py-1 text-xs font-bold text-pine border-2 border-cocoa">
                  {formatCurrency(gift.budget)}
                </span>
                <button
                  type="button"
                  onClick={() => deleteGift(gift.id)}
                  aria-label={`Remove ${gift.idea} for ${gift.person}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa hover:bg-cranberry hover:text-white transition-colors cursor-pointer"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
