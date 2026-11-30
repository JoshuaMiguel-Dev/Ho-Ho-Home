import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { isFurnitureId, PlaceableArt } from '../art/FurnitureArt';
import { RoomSceneSvg } from '../art/RoomSceneSvg';
import {
  getDecorationById,
  getUnlockedDecorations,
} from '../content/decorations';
import {
  FURNITURE_ITEMS,
  getFurnitureById,
  getPlaceableMetrics,
  ROOMS,
} from '../content/furniture';
import { useAppState } from '../context/AppStateContext';
import {
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  type DecorationId,
  type PlaceableId,
} from '../types/app';
import { getStreakSummary } from '../utils/streak';
import { CatWardrobeDrawer } from './CatWardrobeDrawer';
import { CosmeticsDrawer } from './CosmeticsDrawer';
import { RoomCatCompanion } from './RoomCatCompanion';

const GRID_CELLS: ReadonlyArray<{ col: number; row: number; id: string }> =
  Array.from({ length: ROOM_GRID_ROWS }, (_, row) =>
    Array.from({ length: ROOM_GRID_COLS }, (_, col) => ({
      col,
      row,
      id: `cell-${col}-${row}`,
    })),
  ).flat();

function parseCellId(id: string): { col: number; row: number } | null {
  const match = /^cell-(\d+)-(\d+)$/.exec(id);
  if (!match) return null;
  return { col: Number(match[1]), row: Number(match[2]) };
}

function getPlaceableName(id: PlaceableId): string {
  if (id === 'aurora-crystal-tree') {
    return 'Aurora Globe';
  }
  if (isFurnitureId(id)) {
    return getFurnitureById(id).name;
  }
  return getDecorationById(id as DecorationId).name;
}

type TrayTab = 'furniture' | 'advent';

interface DraggableTrayItemProps {
  id: PlaceableId;
  name: string;
  badge?: string;
  isSelected: boolean;
  onSelect: (id: PlaceableId) => void;
}

function DraggableTrayItem({
  id,
  name,
  badge,
  isSelected,
  onSelect,
}: DraggableTrayItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id });

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      {...attributes}
      onClick={() => onSelect(id)}
      aria-pressed={isSelected}
      aria-label={`${name}. Drag onto the scene or tap to choose a spot.`}
      className={[
        'touch-none relative flex min-h-[78px] min-w-[78px] flex-col items-center justify-center gap-1 rounded-2xl border-[2.5px] border-cocoa p-2 text-center transition-transform cursor-grab active:cursor-grabbing',
        isSelected
          ? 'bg-gold text-cocoa shadow-[0_3px_0_#4A2F27] -translate-y-0.5'
          : 'bg-cream text-cocoa shadow-[0_2px_0_#4A2F27] hover:bg-snow/70',
        isDragging ? 'opacity-35' : 'opacity-100',
      ].join(' ')}
    >
      {badge && (
        <span className="absolute top-1 right-1 rounded-full bg-pine px-1.5 py-0.2 text-[9px] font-bold text-gold">
          {badge}
        </span>
      )}
      <PlaceableArt id={id} className="h-11 w-11 pointer-events-none" />
      <span className="max-w-[74px] truncate text-[11px] font-bold leading-tight">
        {name}
      </span>
    </button>
  );
}

interface DraggablePlacedItemProps {
  id: PlaceableId;
  col: number;
  row: number;
  isSelected: boolean;
  justPlaced: boolean;
  onSelect: (id: PlaceableId) => void;
}

function getHorizontalAlignClass(col: number): string {
  if (col === 0) return 'justify-start';
  if (col === ROOM_GRID_COLS - 1) return 'justify-end';
  return 'justify-center';
}

function getPlacedArtStyle(id: PlaceableId, row: number) {
  const { scale, anchor } = getPlaceableMetrics(id);
  const clampedScale = row === 0 ? Math.min(scale, 1.05) : scale;
  const pct = `${Math.round(clampedScale * 100)}%`;
  return {
    width: pct,
    height: pct,
    maxWidth: 'none',
    transformOrigin: anchor === 'bottom' ? 'bottom center' : 'center',
  } as const;
}

