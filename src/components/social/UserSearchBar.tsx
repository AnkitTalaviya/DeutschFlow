import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function UserSearchBar({
  value,
  onChange,
  loading,
}: {
  value: string;
  onChange: (value: string) => void;
  loading?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div className="relative">
      <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t('social.searchPlaceholder')}
        className="h-14 w-full rounded-2xl border border-slate-100 bg-white pl-12 pr-12 text-sm font-bold text-slate-950 outline-none transition-colors focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
      />
      {loading ? (
        <div className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-300" />
      ) : value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          aria-label={t('common.clear')}
        >
          <X size={15} />
        </button>
      ) : null}
    </div>
  );
}
