/**
 * Creates two real accounts against the LOCAL throwaway backend and returns
 * their session cookies.
 *
 * Sign-up alone is not enough to reach /api/games: the ToS gate covers it, and
 * the profile row is created lazily by GET /api/user/me. Both are done here so
 * the browser contexts start from a state a real signed-in learner would be in.
 */
const API = process.env.E2E_API ?? 'http://localhost:4000';
// better-auth rejects requests with no Origin (CSRF). Use a trusted one.
const ORIGIN = process.env.E2E_ORIGIN ?? 'http://localhost:3000';

export async function signUp(name, email, password = 'test-password-1234') {
  const res = await fetch(`${API}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN },
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) throw new Error(`sign-up ${email} failed: ${res.status} ${await res.text()}`);

  // better-auth may split the token across chunked cookies; keep them all.
  const raw = res.headers.getSetCookie?.() ?? [res.headers.get('set-cookie')].filter(Boolean);
  const cookie = raw.map((c) => c.split(';')[0]).join('; ');
  if (!cookie) throw new Error(`no session cookie returned for ${email}`);
  const body = await res.json();
  return { cookie, userId: body?.user?.id ?? null, name, email };
}

export async function api(account, path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json', Origin: ORIGIN,
      Cookie: account.cookie, ...(init.headers ?? {}),
    },
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* non-JSON */ }
  return { status: res.status, body: json, text };
}

/** Sign up, materialise the profile, accept the ToS — the state /api/games needs. */
export async function makeAccount(name, email) {
  const acct = await signUp(name, email);
  const me = await api(acct, '/api/user/me');
  if (me.status !== 200) throw new Error(`/api/user/me for ${email}: ${me.status} ${me.text}`);
  acct.profileId = me.body?.id ?? me.body?.uid ?? null;

  const tos = await api(acct, '/api/user/accept-tos', {
    method: 'POST',
    body: JSON.stringify({ version: process.env.E2E_TOS_VERSION ?? '2026-06-03' }),
  });
  if (tos.status >= 400) throw new Error(`accept-tos for ${email}: ${tos.status} ${tos.text}`);

  // Onboarding is a six-step gate in front of the whole app; a scripted account
  // sits on "Choose your username" forever without this.
  const onb = await api(acct, '/api/user/me', {
    method: 'PATCH',
    body: JSON.stringify({ onboardingCompleted: true, level: 'B1', dailyGoal: 10 }),
  });
  if (onb.status >= 400) throw new Error(`onboarding for ${email}: ${onb.status} ${onb.text}`);
  return acct;
}

const invokedDirectly = process.argv[1] && import.meta.url.endsWith(
  process.argv[1].replace(/\\/g, '/').split('/').pop(),
);
if (invokedDirectly) {
  const stamp = Date.now();
  const a = await makeAccount('Anna Test', `e2e-a-${stamp}@example.test`);
  const b = await makeAccount('Ben Test', `e2e-b-${stamp}@example.test`);
  console.log(JSON.stringify({ a, b }, null, 2));
}
