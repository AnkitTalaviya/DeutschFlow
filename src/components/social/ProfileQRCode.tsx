import { QRCodeSVG } from 'qrcode.react';
import { QrCode } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { buildInviteLink } from '../../lib/social/inviteService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';

export function ProfileQRCode({ profile }: { profile: SocialUserSummary }) {
  const { t } = useTranslation();
  const value = profile.inviteLink || buildInviteLink(profile.username);

  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-center gap-2 text-sm font-black text-slate-950 dark:text-white">
        <QrCode size={16} className="text-slate-400" />
        {t('social.scanQRToAdd')}
      </div>
      <div className="mx-auto mt-3 w-fit rounded-2xl bg-white p-2 shadow-inner ring-1 ring-slate-100 dark:ring-slate-800">
        <QRCodeSVG value={value} size={132} level="M" includeMargin />
      </div>
    </section>
  );
}
