import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  Captions,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileJson,
  FileSpreadsheet,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  COUPLE_INFO,
  HOTEL_BLOCKS,
  TRANSIT_ROUTES,
  VIDEO_CHAPTERS,
} from '@/data/weddingData';
import { downloadIcsFile } from '@/utils/ics';
import {
  RsvpSubmissionSchema,
  type CeremonyId,
  type MealPreference,
  type RsvpSubmission,
} from '@/schemas';
import {
  defaultStorageAdapter,
  downloadTextFile,
  rsvpsToCsv,
} from '@/adapters/storageAdapter';
import {
  KasavuDivider,
  TempleArchCornerOrnament,
} from '@/components/HeritageMotifs';

/* ============================================================================
 * Shared Centered Letterpress Backdrop Wrapper (Unified across all 4 leaves)
 * ============================================================================ */
function LeafSanctuary({
  backdropSrc,
  children,
}: {
  backdropSrc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative my-auto flex w-full flex-col items-center justify-center px-5 py-5 text-center sm:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={backdropSrc}
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/78 via-[#110D0A]/65 to-[#0E0B09]/92" />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center">
        {children}
      </div>
    </div>
  );
}

/* ============================================================================
 * LEAF I — INVITATION (Serene Letterpress Centerpiece)
 * ============================================================================ */
export function WelcomeLeaf() {
  const { locale, personalization, ringBrassBell } = useApp();
  const [litLamps, setLitLamps] = useState<boolean[]>([
    true,
    false,
    true,
    false,
    false,
  ]);
  const litCount = litLamps.filter(Boolean).length;

  const toggleLamp = (idx: number) => {
    setLitLamps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    ringBrassBell();
  };

  return (
    <LeafSanctuary backdropSrc="/media/hero-mandap.svg">
      <TempleArchCornerOrnament className="mb-1 h-4 w-16 opacity-90" />

      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
        {COUPLE_INFO.blessing[locale]}
      </p>

      <h1 className="mt-2.5 font-display text-4xl font-semibold tracking-wide text-[#F4ECE1] sm:text-5xl">
        {COUPLE_INFO.bride.first[locale]}
        <span className="mx-3 font-normal text-[#D4AF6A]">&amp;</span>
        {COUPLE_INFO.groom.first[locale]}
      </h1>

      <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2D89B]">
        {COUPLE_INFO.datesSummary[locale]}
      </p>
      <p className="mt-0.5 text-xs text-[#C4B39B]">
        {COUPLE_INFO.estateName[locale]}
      </p>

      <KasavuDivider className="my-3.5 w-36" />

      <h2
        className={`font-display text-xl font-semibold text-[#F4ECE1] sm:text-2xl ${
          locale === 'kn' ? 'font-kn' : ''
        }`}
      >
        {personalization.honorific[locale]}
      </h2>
      <p
        className={`mt-1 max-w-md text-xs leading-relaxed text-[#C4B39B] ${
          locale === 'kn' ? 'font-kn' : ''
        }`}
      >
        {personalization.greetingNote[locale]}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
        {personalization.invitedCeremonies.map((c) => (
          <span
            key={c.id}
            className="rounded-full border border-[#D4AF6A]/40 bg-[#140F0C]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#F4ECE1]"
          >
            {c.title[locale]}
          </span>
        ))}
      </div>

      {/* Compact 5-Lamp Panchadeepa */}
      <div className="mt-4 flex flex-col items-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
          {litCount === 5
            ? locale === 'kn'
              ? 'ಮಂಗಳಮಯ · ಐದೂ ದೀಪಗಳು ಬೆಳಗಿವೆ'
              : 'Mangalam · All Five Deepas Lit'
            : locale === 'kn'
              ? `ಪಂಚದೀಪ ಬೆಳಗಿಸಿ (${litCount}/5)`
              : `Tap to Light a Brass Deepa (${litCount}/5)`}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          {litLamps.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleLamp(idx)}
              aria-pressed={isLit}
              aria-label={`Brass oil lamp ${idx + 1}: ${isLit ? 'lit' : 'unlit'}`}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                isLit
                  ? 'border-[#F2D89B]/75 bg-[#2A1D12] shadow-[0_0_16px_rgba(242,216,155,0.28)]'
                  : 'border-[#D4AF6A]/25 bg-[#16110E] hover:border-[#D4AF6A]/60'
              }`}
            >
              <svg viewBox="0 0 40 44" className="h-6 w-6">
                {isLit && (
                  <>
                    <circle cx="20" cy="15" r="10" fill="#F2B84B" fillOpacity="0.3" />
                    <path
                      d="M20 4 C24 11 25 16 20 21 C15 16 16 11 20 4 Z"
                      fill="#FFF2B8"
                      className="animate-flame origin-bottom"
                    />
                  </>
                )}
                <path
                  d="M8 26 Q20 35 32 26 L28 33 L12 33 Z"
                  fill={isLit ? '#D4AF6A' : '#6A5437'}
                />
                <rect
                  x="15"
                  y="33"
                  width="10"
                  height="4"
                  rx="1.5"
                  fill={isLit ? '#F2D89B' : '#53412B'}
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </LeafSanctuary>
  );
}

/* ============================================================================
 * LEAF II — WEDDING FILM & CEREMONIES (Simple Centered Card)
 * ============================================================================ */
const CHAPTER_PLATES: Record<string, string> = {
  engagement: '/media/ritual-jeerige-bella.svg',
  'pre-wedding': '/media/film-poster.svg',
  'family-blessings': '/media/ritual-saptapadi.svg',
};

export function FilmScheduleLeaf() {
  const { locale, reducedMotion, personalization } = useApp();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(24);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [theaterOpen, setTheaterOpen] = useState(false);

  const activeChapter =
    VIDEO_CHAPTERS.find(
      (ch) => currentTime >= ch.startSeconds && currentTime < ch.endSeconds
    ) ?? VIDEO_CHAPTERS[0];
  const activePlate = CHAPTER_PLATES[activeChapter.id] ?? '/media/film-poster.svg';

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reducedMotion || theaterOpen) {
      v.pause();
      setIsPlaying(false);
      return;
    }
    v.muted = true;
    v.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [reducedMotion, theaterOpen]);

  const togglePlay = useCallback(() => {
    const v = theaterOpen ? modalVideoRef.current : videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      v.pause();
      setIsPlaying(false);
    }
  }, [theaterOpen]);

  const toggleMute = useCallback(() => {
    const v = theaterOpen ? modalVideoRef.current : videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, [theaterOpen]);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(sec, duration || 24));
      const v = theaterOpen ? modalVideoRef.current : videoRef.current;
      if (v) v.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration, theaterOpen]
  );

  useEffect(() => {
    if (!theaterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheaterOpen(false);
      else if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight') seekTo(currentTime + 3);
      else if (e.key === 'ArrowLeft') seekTo(currentTime - 3);
      else if (e.key.toLowerCase() === 'm') toggleMute();
      else if (e.key.toLowerCase() === 'c') setCaptionsOn((c) => !c);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [theaterOpen, togglePlay, seekTo, currentTime, toggleMute]);

  return (
    <LeafSanctuary backdropSrc="/media/ritual-jeerige-bella.svg">
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
        {locale === 'kn' ? 'ವಿವಾಹ ಚಿತ್ರ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು' : 'Film & Celebrations'}
      </p>
      <h2 className="mt-1 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-4xl">
        {locale === 'kn' ? 'ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳ ವೇಳಾಪಟ್ಟಿ' : 'Three Days of Celebration'}
      </h2>

      <KasavuDivider className="my-2 w-32" />

      {/* Centered Compact 16:9 Wedding Film */}
      <div className="relative aspect-video w-full max-w-[290px] overflow-hidden rounded-2xl border border-[#D4AF6A]/45 bg-[#080605] shadow-xl sm:max-w-[310px]">
        <motion.img
          key={activePlate}
          src={activePlate}
          alt=""
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: 0.3, scale: 1.04 }}
          animate={
            reducedMotion
              ? { opacity: 0.6 }
              : { opacity: 0.62, scale: isPlaying ? 1.08 : 1.02 }
          }
          transition={{ duration: 6, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <video
          ref={videoRef}
          className="relative z-10 h-full w-full object-cover mix-blend-screen opacity-80"
          poster="/media/film-poster.svg"
          src="/media/wedding-film.mp4"
          playsInline
          muted={isMuted}
          loop
          preload="metadata"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration) setDuration(e.currentTarget.duration);
          }}
        >
          <track kind="captions" srcLang="en" label="English" src="/media/captions-en.vtt" />
          <track kind="captions" srcLang="kn" label="ಕನ್ನಡ" src="/media/captions-kn.vtt" />
        </video>

        {captionsOn && (
          <div className="pointer-events-none absolute inset-x-3 bottom-10 z-20 flex justify-center">
            <p className="line-clamp-1 rounded-md bg-[#0E0B09]/85 px-2.5 py-0.5 text-[10px] text-[#F4ECE1]">
              {activeChapter.title[locale]}
            </p>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-[#080605] to-transparent px-2.5 pb-2 pt-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause wedding film' : 'Play wedding film'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF6A] text-[#0E0B09]"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-0.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute film' : 'Mute film'}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#140F0C]/80 text-[#F4ECE1]"
            >
              {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={() => setCaptionsOn((c) => !c)}
              aria-label="Toggle captions"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#140F0C]/80 text-[#F2D89B]"
            >
              <Captions className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              videoRef.current?.pause();
              setTheaterOpen(true);
            }}
            aria-label="Open full-screen theater"
            className="inline-flex h-7 items-center gap-1 rounded-full border border-[#D4AF6A]/55 bg-[#140F0C]/85 px-2.5 text-[10px] font-semibold text-[#F2D89B] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Theater</span>
          </button>
        </div>
      </div>

      {/* Straight-to-the-Point Ceremony List */}
      <div className="mt-2.5 w-full divide-y divide-[#D4AF6A]/18 rounded-2xl border border-[#D4AF6A]/25 bg-[#140F0C]/85 px-4 py-0.5 text-left">
        {personalization.invitedCeremonies.map((ceremony) => (
          <div
            key={ceremony.id}
            className="flex items-center justify-between gap-3 py-1.5"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold text-[#F4ECE1] sm:text-base">
                {ceremony.title[locale]}
              </p>
              <p className="text-[10px] text-[#C4B39B]">
                <span className="text-[#D4AF6A]">{ceremony.dayLabel[locale]}</span> ·{' '}
                {ceremony.displayTime[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                downloadIcsFile([ceremony], `living-atlas-${ceremony.id}.ics`, locale)
              }
              aria-label={`Download calendar for ${ceremony.title.en}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/40 text-[#F2D89B] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
            >
              <CalendarPlus className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() =>
          downloadIcsFile(
            personalization.invitedCeremonies,
            `living-atlas-${personalization.slug}.ics`,
            locale
          )
        }
        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#F2D89B] hover:underline"
      >
        <CalendarPlus className="h-3.5 w-3.5 text-[#D4AF6A]" />
        <span>
          {locale === 'kn'
            ? 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ (.ics)'
            : 'Add Full Schedule to Calendar (.ics)'}
        </span>
      </button>

      {/* Theater Modal */}
      {theaterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-Screen Wedding Film Theater"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080605]/97 p-6 backdrop-blur-xl"
        >
          <div className="flex w-full max-w-4xl items-center justify-between pb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D89B]">
              {activeChapter.title[locale]}
            </span>
            <button
              type="button"
              onClick={() => setTheaterOpen(false)}
              aria-label="Close theater"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/50 text-[#F4ECE1] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF6A]/45 bg-black">
            <img
              src={activePlate}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-65"
            />
            <video
              ref={modalVideoRef}
              className="relative z-10 h-full w-full object-cover mix-blend-screen opacity-80"
              poster="/media/film-poster.svg"
              src="/media/wedding-film.mp4"
              autoPlay
              playsInline
              muted={isMuted}
              loop
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {VIDEO_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => seekTo(ch.startSeconds + 0.1)}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  ch.id === activeChapter.id
                    ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                    : 'border-[#D4AF6A]/35 text-[#C4B39B]'
                }`}
              >
                {ch.title[locale]}
              </button>
            ))}
          </div>
        </div>
      )}
    </LeafSanctuary>
  );
}

/* ============================================================================
 * LEAF III — VENUE & STAY (Simple Centered Card)
 * ============================================================================ */
export function VenueStayLeaf() {
  const { locale } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <LeafSanctuary backdropSrc="/media/ritual-saptapadi.svg">
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
        {locale === 'kn' ? 'ಸ್ಥಳ ಮತ್ತು ವಸತಿ' : 'Venue & Hospitality'}
      </p>
      <h2 className="mt-1 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-4xl">
        {COUPLE_INFO.estateName[locale]}
      </h2>
      <p className="mt-1 max-w-md text-xs text-[#C4B39B]">
        {COUPLE_INFO.estateAddress[locale]}
      </p>

      <a
        href={COUPLE_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#16110E] px-3.5 py-1 text-[11px] font-semibold text-[#F2D89B] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
      >
        <span>{locale === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'Open in Google Maps'}</span>
        <ExternalLink className="h-3 w-3" />
      </a>

      <KasavuDivider className="my-3.5 w-36" />

      {/* Straight-to-the-Point Transit Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] text-[#C4B39B]">
        {TRANSIT_ROUTES.map((t) => (
          <span
            key={t.id}
            className="rounded-full border border-[#D4AF6A]/25 bg-[#140F0C]/90 px-3 py-1"
          >
            <strong className="text-[#D4AF6A]">{t.title.en.split(' ')[0]}:</strong>{' '}
            {t.duration[locale]}
          </span>
        ))}
      </div>

      {/* Centered Partner Hotels & Shuttle List */}
      <div className="mt-3.5 w-full divide-y divide-[#D4AF6A]/18 rounded-2xl border border-[#D4AF6A]/25 bg-[#140F0C]/85 px-4 py-1 text-left">
        {HOTEL_BLOCKS.map((hotel) => (
          <div
            key={hotel.id}
            className="flex flex-col items-start gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
          >
            <div className="min-w-0">
              <p className="font-display text-base font-semibold leading-snug text-[#F4ECE1]">
                {hotel.name[locale]}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#C4B39B]">
                ₹{hotel.ratePerNightInr.toLocaleString('en-IN')}/night ·{' '}
                {hotel.roomsRemaining}/{hotel.totalBlock} left · Shuttles{' '}
                {hotel.shuttlePickups[0]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(hotel.bookingCode)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#120D0A] px-3 py-1 font-mono text-[11px] font-semibold text-[#F2D89B] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
            >
              {copiedCode === hotel.bookingCode ? (
                <Check className="h-3 w-3 text-[#9EE2B8]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{hotel.bookingCode}</span>
            </button>
          </div>
        ))}
      </div>
    </LeafSanctuary>
  );
}

/* ============================================================================
 * LEAF IV — RSVP (Simple Centered Card)
 * ============================================================================ */
export function RsvpLeaf() {
  const { locale, personalization, ringBrassBell } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [primaryName, setPrimaryName] = useState(
    personalization.isPersonalized ? personalization.partyName.en : ''
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState(true);
  const [partyCount, setPartyCount] = useState(1);
  const [plusOneName, setPlusOneName] = useState('');
  const [ceremoniesAttending, setCeremoniesAttending] = useState<CeremonyId[]>(
    personalization.invitedCeremonyIds
  );
  const [mealPreference, setMealPreference] = useState<MealPreference>(
    'banana_leaf_traditional'
  );
  const [needsShuttle, setNeedsShuttle] = useState(true);
  const [blessingNote, setBlessingNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<RsvpSubmission | null>(null);
  const [savedRsvps, setSavedRsvps] = useState<RsvpSubmission[]>([]);

  useEffect(() => {
    setPrimaryName(personalization.isPersonalized ? personalization.partyName.en : '');
    setCeremoniesAttending(personalization.invitedCeremonyIds);
  }, [personalization]);

  useEffect(() => {
    defaultStorageAdapter.listRsvps().then(setSavedRsvps);
  }, []);

  const handleNext = () => {
    if (step === 1) {
      if (primaryName.trim().length < 2 || !email.includes('@') || phone.trim().length < 8) {
        setError('Please enter your name, valid email, and phone number.');
        return;
      }
      setError(null);
      setStep(attending ? 2 : 3);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = RsvpSubmissionSchema.safeParse({
      id: `rsvp-${Date.now().toString(36)}`,
      submittedAtIso: new Date().toISOString(),
      guestSlug: personalization.slug,
      primaryName: primaryName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      attending,
      partyCount: attending ? partyCount : 0,
      plusOneName: attending && partyCount > 1 ? plusOneName.trim() : '',
      ceremoniesAttending: attending ? ceremoniesAttending : [],
      mealPreference,
      dietaryNotes: '',
      needsShuttle: attending ? needsShuttle : false,
      hotelPreference: personalization.defaultHotelCode ?? '',
      blessingNote: blessingNote.trim(),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check your details.');
      setStep(1);
      return;
    }
    const saved = await defaultStorageAdapter.saveRsvp(parsed.data);
    setSavedRsvps(await defaultStorageAdapter.listRsvps());
    setConfirmed(saved);
    setError(null);
    ringBrassBell();
  };

  return (
    <LeafSanctuary backdropSrc="/media/gallery-rituals.svg">
      <TempleArchCornerOrnament className="mb-1 h-4 w-16 opacity-90" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
        {locale === 'kn' ? 'ದಯವಿಟ್ಟು ಹಾಜರಾತಿ ತಿಳಿಸಿ' : 'Respond Kindly'}
      </p>
      <h2 className="mt-1 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-4xl">
        {locale === 'kn' ? 'ನಿಮ್ಮ ಹಾಜರಾತಿ (RSVP)' : 'Confirm Your Presence'}
      </h2>

      <KasavuDivider className="my-3.5 w-36" />

      {confirmed ? (
        <div className="w-full rounded-2xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 p-5 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#9EE2B8]" />
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4ECE1]">
            Dhanyavaadagalu, {confirmed.primaryName}
          </h3>
          <p className="mt-1 text-xs text-[#C4B39B]">
            Your response is saved locally. Export the ledger anytime below.
          </p>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setStep(1);
            }}
            className="mt-3 rounded-full border border-[#D4AF6A]/50 px-4 py-1.5 text-xs font-semibold text-[#F2D89B]"
          >
            Add Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="w-full space-y-3">
          <div className="flex items-center justify-center gap-2 text-[11px] font-semibold">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`rounded-full border px-3 py-0.5 ${
                  step === n
                    ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                    : 'border-[#D4AF6A]/25 text-[#C4B39B]'
                }`}
              >
                {n === 1 ? '1. Guest' : n === 2 ? '2. Dining' : '3. Blessing'}
              </span>
            ))}
          </div>

          {step === 1 && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                aria-label="Full Name"
                value={primaryName}
                onChange={(e) => setPrimaryName(e.target.value)}
                placeholder="Full Name *"
                className="h-10 rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 px-3 text-sm text-[#F4ECE1]"
              />
              <input
                type="email"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="h-10 rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 px-3 text-sm text-[#F4ECE1]"
              />
              <input
                type="tel"
                aria-label="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Phone *"
                className="h-10 rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 px-3 text-sm text-[#F4ECE1]"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`h-10 rounded-xl border text-xs font-semibold ${
                    attending
                      ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                      : 'border-[#D4AF6A]/30 bg-[#140F0C]/90 text-[#C4B39B]'
                  }`}
                >
                  Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`h-10 rounded-xl border text-xs font-semibold ${
                    !attending
                      ? 'border-[#F8C8BE]/50 bg-[#8E291F] text-[#F4ECE1]'
                      : 'border-[#D4AF6A]/30 bg-[#140F0C]/90 text-[#C4B39B]'
                  }`}
                >
                  Blessings
                </button>
              </div>
              {attending && (
                <>
                  <select
                    aria-label="Party size"
                    value={partyCount}
                    onChange={(e) => setPartyCount(Number(e.target.value))}
                    className="h-10 rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 px-3 text-sm text-[#F4ECE1]"
                  >
                    {Array.from({ length: personalization.maxGuests }, (_, i) => i + 1).map(
                      (num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      )
                    )}
                  </select>
                  {personalization.allowPlusOne && partyCount > 1 && (
                    <input
                      type="text"
                      aria-label="Plus one name"
                      value={plusOneName}
                      onChange={(e) => setPlusOneName(e.target.value)}
                      placeholder="Plus-One / Guest Name"
                      className="h-10 rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 px-3 text-sm text-[#F4ECE1]"
                    />
                  )}
                </>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2.5 text-left">
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ['banana_leaf_traditional', 'Traditional Bale Ele Oota'],
                    ['jain_sattvik', 'Jain Sattvik (No Onion/Garlic)'],
                    ['south_indian_veg', 'South Indian Vegetarian'],
                    ['vegan_allergy_friendly', 'Vegan / Allergy-Friendly'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setMealPreference(val)}
                    className={`h-10 rounded-xl border px-3 text-left text-xs font-semibold ${
                      mealPreference === val
                        ? 'border-[#F2D89B] bg-[#241B14] text-[#F2D89B]'
                        : 'border-[#D4AF6A]/25 bg-[#140F0C]/90 text-[#C4B39B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#D4AF6A]/25 bg-[#140F0C]/90 px-3 py-2 text-xs text-[#F4ECE1]">
                <input
                  type="checkbox"
                  checked={needsShuttle}
                  onChange={(e) => setNeedsShuttle(e.target.checked)}
                  className="h-4 w-4 accent-[#D4AF6A]"
                />
                <span>Include our party in the Metro / Hotel shuttle schedule</span>
              </label>
            </div>
          )}

          {step === 3 && (
            <textarea
              rows={3}
              aria-label="Ashirvada blessing note"
              value={blessingNote}
              onChange={(e) => setBlessingNote(e.target.value)}
              placeholder="Write a warm Ashirvada blessing for Ananya & Karthik (optional)..."
              className="w-full rounded-2xl border border-[#D4AF6A]/35 bg-[#140F0C]/90 p-3 text-sm text-[#F4ECE1]"
            />
          )}

          {error && <p className="text-center text-xs text-[#F8C8BE]">{error}</p>}

          <div className="flex items-center justify-between pt-1">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step === 3 && !attending ? 1 : ((step - 1) as 1 | 2))}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[#D4AF6A]/45 px-4 text-xs font-semibold text-[#F4ECE1]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savedRsvps.length === 0}
                  onClick={() =>
                    downloadTextFile(
                      JSON.stringify(savedRsvps, null, 2),
                      'living-atlas-rsvps.json',
                      'application/json'
                    )
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-[#D4AF6A]/30 px-3 text-[11px] text-[#C4B39B] disabled:opacity-35"
                >
                  <FileJson className="h-3.5 w-3.5" />
                  <span>JSON ({savedRsvps.length})</span>
                </button>
                <button
                  type="button"
                  disabled={savedRsvps.length === 0}
                  onClick={() =>
                    downloadTextFile(
                      rsvpsToCsv(savedRsvps),
                      'living-atlas-rsvps.csv',
                      'text/csv'
                    )
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-[#D4AF6A]/30 px-3 text-[11px] text-[#C4B39B] disabled:opacity-35"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>CSV</span>
                </button>
              </div>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex h-10 items-center gap-1 rounded-full bg-[#D4AF6A] px-5 text-xs font-semibold text-[#0E0B09] hover:bg-[#F2D89B]"
              >
                <span>Continue</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#D4AF6A] px-5 text-xs font-semibold text-[#0E0B09] hover:bg-[#F2D89B]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Confirm RSVP</span>
              </button>
            )}
          </div>
        </form>
      )}
    </LeafSanctuary>
  );
}
