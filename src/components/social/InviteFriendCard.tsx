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
    <section className="overflow-hidden rounded-[2rem] border border-indigo-100 bg-white shadow-sm dark:border-indigo-900/40 dark:bg-slate-900">
      <div className="bg-indigo-600 p-5 text-white">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-100">{t('social.inviteFriends')}</p>
        <h2 className="mt-1 text-2xl font-black tracking-tight">{t('social.learnTogether')}</h2>
      </div>

      <div className="space-y-4 p-5">
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">{t('social.inviteCode')}</p>
          <p className="mt-1 text-2xl font-black tracking-tight text-slate-950 dark:text-white">{profile.inviteCode || 'DFLOW-0000'}</p>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="truncate text-xs font-bold text-slate-500 dark:text-slate-400">{inviteLink}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => void copyInvite()}
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? t('social.copied') : t('social.copy')}
          </button>
          <button
            type="button"
            onClick={() => void shareInvite()}
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-[10px] font-black uppercase tracking-widest text-white"
          >
            <Share2 size={14} />
            {t('social.share')}
          </button>
          <a
            href={buildWhatsAppShareUrl({ ...profile, inviteLink })}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 text-[10px] font-black uppercase tracking-widest text-white"
          >
            <MessageCircle size={14} />
            {t('social.whatsapp')}
          </a>
        </div>

        <p className="text-xs font-semibold leading-relaxed text-slate-400 dark:text-slate-500">
          {t('social.contactImportUnsupported')}
        </p>
      </div>
    </section>
  );
}
