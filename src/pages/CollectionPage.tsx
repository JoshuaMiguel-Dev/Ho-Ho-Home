import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DecorationArt } from '../art/DecorationArt';
import { DoorRewardModal } from '../components/DoorRewardModal';
import { LockIcon } from '../components/NavIcons';
import { DECORATIONS, type DecorationItem } from '../content/decorations';
import { useAppState } from '../context/AppStateContext';

type CollectionFilter = 'all' | 'collected' | 'locked';

export function CollectionPage() {
  const { state } = useAppState();
  const [filter, setFilter] = useState<CollectionFilter>('all');
  const [selectedItem, setSelectedItem] = useState<DecorationItem | null>(null);

  const openedSet = useMemo(
    () => new Set(state.openedDoors),
    [state.openedDoors],
  );
  const placedSet = useMemo(() => {
    const allPlaced = Object.values(state.roomLayouts).flat();
    return new Set(allPlaced.map((p) => p.itemId));
  }, [state.roomLayouts]);

  const collectedCount = openedSet.size;
  const lockedCount = DECORATIONS.length - collectedCount;

  const visibleItems = useMemo(() => {
    if (filter === 'collected') {
      return DECORATIONS.filter((item) => openedSet.has(item.day));
    }
    if (filter === 'locked') {
      return DECORATIONS.filter((item) => !openedSet.has(item.day));
    }
    return DECORATIONS;
  }, [filter, openedSet]);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[28px] font-semibold text-pine">
            Decoration Collection
          </h1>
          <p className="mt-1 text-base text-cocoa">
            {collectedCount === DECORATIONS.length
              ? 'You collected every single keepsake for your cozy home!'
              : `${collectedCount} of ${DECORATIONS.length} keepsakes collected so far.`}
          </p>
        </div>
      </div>

      {/* Progress meter */}
      <div className="diorama-card bg-snow p-3.5">
        <div className="flex items-center justify-between text-sm font-bold text-pine">
          <span>Season progress</span>
          <span>{Math.round((collectedCount / DECORATIONS.length) * 100)}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={collectedCount}
          aria-valuemin={0}
          aria-valuemax={DECORATIONS.length}
          aria-label="Decorations collected"
          className="mt-2 h-3.5 w-full overflow-hidden rounded-full border-2 border-cocoa bg-cream"
        >
          <div
            className="h-full bg-pine transition-all duration-300"
            style={{ width: `${(collectedCount / DECORATIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Filter pills */}
      <div role="tablist" aria-label="Filter collection" className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: `All (${DECORATIONS.length})` },
            { id: 'collected', label: `Collected (${collectedCount})` },
            { id: 'locked', label: `Locked (${lockedCount})` },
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
                'diorama-btn px-4 py-2 text-sm font-bold cursor-pointer',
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

      {visibleItems.length === 0 ? (
        <div className="diorama-card bg-snow p-6 text-center">
          {filter === 'collected' ? (
            <>
              <p className="font-display text-[20px] font-semibold text-pine">
                No decorations unwrapped yet
              </p>
              <p className="mt-1 text-sm text-cocoa">
                Open your first door in the Advent calendar to start filling your collection.
              </p>
              <Link
                to="/advent"
                className="diorama-btn mt-4 inline-flex items-center justify-center bg-cranberry px-5 py-2.5 text-sm font-bold text-white"
              >
                Open Advent Calendar
              </Link>
            </>
          ) : (
            <>
              <p className="font-display text-[20px] font-semibold text-pine">
                Nothing left locked!
              </p>
              <p className="mt-1 text-sm text-cocoa">
                Ho ho hooray — you have unwrapped all 24 decorations.
              </p>
            </>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {visibleItems.map((item) => {
            const isUnlocked = openedSet.has(item.day);
            const isPlaced = placedSet.has(item.id);

            return (
              <li key={item.id}>
                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="diorama-card flex h-full w-full flex-col items-center bg-cream p-3.5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between text-xs font-bold">
                      <span className="rounded-full bg-pine px-2 py-0.5 text-gold border border-cocoa">
                        Day {item.day}
                      </span>
                      {isPlaced && (
                        <span className="rounded-full bg-snow px-2 py-0.5 text-pine border border-cocoa">
                          In room
                        </span>
                      )}
                    </div>
                    <DecorationArt
                      id={item.id}
                      className="my-2.5 h-16 w-16"
                      label={item.name}
                    />
                    <span className="font-display text-base font-semibold text-pine">
                      {item.name}
                    </span>
                    <span className="mt-0.5 text-xs text-cocoa/80 line-clamp-2">
                      {item.description}
                    </span>
                  </button>
                ) : (
                  <div
                    aria-label={`Locked decoration for December ${item.day}`}
                    className="diorama-card flex h-full w-full flex-col items-center bg-snow/80 p-3.5 text-center"
                  >
                    <div className="flex w-full items-center justify-between text-xs font-bold text-cocoa/75">
                      <span>Dec {item.day}</span>
                      <LockIcon className="h-4 w-4" />
                    </div>
                    <DecorationArt
                      id={item.id}
                      silhouette
                      className="my-2.5 h-16 w-16"
                    />
                    <span className="font-display text-base font-semibold text-cocoa/70">
                      Mystery Keepsake
                    </span>
                    <span className="mt-0.5 text-xs text-cocoa/70">
                      Unlocks on Dec {item.day}
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {selectedItem && (
        <DoorRewardModal
          item={selectedItem}
          justOpened={false}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </section>
  );
}
