import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { buildInviteLink, buildShareText, buildWhatsAppShareUrl } from '../../lib/social/inviteService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';

export function InviteFriendCard({ profile }: { profile: SocialUserSummary }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const inviteLink = useMemo(() => profile.inviteLink || buildInviteLink(profile.username), [profile.inviteLink, profile.username]);
  const shareText = useMemo(() => buildShareText({ ...profile, inviteLink }), [inviteLink, profile]);

  const copyInvite = async () => {
    await navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const shareInvite = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'Add me on DeutschFlow AI',
        text: shareText,
        url: inviteLink,
      });
      return;
    }

    await copyInvite();
  };

  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{t('social.inviteFriends')}</p>
          <p className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white">{profile.inviteCode || 'DFLOW-0000'}</p>
        </div>
        <div className="rounded-2xl bg-indigo-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-300">
          {t('social.inviteCode')}
        </div>
      </div>

      <p className="mt-3 truncate rounded-2xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-500 dark:bg-slate-950 dark:text-slate-400">
        {inviteLink}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => void copyInvite()}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? t('social.copied') : t('social.copy')}
        </button>
        <button
          type="button"
          onClick={() => void shareInvite()}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 text-[10px] font-black uppercase tracking-widest text-white"
        >
          <Share2 size={14} />
          {t('social.share')}
        </button>
        <a
          href={buildWhatsAppShareUrl({ ...profile, inviteLink })}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 text-[10px] font-black uppercase tracking-widest text-white"
        >
          <MessageCircle size={14} />
          {t('social.whatsapp')}
        </a>
      </div>
    </section>
  );
}
