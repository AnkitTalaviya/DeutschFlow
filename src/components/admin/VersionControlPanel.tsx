import { useCallback, useEffect, useState } from 'react';
import { databases, ID } from '../../lib/appwrite';
import { DATABASE_ID, COLLECTIONS } from '../../lib/appwrite/ids';
import { useAuth } from '../../hooks/useAuth';
import { Save, RefreshCw, AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import type { VersionConfig } from '../../lib/version/versionService';

// ─── Admin access guard ───────────────────────────────────────────────────────
// Emails listed in VITE_ADMIN_EMAILS (comma-separated) can access this panel.
const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS as string | undefined)
  ?.split(',')
  .map(e => e.trim().toLowerCase())
  .filter(Boolean) ?? [];

function isAdmin(email: string | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}

// ─── Appwrite refs ────────────────────────────────────────────────────────────
const COLLECTION_ID = 'app_config';
const DOCUMENT_ID = 'mobile_version_config';

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

// ─── Component ────────────────────────────────────────────────────────────────

export function VersionControlPanel() {
  const { user } = useAuth();

  const [config, setConfig] = useState<VersionConfig>({
    androidLatestVersion: '1.0.0',
    androidMinimumVersion: '1.0.0',
    webLatestVersion: '1.0.0',
    webMinimumVersion: '1.0.0',
    forceUpdateEnabled: false,
    updateTitle: 'Update Required',
    updateMessage: 'Please update DeutschFlow AI to continue.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.deutschflow.ai',
    webUpdateMessage: 'A new version of DeutschFlow AI is available.',
    updatedAt: new Date().toISOString(),
  });

  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [docExists, setDocExists] = useState(false);

  const loadConfig = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const doc = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTION_ID,
        documentId: DOCUMENT_ID,
      });
      setConfig(doc as unknown as VersionConfig);
      setDocExists(true);
    } catch (err: unknown) {
      // 404 = document not yet created — that's fine
      const code = (err as { code?: number })?.code;
      if (code !== 404) {
        setErrorMsg('Failed to load config. Check Appwrite permissions.');
      }
      setDocExists(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadConfig();
  }, [loadConfig]);

  const handleSave = async () => {
    setSaveStatus('saving');
    setErrorMsg(null);
    const payload = { ...config, updatedAt: new Date().toISOString() };

    try {
      if (docExists) {
        await databases.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTION_ID,
          documentId: DOCUMENT_ID,
          data: payload,
        });
      } else {
        await databases.createDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTION_ID,
          documentId: DOCUMENT_ID,
          data: payload,
        });
        setDocExists(true);
      }
      // Clear local version cache so next launch picks up the new config
      localStorage.removeItem('df_version_config_v1');
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err: unknown) {
      setSaveStatus('error');
      setErrorMsg(`Save failed: ${(err as Error).message ?? 'Unknown error'}`);
    }
  };

  const set = <K extends keyof VersionConfig>(key: K, value: VersionConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  // Access gate
  if (!isAdmin(user?.email)) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
        <Shield className="text-[rgba(14,37,71,0.25)] dark:text-[rgba(250,246,236,0.25)]" size={48} />
        <p className="text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-semibold text-sm">
          Admin access required.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-4 border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] border-t-[#C9A24E] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Version Control</h2>
          <p className="text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-semibold mt-0.5">
            Changes take effect immediately for all clients
          </p>
        </div>
        <button
          onClick={loadConfig}
          className="flex items-center gap-1.5 text-xs font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] hover:text-[#C9A24E] dark:hover:text-[#C9A24E] transition-colors"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {/* Error banner */}
      {errorMsg && (
        <div className="flex items-start gap-2 rounded-2xl bg-[rgba(179,35,42,0.08)] border border-[rgba(179,35,42,0.25)] p-3">
          <AlertTriangle size={16} className="text-[#B3232A] mt-0.5 shrink-0" />
          <p className="text-sm text-[#B3232A] font-medium">{errorMsg}</p>
        </div>
      )}

      {/* Android versions */}
      <Section title="Android" icon="🤖">
        <Field
          label="Latest version"
          hint="Triggers soft-update prompt"
          value={config.androidLatestVersion}
          onChange={v => set('androidLatestVersion', v)}
        />
        <Field
          label="Minimum version"
          hint="Below this = force update"
          value={config.androidMinimumVersion}
          onChange={v => set('androidMinimumVersion', v)}
        />
      </Section>

      {/* Web/PWA versions */}
      <Section title="Web / PWA" icon="🌐">
        <Field
          label="Latest version"
          hint="Triggers soft-update prompt"
          value={config.webLatestVersion}
          onChange={v => set('webLatestVersion', v)}
        />
        <Field
          label="Minimum version"
          hint="Below this = force refresh"
          value={config.webMinimumVersion}
          onChange={v => set('webMinimumVersion', v)}
        />
      </Section>

      {/* Force update toggle */}
      <Section title="Update Policy" icon="🔒">
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
              Force update enabled
            </p>
            <p className="text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-medium mt-0.5">
              When off, only soft prompts are shown — app is never blocked
            </p>
          </div>
          <button
            onClick={() => set('forceUpdateEnabled', !config.forceUpdateEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              config.forceUpdateEnabled
                ? 'bg-[#0E2547] dark:bg-[#C9A24E]'
                : 'bg-[rgba(14,37,71,0.15)] dark:bg-[rgba(250,246,236,0.15)]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                config.forceUpdateEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </Section>

      {/* Messages */}
      <Section title="Update Messages" icon="💬">
        <Field
          label="Update title"
          value={config.updateTitle}
          onChange={v => set('updateTitle', v)}
        />
        <TextareaField
          label="Update message (force screen)"
          value={config.updateMessage}
          onChange={v => set('updateMessage', v)}
        />
        <TextareaField
          label="Web update message (soft modal)"
          value={config.webUpdateMessage}
          onChange={v => set('webUpdateMessage', v)}
        />
      </Section>

      {/* URLs */}
      <Section title="Store URLs" icon="🔗">
        <Field
          label="Play Store URL"
          value={config.playStoreUrl}
          onChange={v => set('playStoreUrl', v)}
        />
      </Section>

      {/* Last updated */}
      {config.updatedAt && (
        <p className="text-xs text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] font-medium text-center">
          Last saved: {new Date(config.updatedAt).toLocaleString()}
        </p>
      )}

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={saveStatus === 'saving'}
        className="w-full flex items-center justify-center gap-2 rounded-full bg-[#0E2547] hover:bg-[#0a1d3a] disabled:opacity-50 dark:bg-[#C9A24E] dark:hover:bg-[#d4af5f] text-[#FAF6EC] dark:text-[#0E2547] font-bold py-4 text-sm transition-all active:scale-[0.98]"
      >
        {saveStatus === 'saving' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Saving…
          </>
        ) : saveStatus === 'saved' ? (
          <>
            <CheckCircle size={18} />
            Saved!
          </>
        ) : (
          <>
            <Save size={18} />
            {docExists ? 'Save Changes' : 'Create Config'}
          </>
        )}
      </button>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] overflow-hidden">
      <div className="px-4 py-3 bg-[rgba(14,37,71,0.04)] dark:bg-[rgba(250,246,236,0.04)] border-b border-[rgba(14,37,71,0.08)] dark:border-[rgba(250,246,236,0.08)]">
        <h3 className="text-[10px] font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] uppercase tracking-[0.15em]">
          {icon} {title}
        </h3>
      </div>
      <div className="px-4 py-3 space-y-3">{children}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
        {label}
        {hint && (
          <span className="ml-1.5 font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            — {hint}
          </span>
        )}
      </label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-[rgba(14,37,71,0.15)] dark:border-[rgba(250,246,236,0.15)] bg-[#FAF6EC] dark:bg-[rgba(250,246,236,0.04)] px-3 py-2.5 text-sm font-mono font-semibold text-[#0E2547] dark:text-[#FAF6EC] focus:outline-none focus:border-[#C9A24E] transition-all"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-bold text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className="w-full rounded-xl border border-[rgba(14,37,71,0.15)] dark:border-[rgba(250,246,236,0.15)] bg-[#FAF6EC] dark:bg-[rgba(250,246,236,0.04)] px-3 py-2.5 text-sm font-medium text-[#0E2547] dark:text-[#FAF6EC] focus:outline-none focus:border-[#C9A24E] transition-all resize-none"
      />
    </div>
  );
}
