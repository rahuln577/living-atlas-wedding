import { useState } from 'react';
import { Bus, Check, Clock, Copy, Hotel, KeyRound } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { HOTEL_BLOCKS } from '@/data/weddingData';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';
import { MagneticTiltCard } from '@/components/LuxuryMechanics';

export function ShuttleHotelSection() {
  const { locale, personalization } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      setCopiedCode(code);
    }
  };

  const statusMeta = {
    available: {
      en: 'Rooms Available',
      kn: 'ಕೊಠಡಿಗಳು ಲಭ್ಯವಿವೆ',
      classes: 'bg-[#2E5440]/25 text-[#9EE2B8] border-[#2E5440]/60',
    },
    filling_fast: {
      en: 'Filling Fast',
      kn: 'ವೇಗವಾಗಿ ಭರ್ತಿಯಾಗುತ್ತಿದೆ',
      classes: 'bg-[#D4AF6A]/20 text-[#F2D89B] border-[#D4AF6A]/50',
    },
    waitlist: {
      en: 'Waitlist Only',
      kn: 'ವೇಯ್ಟ್‌ಲಿಸ್ಟ್ ಮಾತ್ರ',
      classes: 'bg-[#8E291F]/28 text-[#F8C8BE] border-[#8E291F]/55',
    },
  } as const;

  return (
    <section
      id="stay"
      aria-labelledby="stay-heading"
      className="border-y border-[#D4AF6A]/20 bg-[#130E0B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            {UI_COPY.stay.eyebrow[locale]}
          </p>
          <h2
            id="stay-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.stay.heading[locale]}
          </h2>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />
        </GopuramArchReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {HOTEL_BLOCKS.map((hotel, idx) => {
            const meta = statusMeta[hotel.status];
            const isRecommended =
              personalization.defaultHotelCode === hotel.bookingCode;
            const occupancyPct = Math.round(
              ((hotel.totalBlock - hotel.roomsRemaining) / hotel.totalBlock) * 100
            );

            return (
              <GopuramArchReveal key={hotel.id} delay={idx * 0.06}>
                <MagneticTiltCard
                  className={`luxe-card flex h-full flex-col justify-between rounded-3xl p-6 ${
                    isRecommended ? 'ring-2 ring-[#D4AF6A]/55' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${meta.classes}`}
                      >
                        {meta[locale]}
                      </span>
                      <span className="text-xs font-semibold text-[#F2D89B]">
                        ₹{hotel.ratePerNightInr.toLocaleString('en-IN')} / night
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-2.5">
                      <Hotel className="mt-1 h-5 w-5 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#F4ECE1]">
                          {hotel.name[locale]}
                        </h3>
                        <p className="text-xs text-[#C4B39B]">
                          {hotel.distance[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs text-[#C4B39B]">
                        <span>
                          {hotel.roomsRemaining} / {hotel.totalBlock}{' '}
                          {locale === 'kn' ? 'ಕೊಠಡಿಗಳು ಬಾಕಿ' : 'rooms left'}
                        </span>
                        <span className="font-medium text-[#F2D89B]">
                          {occupancyPct}% booked
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#0E0B09]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8E6920] to-[#F2D89B]"
                          style={{ width: `${occupancyPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 space-y-1.5 rounded-2xl border border-[#D4AF6A]/20 bg-[#120D0A] p-3.5 text-xs text-[#E4D8C7]">
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                        <span>{hotel.checkInWindow[locale]}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                        <span>{hotel.checkOutWindow[locale]}</span>
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
                        <Bus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{UI_COPY.stay.shuttleTimings[locale]}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#C4B39B]">
                        {hotel.boardingBay[locale]}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {hotel.shuttlePickups.map((time) => (
                          <span
                            key={time}
                            className="rounded-lg border border-[#D4AF6A]/30 bg-[#120D0A] px-2.5 py-1 text-xs font-medium tabular-nums text-[#F4ECE1]"
                          >
                            {time}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#D4AF6A]/20 pt-4">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#F2D89B]">
                      <KeyRound className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                      <span>{hotel.bookingCode}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(hotel.bookingCode)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/50 bg-[#140F0C] px-3.5 py-2 text-xs font-semibold text-[#F4ECE1] transition-colors hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
                    >
                      {copiedCode === hotel.bookingCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#9EE2B8]" aria-hidden="true" />
                          <span>{UI_COPY.stay.copied[locale]}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{UI_COPY.stay.copyCode[locale]}</span>
                        </>
                      )}
                    </button>
                  </div>
                </MagneticTiltCard>
              </GopuramArchReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
