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
        className="flex w-full items-center justify-between rounded-3xl border border-[#FF7A8A]/30 bg-df-s1 p-4 text-rose-600 shadow-sm transition-colors hover:bg-[#FF7A8A]/8"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[#FF7A8A]/10 p-3">
            <Trash2 size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-black">{t('settings.deleteAccountLabel')}</p>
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
