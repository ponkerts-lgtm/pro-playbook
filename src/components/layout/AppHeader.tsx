import type { CounterPlay, Play } from '../../types/playbook';
import type { UiTheme } from '../../hooks/useUiTheme';
import {
  Badge,
  BrandEmblem,
  Button,
  ExpandIcon,
  MoonIcon,
  PanelLeftIcon,
  PanelRightIcon,
  SunIcon,
} from '../ui';
import { HeaderActionsMenu } from './HeaderActionsMenu';

export interface AppHeaderProps {
  activePlay: Play;
  activeCounter: CounterPlay | null;
  uiTheme: UiTheme;
  onToggleUiTheme: () => void;
  leftRailOpen: boolean;
  onToggleLeftRail: () => void;
  rightPanelOpen: boolean;
  onToggleRightPanel: () => void;
  onPrintPlay: () => void;
  onExportJson: () => void;
  onImportJson: (rawText: string) => void;
  onTogglePresent: () => void;
  onOpenShortcuts: () => void;
  onOpenMobilePlaybook: () => void;
  cloudLabel?: string | null;
  canEdit?: boolean;
  onOpenCloudAccount: () => void;
}

export function AppHeader({
  activePlay,
  activeCounter,
  uiTheme,
  onToggleUiTheme,
  leftRailOpen,
  onToggleLeftRail,
  rightPanelOpen,
  onToggleRightPanel,
  onPrintPlay,
  onExportJson,
  onImportJson,
  onTogglePresent,
  onOpenShortcuts,
  onOpenMobilePlaybook,
  cloudLabel,
  canEdit = true,
  onOpenCloudAccount,
}: AppHeaderProps) {
  return (
    <header className="w-full min-h-14 bg-panel border-b border-hairline sticky top-0 z-40 shrink-0">
      <div className="w-full min-w-0 min-h-14 px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Rail toggle, Brand emblem & Active Play Context */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleLeftRail}
            title={leftRailOpen ? 'Hide playbook rail' : 'Show playbook rail'}
            aria-label={leftRailOpen ? 'Hide playbook rail' : 'Show playbook rail'}
            aria-pressed={leftRailOpen}
            className={`hidden lg:inline-flex w-8 h-8 rounded-lg items-center justify-center border transition-all duration-150 shrink-0 ${
              leftRailOpen
                ? 'bg-accent-soft text-accent-ink border-accent/25 hover:bg-accent-softHover'
                : 'border-transparent text-ink-muted hover:text-ink hover:bg-subtle hover:border-hairline'
            }`}
          >
            <PanelLeftIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenMobilePlaybook}
            aria-label="Open playbook library"
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg bg-subtle hover:bg-active text-ink text-xs font-medium border border-hairline transition-colors shrink-0"
          >
            <PanelLeftIcon className="w-4 h-4" />
            <span>Plays</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <BrandEmblem className="w-6 h-6 shrink-0" />
            <span className="font-display text-[15px] font-bold tracking-tight text-ink truncate hidden min-[420px]:inline">
              Pro Playbook
            </span>
          </div>

          <span className="hidden md:inline text-strong select-none" aria-hidden="true">
            /
          </span>

          <div className="hidden md:flex items-center gap-2 min-w-0 text-[13px]">
            <span className="font-medium text-ink truncate">{activePlay.playName}</span>
            <span className="text-ink-muted truncate hidden xl:inline">· {activePlay.coach}</span>
            {activeCounter && (
              <Badge tone={activeCounter.perspective === 'defense' ? 'defense' : 'offense'}>
                {activeCounter.name}
              </Badge>
            )}
          </div>
        </div>

        {/* Right: Calm Utility Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleUiTheme}
            title={uiTheme === 'light' ? 'Switch to Film Room dark mode' : 'Switch to Daylight Studio'}
            aria-label={
              uiTheme === 'light' ? 'Switch to Film Room dark mode' : 'Switch to Daylight Studio'
            }
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center border border-transparent text-ink-secondary hover:text-ink hover:bg-subtle hover:border-hairline transition-all duration-150"
          >
            {uiTheme === 'light' ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
          </button>

          <Button
            variant={cloudLabel ? 'offenseSubtle' : 'secondary'}
            size="xs"
            onClick={onOpenCloudAccount}
            title={cloudLabel ? `Signed in (${cloudLabel})` : 'Sign in to sync teams & playbooks'}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                cloudLabel ? 'bg-success' : 'bg-ink-muted'
              }`}
              aria-hidden="true"
            />
            <span className="max-w-[110px] truncate">{cloudLabel || 'Sign in'}</span>
          </Button>

          <Button
            variant="secondary"
            size="xs"
            onClick={onTogglePresent}
            title="Distraction-free Present Mode (F)"
          >
            <ExpandIcon className="w-3.5 h-3.5 text-ink-muted" />
            <span>Present</span>
            <kbd className="hidden sm:inline font-mono text-xs text-ink-muted bg-subtle px-1.5 py-0.5 rounded">
              F
            </kbd>
          </Button>

          <HeaderActionsMenu
            onPrintPlay={onPrintPlay}
            onExportJson={onExportJson}
            onImportJson={onImportJson}
            onOpenShortcuts={onOpenShortcuts}
            canEdit={canEdit}
          />

          <button
            type="button"
            onClick={onToggleRightPanel}
            title={rightPanelOpen ? 'Hide coaching notes' : 'Show coaching notes'}
            aria-label={rightPanelOpen ? 'Hide coaching notes' : 'Show coaching notes'}
            aria-pressed={rightPanelOpen}
            className={`hidden lg:inline-flex w-8 h-8 rounded-lg items-center justify-center border transition-all duration-150 shrink-0 ${
              rightPanelOpen
                ? 'bg-accent-soft text-accent-ink border-accent/25 hover:bg-accent-softHover'
                : 'border-transparent text-ink-muted hover:text-ink hover:bg-subtle hover:border-hairline'
            }`}
          >
            <PanelRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
