import { useCallback, useMemo, useState } from 'react';
import type {
  CounterPlay,
  CourtMode,
  CustomCountersMap,
  FilterGroup,
  Play,
  PlayerId,
  PlaySequence,
  RosterLabels,
} from '../types/playbook';
import { PLAYBOOK } from '../data';
import {
  exportPlaybookJson,
  loadCustomCounters,
  loadCustomPlays,
  loadRosterLabels,
  parseImportedPlaybookJson,
  saveCustomCounters,
  saveCustomPlays,
  saveRosterLabels,
} from '../helpers/storage';
import { getAllCountersForPlay, mirrorSequenceHorizontally } from '../helpers/playHelpers';
import {
  mergeImportedCounters,
  mergeImportedPlays,
  upsertCustomCounter,
  upsertCustomPlay,
} from '../helpers/playbookMutations';

export interface FilteredPlayEntry {
  play: Play;
  idx: number;
}

export type FilterCounts = Record<FilterGroup, number>;

export interface PlaybookController {
  allPlays: Play[];
  playIndex: number;
  counterId: string | null;
  filterGroup: FilterGroup;
  setFilterGroup: (group: FilterGroup) => void;
  mirrored: boolean;
  toggleMirrored: () => void;
  activeCourtMode: CourtMode;
  setCourtModeOverride: (mode: CourtMode | null) => void;
  rosterLabels: RosterLabels;
  updateRosterLabel: (playerId: PlayerId, label: string) => void;
  customCountersByPlay: CustomCountersMap;
  customPlays: Play[];
  activePlay: Play;
  activeCounters: CounterPlay[];
  activeCounter: CounterPlay | null;
  activeSequence: PlaySequence;
  filteredPlays: FilteredPlayEntry[];
  filterCounts: FilterCounts;
  selectPlay: (idx: number) => void;
  selectCounter: (id: string | null) => void;
  saveCustomPlay: (playObj: Play) => void;
  deleteCustomPlay: (targetPlay: Play) => void;
  saveCustomCounter: (playId: string, counterObj: CounterPlay) => void;
  deleteCustomCounter: (playId: string, targetCounter: CounterPlay) => void;
  exportPlaybook: () => void;
  importPlaybook: (rawText: string) => void;
  hydrateFromCloud: (data: {
    customPlays: Play[];
    customCountersByPlay: CustomCountersMap;
    rosterLabels: RosterLabels;
  }) => void;
}

