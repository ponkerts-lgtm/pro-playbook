import React, { useRef } from 'react';
import { useDismissiblePopover } from '../../hooks/useDismissiblePopover';
import {
  DownloadIcon,
  KeyboardIcon,
  MoreHorizontalIcon,
  PrinterIcon,
  UploadIcon,
} from '../ui';

export interface HeaderActionsMenuProps {
  onPrintPlay: () => void;
  onExportJson: () => void;
  onImportJson: (rawText: string) => void;
  onOpenShortcuts: () => void;
  canEdit?: boolean;
}

export function HeaderActionsMenu({
  onPrintPlay,
  onExportJson,
  onImportJson,
  onOpenShortcuts,
  canEdit = true,
}: HeaderActionsMenuProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { open, close, toggle, containerRef } = useDismissiblePopover();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onImportJson(reader.result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={toggle}
        aria-label="Playbook actions"
        aria-expanded={open}
        aria-haspopup="menu"
        className={`w-8 h-8 rounded-lg inline-flex items-center justify-center border transition-all duration-150 ${
          open
            ? 'bg-accent-soft text-accent-ink border-accent/25'
            : 'border-transparent text-ink-secondary hover:text-ink hover:bg-subtle hover:border-hairline'
        }`}
      >
        <MoreHorizontalIcon className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="menu"
          className="surface-popover absolute right-0 top-full mt-2 w-52 max-w-[calc(100vw-1.5rem)] bg-panel border border-strong rounded-xl shadow-floating p-1.5 z-50 space-y-0.5 animate-popover-in"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close();
              onPrintPlay();
            }}
            className="w-full px-3 py-2 rounded-lg text-left text-[13px] font-medium text-ink hover:bg-subtle flex items-center gap-2.5 transition-colors"
          >
            <PrinterIcon className="w-4 h-4 text-ink-muted" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close();
              onExportJson();
            }}
            className="w-full px-3 py-2 rounded-lg text-left text-[13px] font-medium text-ink hover:bg-subtle flex items-center gap-2.5 transition-colors"
          >
            <DownloadIcon className="w-4 h-4 text-ink-muted" />
            <span>Export Playbook JSON</span>
          </button>
          {canEdit && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                close();
                fileInputRef.current?.click();
              }}
              className="w-full px-3 py-2 rounded-lg text-left text-[13px] font-medium text-ink hover:bg-subtle flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <UploadIcon className="w-4 h-4 text-ink-muted" />
              <span>Import Playbook JSON</span>
            </button>
          )}

          <div className="my-1 border-t border-hairline" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close();
              onOpenShortcuts();
            }}
            className="w-full px-3 py-2 rounded-lg text-left text-[13px] font-medium text-ink hover:bg-subtle flex items-center gap-2.5 transition-colors"
          >
            <KeyboardIcon className="w-4 h-4 text-ink-muted" />
            <span>Keyboard Shortcuts</span>
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
