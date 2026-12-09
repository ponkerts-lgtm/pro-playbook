import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { createDatabase } from '../src/db/createDatabase.js';
import { rollbackLastMigration, runMigrations } from '../src/db/migrator.js';
import { loadConfig } from '../src/lib/config.js';
import { CookieJarClient, TEST_STEP } from './testHelpers.js';

test('Pro Coaches Playbook backend: migrations, auth, RBAC, IDOR, validation, idempotency', async () => {
  const config = loadConfig({
    NODE_ENV: 'test',
    DATABASE_URL: ':memory:',
    CORS_ORIGIN: 'http://localhost:5173',
    SESSION_IDLE_TIMEOUT_MINUTES: '30',
  });
  const db = createDatabase(config);
  const applied = await runMigrations(db);
  assert.deepEqual(applied, ['001_initial_schema', '002_session_timeouts', '003_password_resets']);

  const reapplied = await runMigrations(db);
  assert.deepEqual(reapplied, []);

  const app = createApp(db, config);
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const anon = new CookieJarClient(baseUrl);
    const coachA = new CookieJarClient(baseUrl);
    const playerB = new CookieJarClient(baseUrl);

    // 1. Health & readiness
    const health = await anon.request<{ status: string }>('GET', '/health');
    assert.equal(health.status, 200);
    assert.equal(health.data.status, 'ok');

    const ready = await anon.request<{ status: string; dialect: string }>('GET', '/ready');
    assert.equal(ready.status, 200);
    assert.equal(ready.data.status, 'ready');
    assert.equal(ready.data.dialect, 'sqlite');

    // 2. Unauthenticated access (401)
    const unauthMe = await anon.request('GET', '/api/v1/auth/me');
    assert.equal(unauthMe.status, 401);

    // 3. Invalid payload (422) without leaking stack/SQL
    const badReg = await anon.request<{ error: { code: string; message: string } }>(
      'POST',
      '/api/v1/auth/register',
      { email: 'not-an-email', password: 'short', displayName: '' }
    );
    assert.equal(badReg.status, 422);
    assert.equal(badReg.data.error.code, 'VALIDATION_ERROR');
    assert.equal(JSON.stringify(badReg.data).includes('SQLITE'), false);

    // 4. Register Coach A with default session (rememberMe: false -> session cookie)
    const regA = await coachA.request<{
      user: { id: string; email: string; password_hash?: string };
      activeOrganizationId: string;
      session: { rememberMe: boolean; idleTimeoutMinutes: number };
    }>('POST', '/api/v1/auth/register', {
      email: 'coach.a@example.com',
      password: 'strong-password-123',
      displayName: 'Coach Alpha',
      teamName: 'Alpha Varsity',
      rememberMe: false,
    });
    assert.equal(regA.status, 201);
    assert.equal(regA.data.user.password_hash, undefined);
    assert.equal(regA.data.session.rememberMe, false);
    assert.equal(coachA.lastSetCookieHeader.includes('Expires='), false);
    const orgAId = regA.data.activeOrganizationId;
    assert.ok(orgAId);

    // Register User B (separate tenant)
    const regB = await playerB.request<{ user: { id: string }; activeOrganizationId: string }>(
      'POST',
      '/api/v1/auth/register',
      {
        email: 'player.b@example.com',
        password: 'strong-password-456',
        displayName: 'Player Beta',
        teamName: 'Beta Club',
      }
    );
    assert.equal(regB.status, 201);

    // 5. Cross-tenant IDOR protection (403)
    const idorRead = await playerB.request('GET', `/api/v1/orgs/${orgAId}/studio`);
    assert.equal(idorRead.status, 403);

    const idorWrite = await playerB.request('PUT', `/api/v1/orgs/${orgAId}/settings`, {
      courtTheme: 'hardwood',
      courtAppearance: {
        presetId: 'maple',
        colors: { floor: '#c99b63', paint: '#1f2937', line: '#f8fafc', apron: '#14171c' },
        logo: {
          mode: 'monogram',
          text: 'ALP',
          emblem: 'basketball',
          imageDataUrl: null,
          imageShape: 'auto',
          imageAspectRatio: 1,
          color: '#1f2937',
          opacity: 0.3,
          scale: 1,
        },
      },
      rosterLabels: { 1: 'PG', 2: 'SG', 3: 'SF', 4: 'PF', 5: 'C' },
    });
    assert.equal(idorWrite.status, 403);

    // 6. RBAC: Coach A invites User B as read-only 'player'
    const inviteRes = await coachA.request('POST', `/api/v1/orgs/${orgAId}/members`, {
      email: 'player.b@example.com',
      role: 'player',
    });
    assert.equal(inviteRes.status, 201);

    const memberRead = await playerB.request('GET', `/api/v1/orgs/${orgAId}/studio`);
    assert.equal(memberRead.status, 200);

    const memberWritePlay = await playerB.request('POST', `/api/v1/orgs/${orgAId}/plays`, {
      playName: 'Unauthorized Play',
      steps: [TEST_STEP],
    });
    assert.equal(memberWritePlay.status, 403);

    // 7. Coach A updates court colors, center logo, and UI theme preferences
    const prefsRes = await coachA.request<{ user: { uiThemePreference: string; uiAccent: string } }>(
      'PATCH',
      '/api/v1/auth/preferences',
      { uiThemePreference: 'dark', uiAccent: 'navy' }
    );
    assert.equal(prefsRes.status, 200);
    assert.equal(prefsRes.data.user.uiThemePreference, 'dark');
    assert.equal(prefsRes.data.user.uiAccent, 'navy');

    const settingsRes = await coachA.request<{ settings: { courtTheme: string; version: number } }>(
      'PUT',
      `/api/v1/orgs/${orgAId}/settings`,
      {
        courtTheme: 'hardwood',
        courtAppearance: {
          presetId: 'navy-cup',
          colors: { floor: '#1c3557', paint: '#d97706', line: '#f8fafc', apron: '#0f1d32' },
          logo: {
            mode: 'monogram',
            text: 'ALPH',
            emblem: 'shield',
            imageDataUrl: null,
            imageShape: 'auto',
            imageAspectRatio: 1,
            color: '#f8fafc',
            opacity: 0.32,
            scale: 1.1,
          },
        },
        rosterLabels: { 1: 'Jae', 2: 'Max', 3: 'Eli', 4: 'Sam', 5: 'Dre' },
      }
    );
    assert.equal(settingsRes.status, 200);
    assert.equal(settingsRes.data.settings.courtTheme, 'hardwood');
    assert.equal(settingsRes.data.settings.version, 2);

    // 8. Idempotency / Duplicate retry test on POST /plays
    const playPayload = {
      clientKey: 'custom-horns-flare-1',
      playName: 'Horns Flare',
      subtitle: 'Quick wing three',
      coach: 'Coach Alpha',
      team: 'Alpha Varsity',
      category: 'ATO',
      courtMode: 'half',
      whyItWorks: 'Punishes help from the weakside corner.',
      steps: [TEST_STEP],
    };

    const p1 = await coachA.request<{ play: { id: string } }>(
      'POST',
      `/api/v1/orgs/${orgAId}/plays`,
      playPayload,
      { 'Idempotency-Key': 'custom-horns-flare-1' }
    );
    assert.equal(p1.status, 201);

    const p2 = await coachA.request<{ play: { id: string } }>(
      'POST',
      `/api/v1/orgs/${orgAId}/plays`,
      playPayload,
      { 'Idempotency-Key': 'custom-horns-flare-1' }
    );
    assert.equal(p2.status, 201);
    assert.equal(p2.data.play.id, p1.data.play.id);

    const listRes = await coachA.request<{ items: Array<{ id: string }> }>(
      'GET',
      `/api/v1/orgs/${orgAId}/plays?limit=10`
    );
    assert.equal(listRes.status, 200);
    assert.equal(listRes.data.items.length, 1);

    // 9. Counter play CRUD + Bulk import
    const counterRes = await coachA.request<{ counter: { id: string } }>(
      'POST',
      `/api/v1/orgs/${orgAId}/counters`,
      {
        playRefId: p1.data.play.id,
        name: 'Slip to Rim',
        perspective: 'offense',
        trigger: 'Defender switches early',
        steps: [TEST_STEP],
      }
    );
    assert.equal(counterRes.status, 201);

    const importRes = await coachA.request<{ importedPlays: number; importedCounters: number }>(
      'POST',
      `/api/v1/orgs/${orgAId}/import`,
      {
        customPlays: [playPayload],
        customCountersByPlay: {
          'triangle-post': [
            { id: 'cnt-1', name: 'Backdoor Cut', perspective: 'offense', steps: [TEST_STEP] },
          ],
        },
      }
    );
    assert.equal(importRes.status, 201);
    assert.equal(importRes.data.importedPlays, 1);
    assert.equal(importRes.data.importedCounters, 1);

    // 10. Keep-alive & Idle Timeout vs Remember Me
    const keepAliveRes = await coachA.request<{ session: { lastActiveAt: string } }>(
      'POST',
      '/api/v1/auth/keep-alive'
    );
    assert.equal(keepAliveRes.status, 200);
    assert.ok(keepAliveRes.data.session.lastActiveAt);

    // Backdate Coach A's standard session activity by 45 minutes (> 30m idle timeout)
    const staleIso = new Date(Date.now() - 45 * 60_000).toISOString();
    await db.execute('UPDATE sessions SET last_active_at = $1 WHERE user_id = $2', [
      staleIso,
      regA.data.user.id,
    ]);
    const expiredRes = await coachA.request<{ error: { code: string } }>('GET', '/api/v1/auth/me');
    assert.equal(expiredRes.status, 401);
    assert.equal(expiredRes.data.error.code, 'SESSION_EXPIRED');

    // Login again with rememberMe: true -> persistent cookie + immune to short idle timeout
    const rememberedClient = new CookieJarClient(baseUrl);
    const loginRem = await rememberedClient.request<{ session: { rememberMe: boolean } }>(
      'POST',
      '/api/v1/auth/login',
      { email: 'coach.a@example.com', password: 'strong-password-123', rememberMe: true }
    );
    assert.equal(loginRem.status, 200);
    assert.equal(loginRem.data.session.rememberMe, true);
    assert.equal(rememberedClient.lastSetCookieHeader.includes('Expires='), true);

    await db.execute('UPDATE sessions SET last_active_at = $1 WHERE user_id = $2', [
      staleIso,
      regA.data.user.id,
    ]);
    const stillValidRes = await rememberedClient.request('GET', '/api/v1/auth/me');
    assert.equal(stillValidRes.status, 200);

    // 11. Logout invalidates session (401 afterwards)
    const logoutRes = await rememberedClient.request('POST', '/api/v1/auth/logout');
    assert.equal(logoutRes.status, 204);

    const afterLogout = await rememberedClient.request('GET', '/api/v1/auth/me');
    assert.equal(afterLogout.status, 401);

    // 12. Reversible migration rollbacks (003 -> 002 -> 001)
    assert.equal(await rollbackLastMigration(db), '003_password_resets');
    assert.equal(await rollbackLastMigration(db), '002_session_timeouts');
    assert.equal(await rollbackLastMigration(db), '001_initial_schema');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await db.close();
  }
});
