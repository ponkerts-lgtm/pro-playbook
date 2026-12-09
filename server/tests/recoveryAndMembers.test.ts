import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { createDatabase } from '../src/db/createDatabase.js';
import { runMigrations } from '../src/db/migrator.js';
import { loadConfig } from '../src/lib/config.js';
import { CookieJarClient } from './testHelpers.js';

test('Password recovery, password change, and member removal security flows', async () => {
  const config = loadConfig({
    NODE_ENV: 'test',
    DATABASE_URL: ':memory:',
    CORS_ORIGIN: 'http://localhost:5173',
  });
  const db = createDatabase(config);
  await runMigrations(db);

  const app = createApp(db, config);
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const anon = new CookieJarClient(baseUrl);
    const owner = new CookieJarClient(baseUrl);
    const ownerDevice2 = new CookieJarClient(baseUrl);
    const member = new CookieJarClient(baseUrl);

    // Register owner & member
    const regOwner = await owner.request<{
      user: { id: string };
      activeOrganizationId: string;
    }>('POST', '/api/v1/auth/register', {
      email: 'owner@club.org',
      password: 'initial-password-1',
      displayName: 'Head Coach',
      teamName: 'Club Varsity',
    });
    assert.equal(regOwner.status, 201);
    const orgId = regOwner.data.activeOrganizationId;

    const regMember = await member.request<{ user: { id: string } }>('POST', '/api/v1/auth/register', {
      email: 'player@club.org',
      password: 'player-password-1',
      displayName: 'Point Guard',
    });
    assert.equal(regMember.status, 201);

    // 1. Forgot password validation (422) & non-leaking unknown email (200 without code)
    const badForgot = await anon.request<{ error: { code: string; details: unknown[] } }>(
      'POST',
      '/api/v1/auth/forgot-password',
      { email: 'bad-email' }
    );
    assert.equal(badForgot.status, 422);
    assert.equal(badForgot.data.error.code, 'VALIDATION_ERROR');
    assert.ok(Array.isArray(badForgot.data.error.details));

    const unknownForgot = await anon.request<{ devResetCode?: string }>(
      'POST',
      '/api/v1/auth/forgot-password',
      { email: 'nobody@club.org' }
    );
    assert.equal(unknownForgot.status, 200);
    assert.equal(unknownForgot.data.devResetCode, undefined);

    // 2. Valid forgot-password generates code; reset-password revokes old sessions & is single-use
    const forgotRes = await anon.request<{ devResetCode?: string }>(
      'POST',
      '/api/v1/auth/forgot-password',
      { email: 'owner@club.org' }
    );
    assert.equal(forgotRes.status, 200);
    assert.ok(forgotRes.data.devResetCode);

    const invalidCodeReset = await anon.request('POST', '/api/v1/auth/reset-password', {
      token: 'WRONG-CODE9',
      newPassword: 'reset-password-2',
    });
    assert.equal(invalidCodeReset.status, 400);

    // Verify hyphen/case-insensitive token normalization works
    const compactLower = forgotRes.data.devResetCode.replace('-', '').toLowerCase();
    const resetOk = await anon.request('POST', '/api/v1/auth/reset-password', {
      token: compactLower,
      newPassword: 'reset-password-2',
    });
    assert.equal(resetOk.status, 200);

    // Prior active session must be revoked (401)
    const oldSessionMe = await owner.request('GET', '/api/v1/auth/me');
    assert.equal(oldSessionMe.status, 401);

    // Token replay must fail (400)
    const replayReset = await anon.request('POST', '/api/v1/auth/reset-password', {
      token: forgotRes.data.devResetCode,
      newPassword: 'reset-password-3',
    });
    assert.equal(replayReset.status, 400);

    // Old password rejected, new password accepted on two devices
    const oldPwdLogin = await owner.request('POST', '/api/v1/auth/login', {
      email: 'owner@club.org',
      password: 'initial-password-1',
    });
    assert.equal(oldPwdLogin.status, 401);

    const newPwdLogin1 = await owner.request('POST', '/api/v1/auth/login', {
      email: 'owner@club.org',
      password: 'reset-password-2',
    });
    assert.equal(newPwdLogin1.status, 200);

    const newPwdLogin2 = await ownerDevice2.request('POST', '/api/v1/auth/login', {
      email: 'owner@club.org',
      password: 'reset-password-2',
    });
    assert.equal(newPwdLogin2.status, 200);

    // 3. Change password: 401 unauth, 422 same pwd, 401 wrong pwd, 200 revokes other device only
    const unauthChange = await anon.request('POST', '/api/v1/auth/change-password', {
      currentPassword: 'reset-password-2',
      newPassword: 'changed-password-3',
    });
    assert.equal(unauthChange.status, 401);

    const sameChange = await owner.request('POST', '/api/v1/auth/change-password', {
      currentPassword: 'reset-password-2',
      newPassword: 'reset-password-2',
    });
    assert.equal(sameChange.status, 422);

    const wrongChange = await owner.request('POST', '/api/v1/auth/change-password', {
      currentPassword: 'wrong-current-pwd',
      newPassword: 'changed-password-3',
    });
    assert.equal(wrongChange.status, 401);

    const okChange = await owner.request('POST', '/api/v1/auth/change-password', {
      currentPassword: 'reset-password-2',
      newPassword: 'changed-password-3',
    });
    assert.equal(okChange.status, 200);

    assert.equal((await owner.request('GET', '/api/v1/auth/me')).status, 200);
    assert.equal((await ownerDevice2.request('GET', '/api/v1/auth/me')).status, 401);

    // 4. Member removal: player forbidden (403), cannot remove last owner (400), owner removes player (200)
    const addRes = await owner.request('POST', `/api/v1/orgs/${orgId}/members`, {
      email: 'player@club.org',
      role: 'player',
    });
    assert.equal(addRes.status, 201);

    const playerRemoveAttempt = await member.request(
      'DELETE',
      `/api/v1/orgs/${orgId}/members/${regOwner.data.user.id}`
    );
    assert.equal(playerRemoveAttempt.status, 403);

    const lastOwnerRemove = await owner.request(
      'DELETE',
      `/api/v1/orgs/${orgId}/members/${regOwner.data.user.id}`
    );
    assert.equal(lastOwnerRemove.status, 400);

    const removePlayerRes = await owner.request<{ members: Array<{ user_id: string }> }>(
      'DELETE',
      `/api/v1/orgs/${orgId}/members/${regMember.data.user.id}`
    );
    assert.equal(removePlayerRes.status, 200);
    assert.equal(removePlayerRes.data.members.length, 1);

    // Removed player loses access immediately (403)
    const removedAccess = await member.request('GET', `/api/v1/orgs/${orgId}/studio`);
    assert.equal(removedAccess.status, 403);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await db.close();
  }
});
