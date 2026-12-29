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
 * Whisper-quiet silk bookmark tassel in the top-right corner of the velvet desk.
 * Keeps bilingual toggle, guest preview, reduced-motion, and Memories Archive accessible
 * without adding any web-style header or footer chrome to the physical invitation card.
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
    <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
      {/* Quick Bilingual Silk Tag */}
      <button
        type="button"
        onClick={toggleLocale}
        aria-label={
          locale === 'en'
            ? 'Switch language to Kannada'
            : 'ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ'
        }
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#140F0C]/85 px-3 py-1.5 text-xs font-semibold text-[#F2D89B] shadow-lg backdrop-blur-md transition-colors hover:border-[#F2D89B] hover:bg-[#1E1611]"
      >
        <Languages className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
        <span>{locale === 'en' ? 'ಕನ್ನಡ' : 'EN'}</span>
      </button>

      {/* Silk Bookmark Options Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Invitation options and archive menu"
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[#D4AF6A]/45 bg-[#140F0C]/85 text-[#F2D89B] shadow-lg backdrop-blur-md transition-colors hover:border-[#F2D89B] hover:bg-[#1E1611]"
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
            className="luxe-card absolute right-0 top-12 w-72 rounded-2xl p-4 text-xs text-[#F4ECE1] shadow-2xl"
          >
            <p className="font-display text-base font-semibold text-[#F2D89B]">
              Living Atlas · Folio Controls
            </p>
            <p className="mt-0.5 text-[11px] text-[#C4B39B]">
              Swipe, drag edges, or peel corners to turn physical pages.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="silk-guest-select"
                  className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]"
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
                  className="mt-1.5 min-h-10 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#0E0B09] px-3 text-xs text-[#F4ECE1]"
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
                className="flex min-h-10 w-full items-center justify-between rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3 py-2 text-left font-semibold text-[#F2D89B] hover:border-[#F2D89B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {mode === 'archive'
                      ? 'Return to Invitation Folio'
                      : 'Open Memories Archive'}
                  </span>
                </span>
              </button>

              {mode === 'invitation' && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    closeSeal();
                  }}
                  className="flex min-h-10 w-full items-center gap-2 rounded-xl border border-[#8E291F]/60 bg-[#221411] px-3 py-2 font-semibold text-[#F4ECE1] hover:border-[#F2D89B]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#F2D89B]" aria-hidden="true" />
                  <span>Close &amp; Re-Seal Card Cover</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleReducedMotion}
                aria-pressed={reducedMotion}
                className={`flex min-h-10 w-full items-center justify-between rounded-xl border px-3 py-2 font-semibold ${
                  reducedMotion
                    ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                    : 'border-[#D4AF6A]/25 bg-[#120D0A] text-[#C4B39B]'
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
                className="flex min-h-10 w-full items-center gap-2 rounded-xl border border-[#D4AF6A]/25 bg-[#120D0A] px-3 py-2 font-medium text-[#C4B39B] hover:border-[#D4AF6A]/60 hover:text-[#F4ECE1]"
              >
                {copiedSigned ? (
                  <Check className="h-3.5 w-3.5 text-[#9EE2B8]" aria-hidden="true" />
                ) : (
                  <Link2 className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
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
