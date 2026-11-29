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
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { DecorationArt } from '../art/DecorationArt';
import { RoomSceneSvg } from '../art/RoomSceneSvg';
import {
  getDecorationById,
  getUnlockedDecorations,
  type DecorationItem,
} from '../content/decorations';
import { useAppState } from '../context/AppStateContext';
import {
  ROOM_GRID_COLS,
  ROOM_GRID_ROWS,
  type DecorationId,
} from '../types/app';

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

interface DraggableTrayItemProps {
  item: DecorationItem;
  isSelected: boolean;
  onSelect: (id: DecorationId) => void;
}

function DraggableTrayItem({
  item,
  isSelected,
  onSelect,
}: DraggableTrayItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: item.id,
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      {...attributes}
      onClick={() => onSelect(item.id)}
      aria-pressed={isSelected}
      aria-label={`${item.name}. Drag onto the room or tap to choose a spot.`}
      className={[
        'touch-none flex min-h-[76px] min-w-[76px] flex-col items-center justify-center gap-1 rounded-2xl border-[2.5px] border-cocoa p-2 text-center transition-transform cursor-grab active:cursor-grabbing',
        isSelected
          ? 'bg-gold text-cocoa shadow-[0_3px_0_#4A2F27] -translate-y-0.5'
          : 'bg-cream text-cocoa shadow-[0_2px_0_#4A2F27] hover:bg-snow/70',
        isDragging ? 'opacity-35' : 'opacity-100',
      ].join(' ')}
    >
      <DecorationArt id={item.id} className="h-11 w-11 pointer-events-none" />
      <span className="max-w-[72px] truncate text-[11px] font-bold leading-tight">
        {item.name}
      </span>
    </button>
  );
}

interface DraggablePlacedItemProps {
  id: DecorationId;
  isSelected: boolean;
  justPlaced: boolean;
  onSelect: (id: DecorationId) => void;
}

function DraggablePlacedItem({
  id,
  isSelected,
  justPlaced,
  onSelect,
}: DraggablePlacedItemProps) {
  const item = getDecorationById(id);
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
  });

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
      aria-label={`${item.name} placed in room. Drag to move or tap to select.`}
      className={[
        'touch-none relative flex h-full w-full items-center justify-center rounded-xl transition-transform cursor-grab active:cursor-grabbing',
        isSelected
          ? 'ring-3 ring-gold bg-cream/65 scale-105'
          : 'hover:scale-105',
        justPlaced ? 'animate-pop' : '',
        isDragging ? 'opacity-25' : 'opacity-100',
      ].join(' ')}
    >
      <DecorationArt
        id={id}
        className="h-[92%] w-[92%] drop-shadow-[0_2px_0_rgba(74,47,39,0.55)] pointer-events-none"
      />
    </button>
  );
}

interface RoomGridCellProps {
  col: number;
  row: number;
  cellId: string;
  placedId: DecorationId | null;
  selectedId: DecorationId | null;
  justPlacedId: DecorationId | null;
  isDraggingAny: boolean;
  onCellClick: (col: number, row: number) => void;
  onItemSelect: (id: DecorationId) => void;
  onCellKeyDown: (event: KeyboardEvent<HTMLButtonElement>, col: number, row: number) => void;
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

  return (
    <div
      ref={setNodeRef}
      className={[
        'relative flex items-center justify-center rounded-lg transition-colors',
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
              ? `Place ${getDecorationById(selectedId).name} at ${spotLabel}${placedId ? ` (currently ${getDecorationById(placedId).name})` : ''}`
              : spotLabel
          }
          className={[
            'flex h-full w-full items-center justify-center rounded-lg',
            selectedId
              ? 'cursor-pointer hover:bg-gold/35 focus-visible:bg-gold/45'
              : 'pointer-events-none',
          ].join(' ')}
        >
          {placedId && (
            <DecorationArt
              id={placedId}
              className={[
                'h-[92%] w-[92%] drop-shadow-[0_2px_0_rgba(74,47,39,0.55)] pointer-events-none',
                selectedId === placedId ? 'ring-3 ring-gold rounded-xl bg-cream/65' : '',
                justPlacedId === placedId ? 'animate-pop' : '',
              ].join(' ')}
            />
          )}
        </button>
      )}
    </div>
  );
}

