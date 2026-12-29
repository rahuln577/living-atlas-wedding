import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { COUPLE_INFO } from '@/data/weddingData';
import { createSignedInviteToken } from '@/utils/personalization';
import { KasavuDivider } from '@/components/HeritageMotifs';

export function Footer() {
  const { locale, mode, setMode } = useApp();
  const [copiedSigned, setCopiedSigned] = useState(false);

  const handleCopySignedInvite = async () => {
    const token = createSignedInviteToken({
      nameEn: 'Meera & Vikram Family',
      nameKn: 'ಮೀರಾ ಮತ್ತು ವಿಕ್ರಮ್ ಕುಟುಂಬ',
      honorificEn: 'Dear Meera & Vikram',
      honorificKn: 'ಆತ್ಮೀಯ ಮೀರಾ ಮತ್ತು ವಿಕ್ರಮ್ ಅವರಿಗೆ',
      ceremonies: ['haldi', 'muhurtham', 'reception'],
      maxGuests: 3,
      allowPlusOne: true,
    });
    const url = `${window.location.origin}${window.location.pathname}?invite=${token}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSigned(true);
      setTimeout(() => setCopiedSigned(false), 2500);
    } catch {
      window.history.replaceState({}, '', `?invite=${token}`);
      window.location.reload();
    }
  };

  return (
    <footer className="border-t border-[#C59A46]/30 bg-[#1C1714] text-[#EADCC6]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <p className="font-display text-3xl font-semibold text-[#FBF7F0]">
          {COUPLE_INFO.bride.first[locale]} &amp; {COUPLE_INFO.groom.first[locale]}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#DFBD72]">
          {COUPLE_INFO.platformName[locale]} · {COUPLE_INFO.datesSummary[locale]}
        </p>

        <KasavuDivider className="mx-auto my-6 max-w-xs" />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopySignedInvite}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C59A46]/45 bg-[#2A201A] px-4 py-2 text-xs font-medium text-[#DFBD72] hover:bg-[#C59A46] hover:text-[#1C1714]"
          >
            {copiedSigned ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {copiedSigned
                ? 'Signed ?invite= Link Copied!'
                : 'Copy Sample Signed ?invite= Link'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === 'invitation' ? 'archive' : 'invitation')}
            className="inline-flex min-h-11 items-center rounded-full border border-[#FBF7F0]/25 px-4 py-2 text-xs font-medium text-[#FBF7F0] hover:border-[#DFBD72]"
          >
            {mode === 'invitation'
              ? 'Preview Post-Wedding Memories Archive'
              : 'Return to Wedding Invitation'}
          </button>
        </div>

        <p className="mt-6 text-xs text-[#EADCC6]/65">
          Crafted with Karnataka heritage · Frontend-only architecture · IST
          (Asia/Kolkata)
        </p>
      </div>
    </footer>
  );
}
