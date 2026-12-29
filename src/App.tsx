import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { FolioBook } from '@/components/FolioBook';
import { WeddingCardCover } from '@/components/WeddingCardCover';
import { SilkBookmarkDrawer } from '@/components/SilkBookmarkDrawer';
import { CandlelightCursorAura } from '@/components/LuxuryMechanics';

const MemoriesArchive = lazy(() =>
  import('@/components/MemoriesArchive').then((m) => ({
    default: m.MemoriesArchive,
  }))
);

function LivingAtlasShell() {
  const { locale, reducedMotion, mode } = useApp();

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1F4E3D] focus:px-4 py-2 focus:text-xs focus:font-semibold focus:text-[#FAF8F4]"
      >
        {UI_COPY.skipToContent[locale]}
      </a>

      <CandlelightCursorAura />
      <SilkBookmarkDrawer />
      {mode === 'invitation' && <WeddingCardCover />}

      <main
        id="main-content"
        className={
          mode === 'archive'
            ? 'min-h-dvh w-full bg-[#EDEAE4] text-[#1A211D]'
            : 'h-dvh w-full overflow-hidden bg-[#EDEAE4] text-[#1A211D]'
        }
      >
        {mode === 'archive' ? (
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center text-sm text-[#525853]">
                Loading Memories Archive…
              </div>
            }
          >
            <MemoriesArchive />
          </Suspense>
        ) : (
          <FolioBook />
        )}
      </main>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LivingAtlasShell />
    </AppProvider>
  );
}
