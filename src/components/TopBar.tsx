import { useState } from 'react';
import {
  Archive,
  Languages,
  Menu,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp, type FolioLeafId } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { COUPLE_INFO, GUEST_MANIFEST } from '@/data/weddingData';

export function TopBar() {
  const {
    locale,
    toggleLocale,
    reducedMotion,
    toggleReducedMotion,
    mode,
    setMode,
    personalization,
    selectGuestPreview,
    activeLeaf,
    goToLeaf,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { leaf: FolioLeafId; label: string }[] = [
    { leaf: 'welcome', label: locale === 'kn' ? 'ಆಮಂತ್ರಣ' : 'Invitation' },
    { leaf: 'film-schedule', label: UI_COPY.nav.story[locale] },
    { leaf: 'venue-stay', label: UI_COPY.nav.map[locale] },
    { leaf: 'rsvp', label: UI_COPY.nav.rsvp[locale] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF6A]/22 bg-[#0E0B09]/90 backdrop-blur-xl">
      <div className="kasavu-pattern h-[3px] w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => goToLeaf('welcome')}
          className="group flex min-h-11 items-center gap-2.5 rounded-lg px-1.5 py-1 text-left focus-visible:outline-2"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/65 bg-[#1B140F] font-display text-sm font-semibold tracking-wider text-[#F2D89B] shadow-[0_0_20px_rgba(212,175,106,0.2)] transition-transform group-hover:scale-105"
          >
            A·K
          </span>
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-display text-lg font-semibold tracking-wide text-[#F4ECE1]">
              {COUPLE_INFO.platformName.en}
            </span>
            <span className="block whitespace-nowrap text-[10px] font-semibold tracking-[0.18em] text-[#D4AF6A] uppercase">
              {locale === 'kn' ? 'ಅನನ್ಯಾ · ಕಾರ್ತಿಕ್' : 'Ananya & Karthik'}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        {mode === 'invitation' && (
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive = activeLeaf === item.leaf;
              return (
                <button
                  key={item.leaf}
                  type="button"
                  onClick={() => goToLeaf(item.leaf)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-11 inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-medium transition-colors xl:px-3 xl:text-[13px] ${
                    isActive
                      ? 'bg-[#D4AF6A]/20 text-[#F2D89B]'
                      : 'text-[#C4B39B] hover:bg-[#D4AF6A]/15 hover:text-[#F2D89B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Guest Preview Switcher (Desktop) */}
          <div className="hidden items-center gap-1.5 rounded-full border border-[#D4AF6A]/30 bg-[#1B140F] px-2.5 py-1 xl:flex">
            <UserCheck className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
            <label htmlFor="guest-preview-desktop" className="sr-only">
              {UI_COPY.controls.guestPreview[locale]}
            </label>
            <select
              id="guest-preview-desktop"
              value={personalization.isPersonalized ? personalization.slug : 'default'}
              onChange={(e) => selectGuestPreview(e.target.value)}
              className="min-h-9 bg-transparent pr-1 text-xs font-medium text-[#F4ECE1] focus:outline-none [&>option]:bg-[#16110E] [&>option]:text-[#F4ECE1]"
            >
              <option value="default">
                {locale === 'kn' ? 'ಸಾಮಾನ್ಯ ಆಮಂತ್ರಣ' : 'Default Invite'}
              </option>
              {GUEST_MANIFEST.map((g) => (
                <option key={g.slug} value={g.slug}>
                  {g.partyName[locale]}
                </option>
              ))}
            </select>
          </div>

          {/* Bilingual Toggle */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={UI_COPY.controls.languageAria[locale]}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF6A]/45 bg-[#1B140F] px-3 py-2 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#F2D89B] hover:bg-[#261D16]"
          >
            <Languages className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
            <span>{UI_COPY.controls.languageToggle[locale]}</span>
          </button>

          {/* Reduce Motion Toggle (Desktop & Tablet) */}
          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            className={`hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium transition-colors md:inline-flex ${
              reducedMotion
                ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                : 'border-[#D4AF6A]/30 bg-transparent text-[#C4B39B] hover:border-[#D4AF6A]/60 hover:text-[#F4ECE1]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.controls.reduceMotion[locale]}</span>
          </button>

          {/* Mode Toggle: Invitation vs Memories Archive */}
          <button
            type="button"
            onClick={() => setMode(mode === 'invitation' ? 'archive' : 'invitation')}
            aria-pressed={mode === 'archive'}
            className={`hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:inline-flex ${
              mode === 'archive'
                ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                : 'border-[#D4AF6A]/55 bg-gradient-to-r from-[#2A1E15] to-[#1A130E] text-[#F2D89B] hover:from-[#D4AF6A] hover:to-[#C59A46] hover:text-[#0E0B09]'
            }`}
          >
            <Archive className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {mode === 'archive'
                ? UI_COPY.controls.modeInvitation[locale]
                : UI_COPY.controls.modeArchive[locale]}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D4AF6A]/45 bg-[#1B140F] text-[#F4ECE1] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#D4AF6A]/25 bg-[#120D0A] px-4 pb-5 pt-3 shadow-2xl lg:hidden">
          {mode === 'invitation' && (
            <nav aria-label="Mobile sections" className="mb-4 grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <button
                  key={item.leaf}
                  type="button"
                  onClick={() => {
                    goToLeaf(item.leaf);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex min-h-11 items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium ${
                    activeLeaf === item.leaf
                      ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                      : 'border-[#D4AF6A]/30 bg-[#1B140F] text-[#F4ECE1]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          <div className="space-y-2.5">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="guest-preview-mobile"
                className="text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
              >
                {UI_COPY.controls.guestPreview[locale]}
              </label>
              <select
                id="guest-preview-mobile"
                value={personalization.isPersonalized ? personalization.slug : 'default'}
                onChange={(e) => {
                  selectGuestPreview(e.target.value);
                  setMobileMenuOpen(false);
                }}
                className="min-h-11 w-full rounded-xl border border-[#D4AF6A]/40 bg-[#1B140F] px-3 text-sm text-[#F4ECE1]"
              >
                <option value="default">
                  {locale === 'kn' ? 'ಸಾಮಾನ್ಯ ಆಮಂತ್ರಣ' : 'Default Invite (All Ceremonies)'}
                </option>
                {GUEST_MANIFEST.map((g) => (
                  <option key={g.slug} value={g.slug}>
                    {g.partyName[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={toggleReducedMotion}
                aria-pressed={reducedMotion}
                className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-semibold ${
                  reducedMotion
                    ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                    : 'border-[#D4AF6A]/40 bg-[#1B140F] text-[#F4ECE1]'
                }`}
              >
                {UI_COPY.controls.reduceMotion[locale]}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'invitation' ? 'archive' : 'invitation');
                  setMobileMenuOpen(false);
                }}
                className="min-h-11 rounded-xl bg-[#D4AF6A] px-3 py-2 text-xs font-semibold text-[#0E0B09]"
              >
                {mode === 'archive'
                  ? UI_COPY.controls.modeInvitation[locale]
                  : UI_COPY.controls.modeArchive[locale]}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
