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
        title: 'Add me on Sprako AI',
        text: shareText,
        url: inviteLink,
      });
      return;
    }

    await copyInvite();
  };

  return (
    <section className="rounded-3xl border border-df-line p-4 shadow-sm bg-df-s1">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">{t('social.inviteFriends')}</p>
          <p className="mt-1 text-lg font-black tracking-tight text-df-tx">{profile.inviteCode || 'DFLOW-0000'}</p>
        </div>
        <div className="rounded-2xl bg-df-coral/10 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-df-coral dark:text-df-coral">
          {t('social.inviteCode')}
        </div>
      </div>

      <p className="mt-3 truncate rounded-2xl bg-df-s2 px-3 py-2 text-xs font-bold text-df-tx3 bg-df-bg">
        {inviteLink}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => void copyInvite()}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-df-s2 text-[10px] font-black uppercase tracking-widest text-df-tx2"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? t('social.copied') : t('social.copy')}
        </button>
        <button
          type="button"
          onClick={() => void shareInvite()}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-df-coral text-[10px] font-black uppercase tracking-widest text-white"
        >
          <Share2 size={14} />
          {t('social.share')}
        </button>
        <a
          href={buildWhatsAppShareUrl({ ...profile, inviteLink })}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-df-mint text-[10px] font-black uppercase tracking-widest text-white"
        >
          <MessageCircle size={14} />
          {t('social.whatsapp')}
        </a>
      </div>
    </section>
  );
}