export function CozyRoomBoard() {
  const { state, placeDecoration, removeDecoration } = useAppState();
  const [activeDragId, setActiveDragId] = useState<DecorationId | null>(null);
  const [selectedId, setSelectedId] = useState<DecorationId | null>(null);
  const [justPlacedId, setJustPlacedId] = useState<DecorationId | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 140, tolerance: 8 } }),
  );

  const unlockedDecorations = useMemo(
    () => getUnlockedDecorations(state.openedDoors),
    [state.openedDoors],
  );

  const placedMap = useMemo(() => {
    const map = new Map<string, DecorationId>();
    for (const p of state.placements) {
      map.set(`cell-${p.col}-${p.row}`, p.decorationId);
    }
    return map;
  }, [state.placements]);

  const placedIds = useMemo(
    () => new Set(state.placements.map((p) => p.decorationId)),
    [state.placements],
  );

  const trayDecorations = useMemo(
    () => unlockedDecorations.filter((item) => !placedIds.has(item.id)),
    [unlockedDecorations, placedIds],
  );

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
    setActiveDragId(event.active.id as DecorationId);
  }

  function handleDragEnd(event: DragEndEvent) {
    const draggedId = event.active.id as DecorationId;
    setActiveDragId(null);

    const overId = event.over?.id;
    if (!overId || typeof overId !== 'string') return;

    if (overId === 'tray') {
      if (placedIds.has(draggedId)) {
        removeDecoration(draggedId);
        setAnnouncement(`${getDecorationById(draggedId).name} returned to tray.`);
      }
      return;
    }

    const coords = parseCellId(overId);
    if (coords) {
      placeDecoration(draggedId, coords.col, coords.row);
      setJustPlacedId(draggedId);
      setAnnouncement(
        `Placed ${getDecorationById(draggedId).name} at row ${coords.row + 1}, column ${coords.col + 1}.`,
      );
    }
  }

  function handleSelectItem(id: DecorationId) {
    if (selectedId === id) {
      setSelectedId(null);
      setAnnouncement('Selection cleared.');
      return;
    }
    setSelectedId(id);
    const name = getDecorationById(id).name;
    setAnnouncement(
      `Selected ${name}. Tap any room spot or use arrow keys and Enter to place.`,
    );
    const existing = state.placements.find((p) => p.decorationId === id);
    const targetCellId = existing
      ? `cell-${existing.col}-${existing.row}`
      : 'cell-3-2';
    window.requestAnimationFrame(() => {
      cellRefs.current.get(targetCellId)?.focus({ preventScroll: true });
    });
  }

  function handleCellClick(col: number, row: number) {
    if (!selectedId) return;
    const name = getDecorationById(selectedId).name;
    placeDecoration(selectedId, col, row);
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

  const selectedItem = selectedId ? getDecorationById(selectedId) : null;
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

        {/* Selection / keyboard placement helper bar */}
        {selectedItem && (
          <div className="diorama-card bg-pine px-4 py-3 text-cream flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <DecorationArt id={selectedItem.id} className="h-9 w-9 shrink-0 rounded-lg bg-cream p-0.5" />
              <div className="text-sm">
                <p className="font-bold text-gold">Placing {selectedItem.name}</p>
                <p className="text-cream/90">
                  Tap a room spot (or use Arrow keys + Enter).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedIsPlaced && (
                <button
                  type="button"
                  onClick={() => {
                    removeDecoration(selectedItem.id);
                    setSelectedId(null);
                    setAnnouncement(`${selectedItem.name} returned to tray.`);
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

        {/* Cozy Room SVG + 7x5 snapping grid */}
        <div className="diorama-card relative overflow-hidden bg-cream">
          <div className="relative aspect-[7/5] w-full">
            <RoomSceneSvg />

            <div
              role="group"
              aria-label="Cozy room decoration grid"
              className="absolute inset-0 grid grid-cols-7 grid-rows-5 p-1"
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
          </div>
        </div>

        {/* Decoration Tray */}
        <section
          ref={setTrayRef}
          aria-label="Decoration tray"
          className={[
            'diorama-card p-4 transition-colors',
            isOverTray ? 'bg-gold/35' : 'bg-snow',
          ].join(' ')}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[20px] font-semibold text-pine">
              Decoration Tray
            </h2>
            <span className="text-sm font-bold text-cocoa">
              {state.placements.length} placed · {trayDecorations.length} ready
            </span>
          </div>

          {unlockedDecorations.length === 0 ? (
            <div className="mt-3 rounded-xl border-2 border-dashed border-cocoa/45 bg-cream p-5 text-center">
              <p className="font-bold text-pine">Your tray is waiting for its first keepsake!</p>
              <p className="mt-1 text-sm text-cocoa">
                Open doors in the Advent calendar to earn cozy decorations for your room.
              </p>
              <Link
                to="/advent"
                className="diorama-btn mt-4 inline-flex items-center justify-center bg-cranberry px-5 py-2.5 text-sm font-bold text-white"
              >
                Go to Advent Calendar
              </Link>
            </div>
          ) : trayDecorations.length === 0 ? (
            <p className="mt-3 rounded-xl border-2 border-dashed border-cocoa/40 bg-cream/85 px-4 py-3 text-sm text-cocoa">
              {isOverTray
                ? 'Release to pack this decoration back into your tray.'
                : 'Every unlocked decoration is in your room! Drag any item here (or tap it) to pack it away or move it.'}
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm text-cocoa/85">
                Drag an item onto the room, or tap it to pick a spot.
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {trayDecorations.map((item) => (
                  <DraggableTrayItem
                    key={item.id}
                    item={item}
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
            <DecorationArt id={activeDragId} className="h-14 w-14" />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
