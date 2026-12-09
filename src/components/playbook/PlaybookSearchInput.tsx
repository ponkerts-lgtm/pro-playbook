import { CloseIcon, SearchIcon } from '../ui';

export interface PlaybookSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
}

export function PlaybookSearchInput({
  value,
  onChange,
  ariaLabel = 'Search playbook',
}: PlaybookSearchInputProps) {
  return (
    <div className="relative min-w-0">
      <SearchIcon className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search plays, coach, tag..."
        aria-label={ariaLabel}
        className="w-full min-w-0 pl-8 pr-7 py-1.5 rounded-lg bg-subtle border border-hairline text-xs text-ink placeholder:text-ink-muted hover:border-strong focus:bg-panel focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-active transition-colors cursor-pointer"
        >
          <CloseIcon className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