function DraggablePlacedItem({
  id,
  col,
  row,
  isSelected,
  justPlaced,
  onSelect,
}: DraggablePlacedItemProps) {
  const name = getPlaceableName(id);
  const { anchor } = getPlaceableMetrics(id);
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id });

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      {...attributes}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(id);
      }}
      aria-pressed={isSelected}
      aria-label={`${name} placed in scene. Drag to move or tap to select.`}
      className={[
        'touch-none relative flex h-full w-full overflow-visible rounded-xl transition-transform cursor-grab active:cursor-grabbing',
        getHorizontalAlignClass(col),
        anchor === 'bottom' ? 'items-end' : 'items-center',
        isSelected
          ? 'ring-3 ring-gold bg-cream/65 scale-105'
          : 'hover:scale-105',
        justPlaced ? 'animate-pop' : '',
        isDragging ? 'opacity-25' : 'opacity-100',
      ].join(' ')}
    >
      <div
        className="pointer-events-none shrink-0 flex items-end justify-center"
        style={getPlacedArtStyle(id, row)}
      >
        <PlaceableArt
          id={id}
          className="h-full w-full drop-shadow-[0_2px_0_rgba(74,47,39,0.45)]"
        />
      </div>
    </button>
  );
}

interface RoomGridCellProps {
  col: number;
  row: number;
  cellId: string;
  placedId: PlaceableId | null;
  selectedId: PlaceableId | null;
  justPlacedId: PlaceableId | null;
  isDraggingAny: boolean;
  onCellClick: (col: number, row: number) => void;
  onItemSelect: (id: PlaceableId) => void;
  onCellKeyDown: (
    event: KeyboardEvent<HTMLButtonElement>,
    col: number,
    row: number,
  ) => void;
  registerCellRef: (cellId: string, el: HTMLButtonElement | null) => void;
}

function RoomGridCell({
  col,
  row,
  cellId,
  placedId,
  selectedId,
  justPlacedId,
  isDraggingAny,
  onCellClick,
  onItemSelect,
  onCellKeyDown,
  registerCellRef,
}: RoomGridCellProps) {
  const { isOver, setNodeRef } = useDroppable({ id: cellId });
  const showGuide = isDraggingAny || selectedId !== null;
  const spotLabel = `Row ${row + 1}, column ${col + 1}`;
  const placedAnchor = placedId ? getPlaceableMetrics(placedId).anchor : 'center';

  return (
    <div
      ref={setNodeRef}
      style={{ zIndex: selectedId === placedId && placedId ? 20 : row + 1 }}
      className={[
        'relative flex items-center justify-center overflow-visible rounded-lg transition-colors',
        isOver
          ? 'bg-gold/45 border-2 border-pine'
          : showGuide && !placedId
            ? 'border border-dashed border-pine/45 bg-cream/25'
            : '',
      ].join(' ')}
    >
      {placedId && selectedId === null ? (
        <DraggablePlacedItem
          id={placedId}
          col={col}
          row={row}
          isSelected={false}
          justPlaced={justPlacedId === placedId}
          onSelect={onItemSelect}
        />
      ) : (
        <button
          ref={(el) => registerCellRef(cellId, el)}
          type="button"
          onClick={() => {
            if (selectedId) {
              onCellClick(col, row);
            } else if (placedId) {
              onItemSelect(placedId);
            }
          }}
          onKeyDown={(e) => onCellKeyDown(e, col, row)}
          tabIndex={selectedId ? 0 : -1}
          aria-label={
            selectedId
              ? `Place ${getPlaceableName(selectedId)} at ${spotLabel}${placedId ? ` (currently ${getPlaceableName(placedId)})` : ''}`
              : spotLabel
          }
          className={[
            'flex h-full w-full overflow-visible rounded-lg',
            getHorizontalAlignClass(col),
            placedAnchor === 'bottom' ? 'items-end' : 'items-center',
            selectedId
              ? 'cursor-pointer hover:bg-gold/35 focus-visible:bg-gold/45'
              : 'pointer-events-none',
          ].join(' ')}
        >
          {placedId && (
            <div
              className={[
                'pointer-events-none shrink-0 flex items-end justify-center',
                selectedId === placedId
                  ? 'ring-3 ring-gold rounded-xl bg-cream/65'
                  : '',
                justPlacedId === placedId ? 'animate-pop' : '',
              ].join(' ')}
              style={getPlacedArtStyle(placedId, row)}
            >
              <PlaceableArt
                id={placedId}
                className="h-full w-full drop-shadow-[0_2px_0_rgba(74,47,39,0.45)]"
              />
            </div>
          )}
        </button>
      )}
    </div>
  );
}

