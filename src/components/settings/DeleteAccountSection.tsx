import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useDeleteAccount } from '../../hooks/useDeleteAccount';
import { DeleteAccountConfirm } from './DeleteAccountConfirm';

export function DeleteAccountSection() {
  const [showConfirm, setShowConfirm] = useState(false);
  const { deleteAccount, loading, error } = useDeleteAccount();

  return (
    <>
      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        className="flex w-full items-center justify-between rounded-2xl border border-[rgba(179,35,42,0.25)] bg-white p-5 text-[#B3232A] transition-colors hover:bg-[rgba(179,35,42,0.05)] dark:border-[rgba(179,35,42,0.30)] dark:bg-[#16315A] dark:hover:bg-[rgba(179,35,42,0.10)]"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-full w-10 h-10 flex items-center justify-center bg-[rgba(179,35,42,0.10)] dark:bg-[rgba(179,35,42,0.15)]">
            <Trash2 size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold">Delete account</p>
            <p className="mt-0.5 text-xs font-medium text-[rgba(179,35,42,0.70)]">
              Permanently remove all data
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
