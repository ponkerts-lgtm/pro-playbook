import type { PlayStep } from '../../types/playbook';
import { PLAYBACK_SPEEDS } from '../../constants/court';
import {
  Button,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  RestartIcon,
  SegmentedControl,
  SkipBackIcon,
  SkipForwardIcon,
} from '../ui';
import { StepTimeline } from './StepTimeline';

export interface PlaybackControlsProps {
  steps: PlayStep[];
  stepIndex: number;
  isPlaying: boolean;
  loop: boolean;
  speed: number;
  onSelectStep: (idx: number) => void;
  onRestart: () => void;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onToggleLoop: () => void;
  onSpeedChange: (speed: number) => void;
}

export function PlaybackControls({
  steps,
  stepIndex,
  isPlaying,
  loop,
  speed,
  onSelectStep,
  onRestart,
  onPrev,
  onTogglePlay,
  onNext,
  onToggleLoop,
  onSpeedChange,
}: PlaybackControlsProps) {
  return (
    <div className="w-full max-w-[780px] min-w-0 mx-auto bg-panel border border-hairline rounded-2xl shadow-panel p-2.5 sm:px-3.5 sm:py-3 space-y-2.5 shrink-0">
      <StepTimeline steps={steps} stepIndex={stepIndex} onSelectStep={onSelectStep} />

      {/* Transport & Speed Row */}
      <div className="w-full min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-0.5">
        <div className="flex items-center justify-center sm:justify-start gap-1.5 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            title="Restart (R)"
            aria-label="Restart play"
            onClick={onRestart}
          >
            <RestartIcon className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            title="Previous step (←)"
            aria-label="Previous step"
            disabled={stepIndex === 0}
            onClick={onPrev}
          >
            <SkipBackIcon className="w-4 h-4" />
          </Button>

          <Button
            variant="primary"
            size="md"
            title="Play or pause animation (Space)"
            onClick={onTogglePlay}
            className="min-w-[84px] sm:min-w-[98px] px-3 sm:px-4 justify-center"
          >
            {isPlaying ? (
              <>
                <span className="w-2 h-2 rounded-full bg-white animate-soft-pulse" aria-hidden="true" />
                <PauseIcon className="w-4 h-4" />
              </>
            ) : (
              <PlayIcon className="w-4 h-4" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            title="Next step (→)"
            aria-label="Next step"
            disabled={stepIndex >= steps.length - 1}
            onClick={onNext}
          >
            <SkipForwardIcon className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center justify-center sm:justify-end gap-2 min-w-0">
          <Button
            variant={loop ? 'offenseSubtle' : 'ghost'}
            size="xs"
            aria-pressed={loop}
            title="Loop continuous playback"
            aria-label="Loop continuous playback"
            onClick={onToggleLoop}
          >
            <RepeatIcon className="w-3.5 h-3.5" />
            <span>Loop</span>
          </Button>

          <SegmentedControl
            options={PLAYBACK_SPEEDS}
            value={speed}
            onChange={onSpeedChange}
            ariaLabel="Playback speed"
            mono
          />
        </div>
      </div>
    </div>
  );
}
