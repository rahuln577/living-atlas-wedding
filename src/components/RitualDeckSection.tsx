import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { RITUAL_DECK } from '@/data/weddingData';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';

export function RitualDeckSection() {
  const { locale, reducedMotion } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = RITUAL_DECK[activeIndex];

  const go = (delta: number) => {
    setDirection(delta);
    setActiveIndex(
      (prev) => (prev + delta + RITUAL_DECK.length) % RITUAL_DECK.length
    );
  };

  return (
    <section
      id="rituals"
      aria-labelledby="rituals-heading"
      className="relative border-y border-[#D4AF6A]/20 bg-[#130E0B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === 'kn'
                ? 'ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಿಗಳ ಸಂಗ್ರಹ'
                : 'Interactive Heritage Deck · Karnataka Traditions'}
            </span>
          </p>
          <h2
            id="rituals-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {locale === 'kn'
              ? 'ನಮ್ಮ ವಿವಾಹದ ನಾಲ್ಕು ಪವಿತ್ರ ಘಟ್ಟಗಳು'
              : 'Four Sacred Chapters of the Ceremony'}
          </h2>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />
        </GopuramArchReveal>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Stacked Artwork Frame */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#D4AF6A]/35 bg-[#0E0B09] shadow-2xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, x: direction * 36, scale: 0.97 }
                  }
                  animate={
                    reducedMotion ? undefined : { opacity: 1, x: 0, scale: 1 }
                  }
                  exit={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: direction * -36, scale: 0.97 }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.title[locale]}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <span className="rounded-full border border-[#D4AF6A]/45 bg-[#0E0B09]/80 px-3 py-1 text-xs font-semibold tracking-widest text-[#F2D89B]">
                      PLATE {current.step} / 0{RITUAL_DECK.length}
                    </span>
                    <span className="text-xs font-medium text-[#C4B39B]">
                      {locale === 'kn' ? 'ಕಾರ್ಡ್ ಬದಲಾಯಿಸಿ →' : 'Interactive Monograph'}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Editorial Story & Controls */}
          <div className="luxe-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap gap-2">
                {RITUAL_DECK.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    aria-pressed={idx === activeIndex}
                    className={`min-h-11 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      idx === activeIndex
                        ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                        : 'border-[#D4AF6A]/25 bg-[#140F0C] text-[#C4B39B] hover:border-[#D4AF6A]/60 hover:text-[#F4ECE1]'
                    }`}
                  >
                    {item.step} · {item.title[locale]}
                  </button>
                ))}
              </div>

              <h3
                className={`mt-6 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-4xl ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {current.title[locale]}
              </h3>
              <p
                className={`mt-1.5 text-sm font-medium text-[#D4AF6A] ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {current.subtitle[locale]}
              </p>
              <p
                className={`mt-4 text-sm leading-relaxed text-[#C4B39B] sm:text-base ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {current.story[locale]}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#D4AF6A]/20 pt-5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous ritual"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/35 bg-[#140F0C] px-4 py-2 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#F2D89B] hover:text-[#F2D89B]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next ritual"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#D4AF6A] px-5 py-2 text-xs font-semibold text-[#0E0B09] transition-colors hover:bg-[#F2D89B]"
              >
                <span>Next Ritual</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
