import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DecorationArt } from '../art/DecorationArt';
import type { DecorationItem } from '../content/decorations';
import { CloseIcon, SparkleIcon } from './NavIcons';

interface DoorRewardModalProps {
  item: DecorationItem;
  justOpened: boolean;
  onClose: () => void;
}

export function DoorRewardModal({
  item,
  justOpened,
  onClose,
}: DoorRewardModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/55 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="door-reward-title"
      onClick={onClose}
    >
      <div
        className="diorama-card animate-door-reveal relative w-full max-w-sm bg-cream p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close door message"
          className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa bg-snow text-cocoa cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-1 text-sm font-bold text-gold border-2 border-cocoa">
          <SparkleIcon className="h-4 w-4" />
          <span>{justOpened ? `Day ${item.day} Unlocked!` : `Day ${item.day} Keepsake`}</span>
        </div>

        <div className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-2xl border-[2.5px] border-cocoa bg-snow shadow-[0_3px_0_#4A2F27]">
          <DecorationArt
            id={item.id}
            className="h-24 w-24 animate-pop"
            label={item.name}
          />
        </div>

        <h2
          id="door-reward-title"
          className="mt-4 text-[24px] font-semibold text-pine"
        >
          {item.name}
        </h2>
        <p className="mt-1 text-sm text-cocoa/80">{item.description}</p>

        <blockquote className="mt-4 rounded-xl border-2 border-cocoa bg-snow px-4 py-3 text-base font-medium text-cocoa">
          &ldquo;{item.adventMessage}&rdquo;
        </blockquote>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <Link
            to="/"
            onClick={onClose}
            className="diorama-btn flex-1 inline-flex items-center justify-center bg-cranberry px-4 py-2.5 text-sm font-bold text-white"
          >
            Place in My Room
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="diorama-btn flex-1 bg-cream px-4 py-2.5 text-sm font-bold text-cocoa cursor-pointer"
          >
            Keep Looking
          </button>
        </div>
      </div>
    </div>
  );
}