export function CozyRoomBoard() {
  const { state, now, setActiveRoom, placeItem, removeItem } = useAppState();
  const [trayTab, setTrayTab] = useState<TrayTab>(() =>
    state.openedDoors.length > 0 ? 'advent' : 'furniture',
  );
  const [activeDragId, setActiveDragId] = useState<PlaceableId | null>(null);
  const [selectedId, setSelectedId] = useState<PlaceableId | null>(null);
  const [justPlacedId, setJustPlacedId] = useState<PlaceableId | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const streakSummary = useMemo(
    () => getStreakSummary(state.streak, now),
    [state.streak, now],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 140, tolerance: 8 },
    }),
  );

  const activePlacements = state.roomLayouts[state.activeRoom];
  const activeRoomMeta =
    ROOMS.find((r) => r.id === state.activeRoom) ?? ROOMS[0];

  const unlockedDecorations = useMemo(
    () => getUnlockedDecorations(state.openedDoors),
    [state.openedDoors],
  );

  const placedMap = useMemo(() => {
    const map = new Map<string, PlaceableId>();
    for (const p of activePlacements) {
      map.set(`cell-${p.col}-${p.row}`, p.itemId);
    }
    return map;
  }, [activePlacements]);

  const placedIds = useMemo(
    () => new Set(activePlacements.map((p) => p.itemId)),
    [activePlacements],
  );

  const trayAdventItems = useMemo(() => {
    const items: Array<{ id: PlaceableId; name: string; badge?: string }> = [];
    if (streakSummary.rewardUnlocked && !placedIds.has('aurora-crystal-tree')) {
      items.push({
        id: 'aurora-crystal-tree',
        name: 'Aurora Globe',
        badge: 'Star',
      });
    }
    for (const item of unlockedDecorations) {
      if (!placedIds.has(item.id)) {
        items.push({ id: item.id, name: item.name });
      }
    }
    return items;
  }, [streakSummary.rewardUnlocked, unlockedDecorations, placedIds]);

  const trayFurnitureItems = useMemo(() => {
    const available = FURNITURE_ITEMS.filter((item) => !placedIds.has(item.id));
    // Show garden pieces first when outside in the garden, indoor pieces first inside
    return [...available].sort((a, b) => {
      const preferGarden = state.activeRoom === 'garden';
      if (a.category === b.category) return 0;
      if (preferGarden) return a.category === 'garden' ? -1 : 1;
      return a.category === 'indoor' ? -1 : 1;
    });
  }, [placedIds, state.activeRoom]);

  const registerCellRef = useCallback(
    (cellId: string, el: HTMLButtonElement | null) => {
      if (el) {
        cellRefs.current.set(cellId, el);
      } else {
        cellRefs.current.delete(cellId);
      }
    },
    [],
  );

  useEffect(() => {
    if (!justPlacedId) return;
    const timer = window.setTimeout(() => setJustPlacedId(null), 280);
    return () => window.clearTimeout(timer);
  }, [justPlacedId]);

  useEffect(() => {
    if (!selectedId) return;
    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedId(null);
        setAnnouncement('Placement cancelled.');
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedId]);

  const { isOver: isOverTray, setNodeRef: setTrayRef } = useDroppable({
    id: 'tray',
  });

  function handleDragStart(event: DragStartEvent) {
    setSelectedId(null);
    setActiveDragId(event.active.id as PlaceableId);
  }

  function handleDragEnd(event: DragEndEvent) {
    const draggedId = event.active.id as PlaceableId;
    setActiveDragId(null);

    const overId = event.over?.id;
    if (!overId || typeof overId !== 'string') return;

    if (overId === 'tray') {
      if (placedIds.has(draggedId)) {
        removeItem(draggedId);
        setAnnouncement(`${getPlaceableName(draggedId)} returned to tray.`);
      }
      return;
    }

    const coords = parseCellId(overId);
    if (coords) {
      placeItem(draggedId, coords.col, coords.row);
      setJustPlacedId(draggedId);
      setAnnouncement(
        `Placed ${getPlaceableName(draggedId)} at row ${coords.row + 1}, column ${coords.col + 1}.`,
      );
    }
  }

  function handleSelectItem(id: PlaceableId) {
    if (selectedId === id) {
      setSelectedId(null);
      setAnnouncement('Selection cleared.');
      return;
    }
    setSelectedId(id);
    const name = getPlaceableName(id);
    setAnnouncement(
      `Selected ${name}. Tap any spot or use arrow keys and Enter to place.`,
    );
    const existing = activePlacements.find((p) => p.itemId === id);
    const targetCellId = existing
      ? `cell-${existing.col}-${existing.row}`
      : 'cell-3-2';
    window.requestAnimationFrame(() => {
      cellRefs.current.get(targetCellId)?.focus({ preventScroll: true });
    });
  }

  function handleCellClick(col: number, row: number) {
    if (!selectedId) return;
    const name = getPlaceableName(selectedId);
    placeItem(selectedId, col, row);
    setJustPlacedId(selectedId);
    setSelectedId(null);
    setAnnouncement(`Placed ${name} at row ${row + 1}, column ${col + 1}.`);
  }

  function handleCellKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    col: number,
    row: number,
  ) {
    let nextCol = col;
    let nextRow = row;

    if (event.key === 'ArrowRight') nextCol = (col + 1) % ROOM_GRID_COLS;
    else if (event.key === 'ArrowLeft')
      nextCol = (col - 1 + ROOM_GRID_COLS) % ROOM_GRID_COLS;
    else if (event.key === 'ArrowDown') nextRow = (row + 1) % ROOM_GRID_ROWS;
    else if (event.key === 'ArrowUp')
      nextRow = (row - 1 + ROOM_GRID_ROWS) % ROOM_GRID_ROWS;
    else return;

    event.preventDefault();
    const target = cellRefs.current.get(`cell-${nextCol}-${nextRow}`);
    target?.focus();
  }

  const selectedName = selectedId ? getPlaceableName(selectedId) : null;
  const selectedIsPlaced = selectedId ? placedIds.has(selectedId) : false;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDragId(null)}
    >
      <div className="space-y-4">
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {/* Room & Garden Switcher */}
        <div
          role="tablist"
          aria-label="Choose room or garden"
          className="grid grid-cols-4 gap-2"
        >
          {ROOMS.map((room) => {
            const active = state.activeRoom === room.id;
            const count = state.roomLayouts[room.id].length;
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(null);
                  setActiveRoom(room.id);
                }}
                className={[
                  'diorama-btn flex flex-col items-center justify-center px-2 py-1.5 text-xs font-bold cursor-pointer',
                  active
                    ? 'bg-pine text-cream'
                    : 'bg-cream text-cocoa hover:bg-snow',
                ].join(' ')}
              >
                <span>{room.label}</span>
                <span
                  className={[
                    'text-[10px]',
                    active ? 'text-gold' : 'text-cocoa/70',
                  ].join(' ')}
                >
                  {count} {count === 1 ? 'item' : 'items'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selection / keyboard placement helper bar */}
        {selectedId && selectedName && (
          <div className="diorama-card bg-pine px-4 py-3 text-cream flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <PlaceableArt
                id={selectedId}
                className="h-9 w-9 shrink-0 rounded-lg bg-cream p-0.5"
              />
              <div className="text-sm">
                <p className="font-bold text-gold">Placing {selectedName}</p>
                <p className="text-cream/90">
                  Tap a spot in {activeRoomMeta.label} (or Arrow keys + Enter).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedIsPlaced && (
                <button
                  type="button"
                  onClick={() => {
                    removeItem(selectedId);
                    setSelectedId(null);
                    setAnnouncement(`${selectedName} returned to tray.`);
                  }}
                  className="diorama-btn bg-cranberry px-3.5 py-1.5 text-sm font-bold text-white cursor-pointer"
                >
                  Put in tray
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="diorama-btn bg-cream px-3.5 py-1.5 text-sm font-bold text-cocoa cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Active Room / Garden SVG + roomy 8x6 snapping grid + roaming cat */}
        <div className="diorama-card relative overflow-hidden bg-cream">
          <div className="flex items-center justify-between border-b-2 border-cocoa bg-snow/80 px-3.5 py-1.5 text-xs font-bold text-pine">
            <span>{activeRoomMeta.title}</span>
            <span className="text-cocoa/80">
              {activePlacements.length}/48 spots filled
            </span>
          </div>
          <div className="relative aspect-[4/3] w-full">
            <RoomSceneSvg room={state.activeRoom} cosmetics={state.cosmetics} />

            <div
              role="group"
              aria-label={`${activeRoomMeta.title} decoration grid`}
              className="absolute inset-0 grid grid-cols-8 grid-rows-6 p-1"
            >
              {GRID_CELLS.map(({ col, row, id }) => (
                <RoomGridCell
                  key={id}
                  col={col}
                  row={row}
                  cellId={id}
                  placedId={placedMap.get(id) ?? null}
                  selectedId={selectedId}
                  justPlacedId={justPlacedId}
                  isDraggingAny={activeDragId !== null}
                  onCellClick={handleCellClick}
                  onItemSelect={handleSelectItem}
                  onCellKeyDown={handleCellKeyDown}
                  registerCellRef={registerCellRef}
                />
              ))}
            </div>

            <RoomCatCompanion />
          </div>
        </div>

        {/* Cat Companion Wardrobe + Home Style Cosmetics */}
        <CatWardrobeDrawer />
        <CosmeticsDrawer />

        {/* Dual-tab Decoration & Furniture Tray */}
        <section
          ref={setTrayRef}
          aria-label="Decoration and furniture tray"
          className={[
            'diorama-card p-4 transition-colors',
            isOverTray ? 'bg-gold/35' : 'bg-snow',
          ].join(' ')}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div role="tablist" aria-label="Tray categories" className="flex gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={trayTab === 'furniture'}
                onClick={() => setTrayTab('furniture')}
                className={[
                  'diorama-btn px-3.5 py-1.5 text-xs font-bold cursor-pointer',
                  trayTab === 'furniture'
                    ? 'bg-pine text-cream'
                    : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                Furniture &amp; Garden ({trayFurnitureItems.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={trayTab === 'advent'}
                onClick={() => setTrayTab('advent')}
                className={[
                  'diorama-btn px-3.5 py-1.5 text-xs font-bold cursor-pointer',
                  trayTab === 'advent'
                    ? 'bg-pine text-cream'
                    : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                Advent Keepsakes ({trayAdventItems.length})
              </button>
            </div>

            <Link
              to="/collection"
              className="text-xs font-bold text-pine underline min-h-[44px] inline-flex items-center px-1"
            >
              View Collection
            </Link>
          </div>

          {trayTab === 'furniture' ? (
            trayFurnitureItems.length === 0 ? (
              <p className="mt-3 rounded-xl border-2 border-dashed border-cocoa/40 bg-cream/85 px-4 py-3 text-sm text-cocoa">
                Every furniture &amp; garden piece is placed in {activeRoomMeta.label}!
                Drag an item here (or tap it) to pack it away.
              </p>
            ) : (
              <>
                <p className="mt-2 text-xs text-cocoa/85">
                  Drag furniture or garden decor into any room, or tap to pick a spot.
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {trayFurnitureItems.map((item) => (
                    <DraggableTrayItem
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      badge={item.category === 'garden' ? 'Yard' : undefined}
                      isSelected={selectedId === item.id}
                      onSelect={handleSelectItem}
                    />
                  ))}
                </div>
              </>
            )
          ) : unlockedDecorations.length === 0 && !streakSummary.rewardUnlocked ? (
            <div className="mt-3 rounded-xl border-2 border-dashed border-cocoa/45 bg-cream p-5 text-center">
              <p className="font-bold text-pine">
                No advent keepsakes unwrapped yet!
              </p>
              <p className="mt-1 text-sm text-cocoa">
                Open doors in the Advent calendar to earn 24 special decorations—or
                furnish your rooms right now with the Furniture &amp; Garden tab.
              </p>
              <Link
                to="/advent"
                className="diorama-btn mt-4 inline-flex items-center justify-center bg-cranberry px-5 py-2.5 text-sm font-bold text-white"
              >
                Go to Advent Calendar
              </Link>
            </div>
          ) : trayAdventItems.length === 0 ? (
            <p className="mt-3 rounded-xl border-2 border-dashed border-cocoa/40 bg-cream/85 px-4 py-3 text-sm text-cocoa">
              {isOverTray
                ? 'Release to pack this item back into your tray.'
                : `All unlocked keepsakes are already placed in ${activeRoomMeta.label}! Switch rooms above to decorate another scene too.`}
            </p>
          ) : (
            <>
              <p className="mt-2 text-xs text-cocoa/85">
                Drag an advent keepsake onto {activeRoomMeta.label}, or tap to pick a spot.
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {trayAdventItems.map((item) => (
                  <DraggableTrayItem
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    badge={item.badge}
                    isSelected={selectedId === item.id}
                    onSelect={handleSelectItem}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      </div>

      <DragOverlay dropAnimation={null}>
        {activeDragId ? (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-[2.5px] border-cocoa bg-cream/95 shadow-[0_4px_0_#4A2F27]">
            <PlaceableArt id={activeDragId} className="h-14 w-14" />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
