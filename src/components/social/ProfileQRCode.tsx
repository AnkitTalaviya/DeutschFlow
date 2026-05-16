import { QRCodeSVG } from 'qrcode.react';
import { QrCode } from 'lucide-react';

import { buildInviteLink } from '../../lib/social/inviteService';
import type { SocialUserSummary } from '../../lib/social/socialTypes';

export function ProfileQRCode({ profile }: { profile: SocialUserSummary }) {
  const value = profile.inviteLink || buildInviteLink(profile.username);

  return (
    <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
        <QrCode size={18} />
      </div>
      <h2 className="mt-3 font-serif text-lg font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Scan QR to add me</h2>
      <div className="mx-auto mt-4 w-fit rounded-2xl bg-white p-3 ring-1 ring-[rgba(14,37,71,0.10)] dark:ring-[rgba(250,246,236,0.10)]">
        <QRCodeSVG value={value} size={176} level="M" includeMargin />
      </div>
      <p className="mx-auto mt-3 max-w-xs text-xs font-medium leading-relaxed text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
        Opens your DeutschFlow profile or invite page.
      </p>
    </section>
  );
}
