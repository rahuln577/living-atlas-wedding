import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { COUPLE_INFO } from '@/data/weddingData';

/**
 * Physical 3D Gatefold Karnataka Wedding Invitation Card Cover.
 * Clicking the card or crimson wax seal cracks the seal, rings the brass bell,
 * and hinges the twin gold-foiled leaves open in 3D perspective to reveal the site.
 */
export function WeddingCardCover() {
  const {
    locale,
    toggleLocale,
    reducedMotion,
    personalization,
    sealOpened,
    openSeal,
    ringBrassBell,
  } = useApp();

  const [isOpening, setIsOpening] = useState(false);

  // Lock background scroll while physical cover is closed
  useEffect(() => {
    if (!sealOpened) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [sealOpened]);

  // Reset local opening state if the user replays the cover later
  useEffect(() => {
    if (!sealOpened) {
      setIsOpening(false);
    }
  }, [sealOpened]);

  const handleOpenCard = () => {
    if (isOpening) return;
    if (reducedMotion) {
      openSeal();
      return;
    }
    setIsOpening(true);
    ringBrassBell();
    // Wait for the 3D gatefold leaves to swing open before unmounting overlay
    setTimeout(() => {
      openSeal();
    }, 1250);
  };

  return (
    <AnimatePresence>
      {!sealOpened && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Physical Wedding Invitation Cover — Ananya & Karthik"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#080605] px-4 py-6"
        >
          {/* Ambient Candlelight Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(212,175,106,0.16) 0%, rgba(142,41,31,0.08) 32%, rgba(8,6,5,0.98) 72%)',
            }}
          />

          {/* Subtle Top Utility Row (Language + Skip) */}
          <div className="relative z-30 mb-4 flex w-full max-w-2xl items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]/85">
              {COUPLE_INFO.platformName.en}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#16110E]/85 px-3 py-1.5 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#F2D89B]"
              >
                <Languages className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                <span>{locale === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
              </button>
              <button
                type="button"
                onClick={openSeal}
                className="min-h-10 rounded-full border border-[#D4AF6A]/25 px-3 py-1.5 text-xs font-medium text-[#C4B39B] transition-colors hover:border-[#D4AF6A]/60 hover:text-[#F4ECE1]"
              >
                {locale === 'kn' ? 'ನೇರ ಪ್ರವೇಶ →' : 'Skip →'}
              </button>
            </div>
          </div>

          {/* 3D Physical Gatefold Card Stage */}
          <div
            className="relative z-20 w-full max-w-[640px]"
            style={{ perspective: '2000px' }}
          >
            <motion.div
              animate={
                isOpening && !reducedMotion
                  ? { scale: 1.04 }
                  : { scale: 1 }
              }
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto aspect-[4/5] w-full max-h-[76vh] sm:aspect-[16/11]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* INNER REVEAL CARD (Visible as the twin doors swing open) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#D4AF6A]/55 bg-gradient-to-b from-[#1E1611] via-[#140F0C] to-[#0E0B09] p-6 text-center shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF6A]/30"
                />
                <motion.div
                  initial={{ opacity: 0.35, scale: 0.94 }}
                  animate={
                    isOpening
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0.35, scale: 0.94 }
                  }
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className="relative z-10 px-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
                    {COUPLE_INFO.blessing[locale]}
                  </p>
                  <p className="mt-3 font-display text-4xl font-semibold text-[#F4ECE1] sm:text-5xl">
                    {COUPLE_INFO.bride.first[locale]}{' '}
                    <span className="font-normal text-[#D4AF6A]">&amp;</span>{' '}
                    {COUPLE_INFO.groom.first[locale]}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#F2D89B]">
                    {COUPLE_INFO.datesSummary[locale]}
                  </p>
                  <p className="mt-4 text-sm text-[#C4B39B]">
                    {personalization.honorific[locale]}
                  </p>
                </motion.div>
              </div>

              {/* LEFT GATEFOLD LEAF (Hinged on left edge) */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={
                  isOpening
                    ? { rotateY: -128 }
                    : { rotateY: 0 }
                }
                transition={{
                  duration: 1.15,
                  delay: 0.16,
                  ease: [0.65, 0, 0.35, 1],
                }}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
                onClick={handleOpenCard}
                className="absolute inset-y-0 left-0 z-20 w-1/2 cursor-pointer"
              >
                {/* Front Face of Left Leaf */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 overflow-hidden rounded-l-2xl border-y border-l border-r border-[#D4AF6A]/45 bg-gradient-to-br from-[#231913] via-[#17110D] to-[#110C09] shadow-[inset_-14px_0_28px_rgba(0,0,0,0.55)]"
                >
                  {/* Kasavu Gold Edge Strip */}
                  <div className="kasavu-pattern absolute inset-y-0 left-3 w-1.5 opacity-60" />
                  {/* Inner Gold Foil Frame (Left Half) */}
                  <div className="absolute inset-y-5 left-6 right-0 rounded-l-xl border-y border-l border-[#D4AF6A]/40" />
                  {/* Left Half of Temple Arch Filigree */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 400"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  >
                    <path
                      d="M200 48 C120 70 46 135 46 225 L46 365 L200 365"
                      fill="none"
                      stroke="#D4AF6A"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M200 72 C136 92 70 148 70 225 L70 345 L200 345"
                      fill="none"
                      stroke="#F2D89B"
                      strokeWidth="0.9"
                      strokeDasharray="4 6"
                    />
                  </svg>
                  {/* Embossed Monogram Half / Subtle Copy */}
                  <div className="flex h-full flex-col justify-between p-6 pr-8 text-right sm:p-8 sm:pr-10">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]/85">
                      {locale === 'kn' ? 'ಶುಭ ಲಗ್ನ ಪತ್ರಿಕೆ' : 'Lagna Patrika'}
                    </span>
                    <div className="my-auto pr-4">
                      <p className="font-display text-2xl font-semibold tracking-wide text-[#F4ECE1] sm:text-4xl">
                        {COUPLE_INFO.bride.first[locale]}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#C4B39B]">
                        Mysuru
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] text-[#C4B39B]/75 uppercase">
                      Feb 19–21
                    </span>
                  </div>
                </div>

                {/* Inner Lining (Back Face of Left Leaf when swung open) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-r-2xl border border-[#D4AF6A]/45 bg-gradient-to-br from-[#2B1F16] via-[#1B130E] to-[#120D0A] shadow-inner"
                >
                  <div className="absolute inset-4 rounded-xl border border-[#D4AF6A]/25" />
                </div>
              </motion.div>

              {/* RIGHT GATEFOLD LEAF (Hinged on right edge) */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={
                  isOpening
                    ? { rotateY: 128 }
                    : { rotateY: 0 }
                }
                transition={{
                  duration: 1.15,
                  delay: 0.16,
                  ease: [0.65, 0, 0.35, 1],
                }}
                style={{
                  transformOrigin: 'right center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
                onClick={handleOpenCard}
                className="absolute inset-y-0 right-0 z-20 w-1/2 cursor-pointer"
              >
                {/* Front Face of Right Leaf */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 overflow-hidden rounded-r-2xl border-y border-r border-l border-[#D4AF6A]/45 bg-gradient-to-bl from-[#231913] via-[#17110D] to-[#110C09] shadow-[inset_14px_0_28px_rgba(0,0,0,0.55)]"
                >
                  <div className="kasavu-pattern absolute inset-y-0 right-3 w-1.5 opacity-60" />
                  <div className="absolute inset-y-5 left-0 right-6 rounded-r-xl border-y border-r border-[#D4AF6A]/40" />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 400"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  >
                    <path
                      d="M0 48 C80 70 154 135 154 225 L154 365 L0 365"
                      fill="none"
                      stroke="#D4AF6A"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 72 C64 92 130 148 130 225 L130 345 L0 345"
                      fill="none"
                      stroke="#F2D89B"
                      strokeWidth="0.9"
                      strokeDasharray="4 6"
                    />
                  </svg>
                  <div className="flex h-full flex-col justify-between p-6 pl-8 text-left sm:p-8 sm:pl-10">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]/85">
                      {locale === 'kn' ? 'ಶುಭ ವಿವಾಹ' : 'Est. 2027'}
                    </span>
                    <div className="my-auto pl-4">
                      <p className="font-display text-2xl font-semibold tracking-wide text-[#F4ECE1] sm:text-4xl">
                        {COUPLE_INFO.groom.first[locale]}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#C4B39B]">
                        Bengaluru
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] text-[#C4B39B]/75 uppercase">
                      Chandanavana
                    </span>
                  </div>
                </div>

                {/* Inner Lining (Back Face of Right Leaf when swung open) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-l-2xl border border-[#D4AF6A]/45 bg-gradient-to-bl from-[#2B1F16] via-[#1B130E] to-[#120D0A] shadow-inner"
                >
                  <div className="absolute inset-4 rounded-xl border border-[#D4AF6A]/25" />
                </div>
              </motion.div>

              {/* CENTER BELLY-BAND GUEST NAMEPLATE + EMBOSSED WAX SEAL */}
              <motion.div
                animate={
                  isOpening
                    ? { opacity: 0, scale: 1.25, filter: 'blur(4px)' }
                    : { opacity: 1, scale: 1, filter: 'blur(0px)' }
                }
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center"
              >
                {/* Embossed Wax Seal Button */}
                <button
                  type="button"
                  onClick={handleOpenCard}
                  aria-label="Break wax seal and open physical wedding invitation card"
                  className="pointer-events-auto group relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#F2D89B]/85 bg-gradient-to-br from-[#A63529] via-[#7A1E16] to-[#4A100B] text-[#F2D89B] shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_36px_rgba(212,175,106,0.35)] transition-transform duration-300 hover:scale-108 active:scale-95 sm:h-28 sm:w-28"
                >
                  {/* Irregular Wax Rim Ring */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-full border border-dashed border-[#F2D89B]/60"
                  />
                  <span className="font-kn text-xl font-bold tracking-wider text-[#FCE7B2] sm:text-2xl">
                    ಶುಭ
                  </span>
                  <span className="mt-0.5 font-display text-[11px] font-semibold tracking-[0.22em] text-[#F2D89B] uppercase">
                    A · K
                  </span>
                </button>

                {/* Personalized Guest Nameplate Ribbon */}
                <div className="mt-5 max-w-[82%] rounded-full border border-[#D4AF6A]/45 bg-[#0E0B09]/92 px-5 py-2 text-center shadow-xl backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                    {personalization.isPersonalized
                      ? locale === 'kn'
                        ? 'ವಿಶೇಷ ಆಮಂತ್ರಣ'
                        : 'Personally Sealed For'
                      : locale === 'kn'
                        ? 'ಆತ್ಮೀಯ ಆಮಂತ್ರಣ'
                        : 'Cordially Sealed For'}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-xs font-semibold text-[#F4ECE1] sm:text-sm ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {personalization.partyName[locale]}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Tactile Prompt */}
          <motion.button
            type="button"
            onClick={handleOpenCard}
            animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
            className="relative z-30 mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#16110E]/85 px-5 py-2 text-xs font-semibold tracking-wider text-[#F2D89B] transition-colors hover:border-[#F2D89B] hover:bg-[#221913]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
            <span>
              {locale === 'kn'
                ? 'ಮುದ್ರೆಯನ್ನು ಒತ್ತಿ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ ತೆರೆಯಿರಿ'
                : 'Tap the Wax Seal or Card to Open Invitation'}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
