import type { CustomCountersMap, FilterGroup } from '../../types/playbook';
import type { FilterCounts, FilteredPlayEntry } from '../../hooks/usePlaybookState';
import { PLAYBOOK_FILTERS } from '../../constants/court';
import { getAllCountersForPlay } from '../../helpers/playHelpers';
import { Badge, Button, PlusIcon, SegmentedControl } from '../ui';
import { PlayCard } from './PlayCard';
import { PlaybookSearchInput } from './PlaybookSearchInput';
import { MobilePlaybookDrawer } from './MobilePlaybookDrawer';

export interface PlaybookSidebarProps {
  isOpen: boolean;
  filteredPlays: FilteredPlayEntry[];
  filterGroup: FilterGroup;
  filterCounts: FilterCounts;
  onFilterChange: (group: FilterGroup) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activePlayIndex: number;
  customCountersByPlay: CustomCountersMap;
  onSelectPlay: (idx: number) => void;
  onNewPlay: () => void;
  canEdit?: boolean;
  mobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
}

export function PlaybookSidebar({
  isOpen,
  filteredPlays,
  filterGroup,
  filterCounts,
  onFilterChange,
  searchQuery,
  onSearchChange,
  activePlayIndex,
  customCountersByPlay,
  onSelectPlay,
  onNewPlay,
  canEdit = true,
  mobileDrawerOpen,
  onCloseMobileDrawer,
}: PlaybookSidebarProps) {
  const filterOptions = PLAYBOOK_FILTERS.map((f) => ({
    value: f.value,
    label: f.label,
  }));

  const hasSearch = Boolean(searchQuery.trim());

  const renderRows = (compact: boolean) =>
    filteredPlays.map(({ play, idx }) => {
      const counters = getAllCountersForPlay(play, customCountersByPlay);
      return (
        <PlayCard
          key={play.id}
          play={play}
          isActive={idx === activePlayIndex}
          counterCount={counters.length}
          compact={compact}
          onSelect={() => {
            onSelectPlay(idx);
            onCloseMobileDrawer();
          }}
        />
      );
    });

  return (
    <>
      {isOpen && (
        <aside className="hidden lg:flex w-[248px] xl:w-[272px] 2xl:w-[284px] shrink-0 bg-panel border-r border-hairline flex-col order-1 h-[calc(100dvh-3.5rem)]">
          <div className="px-4 pt-4 pb-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="font-display text-sm font-bold text-ink">Playbook</h2>
              <span className="text-xs font-medium text-ink-muted bg-subtle px-2 py-0.5 rounded-full tabular-nums">
                {filteredPlays.length}
              </span>
            </div>
            {canEdit ? (
              <Button variant="offenseSubtle" size="xs" onClick={onNewPlay}>
                <PlusIcon className="w-3.5 h-3.5" />
                <span>New Play</span>
              </Button>
            ) : (
              <Badge tone="neutral">View-only</Badge>
            )}
          </div>

          <div className="px-3 pb-3 space-y-2 shrink-0">
            <SegmentedControl
              options={filterOptions}
              value={filterGroup}
              onChange={onFilterChange}
              ariaLabel="Playbook group filter"
              fullWidth
            />
            <PlaybookSearchInput value={searchQuery} onChange={onSearchChange} />
          </div>

          {filteredPlays.length === 0 ? (
            <div className="px-5 py-10 text-center space-y-3">
              <p className="text-[13px] text-ink-muted leading-relaxed">
                {hasSearch
                  ? `No plays match "${searchQuery.trim()}".`
                  : `No ${filterGroup === 'custom' ? 'custom ' : ''}plays in this view yet.`}
              </p>
              <div className="flex flex-col items-center gap-2">
                {hasSearch ? (
                  <Button variant="secondary" size="sm" onClick={() => onSearchChange('')}>
                    Clear search
                  </Button>
                ) : (
                  canEdit && (
                    <Button variant="primary" size="sm" onClick={onNewPlay}>
                      <PlusIcon className="w-3.5 h-3.5" />
                      <span>Create Custom Play</span>
                    </Button>
                  )
                )}
                {filterGroup !== 'all' && (
                  <Button variant="ghost" size="xs" onClick={() => onFilterChange('all')}>
                    Show all plays
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <nav aria-label="Playbook plays" className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-1">
              {renderRows(false)}
            </nav>
          )}
        </aside>
      )}

      {/* Mobile / Tablet Compact Horizontal Strip (w-full min-w-0 prevents flex-col expansion) */}
      <div className="lg:hidden w-full min-w-0 max-w-full overflow-hidden bg-panel border-t border-hairline order-2 px-3 py-3">
        <div className="flex items-center justify-between gap-2 mb-2 min-w-0">
          <span className="text-xs font-semibold text-ink-muted truncate">
            Playbook ({hasSearch ? filteredPlays.length : (filterCounts[filterGroup] ?? filteredPlays.length)})
          </span>
          {canEdit ? (
            <button
              type="button"
              onClick={onNewPlay}
              className="text-xs font-medium text-accent-ink hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>New Play</span>
            </button>
          ) : (
            <Badge tone="neutral">View-only</Badge>
          )}
        </div>
        <div className="w-full min-w-0 flex gap-2 overflow-x-auto no-scrollbar snap-x py-0.5">
          {filteredPlays.length === 0 && hasSearch ? (
            <div className="flex items-center gap-2 py-1 text-xs text-ink-muted">
              <span>No plays match "{searchQuery.trim()}".</span>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="font-medium text-accent-ink hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          ) : (
            renderRows(true)
          )}
        </div>
      </div>

      <MobilePlaybookDrawer
        isOpen={mobileDrawerOpen}
        playCount={filteredPlays.length}
        filterOptions={filterOptions}
        filterGroup={filterGroup}
        onFilterChange={onFilterChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        canEdit={canEdit}
        onClose={onCloseMobileDrawer}
        onNewPlay={onNewPlay}
      >
        {renderRows(false)}
      </MobilePlaybookDrawer>
    </>
  );
}
