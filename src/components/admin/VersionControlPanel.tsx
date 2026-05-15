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
        <Shield className="text-slate-300 dark:text-slate-700" size={48} />
        <p className="text-slate-500 dark:text-slate-400 font-semibold text-sm">
          Admin access required.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-4 border-indigo-100 dark:border-slate-800 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">Version Control</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">
            Changes take effect immediately for all clients
          </p>
        </div>
        <button
          onClick={loadConfig}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {/* Error banner */}
      {errorMsg && (
        <div className="flex items-start gap-2 rounded-2xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 p-3">
          <AlertTriangle size={16} className="text-rose-500 mt-0.5 shrink-0" />
          <p className="text-sm text-rose-700 dark:text-rose-300 font-medium">{errorMsg}</p>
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
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Force update enabled
            </p>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              When off, only soft prompts are shown — app is never blocked
            </p>
          </div>
          <button
            onClick={() => set('forceUpdateEnabled', !config.forceUpdateEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              config.forceUpdateEnabled
                ? 'bg-indigo-600'
                : 'bg-slate-200 dark:bg-slate-700'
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
        <p className="text-xs text-slate-400 font-medium text-center">
          Last saved: {new Date(config.updatedAt).toLocaleString()}
        </p>
      )}

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={saveStatus === 'saving'}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-300 dark:disabled:bg-indigo-900 text-white font-black py-4 text-sm transition-all active:scale-[0.98] shadow-lg shadow-indigo-600/25"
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
    <div className="rounded-2xl bg-white dark:bg-slate-900 ring-1 ring-black/5 dark:ring-white/10 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider">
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
      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
        {label}
        {hint && (
          <span className="ml-1.5 font-medium text-slate-400 dark:text-slate-600">
            — {hint}
          </span>
        )}
      </label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-mono font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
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
      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
      />
    </div>
  );
}
