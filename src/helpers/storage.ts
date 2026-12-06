import type {
  CourtAppearance,
  CustomCountersMap,
  Play,
  PlaybookBackupPayload,
  RosterLabels,
} from '../types/playbook';
import {
  CUSTOM_COUNTERS_STORAGE_KEY,
  CUSTOM_PLAYS_STORAGE_KEY,
  DEFAULT_ROSTER_LABELS,
  ROSTER_LABELS_STORAGE_KEY,
} from '../constants/court';
import {
  COURT_APPEARANCE_STORAGE_KEY,
  DEFAULT_COURT_APPEARANCE,
} from '../constants/courtAppearance';

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSave(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadCustomCounters(): CustomCountersMap {
  const parsed = safeLoad<unknown>(CUSTOM_COUNTERS_STORAGE_KEY, {});
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
  return parsed as CustomCountersMap;
}

export function saveCustomCounters(countersMap: CustomCountersMap): boolean {
  return safeSave(CUSTOM_COUNTERS_STORAGE_KEY, countersMap);
}

export function loadCustomPlays(): Play[] {
  const parsed = safeLoad<unknown>(CUSTOM_PLAYS_STORAGE_KEY, []);
  return Array.isArray(parsed) ? (parsed as Play[]) : [];
}

export function saveCustomPlays(plays: Play[]): boolean {
  return safeSave(CUSTOM_PLAYS_STORAGE_KEY, plays);
}

export function loadRosterLabels(): RosterLabels {
  const parsed = safeLoad<unknown>(ROSTER_LABELS_STORAGE_KEY, DEFAULT_ROSTER_LABELS);
  const validObj = parsed && typeof parsed === 'object' ? (parsed as Partial<RosterLabels>) : {};
  return { ...DEFAULT_ROSTER_LABELS, ...validObj };
}

export function saveRosterLabels(labels: RosterLabels): boolean {
  return safeSave(ROSTER_LABELS_STORAGE_KEY, labels);
}

export function loadCourtAppearance(): CourtAppearance {
  const parsed = safeLoad<unknown>(COURT_APPEARANCE_STORAGE_KEY, null);
  if (!parsed || typeof parsed !== 'object') return DEFAULT_COURT_APPEARANCE;

  const raw = parsed as Partial<CourtAppearance>;
  return {
    presetId: typeof raw.presetId === 'string' ? raw.presetId : DEFAULT_COURT_APPEARANCE.presetId,
    colors: { ...DEFAULT_COURT_APPEARANCE.colors, ...(raw.colors || {}) },
    logo: { ...DEFAULT_COURT_APPEARANCE.logo, ...(raw.logo || {}) },
  };
}

export function saveCourtAppearance(appearance: CourtAppearance): boolean {
  return safeSave(COURT_APPEARANCE_STORAGE_KEY, appearance);
}

export function exportPlaybookJson(data: {
  customPlays: Play[];
  customCountersByPlay: CustomCountersMap;
  rosterLabels: RosterLabels;
}): void {
  const payload: PlaybookBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    ...data,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pro-coaches-playbook-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedPlaybookJson(rawText: string): PlaybookBackupPayload {
  const data = JSON.parse(rawText) as Record<string, unknown>;
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid playbook JSON file.');
  }
  return {
    customPlays: Array.isArray(data.customPlays) ? (data.customPlays as Play[]) : [],
    customCountersByPlay:
      data.customCountersByPlay && typeof data.customCountersByPlay === 'object'
        ? (data.customCountersByPlay as CustomCountersMap)
        : {},
    rosterLabels:
      data.rosterLabels && typeof data.rosterLabels === 'object'
        ? (data.rosterLabels as Partial<RosterLabels>)
        : null,
  };
}
