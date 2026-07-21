import { useState, useEffect } from 'react';
import { apiKeysApi, type ApiKeyStatus } from '../../lib/api/index.js';

export function GeminiKeySettings() {
  const [status, setStatus]     = useState<ApiKeyStatus | null>(null);
  const [keyInput, setKeyInput] = useState('');
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [success, setSuccess]   = useState<string | null>(null);

  useEffect(() => {
    apiKeysApi.status()
      .then(setStatus)
      .catch(() => setError('Failed to load key status.'))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    const key = keyInput.trim();
    if (!key) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const result = await apiKeysApi.save(key);
      setStatus((prev) => ({
        hasKey:     true,
        keyPreview: result.keyPreview,
        lastUsedAt: prev?.lastUsedAt ?? null,
      }));
      setKeyInput('');
      setSuccess(`Key saved — using ${result.keyPreview}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save key.');
    } finally {
      setSaving(false);
    }
  }

  async function handleRemove() {
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      await apiKeysApi.remove();
      setStatus({ hasKey: false, keyPreview: null, lastUsedAt: null });
      setSuccess('Key removed. AI requests will use platform credits.');
    } catch {
      setError('Failed to remove key.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-df-line-soft bg-df-s1 p-5">
        <div className="h-4 w-48 animate-pulse rounded bg-df-s3" />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-df-line-soft bg-df-s1 p-5 space-y-4">
      <div>
        <h3 className="font-semibold text-base text-df-tx">Gemini API Key</h3>
        <p className="text-sm text-df-tx3 mt-0.5">
          Use your own Google AI Studio key for free AI usage — no credits deducted.
          Falls back to platform credits automatically if unused or invalid.
        </p>
      </div>

      {status?.hasKey ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-df-line-soft bg-df-s2 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-df-tx">{status.keyPreview}</p>
            {status.lastUsedAt && (
              <p className="text-xs text-df-tx3 mt-0.5">
                Last used {new Date(status.lastUsedAt).toLocaleDateString()}
              </p>
            )}
          </div>
          <button
            onClick={handleRemove}
            disabled={saving}
            className="text-sm text-[#FF7A8A] hover:underline disabled:opacity-50"
          >
            Remove
          </button>
        </div>
      ) : (
        <p className="text-sm text-df-tx3">
          No key saved. AI requests use platform credits.
        </p>
      )}

      <div className="space-y-2">
        <label htmlFor="gemini-key" className="text-sm font-medium text-df-tx2">
          {status?.hasKey ? 'Replace key' : 'Add key'}
        </label>
        <div className="flex gap-2">
          <input
            id="gemini-key"
            type="password"
            autoComplete="off"
            placeholder="Paste your Gemini API key"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            className="flex-1 rounded-md border border-df-line bg-df-s2 px-3 py-2 text-sm text-df-tx placeholder:text-df-tx4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleSave}
            disabled={saving || !keyInput.trim()}
            className="rounded-md bg-df-coral px-4 py-2 text-sm font-medium text-white hover:bg-df-coral-dim disabled:opacity-50"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
        <p className="text-xs text-df-tx3">
          Get a free key at{' '}
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            aistudio.google.com/apikey
          </a>
          . The key is encrypted and never shared.
        </p>
      </div>

      {error   && <p className="text-sm text-[#FF7A8A]">{error}</p>}
      {success && <p className="text-sm text-[#6BE2B5]">{success}</p>}
    </div>
  );
}
