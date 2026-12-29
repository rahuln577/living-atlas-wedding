import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarHeart, Film, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { COUPLE_INFO } from '@/data/weddingData';
import {
  BrassBellIcon,
  GopuramArchReveal,
  KasavuDivider,
  TempleArchCornerOrnament,
} from '@/components/HeritageMotifs';
import { InteractiveDeepaRitual } from '@/components/LuxuryMechanics';

export function HeroSection() {
  const {
    locale,
    reducedMotion,
    personalization,
    bellPulseCount,
    ringBrassBell,
    goToLeaf,
  } = useApp();

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#0E0B09] text-[#F4ECE1]"
    >

      {/* Background Architectural Mandap Parallax Layer */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgY, willChange: 'transform' }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/media/hero-mandap.svg"
          alt=""
          className="h-full w-full object-cover opacity-65"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/72 via-[#0E0B09]/45 to-[#0E0B09]" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8">
        <motion.div
          style={reducedMotion ? undefined : { y: fgY, willChange: 'transform' }}
          className="mx-auto max-w-4xl rounded-t-[3rem] rounded-b-3xl border border-[#D4AF6A]/35 bg-[#120D0A]/84 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] backdrop-blur-md sm:rounded-t-[5.5rem] sm:p-10 lg:p-12"
        >
          {/* Gopuram Crest & Blessing */}
          <GopuramArchReveal className="flex flex-col items-center text-center">
            <TempleArchCornerOrnament className="mb-3 opacity-95" />

            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
              {COUPLE_INFO.blessing[locale]}
            </p>
            <p
              className={`mt-1.5 text-sm text-[#C4B39B] ${
                locale === 'kn' ? 'font-kn' : 'italic font-display text-base'
              }`}
            >
              {COUPLE_INFO.sanskritVerse[locale]}
            </p>

            {/* Couple Names */}
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-wide text-[#F4ECE1] sm:text-6xl lg:text-7xl">
              <span>{COUPLE_INFO.bride.first[locale]}</span>
              <span className="mx-3 font-normal text-[#D4AF6A] sm:mx-5">&amp;</span>
              <span>{COUPLE_INFO.groom.first[locale]}</span>
            </h1>

            <p className="mt-3 text-xs font-semibold tracking-[0.22em] text-[#F2D89B] uppercase sm:text-sm">
              {COUPLE_INFO.datesSummary[locale]}
            </p>
            <p className="mt-1 text-sm text-[#C4B39B]">
              {COUPLE_INFO.estateName[locale]}
            </p>
          </GopuramArchReveal>

          <KasavuDivider className="my-6" />

          {/* Personalized Guest Greeting Card */}
          <GopuramArchReveal
            delay={0.1}
            className="rounded-2xl border border-[#D4AF6A]/30 bg-[#1B140F]/92 p-5 text-center sm:p-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#0E0B09]/80 px-3.5 py-1 text-xs font-medium text-[#F2D89B]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {personalization.isPersonalized
                  ? locale === 'kn'
                    ? 'ವೈಯಕ್ತಿಕ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ'
                    : 'Personal Invitation'
                  : UI_COPY.hero.eyebrow[locale]}
              </span>
            </div>

            <h2
              className={`mt-3 font-display text-2xl font-semibold text-[#F4ECE1] sm:text-3xl ${
                locale === 'kn' ? 'font-kn' : ''
              }`}
            >
              {personalization.honorific[locale]}
            </h2>

            <p
              className={`mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#C4B39B] sm:text-base ${
                locale === 'kn' ? 'font-kn' : ''
              }`}
            >
              {personalization.greetingNote[locale]}
            </p>

            {/* Invited Ceremonies Pills */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                {UI_COPY.hero.invitedToLabel[locale]}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                {personalization.invitedCeremonies.map((ceremony) => (
                  <span
                    key={ceremony.id}
                    className="rounded-full border border-[#D4AF6A]/40 bg-[#0E0B09]/80 px-3.5 py-1.5 text-xs font-medium text-[#F4ECE1]"
                  >
                    {ceremony.title[locale]}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Hero Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={ringBrassBell}
                className="relative inline-flex min-h-12 items-center gap-2 rounded-full border border-[#D4AF6A]/65 bg-[#D4AF6A]/15 px-5 py-3 text-xs font-semibold text-[#F2D89B] transition-colors hover:bg-[#D4AF6A]/25"
              >
                <motion.span
                  key={bellPulseCount}
                  initial={reducedMotion ? false : { rotate: -18, scale: 1.2 }}
                  animate={reducedMotion ? undefined : { rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 14 }}
                >
                  <BrassBellIcon className="h-4 w-4" />
                </motion.span>
                <span>
                  {UI_COPY.hero.bellCue[locale]}
                  {bellPulseCount > 0 ? ` (${bellPulseCount})` : ''}
                </span>
              </button>

              <button
                type="button"
                onClick={() => goToLeaf('rsvp')}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0E0B09] shadow-lg transition-colors hover:bg-[#F2D89B]"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.hero.rsvpCta[locale]}</span>
              </button>

              <button
                type="button"
                onClick={() => goToLeaf('film-schedule')}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#0E0B09]/60 px-5 py-3 text-sm font-medium text-[#F4ECE1] transition-colors hover:border-[#F2D89B] hover:text-[#F2D89B]"
              >
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.hero.filmCta[locale]}</span>
              </button>
            </div>
          </GopuramArchReveal>

          {/* Interactive Panchadeepa (5 Sacred Brass Lamps) Ritual */}
          <InteractiveDeepaRitual />

          {/* Parents Lineage Footer */}
          <div className="mt-7 grid gap-3 border-t border-[#D4AF6A]/20 pt-5 text-center text-xs text-[#C4B39B] sm:grid-cols-2 sm:text-left">
            <p className={locale === 'kn' ? 'font-kn' : ''}>
              <strong className="font-semibold text-[#F2D89B]">
                {COUPLE_INFO.bride.full[locale]}
              </strong>{' '}
              — {COUPLE_INFO.bride.parents[locale]}
            </p>
            <p className={`sm:text-right ${locale === 'kn' ? 'font-kn' : ''}`}>
              <strong className="font-semibold text-[#F2D89B]">
                {COUPLE_INFO.groom.full[locale]}
              </strong>{' '}
              — {COUPLE_INFO.groom.parents[locale]}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
