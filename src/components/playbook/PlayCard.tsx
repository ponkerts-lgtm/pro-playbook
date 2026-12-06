import type { Play } from '../../types/playbook';

export interface PlayCardProps {
  play: Play;
  isActive: boolean;
  counterCount: number;
  onSelect: () => void;
  compact?: boolean;
}

export function PlayCard({
  play,
  isActive,
  counterCount,
  onSelect,
  compact = false,
}: PlayCardProps) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'true' : undefined}
        className={`shrink-0 snap-start px-3.5 py-2 rounded-xl text-left transition-all duration-150 border active:scale-[0.98] ${
          isActive
            ? 'bg-accent-soft border-accent/45 text-ink shadow-panel'
            : 'bg-subtle border-hairline text-ink-secondary hover:bg-active hover:border-strong hover:text-ink hover:-translate-y-[1px]'
        }`}
      >
        <div className="flex items-center gap-1.5">
          {isActive && <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />}
          <span
            className={`text-[13px] leading-tight whitespace-nowrap ${
              isActive ? 'font-semibold text-accent-ink' : 'font-medium text-ink'
            }`}
          >
            {play.playName}
          </span>
        </div>
        <div className="text-xs text-ink-muted mt-0.5 whitespace-nowrap">{play.coach}</div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={isActive ? 'true' : undefined}
      className={`group w-full min-w-0 text-left px-3 py-2.5 rounded-xl border transition-all duration-150 flex items-center gap-2.5 active:scale-[0.985] ${
        isActive
          ? 'bg-accent-soft border-accent/35 text-ink shadow-panel'
          : 'bg-transparent border-transparent text-ink-secondary hover:bg-subtle hover:border-hairline hover:text-ink hover:shadow-panel hover:-translate-y-[0.5px]'
      }`}
    >
      {/* Subtle pill selection rail (cleanly inset inside the card, not a harsh full-edge stripe) */}
      <span
        aria-hidden="true"
        className={`w-1 self-stretch rounded-full transition-colors duration-150 shrink-0 ${
          isActive ? 'bg-accent' : 'bg-transparent group-hover:bg-strong'
        }`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[14px] leading-snug truncate transition-colors ${
              isActive ? 'font-semibold text-accent-ink' : 'font-medium text-ink'
            }`}
          >
            {play.playName}
          </span>

          {counterCount > 0 && (
            <span
              className={`text-xs px-1.5 py-0.5 rounded-md shrink-0 tabular-nums transition-colors ${
                isActive
                  ? 'bg-panel text-accent-ink font-semibold'
                  : 'text-ink-muted group-hover:bg-panel group-hover:text-ink'
              }`}
              title={`${counterCount} counter-play${counterCount === 1 ? '' : 's'}`}
            >
              +{counterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-muted truncate">
          <span className="truncate">{play.coach}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{play.category}</span>
        </div>
      </div>
    </button>
  );
}
