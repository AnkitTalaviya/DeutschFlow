import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useDeleteAccount } from '../../hooks/useDeleteAccount';
import { DeleteAccountConfirm } from './DeleteAccountConfirm';

export function DeleteAccountSection() {
  const { t } = useTranslation();
  const [showConfirm, setShowConfirm] = useState(false);
  const { deleteAccount, loading, error } = useDeleteAccount();

  return (
    <>
      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        className="flex w-full items-center justify-between rounded-[2rem] border border-rose-200 bg-white p-5 text-rose-600 shadow-sm transition-colors hover:bg-rose-50 dark:border-rose-900/30 dark:bg-slate-900 dark:hover:bg-rose-950/20"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-rose-950/40">
            <Trash2 size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-black">{t('settings.deleteAccountLabel')}</p>
            <p className="mt-0.5 text-xs font-medium text-rose-400 dark:text-rose-500">
              {t('settings.deleteAccountHint')}
            </p>
          </div>
        </div>
      </button>

      {showConfirm && (
        <DeleteAccountConfirm
          loading={loading}
          error={error}
          onConfirm={() => void deleteAccount()}
          onCancel={() => { if (!loading) setShowConfirm(false); }}
        />
      )}
    </>
  );
}
