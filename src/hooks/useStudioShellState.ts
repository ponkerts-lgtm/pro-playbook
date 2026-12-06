import { useCallback, useEffect, useState } from 'react';
import type { BuilderKind, CounterPlay, Play } from '../types/playbook';
import { useBreakpoint } from './useBreakpoint';

export interface StudioModalState {
  open: boolean;
  kind: BuilderKind;
  editingItem: Play | CounterPlay | null;
}

export function useStudioShellState(isAuthenticated: boolean) {
  const { isDesktop, isWideDesktop } = useBreakpoint();
  const [presentMode, setPresentMode] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [mobilePlaybookOpen, setMobilePlaybookOpen] = useState(false);
  const [leftRailOpen, setLeftRailOpen] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 1280
  );
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [builder, setBuilder] = useState<StudioModalState>({
    open: false,
    kind: 'counter',
    editingItem: null,
  });

  useEffect(() => {
    if (isDesktop && mobilePlaybookOpen) setMobilePlaybookOpen(false);
  }, [isDesktop, mobilePlaybookOpen]);

  useEffect(() => {
    setLeftRailOpen(isWideDesktop);
  }, [isWideDesktop]);

  // Reset transient overlays cleanly when signing out or timing out
  useEffect(() => {
    if (isAuthenticated) return;
    setPresentMode(false);
    setShortcutsOpen(false);
    setCloudModalOpen(false);
    setMobilePlaybookOpen(false);
    setBuilder({ open: false, kind: 'counter', editingItem: null });
  }, [isAuthenticated]);

  const openBuilder = useCallback(
    (kind: BuilderKind, editingItem: Play | CounterPlay | null = null) => {
      setBuilder({ open: true, kind, editingItem });
    },
    []
  );

  const closeBuilder = useCallback(() => {
    setBuilder({ open: false, kind: 'counter', editingItem: null });
  }, []);

  const dismissAllOverlays = useCallback(() => {
    setShortcutsOpen(false);
    setCloudModalOpen(false);
    setMobilePlaybookOpen(false);
    setPresentMode(false);
    closeBuilder();
  }, [closeBuilder]);

  return {
    presentMode,
    setPresentMode,
    shortcutsOpen,
    setShortcutsOpen,
    cloudModalOpen,
    setCloudModalOpen,
    mobilePlaybookOpen,
    setMobilePlaybookOpen,
    leftRailOpen,
    setLeftRailOpen,
    rightPanelOpen,
    setRightPanelOpen,
    builder,
    openBuilder,
    closeBuilder,
    dismissAllOverlays,
  };
}
