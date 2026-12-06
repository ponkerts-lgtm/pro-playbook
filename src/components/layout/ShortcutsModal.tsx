import { KEYBOARD_SHORTCUTS } from '../../constants/shortcuts';
import { Modal } from '../ui';

export function ShortcutsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Keyboard Shortcuts"
      subtitle="Control animation playback and overlays without leaving the board."
      maxWidth="max-w-sm"
    >
      <div className="px-5 py-3 divide-y divide-hairline text-[13px]">
        {KEYBOARD_SHORTCUTS.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 py-3">
            <span className="text-ink-secondary">{item.label}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              {item.keys.map((key) => (
                <kbd
                  key={key}
                  className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-xs font-mono font-medium text-ink"
                >
                  {key}
                </kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
