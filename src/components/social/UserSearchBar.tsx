import { Search, X } from 'lucide-react';

export function UserSearchBar({
  value,
  onChange,
  loading,
}: {
  value: string;
  onChange: (value: string) => void;
  loading?: boolean;
}) {
  return (
    <div className="relative">
      <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.30)] dark:text-[rgba(250,246,236,0.30)]" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search @username, name, or exact email"
        className="h-14 w-full rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white pl-12 pr-12 text-sm font-medium text-[#0E2547] outline-none transition-colors focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[#FAF6EC] dark:focus:border-[#C9A24E]"
      />
      {loading ? (
        <div className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-[rgba(14,37,71,0.10)] border-t-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:border-t-[#C9A24E]" />
      ) : value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[rgba(14,37,71,0.38)] hover:bg-[rgba(14,37,71,0.06)] hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.38)] dark:hover:bg-[rgba(250,246,236,0.06)] dark:hover:text-[#FAF6EC]"
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      ) : null}
    </div>
  );
}
