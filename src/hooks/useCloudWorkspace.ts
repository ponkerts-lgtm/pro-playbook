import { useCallback, useEffect, useState } from 'react';
import type { CloudWorkspaceController } from './cloudWorkspace.types';
import { useCloudEntitySync } from './useCloudEntitySync';
import {
  ApiClientError,
  apiClient,
  normalizeStudioBootstrap,
  type CloudMember,
  type CloudOrganization,
  type CloudSessionMeta,
  type CloudStudioBootstrap,
  type CloudUser,
  type OrgRole,
} from '../services/apiClient';
import { DEFAULT_COURT_APPEARANCE } from '../constants/courtAppearance';
import { DEFAULT_ROSTER_LABELS } from '../constants/court';

export type { CloudWorkspaceController };

export function useCloudWorkspace(params: {
  onHydrateStudio: (studio: CloudStudioBootstrap, user: CloudUser) => void;
  showToast: (msg: string) => void;
}): CloudWorkspaceController {
  const { onHydrateStudio, showToast } = params;
  const [user, setUser] = useState<CloudUser | null>(null);
  const [session, setSession] = useState<CloudSessionMeta | null>(null);
  const [organizations, setOrganizations] = useState<CloudOrganization[]>([]);
  const [activeOrgId, setActiveOrgId] = useState<string | null>(null);
  const [members, setMembers] = useState<CloudMember[]>([]);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [serverUnreachable, setServerUnreachable] = useState(false);

  const activeOrg = organizations.find((o) => o.id === activeOrgId) || organizations[0] || null;
  const canEditTeam = Boolean(activeOrg && activeOrg.role !== 'player');

  const loadStudioForOrg = useCallback(
    async (orgId: string, currentUser: CloudUser) => {
      const studio = await apiClient.getStudio(orgId);
      onHydrateStudio(
        normalizeStudioBootstrap(studio, DEFAULT_COURT_APPEARANCE, DEFAULT_ROSTER_LABELS),
        currentUser
      );
    },
    [onHydrateStudio]
  );

  const clearAuthState = useCallback((notice: string | null) => {
    setUser(null);
    setSession(null);
    setOrganizations([]);
    setActiveOrgId(null);
    setMembers([]);
    setAuthNotice(notice);
  }, []);

  const expireSession = useCallback(
    (reason: string) => {
      clearAuthState(reason);
      void apiClient.logout().catch(() => {});
    },
    [clearAuthState]
  );

  const applyAuthSuccess = useCallback(
    async (res: {
      user: CloudUser;
      session: CloudSessionMeta;
      organizations: CloudOrganization[];
      activeOrganizationId: string | null;
    }) => {
      setServerUnreachable(false);
      setAuthNotice(null);
      setUser(res.user);
      setSession(res.session);
      setOrganizations(res.organizations);
      setActiveOrgId(res.activeOrganizationId);
      if (res.activeOrganizationId) {
        await loadStudioForOrg(res.activeOrganizationId, res.user);
      }
    },
    [loadStudioForOrg]
  );

  const checkSession = useCallback(async () => {
    setInitializing(true);
    try {
      const me = await apiClient.getMe();
      await applyAuthSuccess(me);
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 401) {
        setServerUnreachable(false);
        clearAuthState(
          err.code === 'SESSION_EXPIRED'
            ? 'Your session timed out due to inactivity. Please sign in again.'
            : null
        );
      } else {
        setServerUnreachable(true);
      }
    } finally {
      setInitializing(false);
    }
  }, [applyAuthSuccess, clearAuthState]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const signIn = useCallback(
    async (email: string, password: string, rememberMe = false) => {
      setLoading(true);
      try {
        const res = await apiClient.login({ email, password, rememberMe });
        await applyAuthSuccess(res);
        showToast(`Signed in as ${res.user.displayName}`);
      } finally {
        setLoading(false);
      }
    },
    [applyAuthSuccess, showToast]
  );

  const register = useCallback(
    async (body: {
      email: string;
      password: string;
      displayName: string;
      teamName?: string;
      rememberMe?: boolean;
    }) => {
      setLoading(true);
      try {
        const res = await apiClient.register(body);
        await applyAuthSuccess(res);
        showToast(`Workspace ready for ${res.user.displayName}`);
      } finally {
        setLoading(false);
      }
    },
    [applyAuthSuccess, showToast]
  );

  const signOut = useCallback(async () => {
    setLoading(true);
    try {
      await apiClient.logout();
    } catch {
      // Ignore logout transport errors
    } finally {
      clearAuthState(null);
      setLoading(false);
      showToast('Signed out');
    }
  }, [clearAuthState, showToast]);

  const keepSessionAlive = useCallback(async () => {
    try {
      const res = await apiClient.keepAlive();
      setSession(res.session);
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 401) {
        expireSession('Your session has expired. Please sign in again.');
      }
    }
  }, [expireSession]);

  const createTeam = useCallback(
    async (name: string) => {
      if (!user) return;
      setLoading(true);
      try {
        const { organization } = await apiClient.createOrg(name);
        setOrganizations((prev) => [...prev, organization]);
        setActiveOrgId(organization.id);
        await loadStudioForOrg(organization.id, user);
        showToast(`Created team "${organization.name}"`);
      } finally {
        setLoading(false);
      }
    },
    [loadStudioForOrg, showToast, user]
  );

  const switchTeam = useCallback(
    async (orgId: string) => {
      if (!user) return;
      setLoading(true);
      try {
        await apiClient.switchOrg(orgId);
        setActiveOrgId(orgId);
        await loadStudioForOrg(orgId, user);
        const target = organizations.find((o) => o.id === orgId);
        if (target) showToast(`Switched to ${target.name}`);
      } finally {
        setLoading(false);
      }
    },
    [loadStudioForOrg, organizations, showToast, user]
  );

  const loadMembers = useCallback(async () => {
    if (!user || !activeOrg) return;
    const res = await apiClient.listMembers(activeOrg.id);
    setMembers(res.members);
  }, [activeOrg, user]);

  const inviteMember = useCallback(
    async (email: string, role: OrgRole) => {
      if (!user || !activeOrg) return;
      const res = await apiClient.upsertMember(activeOrg.id, { email, role });
      setMembers(res.members);
      showToast(`Updated ${email} as ${role}`);
    },
    [activeOrg, showToast, user]
  );

  const removeMember = useCallback(
    async (userId: string) => {
      if (!user || !activeOrg) return;
      const res = await apiClient.removeMember(activeOrg.id, userId);
      setMembers(res.members);
      showToast('Removed member from team');
    },
    [activeOrg, showToast, user]
  );

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      const res = await apiClient.changePassword({ currentPassword, newPassword });
      showToast('Password updated');
      return res.message;
    },
    [showToast]
  );

  const entitySync = useCloudEntitySync({
    user,
    activeOrg,
    expireSession,
    loadStudioForOrg,
    setLoading,
    showToast,
  });

  return {
    user,
    session,
    organizations,
    activeOrg,
    members,
    initializing,
    loading,
    authNotice,
    serverUnreachable,
    canEditTeam,
    retryConnection: checkSession,
    signIn,
    register,
    signOut,
    expireSession,
    keepSessionAlive,
    createTeam,
    switchTeam,
    loadMembers,
    inviteMember,
    removeMember,
    changePassword,
    ...entitySync,
  };
}
