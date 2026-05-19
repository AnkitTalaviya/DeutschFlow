import { Router } from 'express';

const router = Router();

// Public account-deletion page — served as HTML, no auth middleware
router.get('/', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(PAGE_HTML);
});

export default router;

// ─────────────────────────────────────────────────────────────────────────────
// Self-contained HTML page (no external CSS/JS dependencies)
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
      max-width: 440px;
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

    .logo-name {
      font-size: 20px;
      font-weight: 700;
      color: #f8fafc;
    }

    h1 {
      font-size: 22px;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 8px;
    }

    .subtitle {
      font-size: 14px;
      color: #94a3b8;
      margin-bottom: 28px;
      line-height: 1.5;
    }

    .data-list {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 28px;
    }

    .data-list p {
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 10px;
    }

    .data-list ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .data-list li {
      font-size: 13px;
      color: #cbd5e1;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .data-list li::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ef4444;
      flex-shrink: 0;
    }

    label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: #94a3b8;
      margin-bottom: 6px;
    }

    input {
      width: 100%;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 8px;
      color: #f1f5f9;
      font-size: 15px;
      padding: 11px 14px;
      margin-bottom: 14px;
      outline: none;
      transition: border-color 0.15s;
    }

    input:focus { border-color: #6366f1; }
    input::placeholder { color: #475569; }

    .btn {
      width: 100%;
      border: none;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 600;
      padding: 13px;
      cursor: pointer;
      transition: opacity 0.15s, transform 0.1s;
    }

    .btn:active { transform: scale(0.98); }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }

    .btn-primary {
      background: #6366f1;
      color: #fff;
      margin-bottom: 10px;
    }

    .btn-primary:hover:not(:disabled) { opacity: 0.88; }

    .btn-danger {
      background: #ef4444;
      color: #fff;
    }

    .btn-danger:hover:not(:disabled) { opacity: 0.88; }

    .btn-ghost {
      background: transparent;
      color: #94a3b8;
      border: 1px solid #334155;
    }

    .btn-ghost:hover { background: #1e293b; }

    .message {
      border-radius: 8px;
      padding: 12px 14px;
      font-size: 13px;
      margin-bottom: 16px;
      display: none;
    }

    .message.error   { background: #450a0a; border: 1px solid #7f1d1d; color: #fca5a5; }
    .message.success { background: #052e16; border: 1px solid #14532d; color: #86efac; }
    .message.visible { display: block; }

    .step { display: none; }
    .step.active { display: block; }

    #step-confirm h2 {
      font-size: 18px;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 8px;
    }

    #step-confirm p {
      font-size: 14px;
      color: #94a3b8;
      margin-bottom: 24px;
      line-height: 1.5;
    }

    .divider {
      height: 1px;
      background: #334155;
      margin: 20px 0;
    }

    .footer {
      text-align: center;
      font-size: 12px;
      color: #475569;
      margin-top: 24px;
    }

    .spinner {
      display: inline-block;
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      margin-right: 6px;
      vertical-align: middle;
    }

    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="logo-icon">🇩🇪</div>
      <span class="logo-name">DeutschFlow</span>
    </div>

    <!-- Step 1: Sign in -->
    <div id="step-login" class="step active">
      <h1>Delete Your Account</h1>
      <p class="subtitle">Sign in to confirm your identity before permanently deleting your account and all associated data.</p>

      <div class="data-list">
        <p>What gets deleted</p>
        <ul>
          <li>Profile, display name, and settings</li>
          <li>All SRS flashcards and review history</li>
          <li>XP, streak, and grammar progress</li>
          <li>Daily tips and saved phrases</li>
          <li>Study sessions and billing records</li>
        </ul>
      </div>

      <div id="msg-login" class="message error"></div>

      <label for="email">Email address</label>
      <input id="email" type="email" placeholder="you@example.com" autocomplete="email" />

      <label for="password">Password</label>
      <input id="password" type="password" placeholder="Your password" autocomplete="current-password" />

      <button class="btn btn-primary" id="btn-login" onclick="signIn()">Continue</button>
    </div>

    <!-- Step 2: Confirm deletion -->
    <div id="step-confirm" class="step">
      <h2>⚠️ Permanently delete account?</h2>
      <p>This action <strong>cannot be undone</strong>. All your learning progress, flashcards, streaks, and personal data will be erased immediately.</p>

      <div id="msg-confirm" class="message error"></div>

      <button class="btn btn-danger" id="btn-delete" onclick="deleteAccount()">Yes, delete my account</button>
      <div class="divider"></div>
      <button class="btn btn-ghost" onclick="goBack()">Cancel — keep my account</button>
    </div>

    <!-- Step 3: Done -->
    <div id="step-done" class="step">
      <div style="text-align:center; padding: 16px 0;">
        <div style="font-size:48px; margin-bottom:16px;">✓</div>
        <h1 style="margin-bottom:8px;">Account deleted</h1>
        <p class="subtitle" style="margin-bottom:0">Your account and all associated data have been permanently removed.</p>
      </div>
    </div>

    <p class="footer">DeutschFlow · <a href="mailto:support@deutschflow.app" style="color:#6366f1; text-decoration:none;">support@deutschflow.app</a></p>
  </div>

  <script>
    const API = '';  // same origin

    function show(stepId) {
      document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
      document.getElementById(stepId).classList.add('active');
    }

    function showMsg(id, text, type) {
      const el = document.getElementById(id);
      el.textContent = text;
      el.className = 'message ' + type + ' visible';
    }

    function clearMsg(id) {
      const el = document.getElementById(id);
      el.className = 'message';
    }

    function setLoading(btnId, loading, label) {
      const btn = document.getElementById(btnId);
      btn.disabled = loading;
      btn.innerHTML = loading ? '<span class="spinner"></span>' + label : label;
    }

    function goBack() { show('step-login'); }

    async function signIn() {
      clearMsg('msg-login');
      const email    = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (!email || !password) {
        showMsg('msg-login', 'Please enter your email and password.', 'error');
        return;
      }

      setLoading('btn-login', true, 'Signing in…');
      try {
        const res = await fetch(API + '/api/auth/sign-in/email', {
          method:      'POST',
          credentials: 'include',
          headers:     { 'Content-Type': 'application/json' },
          body:        JSON.stringify({ email, password }),
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.message || body.error || 'Invalid email or password.');
        }

        show('step-confirm');
      } catch (err) {
        showMsg('msg-login', err.message || 'Sign-in failed. Please try again.', 'error');
      } finally {
        setLoading('btn-login', false, 'Continue');
      }
    }

    async function deleteAccount() {
      clearMsg('msg-confirm');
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
        showMsg('msg-confirm', err.message || 'Deletion failed. Please try again.', 'error');
      } finally {
        setLoading('btn-delete', false, 'Yes, delete my account');
      }
    }

    // Allow Enter key in inputs
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && document.getElementById('step-login').classList.contains('active')) {
        signIn();
      }
    });
  </script>
</body>
</html>`;