export function usePlaybookState(showToast?: (msg: string) => void): PlaybookController {
  const [customPlays, setCustomPlays] = useState<Play[]>(() => loadCustomPlays());
  const [customCountersByPlay, setCustomCountersByPlay] = useState<CustomCountersMap>(() =>
    loadCustomCounters()
  );
  const [rosterLabels, setRosterLabelsState] = useState<RosterLabels>(() => loadRosterLabels());

  const [playIndex, setPlayIndex] = useState(0);
  const [counterId, setCounterId] = useState<string | null>(null);
  const [filterGroup, setFilterGroup] = useState<FilterGroup>('all');
  const [mirrored, setMirrored] = useState(false);
  const [courtModeOverride, setCourtModeOverride] = useState<CourtMode | null>(null);

  const allPlays = useMemo(() => [...PLAYBOOK, ...customPlays], [customPlays]);
  const safePlayIndex = Math.min(playIndex, Math.max(0, allPlays.length - 1));
  const activePlay = allPlays[safePlayIndex] || allPlays[0];
  const activeCourtMode: CourtMode = courtModeOverride || activePlay?.courtMode || 'half';

  const activeCounters = useMemo(
    () => getAllCountersForPlay(activePlay, customCountersByPlay),
    [activePlay, customCountersByPlay]
  );

  const activeCounter = useMemo(
    () => (counterId ? activeCounters.find((c) => c.id === counterId) || null : null),
    [activeCounters, counterId]
  );

  const rawSequence: PlaySequence = activeCounter || activePlay;
  const activeSequence = useMemo(
    () => (mirrored ? mirrorSequenceHorizontally(rawSequence) : rawSequence),
    [rawSequence, mirrored]
  );

  const filteredPlays = useMemo<FilteredPlayEntry[]>(
    () =>
      allPlays
        .map((play, idx) => ({ play, idx }))
        .filter(({ play }) => filterGroup === 'all' || play.group === filterGroup),
    [allPlays, filterGroup]
  );

  const filterCounts = useMemo<FilterCounts>(
    () => ({
      all: allPlays.length,
      legendary: allPlays.filter((p) => p.group === 'legendary').length,
      common: allPlays.filter((p) => p.group === 'common').length,
      custom: allPlays.filter((p) => p.group === 'custom').length,
    }),
    [allPlays]
  );

  const selectPlay = useCallback((idx: number) => {
    setPlayIndex(idx);
    setCounterId(null);
    setCourtModeOverride(null);
  }, []);

  const selectCounter = useCallback((id: string | null) => setCounterId(id), []);
  const toggleMirrored = useCallback(() => setMirrored((prev) => !prev), []);

  const updateRosterLabel = useCallback((playerId: PlayerId, label: string) => {
    setRosterLabelsState((prev) => {
      const next: RosterLabels = { ...prev, [playerId]: label.slice(0, 10) };
      saveRosterLabels(next);
      return next;
    });
  }, []);

  const saveCustomPlay = useCallback(
    (playObj: Play) => {
      let targetIndex = allPlays.length;
      setCustomPlays((prev) => {
        const result = upsertCustomPlay(prev, playObj, PLAYBOOK.length);
        targetIndex = result.targetIndex;
        saveCustomPlays(result.nextPlays);
        return result.nextPlays;
      });
      setPlayIndex(targetIndex);
      setCounterId(null);
      setCourtModeOverride(null);
      showToast?.(`Saved play "${playObj.playName}"`);
    },
    [allPlays.length, showToast]
  );

  const deleteCustomPlay = useCallback(
    (targetPlay: Play) => {
      if (!targetPlay?.isCustom) return;
      setCustomPlays((prev) => {
        const next = prev.filter((p) => p.id !== targetPlay.id);
        saveCustomPlays(next);
        return next;
      });
      setPlayIndex(0);
      setCounterId(null);
      setCourtModeOverride(null);
      showToast?.(`Deleted play "${targetPlay.playName}"`);
    },
    [showToast]
  );

  const saveCustomCounter = useCallback(
    (playId: string, counterObj: CounterPlay) => {
      setCustomCountersByPlay((prev) => {
        const next = upsertCustomCounter(prev, playId, counterObj);
        if (!saveCustomCounters(next)) showToast?.('Could not save counter-play to local storage.');
        return next;
      });
      setCounterId(counterObj.id);
      showToast?.(`Saved counter "${counterObj.name}"`);
    },
    [showToast]
  );

  const deleteCustomCounter = useCallback(
    (playId: string, targetCounter: CounterPlay) => {
      if (!targetCounter?.isCustom) return;
      setCustomCountersByPlay((prev) => {
        const next: CustomCountersMap = {
          ...prev,
          [playId]: (prev[playId] || []).filter((c) => c.id !== targetCounter.id),
        };
        saveCustomCounters(next);
        return next;
      });
      setCounterId(null);
      showToast?.(`Deleted "${targetCounter.name}"`);
    },
    [showToast]
  );

  const exportPlaybook = useCallback(() => {
    exportPlaybookJson({ customPlays, customCountersByPlay, rosterLabels });
    showToast?.('Exported playbook JSON');
  }, [customPlays, customCountersByPlay, rosterLabels, showToast]);

  const importPlaybook = useCallback(
    (rawText: string) => {
      try {
        const imported = parseImportedPlaybookJson(rawText);

        if (imported.customPlays.length) {
          setCustomPlays((prev) => {
            const merged = mergeImportedPlays(prev, imported.customPlays);
            saveCustomPlays(merged);
            return merged;
          });
        }

        if (Object.keys(imported.customCountersByPlay).length) {
          setCustomCountersByPlay((prev) => {
            const merged = mergeImportedCounters(prev, imported.customCountersByPlay);
            saveCustomCounters(merged);
            return merged;
          });
        }

        if (imported.rosterLabels) {
          setRosterLabelsState((prev) => {
            const merged: RosterLabels = { ...prev, ...imported.rosterLabels };
            saveRosterLabels(merged);
            return merged;
          });
        }

        showToast?.('Imported playbook data');
      } catch {
        showToast?.('Invalid playbook JSON file');
      }
    },
    [showToast]
  );

  const hydrateFromCloud = useCallback(
    (data: {
      customPlays: Play[];
      customCountersByPlay: CustomCountersMap;
      rosterLabels: RosterLabels;
    }) => {
      setCustomPlays(data.customPlays);
      saveCustomPlays(data.customPlays);
      setCustomCountersByPlay(data.customCountersByPlay);
      saveCustomCounters(data.customCountersByPlay);
      setRosterLabelsState(data.rosterLabels);
      saveRosterLabels(data.rosterLabels);
      setPlayIndex(0);
      setCounterId(null);
    },
    []
  );

  return {
    allPlays,
    customPlays,
    playIndex: safePlayIndex,
    counterId,
    filterGroup,
    setFilterGroup,
    mirrored,
    toggleMirrored,
    activeCourtMode,
    setCourtModeOverride,
    rosterLabels,
    updateRosterLabel,
    customCountersByPlay,
    activePlay,
    activeCounters,
    activeCounter,
    activeSequence,
    filteredPlays,
    filterCounts,
    selectPlay,
    selectCounter,
    saveCustomPlay,
    deleteCustomPlay,
    saveCustomCounter,
    deleteCustomCounter,
    exportPlaybook,
    importPlaybook,
    hydrateFromCloud,
  };
}
