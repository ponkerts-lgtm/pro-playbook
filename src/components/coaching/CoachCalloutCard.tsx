import { useEffect, useState } from 'react';
import type { CounterPlay, Play, PlayStep } from '../../types/playbook';
import { Badge, Button, EditIcon, TrashIcon } from '../ui';

interface InlineEditDeleteActionsProps {
  isConfirming: boolean;
  confirmLabel: string;
  editTitle: string;
  deleteTitle: string;
  onEdit: () => void;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
}

function InlineEditDeleteActions({
  isConfirming,
  confirmLabel,
  editTitle,
  deleteTitle,
  onEdit,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}: InlineEditDeleteActionsProps) {
  if (isConfirming) {
    return (
      <div className="flex items-center gap-1 shrink-0">
        <Button variant="danger" size="xs" onClick={onConfirmDelete}>
          {confirmLabel}
        </Button>
        <Button variant="ghost" size="xs" onClick={onCancelDelete}>
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 shrink-0">
      <Button variant="ghost" size="xs" onClick={onEdit} title={editTitle}>
        <EditIcon className="w-3.5 h-3.5" />
        <span>Edit</span>
      </Button>
      <Button
        variant="ghost"
        size="xs"
        onClick={onRequestDelete}
        title={deleteTitle}
        aria-label={deleteTitle}
        className="hover:text-defense-ink"
      >
        <TrashIcon className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}

export interface CoachCalloutCardProps {
  activePlay: Play;
  step: PlayStep;
  stepIndex: number;
  totalSteps: number;
  activeCounter: CounterPlay | null;
  canEdit?: boolean;
  onEditPlay: (play: Play) => void;
  onDeletePlay: (play: Play) => void;
  onEditCounter: (counter: CounterPlay) => void;
  onDeleteCounter: (counter: CounterPlay) => void;
}

export function CoachCalloutCard({
  activePlay,
  step,
  stepIndex,
  totalSteps,
  activeCounter,
  canEdit = true,
  onEditPlay,
  onDeletePlay,
  onEditCounter,
  onDeleteCounter,
}: CoachCalloutCardProps) {
  const [confirmDelete, setConfirmDelete] = useState<'play' | 'counter' | null>(null);

  useEffect(() => {
    setConfirmDelete(null);
  }, [activePlay.id, activeCounter?.id]);

  const stepMeta =
    stepIndex === 0
      ? 'Initial Setup'
      : `Step ${stepIndex} of ${Math.max(1, totalSteps - 1)}`;
  const isDef = activeCounter?.perspective === 'defense';

  return (
    <section className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <span className="text-xs font-medium text-ink-muted tabular-nums">{stepMeta}</span>

        {canEdit && !activeCounter && activePlay.isCustom && (
          <InlineEditDeleteActions
            isConfirming={confirmDelete === 'play'}
            confirmLabel="Delete play"
            editTitle="Edit custom play"
            deleteTitle="Delete custom play"
            onEdit={() => onEditPlay(activePlay)}
            onRequestDelete={() => setConfirmDelete('play')}
            onConfirmDelete={() => onDeletePlay(activePlay)}
            onCancelDelete={() => setConfirmDelete(null)}
          />
        )}
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink leading-snug break-words">
          {step.title}
        </h3>
        <p className="mt-2 text-sm text-ink-secondary leading-relaxed max-w-[60ch] break-words">
          {step.desc}
        </p>
      </div>

      {activeCounter && (
        <div
          className={`p-3 sm:p-3.5 rounded-xl space-y-2 min-w-0 ${
            isDef ? 'bg-defense-soft' : 'bg-accent-soft'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
            <Badge
              tone={isDef ? 'defense' : 'offense'}
              className={`bg-panel border ${isDef ? 'border-defense/25' : 'border-accent/25'}`}
            >
              {isDef ? 'Defensive Breaker' : 'Offensive Counter'}
            </Badge>

            {canEdit && activeCounter.isCustom && (
              <InlineEditDeleteActions
                isConfirming={confirmDelete === 'counter'}
                confirmLabel="Confirm"
                editTitle="Edit counter"
                deleteTitle="Delete counter"
                onEdit={() => onEditCounter(activeCounter)}
                onRequestDelete={() => setConfirmDelete('counter')}
                onConfirmDelete={() => onDeleteCounter(activeCounter)}
                onCancelDelete={() => setConfirmDelete(null)}
              />
            )}
          </div>

          {activeCounter.trigger && (
            <p className="text-[13px] text-ink leading-relaxed break-words">
              {activeCounter.trigger}
            </p>
          )}
        </div>
      )}

      {(step.cues || []).length > 0 && (
        <div className="pt-2 space-y-2.5 min-w-0">
          <h4 className="text-xs font-semibold text-ink-muted">Execution cues</h4>
          <ol className="space-y-2.5">
            {step.cues.map((cue, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[13px] text-ink leading-relaxed min-w-0"
              >
                <span className="w-5 h-5 rounded-full bg-subtle text-ink-secondary text-xs font-semibold tabular-nums inline-flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="min-w-0 break-words">{cue}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
