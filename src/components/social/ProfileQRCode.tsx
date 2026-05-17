import { QRCodeSVG } from 'qrcode.react';
import { QrCode } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { buildInviteLink } from '../../lib/social/inviteService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';

export function ProfileQRCode({ profile }: { profile: SocialUserSummary }) {
  const { t } = useTranslation();
  const value = profile.inviteLink || buildInviteLink(profile.username);

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
        <QrCode size={18} />
      </div>
      <h2 className="mt-3 text-lg font-black text-slate-950 dark:text-white">{t('social.scanQRToAdd')}</h2>
      <div className="mx-auto mt-4 w-fit rounded-[1.5rem] bg-white p-3 shadow-inner ring-1 ring-slate-100 dark:ring-slate-800">
        <QRCodeSVG value={value} size={176} level="M" includeMargin />
      </div>
      <p className="mx-auto mt-3 max-w-xs text-xs font-semibold leading-relaxed text-slate-400 dark:text-slate-500">
        {t('social.qrOpensProfile')}
      </p>
    </section>
  );
}
