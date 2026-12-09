import type { CounterPlay } from '../../types/playbook';
import { PlusIcon } from '../ui';

export interface CounterPlaysBarProps {
  counters: CounterPlay[];
  activeCounterId: string | null;
  onSelectCounter: (id: string | null) => void;
  onAddCounter: () => void;
  canEdit?: boolean;
}

export function CounterPlaysBar({
  counters,
  activeCounterId,
  onSelectCounter,
  onAddCounter,
  canEdit = true,
}: CounterPlaysBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Play variants and counters"
      className="w-full sm:w-auto sm:flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x min-w-0 max-w-full py-0.5"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeCounterId === null}
        onClick={() => onSelectCounter(null)}
        className={`snap-start px-3 py-1.5 rounded-lg text-xs transition-all duration-150 shrink-0 border cursor-pointer active:scale-[0.97] ${
          activeCounterId === null
            ? 'bg-accent-soft text-accent-ink font-semibold border-accent/45 shadow-panel'
            : 'bg-panel text-ink-secondary font-medium border-hairline hover:bg-subtle hover:border-strong hover:text-ink hover:-translate-y-[0.5px]'
        }`}
      >
        Main Play
      </button>

      {counters.map((counter) => {
        const isActive = activeCounterId === counter.id;
        const isDef = counter.perspective === 'defense';

        const activeStyles = isDef
          ? 'bg-defense-soft text-defense-ink font-semibold border-defense/45 shadow-panel'
          : 'bg-accent-soft text-accent-ink font-semibold border-accent/45 shadow-panel';

        return (
          <button
            key={counter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            title={counter.trigger || counter.name}
            onClick={() => onSelectCounter(counter.id)}
            className={`snap-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-150 shrink-0 border cursor-pointer active:scale-[0.97] ${
              isActive
                ? activeStyles
                : 'bg-panel text-ink-secondary font-medium border-hairline hover:bg-subtle hover:border-strong hover:text-ink hover:-translate-y-[0.5px]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${isDef ? 'bg-defense' : 'bg-accent'}`}
              aria-hidden="true"
            />
            <span className="max-w-[168px] truncate">{counter.name}</span>
          </button>
        );
      })}

      {canEdit && (
        <button
          type="button"
          onClick={onAddCounter}
          title="Add offensive counter or defensive breaker"
          aria-label="Add counter play"
          className="snap-start w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-secondary border border-transparent hover:bg-panel hover:border-hairline hover:text-ink hover:shadow-panel transition-all duration-150 shrink-0 cursor-pointer"
        >
          <PlusIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
