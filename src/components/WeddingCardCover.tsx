import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { COUPLE_INFO } from '@/data/weddingData';

/**
 * Physical 3D Gatefold Karnataka Wedding Invitation Cover
 * in Hand-Pressed Alabaster Cotton, Antique Rose-Bronze Filigree,
 * Malnad Forest Emerald typography, and a Royal Garnet Wax Seal.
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#E8E4DC] px-4 py-6"
        >
          {/* Soft Daylight Limestone Studio Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, #FAF8F4 0%, #EDEAE4 45%, #DCD6CB 100%)',
            }}
          />

          {/* Subtle Top Row (Brand + Language + Skip) */}
          <div className="relative z-30 mb-4 flex w-full max-w-2xl items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-[0.24em] text-[#1F4E3D]">
              {COUPLE_INFO.platformName.en}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#A3684F]/35 bg-[#FAF8F4]/90 px-3 py-1.5 text-xs font-semibold text-[#1A211D] shadow-xs transition-colors hover:border-[#1F4E3D]"
              >
                <Languages className="h-3.5 w-3.5 text-[#1F4E3D]" aria-hidden="true" />
                <span>{locale === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
              </button>
              <button
                type="button"
                onClick={openSeal}
                className="min-h-9 rounded-full border border-[#A3684F]/30 px-3 py-1.5 text-xs font-medium text-[#525853] transition-colors hover:border-[#1F4E3D] hover:text-[#1A211D]"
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
                isOpening && !reducedMotion ? { scale: 1.04 } : { scale: 1 }
              }
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto aspect-[4/5] max-h-[76vh] w-full sm:aspect-[16/11]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* INNER REVEAL CARD */}
              <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#A3684F]/35 bg-gradient-to-b from-[#FAF8F4] to-[#F3EFE8] p-6 text-center shadow-[0_28px_70px_rgba(26,33,29,0.18)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#A3684F]/25"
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F4E3D]">
                    {COUPLE_INFO.blessing[locale]}
                  </p>
                  <p className="mt-3 font-display text-4xl font-semibold text-[#1A211D] sm:text-5xl">
                    {COUPLE_INFO.bride.first[locale]}{' '}
                    <span className="font-normal text-[#A3684F]">&amp;</span>{' '}
                    {COUPLE_INFO.groom.first[locale]}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#1F4E3D]">
                    {COUPLE_INFO.datesSummary[locale]}
                  </p>
                  <p className="mt-4 text-sm text-[#525853]">
                    {personalization.honorific[locale]}
                  </p>
                </motion.div>
              </div>

              {/* LEFT GATEFOLD LEAF */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={isOpening ? { rotateY: -128 } : { rotateY: 0 }}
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
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 overflow-hidden rounded-l-2xl border-y border-l border-r border-[#A3684F]/35 bg-gradient-to-br from-[#FAF8F4] via-[#F4F0E9] to-[#EAE4DA] shadow-[inset_-10px_0_22px_rgba(26,33,29,0.08)]"
                >
                  <div className="kasavu-pattern absolute inset-y-0 left-3 w-1.5 opacity-60" />
                  <div className="absolute inset-y-5 left-6 right-0 rounded-l-xl border-y border-l border-[#A3684F]/30" />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 400"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  >
                    <path
                      d="M200 48 C120 70 46 135 46 225 L46 365 L200 365"
                      fill="none"
                      stroke="#A3684F"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M200 72 C136 92 70 148 70 225 L70 345 L200 345"
                      fill="none"
                      stroke="#1F4E3D"
                      strokeWidth="0.9"
                      strokeDasharray="4 6"
                    />
                  </svg>
                  <div className="flex h-full flex-col justify-between p-6 pr-8 text-right sm:p-8 sm:pr-10">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#1F4E3D]">
                      {locale === 'kn' ? 'ಶುಭ ಲಗ್ನ ಪತ್ರಿಕೆ' : 'Lagna Patrika'}
                    </span>
                    <div className="my-auto pr-4">
                      <p className="font-display text-2xl font-semibold tracking-wide text-[#1A211D] sm:text-4xl">
                        {COUPLE_INFO.bride.first[locale]}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#A3684F]">
                        Mysuru
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] text-[#525853] uppercase">
                      Feb 19–21
                    </span>
                  </div>
                </div>

                {/* Inner Cotton Lining */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-r-2xl border border-[#A3684F]/30 bg-gradient-to-br from-[#EFEBE2] to-[#E6E0D5] shadow-inner"
                >
                  <div className="absolute inset-4 rounded-xl border border-[#1F4E3D]/15" />
                </div>
              </motion.div>

              {/* RIGHT GATEFOLD LEAF */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={isOpening ? { rotateY: 128 } : { rotateY: 0 }}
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
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 overflow-hidden rounded-r-2xl border-y border-r border-l border-[#A3684F]/35 bg-gradient-to-bl from-[#FAF8F4] via-[#F4F0E9] to-[#EAE4DA] shadow-[inset_10px_0_22px_rgba(26,33,29,0.08)]"
                >
                  <div className="kasavu-pattern absolute inset-y-0 right-3 w-1.5 opacity-60" />
                  <div className="absolute inset-y-5 left-0 right-6 rounded-r-xl border-y border-r border-[#A3684F]/30" />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 400"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  >
                    <path
                      d="M0 48 C80 70 154 135 154 225 L154 365 L0 365"
                      fill="none"
                      stroke="#A3684F"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 72 C64 92 130 148 130 225 L130 345 L0 345"
                      fill="none"
                      stroke="#1F4E3D"
                      strokeWidth="0.9"
                      strokeDasharray="4 6"
                    />
                  </svg>
                  <div className="flex h-full flex-col justify-between p-6 pl-8 text-left sm:p-8 sm:pl-10">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#1F4E3D]">
                      {locale === 'kn' ? 'ಶುಭ ವಿವಾಹ' : 'Est. 2027'}
                    </span>
                    <div className="my-auto pl-4">
                      <p className="font-display text-2xl font-semibold tracking-wide text-[#1A211D] sm:text-4xl">
                        {COUPLE_INFO.groom.first[locale]}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#A3684F]">
                        Bengaluru
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] text-[#525853] uppercase">
                      Chandanavana
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-l-2xl border border-[#A3684F]/30 bg-gradient-to-bl from-[#EFEBE2] to-[#E6E0D5] shadow-inner"
                >
                  <div className="absolute inset-4 rounded-xl border border-[#1F4E3D]/15" />
                </div>
              </motion.div>

              {/* CENTER ROYAL GARNET WAX SEAL + GUEST NAMEPLATE */}
              <motion.div
                animate={
                  isOpening
                    ? { opacity: 0, scale: 1.25, filter: 'blur(4px)' }
                    : { opacity: 1, scale: 1, filter: 'blur(0px)' }
                }
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center"
              >
                <button
                  type="button"
                  onClick={handleOpenCard}
                  aria-label="Break wax seal and open physical wedding invitation card"
                  className="pointer-events-auto group relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#E6C7B5] bg-gradient-to-br from-[#8F2B27] via-[#7C2320] to-[#571614] text-[#FAF8F4] shadow-[0_14px_34px_rgba(26,33,29,0.3)] transition-transform duration-300 hover:scale-108 active:scale-95 sm:h-28 sm:w-28"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-full border border-dashed border-[#E6C7B5]/65"
                  />
                  <span className="font-kn text-xl font-bold tracking-wider text-[#FAF8F4] sm:text-2xl">
                    ಶುಭ
                  </span>
                  <span className="mt-0.5 font-display text-[11px] font-semibold tracking-[0.22em] text-[#E6C7B5] uppercase">
                    A · K
                  </span>
                </button>

                <div className="mt-5 max-w-[82%] rounded-full border border-[#A3684F]/35 bg-[#FAF8F4]/95 px-5 py-2 text-center shadow-md backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1F4E3D]">
                    {personalization.isPersonalized
                      ? locale === 'kn'
                        ? 'ವಿಶೇಷ ಆಮಂತ್ರಣ'
                        : 'Personally Sealed For'
                      : locale === 'kn'
                        ? 'ಆತ್ಮೀಯ ಆಮಂತ್ರಣ'
                        : 'Cordially Sealed For'}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-xs font-semibold text-[#1A211D] sm:text-sm ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {personalization.partyName[locale]}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.button
            type="button"
            onClick={handleOpenCard}
            animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
            className="relative z-30 mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1F4E3D]/35 bg-[#FAF8F4]/90 px-5 py-2 text-xs font-semibold tracking-wider text-[#1F4E3D] shadow-sm transition-colors hover:bg-[#1F4E3D] hover:text-[#FAF8F4]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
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
