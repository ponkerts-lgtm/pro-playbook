import React from 'react';
import type { FilterGroup } from '../../types/playbook';
import { Badge, Button, CloseIcon, PlusIcon, SegmentedControl } from '../ui';
import { PlaybookSearchInput } from './PlaybookSearchInput';

export interface MobilePlaybookDrawerProps {
  isOpen: boolean;
  playCount: number;
  filterOptions: ReadonlyArray<{ value: FilterGroup; label: string }>;
  filterGroup: FilterGroup;
  onFilterChange: (group: FilterGroup) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  canEdit?: boolean;
  onClose: () => void;
  onNewPlay: () => void;
  children: React.ReactNode;
}

export function MobilePlaybookDrawer({
  isOpen,
  playCount,
  filterOptions,
  filterGroup,
  onFilterChange,
  searchQuery,
  onSearchChange,
  canEdit = true,
  onClose,
  onNewPlay,
  children,
}: MobilePlaybookDrawerProps) {
  if (!isOpen) return null;

  const hasSearch = Boolean(searchQuery.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Playbook Library"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-[2px] flex animate-backdrop-in"
    >
      <div className="surface-popover w-[86vw] max-w-xs min-w-0 bg-panel border-r border-strong h-full flex flex-col shadow-floating animate-drawer-in">
        <div className="px-4 py-3.5 border-b border-hairline flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[15px] font-bold text-ink">Playbook</h2>
            <span className="text-xs font-medium text-ink-muted bg-subtle px-2 py-0.5 rounded-full tabular-nums">
              {playCount}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {canEdit ? (
              <Button
                variant="offenseSubtle"
                size="xs"
                onClick={() => {
                  onClose();
                  onNewPlay();
                }}
              >
                <PlusIcon className="w-3.5 h-3.5" />
                <span>New</span>
              </Button>
            ) : (
              <Badge tone="neutral">View-only</Badge>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close playbook library"
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-subtle transition-colors cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-3 space-y-2 shrink-0">
          <SegmentedControl
            options={filterOptions}
            value={filterGroup}
            onChange={onFilterChange}
            ariaLabel="Mobile playbook filter"
            fullWidth
          />
          <PlaybookSearchInput
            value={searchQuery}
            onChange={onSearchChange}
            ariaLabel="Search mobile playbook"
          />
        </div>

        {playCount === 0 ? (
          <div className="px-5 py-10 text-center space-y-3">
            <p className="text-[13px] text-ink-muted">
              {hasSearch ? `No plays match "${searchQuery.trim()}".` : 'No custom plays yet.'}
            </p>
            <div className="flex flex-col items-center gap-2">
              {hasSearch ? (
                <Button variant="secondary" size="sm" onClick={() => onSearchChange('')}>
                  Clear search
                </Button>
              ) : (
                canEdit && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      onClose();
                      onNewPlay();
                    }}
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    <span>Create Custom Play</span>
                  </Button>
                )
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-1">{children}</div>
        )}
      </div>
    </div>
  );
}
