import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';
import { useMemo, useState } from 'react';

import { buildInviteLink, buildShareText, buildWhatsAppShareUrl } from '../../lib/social/inviteService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';

export function InviteFriendCard({ profile }: { profile: SocialUserSummary }) {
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
    <section className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="bg-[#0E2547] p-5 text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(250,246,236,0.70)] dark:text-[rgba(14,37,71,0.70)]">Invite friends</p>
        <h2 className="mt-1 font-serif text-2xl font-semibold tracking-[-0.01em]">Learn German together</h2>
      </div>

      <div className="space-y-4 p-5">
        <div className="rounded-xl bg-[#FAF6EC] p-4 dark:bg-[rgba(250,246,236,0.05)]">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Invite code</p>
          <p className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#0E2547] dark:text-[#FAF6EC]">{profile.inviteCode || 'DFLOW-0000'}</p>
        </div>

        <div className="min-w-0 rounded-xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
          <p className="truncate text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{inviteLink}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => void copyInvite()}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[rgba(14,37,71,0.06)] text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.70)]"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => void shareInvite()}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0E2547] text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
          >
            <Share2 size={14} />
            Share
          </button>
          <a
            href={buildWhatsAppShareUrl({ ...profile, inviteLink })}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#3B7A4D] text-[10px] font-bold uppercase tracking-widest text-white"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
        </div>

        <p className="text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
          Contact import is not supported. Use username, invite link, or QR code.
        </p>
      </div>
    </section>
  );
}
