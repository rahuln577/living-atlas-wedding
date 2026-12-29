import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Shirt, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { downloadIcsFile } from '@/utils/ics';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';
import { MagneticTiltCard } from '@/components/LuxuryMechanics';

export function ItinerarySection() {
  const { locale, reducedMotion, personalization, goToLeaf } = useApp();
  const ceremonies = personalization.invitedCeremonies;

  const availableDays = useMemo(() => {
    const map = new Map<number, string>();
    for (const c of ceremonies) {
      if (!map.has(c.dayNumber)) {
        map.set(c.dayNumber, c.dayLabel[locale]);
      }
    }
    return Array.from(map.entries()).map(([dayNumber, label]) => ({
      dayNumber,
      label,
    }));
  }, [ceremonies, locale]);

  const [selectedDay, setSelectedDay] = useState<'all' | number>('all');

  const visibleCeremonies = useMemo(() => {
    if (selectedDay === 'all') return ceremonies;
    return ceremonies.filter((c) => c.dayNumber === selectedDay);
  }, [ceremonies, selectedDay]);

  return (
    <section
      id="itinerary"
      aria-labelledby="itinerary-heading"
      className="border-b border-[#D4AF6A]/20 bg-[#110D0A] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            {UI_COPY.itinerary.eyebrow[locale]}
          </p>
          <h2
            id="itinerary-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.itinerary.heading[locale]}
          </h2>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />

          {personalization.isPersonalized && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#1B140F] px-4 py-1.5 text-xs font-medium text-[#F2D89B]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
              <span>{UI_COPY.itinerary.personalizedBanner[locale]}</span>
            </p>
          )}
        </GopuramArchReveal>

        {/* Spring-Driven Day Filter Tabs + Download All ICS */}
        <div className="mt-9 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            role="tablist"
            aria-label="Filter ceremonies by day"
            className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#D4AF6A]/30 bg-[#17120E] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDay === 'all'}
              onClick={() => setSelectedDay('all')}
              className={`relative min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                selectedDay === 'all'
                  ? 'text-[#0E0B09]'
                  : 'text-[#C4B39B] hover:text-[#F4ECE1]'
              }`}
            >
              {selectedDay === 'all' && (
                <motion.span
                  layoutId={reducedMotion ? undefined : 'itinerary-active-pill'}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 30 }
                  }
                  className="absolute inset-0 rounded-xl bg-[#D4AF6A]"
                />
              )}
              <span className="relative z-10">{UI_COPY.itinerary.allDays[locale]}</span>
            </button>

            {availableDays.map((day) => (
              <button
                key={day.dayNumber}
                type="button"
                role="tab"
                aria-selected={selectedDay === day.dayNumber}
                onClick={() => setSelectedDay(day.dayNumber)}
                className={`relative min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedDay === day.dayNumber
                    ? 'text-[#0E0B09]'
                    : 'text-[#C4B39B] hover:text-[#F4ECE1]'
                }`}
              >
                {selectedDay === day.dayNumber && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'itinerary-active-pill'}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#D4AF6A]"
                  />
                )}
                <span className="relative z-10">{day.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              downloadIcsFile(
                ceremonies,
                `living-atlas-${personalization.slug}-schedule.ics`,
                locale
              )
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4AF6A]/65 bg-[#1B140F] px-5 py-2.5 text-xs font-semibold text-[#F2D89B] transition-colors hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.itinerary.downloadAllIcs[locale]}</span>
          </button>
        </div>

        {/* Ceremony Cards with 3D Magnetic Tilt */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleCeremonies.map((ceremony, idx) => (
            <GopuramArchReveal key={ceremony.id} delay={idx * 0.06}>
              <MagneticTiltCard className="luxe-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#D4AF6A]/35 bg-[#140F0C] px-3 py-1 text-xs font-semibold text-[#F2D89B]">
                      {ceremony.dayLabel[locale]}
                    </span>
                    {ceremony.muhurthaTag && (
                      <span className="rounded-full border border-[#8E291F]/60 bg-[#8E291F]/25 px-3 py-1 text-xs font-semibold text-[#F8C8BE]">
                        {ceremony.muhurthaTag[locale]}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 font-display text-2xl font-semibold text-[#F4ECE1] sm:text-3xl ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {ceremony.title[locale]}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium text-[#D4AF6A] ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {ceremony.subtitle[locale]}
                  </p>

                  <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#C4B39B]">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                      <span>{ceremony.displayTime[locale]}</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                      <span>{ceremony.locationName[locale]}</span>
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed text-[#E4D8C7] ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {ceremony.description[locale]}
                  </p>

                  <div className="mt-4 space-y-2 rounded-2xl border border-[#D4AF6A]/20 bg-[#120D0A] p-4 text-xs">
                    <p className="flex items-start gap-2 text-[#E4D8C7]">
                      <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#F2D89B]">
                          {UI_COPY.itinerary.attireLabel[locale]}:{' '}
                        </strong>
                        {ceremony.attire[locale]}
                      </span>
                    </p>
                    <p className={`text-[#C4B39B] ${locale === 'kn' ? 'font-kn' : ''}`}>
                      <strong className="font-semibold text-[#F2D89B]">
                        {UI_COPY.itinerary.culturalNoteLabel[locale]}:{' '}
                      </strong>
                      {ceremony.culturalNote[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF6A]/20 pt-4">
                  <button
                    type="button"
                    onClick={() => goToLeaf('venue-stay')}
                    className="inline-flex min-h-11 items-center text-xs font-semibold text-[#D4AF6A] underline-offset-4 hover:text-[#F2D89B] hover:underline"
                  >
                    {locale === 'kn' ? 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ →' : 'View on Estate Map →'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(
                        [ceremony],
                        `living-atlas-${ceremony.id}.ics`,
                        locale
                      )
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4AF6A]/55 bg-[#16110E] px-4 py-2 text-xs font-semibold text-[#F4ECE1] transition-colors hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.itinerary.downloadSingleIcs[locale]}</span>
                  </button>
                </div>
              </MagneticTiltCard>
            </GopuramArchReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
