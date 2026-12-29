import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Captions,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { VIDEO_CHAPTERS } from '@/data/weddingData';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';

const CHAPTER_PLATES: Record<string, string> = {
  engagement: '/media/ritual-jeerige-bella.svg',
  'pre-wedding': '/media/film-poster.svg',
  'family-blessings': '/media/ritual-saptapadi.svg',
};

export function VideoShowcase() {
  const { locale, reducedMotion } = useApp();
  const inlineVideoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(24);
  const [theaterOpen, setTheaterOpen] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);

  const activeChapter =
    VIDEO_CHAPTERS.find(
      (ch) => currentTime >= ch.startSeconds && currentTime < ch.endSeconds
    ) ?? VIDEO_CHAPTERS[0];

  const activePlate = CHAPTER_PLATES[activeChapter.id] ?? '/media/film-poster.svg';
  const progressPct = Math.min(100, (currentTime / (duration || 24)) * 100);

  useEffect(() => {
    const video = inlineVideoRef.current;
    if (!video) return;
    if (reducedMotion || theaterOpen) {
      video.pause();
      setIsPlaying(false);
      return;
    }
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [reducedMotion, theaterOpen]);

  const getActiveVideo = useCallback(
    () => (theaterOpen ? modalVideoRef.current : inlineVideoRef.current),
    [theaterOpen]
  );

  const togglePlay = useCallback(() => {
    const video = getActiveVideo();
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [getActiveVideo]);

  const toggleMute = useCallback(() => {
    const video = getActiveVideo();
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, [getActiveVideo]);

  const seekTo = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(seconds, duration || 24));
      const video = getActiveVideo();
      if (video) {
        video.currentTime = clamped;
      }
      setCurrentTime(clamped);
    },
    [duration, getActiveVideo]
  );

  const openTheater = () => {
    const inlineTime = inlineVideoRef.current?.currentTime ?? currentTime;
    inlineVideoRef.current?.pause();
    setTheaterOpen(true);
    setTimeout(() => {
      if (modalVideoRef.current) {
        modalVideoRef.current.currentTime = inlineTime;
        modalVideoRef.current.muted = isMuted;
        modalVideoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      closeBtnRef.current?.focus();
    }, 60);
  };

  const closeTheater = useCallback(() => {
    const modalTime = modalVideoRef.current?.currentTime ?? currentTime;
    modalVideoRef.current?.pause();
    setTheaterOpen(false);
    if (inlineVideoRef.current) {
      inlineVideoRef.current.currentTime = modalTime;
    }
  }, [currentTime]);

  useEffect(() => {
    if (!theaterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeTheater();
      } else if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seekTo(currentTime + 3);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seekTo(currentTime - 3);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleMute();
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setCaptionsOn((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [theaterOpen, closeTheater, togglePlay, seekTo, currentTime, toggleMute]);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = Math.floor(sec % 60);
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section
      id="film"
      aria-labelledby="film-heading"
      className="sandalwood-grain relative bg-[#0E0B09] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            {UI_COPY.film.eyebrow[locale]}
          </p>
          <h2
            id="film-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.film.heading[locale]}
          </h2>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />
        </GopuramArchReveal>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Responsive 16:9 Cinema Video Frame */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF6A]/45 bg-[#080605] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
              <div className="relative aspect-video w-full overflow-hidden bg-[#080605]">
                {/* Synchronized Editorial Scene Plate blended with the real MP4 video */}
                <motion.img
                  key={activePlate}
                  src={activePlate}
                  alt=""
                  aria-hidden="true"
                  initial={reducedMotion ? false : { opacity: 0.25, scale: 1.04 }}
                  animate={
                    reducedMotion
                      ? { opacity: 0.58 }
                      : { opacity: 0.62, scale: isPlaying ? 1.1 : 1.02 }
                  }
                  transition={{ duration: 6, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />

                <video
                  ref={inlineVideoRef}
                  className="relative z-10 h-full w-full object-cover mix-blend-screen opacity-80"
                  poster="/media/film-poster.svg"
                  src="/media/wedding-film.mp4"
                  playsInline
                  muted={isMuted}
                  loop
                  preload="metadata"
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => {
                    if (e.currentTarget.duration) {
                      setDuration(e.currentTarget.duration);
                    }
                  }}
                >
                  <track
                    kind="captions"
                    srcLang="en"
                    label="English"
                    src="/media/captions-en.vtt"
                    default={locale === 'en'}
                  />
                  <track
                    kind="captions"
                    srcLang="kn"
                    label="ಕನ್ನಡ"
                    src="/media/captions-kn.vtt"
                    default={locale === 'kn'}
                  />
                </video>

                {/* Preview Film Badge */}
                <div className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#0E0B09]/78 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2D89B] backdrop-blur-sm">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isPlaying ? 'bg-[#D4AF6A] animate-pulse' : 'bg-[#8E291F]'
                    }`}
                  />
                  <span>Temporary Preview Reel · 24s</span>
                </div>

                {/* Live Chapter Caption Overlay */}
                {captionsOn && (
                  <div className="pointer-events-none absolute inset-x-4 bottom-20 z-20 flex justify-center sm:bottom-24">
                    <div className="max-w-xl rounded-xl border border-[#D4AF6A]/35 bg-[#0E0B09]/84 px-4 py-2 text-center backdrop-blur-md">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D89B]">
                        {activeChapter.title[locale]}
                      </p>
                      <p
                        className={`mt-0.5 text-xs text-[#F4ECE1] sm:text-sm ${
                          locale === 'kn' ? 'font-kn' : ''
                        }`}
                      >
                        {activeChapter.caption[locale]}
                      </p>
                    </div>
                  </div>
                )}

                {/* Interactive Timeline Progress Bar + Controls */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#080605] via-[#0E0B09]/85 to-transparent px-3 pb-3 pt-7 sm:px-5">
                  <div className="mb-2.5 flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={duration || 24}
                      step={0.1}
                      value={currentTime}
                      aria-label="Seek wedding film timeline"
                      onChange={(e) => seekTo(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-[#D4AF6A]"
                      style={{
                        background: `linear-gradient(to right, #D4AF6A ${progressPct}%, rgba(212,175,106,0.22) ${progressPct}%)`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause wedding film' : 'Play wedding film'}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#D4AF6A] text-[#0E0B09] transition-colors hover:bg-[#F2D89B]"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? 'Unmute film' : 'Mute film'}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#140F0C]/80 text-[#F4ECE1] hover:border-[#F2D89B]"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setCaptionsOn((v) => !v)}
                        aria-pressed={captionsOn}
                        aria-label="Toggle captions"
                        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border transition-colors ${
                          captionsOn
                            ? 'border-[#F2D89B] bg-[#D4AF6A]/25 text-[#F2D89B]'
                            : 'border-[#D4AF6A]/35 bg-[#140F0C]/80 text-[#C4B39B]'
                        }`}
                      >
                        <Captions className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <span className="ml-1 text-xs font-medium tabular-nums text-[#C4B39B]">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={openTheater}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4AF6A]/65 bg-[#140F0C]/90 px-4 py-2 text-xs font-semibold text-[#F2D89B] transition-colors hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {UI_COPY.film.openTheater[locale]}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter Markers Sidebar */}
          <div className="space-y-3 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              {UI_COPY.film.chaptersHeading[locale]}
            </h3>
            <div className="space-y-2.5">
              {VIDEO_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => seekTo(chapter.startSeconds + 0.1)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-[#F2D89B] bg-[#221913] text-[#F4ECE1] shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
                        : 'border-[#D4AF6A]/22 bg-[#16110E] text-[#C4B39B] hover:border-[#D4AF6A]/60 hover:text-[#F4ECE1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          isActive ? 'text-[#F2D89B]' : 'text-[#F4ECE1]'
                        } ${locale === 'kn' ? 'font-kn' : ''}`}
                      >
                        {chapter.title[locale]}
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-[#D4AF6A]">
                        {formatTime(chapter.startSeconds)}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed text-[#C4B39B] ${
                        locale === 'kn' ? 'font-kn' : ''
                      }`}
                    >
                      {chapter.caption[locale]}
                    </p>
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-[#D4AF6A]">
                      {chapter.location[locale]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Theater Modal */}
      {theaterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Film Full-Screen Theater"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080605]/97 p-4 backdrop-blur-xl sm:p-8"
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-3 text-[#F4ECE1]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D89B]">
                {activeChapter.title[locale]}
              </p>
              <p className="text-xs text-[#C4B39B]">
                {UI_COPY.film.keyboardHint[locale]}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeTheater}
              aria-label="Close theater modal"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D4AF6A]/55 bg-[#16110E] text-[#F4ECE1] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl border border-[#D4AF6A]/50 bg-black shadow-2xl">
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
              playsInline
              muted={isMuted}
              loop
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            >
              <track
                kind="captions"
                srcLang="en"
                label="English"
                src="/media/captions-en.vtt"
              />
              <track
                kind="captions"
                srcLang="kn"
                label="ಕನ್ನಡ"
                src="/media/captions-kn.vtt"
              />
            </video>

            {captionsOn && (
              <div className="pointer-events-none absolute inset-x-6 bottom-6 z-20 flex justify-center">
                <p
                  className={`max-w-2xl rounded-xl border border-[#D4AF6A]/35 bg-[#0E0B09]/90 px-5 py-2.5 text-center text-sm text-[#F4ECE1] sm:text-base ${
                    locale === 'kn' ? 'font-kn' : ''
                  }`}
                >
                  {activeChapter.caption[locale]}
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0E0B09]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 px-4 py-2 text-xs font-medium text-[#F4ECE1]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCaptionsOn((v) => !v)}
                aria-pressed={captionsOn}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 px-4 py-2 text-xs font-medium text-[#F2D89B]"
              >
                <Captions className="h-4 w-4" />
                <span>{captionsOn ? 'Captions On' : 'Captions Off'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {VIDEO_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => seekTo(ch.startSeconds + 0.1)}
                  className={`min-h-11 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                    ch.id === activeChapter.id
                      ? 'bg-[#F2D89B] text-[#0E0B09]'
                      : 'border border-[#D4AF6A]/35 text-[#C4B39B] hover:border-[#F2D89B]'
                  }`}
                >
                  {ch.title[locale]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
