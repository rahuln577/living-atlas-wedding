import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  BookOpen,
  Check,
  Languages,
  Link2,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { GUEST_MANIFEST } from '@/data/weddingData';
import { createSignedInviteToken } from '@/utils/personalization';

/**
 * Minimalist floating silk bookmark control in Mysuru Mist & Malnad Emerald.
 */
export function SilkBookmarkDrawer() {
  const {
    locale,
    toggleLocale,
    reducedMotion,
    toggleReducedMotion,
    mode,
    setMode,
    personalization,
    selectGuestPreview,
    closeSeal,
  } = useApp();

  const [open, setOpen] = useState(false);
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
      setTimeout(() => setCopiedSigned(false), 2400);
    } catch {
      window.history.replaceState({}, '', `?invite=${token}`);
      window.location.reload();
    }
  };

  return (
    <div className="fixed right-4 top-3 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={toggleLocale}
        aria-label={
          locale === 'en'
            ? 'Switch language to Kannada'
            : 'ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ'
        }
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#A3684F]/35 bg-[#FAF8F4]/92 px-3 py-1.5 text-xs font-semibold text-[#1A211D] shadow-sm backdrop-blur-md transition-colors hover:border-[#1F4E3D] hover:text-[#1F4E3D]"
      >
        <Languages className="h-3.5 w-3.5 text-[#1F4E3D]" aria-hidden="true" />
        <span>{locale === 'en' ? 'ಕನ್ನಡ' : 'EN'}</span>
      </button>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Invitation options and archive menu"
        className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-[#A3684F]/35 bg-[#FAF8F4]/92 text-[#1A211D] shadow-sm backdrop-blur-md transition-colors hover:border-[#1F4E3D] hover:text-[#1F4E3D]"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="luxe-card absolute right-0 top-11 w-72 rounded-2xl p-4 text-xs text-[#1A211D] shadow-xl"
          >
            <p className="font-display text-base font-semibold text-[#1F4E3D]">
              Living Atlas · Folio Controls
            </p>
            <p className="mt-0.5 text-[11px] text-[#525853]">
              Tap the top/bottom creases or swipe vertically to unfold panels.
            </p>

            <div className="mt-4 space-y-2.5">
              <div>
                <label
                  htmlFor="silk-guest-select"
                  className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3684F]"
                >
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Guest Invitation View</span>
                </label>
                <select
                  id="silk-guest-select"
                  value={personalization.isPersonalized ? personalization.slug : 'default'}
                  onChange={(e) => {
                    selectGuestPreview(e.target.value);
                    setOpen(false);
                  }}
                  className="mt-1.5 min-h-9 w-full rounded-xl border border-[#A3684F]/35 bg-[#FAF8F4] px-3 text-xs text-[#1A211D]"
                >
                  <option value="default">Default Invite (All Ceremonies)</option>
                  {GUEST_MANIFEST.map((g) => (
                    <option key={g.slug} value={g.slug}>
                      {g.partyName[locale]}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'invitation' ? 'archive' : 'invitation');
                  setOpen(false);
                }}
                className="flex min-h-9 w-full items-center gap-2 rounded-xl border border-[#1F4E3D]/30 bg-[#1F4E3D]/8 px-3 py-2 text-left font-semibold text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF8F4]"
              >
                <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {mode === 'archive'
                    ? 'Return to Invitation Folio'
                    : 'Open Memories Archive'}
                </span>
              </button>

              {mode === 'invitation' && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    closeSeal();
                  }}
                  className="flex min-h-9 w-full items-center gap-2 rounded-xl border border-[#7C2320]/30 bg-[#7C2320]/8 px-3 py-2 font-semibold text-[#7C2320] hover:bg-[#7C2320] hover:text-[#FAF8F4]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close &amp; Re-Seal Card Cover</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleReducedMotion}
                aria-pressed={reducedMotion}
                className={`flex min-h-9 w-full items-center justify-between rounded-xl border px-3 py-2 font-semibold ${
                  reducedMotion
                    ? 'border-[#1F4E3D] bg-[#1F4E3D] text-[#FAF8F4]'
                    : 'border-[#A3684F]/25 bg-[#FAF8F4] text-[#525853]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reduce Motion</span>
                </span>
                <span>{reducedMotion ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopySignedInvite}
                className="flex min-h-9 w-full items-center gap-2 rounded-xl border border-[#A3684F]/25 bg-[#FAF8F4] px-3 py-2 font-medium text-[#525853] hover:border-[#1F4E3D] hover:text-[#1A211D]"
              >
                {copiedSigned ? (
                  <Check className="h-3.5 w-3.5 text-[#1F4E3D]" aria-hidden="true" />
                ) : (
                  <Link2 className="h-3.5 w-3.5 text-[#A3684F]" aria-hidden="true" />
                )}
                <span>
                  {copiedSigned
                    ? 'Signed ?invite= Link Copied!'
                    : 'Copy Sample Signed ?invite= Link'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
