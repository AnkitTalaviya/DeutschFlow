import { Router } from 'express';

const router = Router();

// Public account-deletion page — served as HTML, no auth middleware
router.get('/', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(PAGE_HTML);
});

export default router;

// ─────────────────────────────────────────────────────────────────────────────
// Self-contained HTML — uses the same Google OAuth that the mobile app uses.
// Flow: "Sign in with Google" → better-auth callback sets session cookie
//       → page reloads, detects session → shows delete confirmation button.
// ─────────────────────────────────────────────────────────────────────────────

const PAGE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Delete Account — DeutschFlow</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
    }

    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 40px 36px;
      width: 100%;
      max-width: 420px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 28px;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }

    .logo-name { font-size: 20px; font-weight: 700; color: #f8fafc; }

    h1 { font-size: 22px; font-weight: 700; color: #f8fafc; margin-bottom: 8px; }

    .subtitle {
      font-size: 14px;
      color: #94a3b8;
      margin-bottom: 24px;
      line-height: 1.55;
    }

    .data-box {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 24px;
    }

    .data-box p {
      font-size: 11px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 10px;
    }

    .data-box ul { list-style: none; display: flex; flex-direction: column; gap: 6px; }

    .data-box li {
      font-size: 13px;
      color: #cbd5e1;
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .data-box li::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ef4444;
      flex-shrink: 0;
    }

    .btn {
      width: 100%;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 600;
      padding: 13px 16px;
      cursor: pointer;
      transition: opacity 0.15s, transform 0.1s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    .btn:active { transform: scale(0.98); }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

    .btn-google {
      background: #fff;
      color: #1e293b;
    }

    .btn-google:hover:not(:disabled) { background: #f1f5f9; }

    .btn-danger {
      background: #ef4444;
      color: #fff;
      margin-top: 4px;
    }

    .btn-danger:hover:not(:disabled) { background: #dc2626; }

    .btn-ghost {
      background: transparent;
      color: #64748b;
      border: 1px solid #334155;
      font-size: 14px;
    }

    .btn-ghost:hover { color: #94a3b8; border-color: #475569; }

    .user-pill {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .user-pill img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      object-fit: cover;
      background: #334155;
    }

    .user-info { flex: 1; min-width: 0; }
    .user-name { font-size: 14px; font-weight: 600; color: #f1f5f9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-email { font-size: 12px; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .warn-box {
      background: #431407;
      border: 1px solid #7c2d12;
      border-radius: 8px;
      padding: 12px 14px;
      font-size: 13px;
      color: #fdba74;
      margin-bottom: 20px;
      line-height: 1.5;
    }

    .message {
      border-radius: 8px;
      padding: 11px 14px;
      font-size: 13px;
      margin-bottom: 14px;
      display: none;
      line-height: 1.4;
    }

    .message.error   { background: #450a0a; border: 1px solid #7f1d1d; color: #fca5a5; display: block; }
    .message.success { background: #052e16; border: 1px solid #14532d; color: #86efac; display: block; }

    .step { display: none; }
    .step.active { display: block; }

    .footer {
      text-align: center;
      font-size: 12px;
      color: #475569;
      margin-top: 22px;
    }

    .footer a { color: #6366f1; text-decoration: none; }

    .spinner {
      width: 16px; height: 16px;
      border: 2px solid rgba(0,0,0,0.15);
      border-top-color: #1e293b;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      flex-shrink: 0;
    }

    .btn-danger .spinner { border-color: rgba(255,255,255,0.3); border-top-color: #fff; }

    @keyframes spin { to { transform: rotate(360deg); } }

    /* Google icon SVG */
    .g-icon { width: 20px; height: 20px; flex-shrink: 0; }
  </style>
</head>
<body>
<div class="card">
  <div class="logo">
    <div class="logo-icon">🇩🇪</div>
    <span class="logo-name">DeutschFlow</span>
  </div>

  <!-- Step 1: Not signed in — show Google button -->
  <div id="step-login" class="step active">
    <h1>Delete Your Account</h1>
    <p class="subtitle">Sign in with the same Google account you use in the app to permanently delete your account and all data.</p>

    <div class="data-box">
      <p>What gets permanently deleted</p>
      <ul>
        <li>Profile, display name &amp; settings</li>
        <li>All SRS flashcards &amp; review history</li>
        <li>XP, streak &amp; grammar progress</li>
        <li>Daily tips &amp; saved phrases</li>
        <li>Study sessions &amp; purchase records</li>
      </ul>
    </div>

    <div id="msg-login" class="message"></div>

    <button class="btn btn-google" id="btn-google" onclick="signInWithGoogle()">
      <svg class="g-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      Continue with Google
    </button>
  </div>

  <!-- Step 2: Signed in — show user info + confirm delete -->
  <div id="step-confirm" class="step">
    <h1>Delete Your Account</h1>
    <p class="subtitle">You are signed in as:</p>

    <div class="user-pill" id="user-pill">
      <img id="user-photo" src="" alt="" onerror="this.style.display='none'" />
      <div class="user-info">
        <div class="user-name" id="user-name">—</div>
        <div class="user-email" id="user-email">—</div>
      </div>
    </div>

    <div class="warn-box">
      ⚠️ This action is <strong>permanent and cannot be undone.</strong> All your learning progress, flashcards, and data will be erased immediately.
    </div>

    <div id="msg-confirm" class="message"></div>

    <button class="btn btn-danger" id="btn-delete" onclick="deleteAccount()">
      Delete my account permanently
    </button>
    <button class="btn btn-ghost" onclick="cancelDelete()">Cancel — keep my account</button>
  </div>

  <!-- Step 3: Done -->
  <div id="step-done" class="step">
    <div style="text-align:center;padding:16px 0 8px">
      <div style="font-size:52px;margin-bottom:16px">✓</div>
      <h1 style="margin-bottom:10px">Account deleted</h1>
      <p class="subtitle" style="margin-bottom:0">Your account and all associated data have been permanently removed from DeutschFlow.</p>
    </div>
  </div>

  <p class="footer">DeutschFlow · <a href="mailto:support@deutschflow.app">support@deutschflow.app</a></p>
</div>

<script>
  const API = '';

  function show(id) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function showMsg(id, text, type) {
    const el = document.getElementById(id);
    el.textContent = text;
    el.className = 'message ' + type;
  }

  function setLoading(btnId, loading, html) {
    const btn = document.getElementById(btnId);
    btn.disabled = loading;
    btn.innerHTML = loading
      ? '<span class="spinner"></span>' + html
      : html;
  }

  // ── Check if already signed in ──────────────────────────────────────────────
  async function checkSession() {
    try {
      const res = await fetch(API + '/api/auth/get-session', { credentials: 'include' });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.user) {
        populateUser(data.user);
        show('step-confirm');
      }
    } catch { /* not signed in */ }
  }

  function populateUser(u) {
    document.getElementById('user-name').textContent  = u.name  || 'Unknown';
    document.getElementById('user-email').textContent = u.email || '';
    if (u.image) document.getElementById('user-photo').src = u.image;
  }

  // ── Google OAuth via better-auth ─────────────────────────────────────────────
  async function signInWithGoogle() {
    setLoading('btn-google', true, 'Continue with Google');
    try {
      const res = await fetch(API + '/api/auth/sign-in/social', {
        method:      'POST',
        credentials: 'include',
        headers:     { 'Content-Type': 'application/json' },
        body:        JSON.stringify({
          provider:    'google',
          callbackURL: window.location.href,
        }),
      });

      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;   // redirect to Google consent screen
      } else {
        throw new Error(data?.message || 'Failed to start sign-in.');
      }
    } catch (err) {
      showMsg('msg-login', err.message || 'Sign-in failed. Please try again.', 'error');
      setLoading('btn-google', false,
        '<svg class="g-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>Continue with Google');
    }
  }

  // ── Delete account ───────────────────────────────────────────────────────────
  async function deleteAccount() {
    setLoading('btn-delete', true, 'Deleting…');
    try {
      const res = await fetch(API + '/api/user/me', {
        method:      'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Deletion failed. Please try again.');
      }
      show('step-done');
    } catch (err) {
      showMsg('msg-confirm', err.message, 'error');
      setLoading('btn-delete', false, 'Delete my account permanently');
    }
  }

  function cancelDelete() {
    show('step-login');
  }

  // Check session on load (handles redirect back from Google)
  checkSession();
</script>
</body>
</html>`;
