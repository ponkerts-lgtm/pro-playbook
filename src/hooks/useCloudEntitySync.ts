import { useCallback } from 'react';
import type {
  CounterPlay,
  CourtAppearance,
  CourtTheme,
  Play,
  RosterLabels,
} from '../types/playbook';
import type { UiAccent, UiThemePreference } from './useUiTheme';
import {
  ApiClientError,
  apiClient,
  type CloudOrganization,
  type CloudUser,
} from '../services/apiClient';

export function useCloudEntitySync(params: {
  user: CloudUser | null;
  activeOrg: CloudOrganization | null;
  expireSession: (reason: string) => void;
  loadStudioForOrg: (orgId: string, currentUser: CloudUser) => Promise<void>;
  setLoading: (loading: boolean) => void;
  showToast: (msg: string) => void;
}) {
  const { user, activeOrg, expireSession, loadStudioForOrg, setLoading, showToast } = params;

  const handleSyncError = useCallback(
    (err: unknown, fallbackMsg?: string) => {
      if (err instanceof ApiClientError && err.status === 401) {
        expireSession('Your session has expired. Please sign in again.');
        return;
      }
      if (fallbackMsg) showToast(fallbackMsg);
    },
    [expireSession, showToast]
  );

  const syncSettings = useCallback(
    (body: {
      courtTheme: CourtTheme;
      courtAppearance: CourtAppearance;
      rosterLabels: RosterLabels;
    }) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      void apiClient
        .updateSettings(activeOrg.id, body)
        .catch((err) => handleSyncError(err, 'Could not sync court settings to cloud'));
    },
    [activeOrg, handleSyncError, user]
  );

  const syncPlay = useCallback(
    (play: Play) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      void apiClient
        .upsertPlay(activeOrg.id, play)
        .catch((err) => handleSyncError(err, 'Could not sync play to cloud'));
    },
    [activeOrg, handleSyncError, user]
  );

  const deleteCloudPlay = useCallback(
    (playId: string) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      void apiClient.deletePlay(activeOrg.id, playId).catch((err) => handleSyncError(err));
    },
    [activeOrg, handleSyncError, user]
  );

  const syncCounter = useCallback(
    (playRefId: string, counter: CounterPlay) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      void apiClient
        .upsertCounter(activeOrg.id, playRefId, counter)
        .catch((err) => handleSyncError(err, 'Could not sync counter play to cloud'));
    },
    [activeOrg, handleSyncError, user]
  );

  const deleteCloudCounter = useCallback(
    (counterId: string) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      void apiClient.deleteCounter(activeOrg.id, counterId).catch((err) => handleSyncError(err));
    },
    [activeOrg, handleSyncError, user]
  );

  const syncThemePreferences = useCallback(
    (prefs: { uiThemePreference?: UiThemePreference; uiAccent?: UiAccent }) => {
      if (!user) return;
      void apiClient.updatePreferences(prefs).catch((err) => handleSyncError(err));
    },
    [handleSyncError, user]
  );

  const importLocalToCloud = useCallback(
    async (data: {
      customPlays: Play[];
      customCountersByPlay: Record<string, CounterPlay[]>;
      rosterLabels: RosterLabels;
    }) => {
      if (!user || !activeOrg || activeOrg.role === 'player') return;
      setLoading(true);
      try {
        const res = await apiClient.bulkImport(activeOrg.id, data);
        await loadStudioForOrg(activeOrg.id, user);
        showToast(`Synced ${res.importedPlays} plays & ${res.importedCounters} counters`);
      } finally {
        setLoading(false);
      }
    },
    [activeOrg, loadStudioForOrg, setLoading, showToast, user]
  );

  return {
    syncSettings,
    syncPlay,
    deleteCloudPlay,
    syncCounter,
    deleteCloudCounter,
    syncThemePreferences,
    importLocalToCloud,
  };
}
