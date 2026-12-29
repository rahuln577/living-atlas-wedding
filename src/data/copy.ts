import type { LocalizedText } from '@/schemas';

export const UI_COPY = {
  skipToContent: {
    en: 'Skip to main content',
    kn: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
  },
  nav: {
    story: { en: 'Wedding Film', kn: 'ವಿವಾಹ ಚಿತ್ರ' },
    itinerary: { en: 'Itinerary', kn: 'ಕಾರ್ಯಕ್ರಮಗಳು' },
    map: { en: 'Estate Map', kn: 'ಸ್ಥಳ ನಕ್ಷೆ' },
    stay: { en: 'Stay & Shuttles', kn: 'ವಸತಿ ಮತ್ತು ಶಟಲ್' },
    rsvp: { en: 'RSVP', kn: 'ಹಾಜರಾತಿ (RSVP)' },
    archive: { en: 'Memories', kn: 'ನೆನಪುಗಳ ಸಂಗ್ರಹ' },
  },
  controls: {
    languageToggle: { en: 'ಕನ್ನಡ', kn: 'English' },
    languageAria: {
      en: 'Switch language to Kannada',
      kn: 'ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ',
    },
    reduceMotion: { en: 'Reduce motion', kn: 'ಚಲನೆ ಕಡಿಮೆ ಮಾಡಿ' },
    modeInvitation: { en: 'Invitation', kn: 'ಆಮಂತ್ರಣ' },
    modeArchive: { en: 'Memories Archive', kn: 'ನೆನಪುಗಳ ಸಂಗ್ರಹ' },
    guestPreview: { en: 'Guest View', kn: 'ಅತಿಥಿ ನೋಟ' },
  },
  hero: {
    eyebrow: {
      en: 'Living Atlas · Karnataka Heritage Wedding',
      kn: 'ಲಿವಿಂಗ್ ಅಟ್ಲಾಸ್ · ಕರ್ನಾಟಕ ಸಾಂಪ್ರದಾಯಿಕ ವಿವಾಹ',
    },
    sealCta: {
      en: 'Break Wax Seal & Enter',
      kn: 'ಮುದ್ರೆ ತೆರೆದು ಪ್ರವೇಶಿಸಿ',
    },
    bellCue: {
      en: 'Sound Brass Bell Blessing',
      kn: 'ಮಂಗಳ ಗಂಟೆ ಬಾರಿಸಿ',
    },
    invitedToLabel: {
      en: 'Your Invited Ceremonies',
      kn: 'ನಿಮಗಾಗಿ ಆಹ್ವಾನಿತ ಸಮಾರಂಭಗಳು',
    },
    rsvpCta: {
      en: 'Confirm Your Presence (RSVP)',
      kn: 'ನಿಮ್ಮ ಹಾಜರಾತಿ ಖಚಿತಪಡಿಸಿ (RSVP)',
    },
    filmCta: {
      en: 'Watch Wedding Film',
      kn: 'ವಿವಾಹ ಚಿತ್ರ ವೀಕ್ಷಿಸಿ',
    },
  },
  film: {
    eyebrow: { en: 'The Wedding Film', kn: 'ವಿವಾಹ ಕಥನ ಚಿತ್ರ' },
    heading: {
      en: 'From Mysuru Courtyards to Sacred Vows',
      kn: 'ಮೈಸೂರು ಅಂಗಳದಿಂದ ಸಪ್ತಪದಿಯವರೆಗೆ',
    },
    openTheater: {
      en: 'Open Full-Screen Theater',
      kn: 'ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ವೀಕ್ಷಿಸಿ',
    },
    chaptersHeading: {
      en: 'Film Chapters',
      kn: 'ಚಿತ್ರದ ಅಧ್ಯಾಯಗಳು',
    },
    keyboardHint: {
      en: 'Space: Play/Pause · ←/→: Seek · M: Mute · C: Captions · Esc: Close',
      kn: 'Space: ಪ್ಲೇ/ವಿರಾಮ · ←/→: ಮುಂದೆ/ಹಿಂದೆ · M: ಮ್ಯೂಟ್ · C: ಶೀರ್ಷಿಕೆ · Esc: ಮುಚ್ಚಿ',
    },
  },
  itinerary: {
    eyebrow: { en: 'Ceremony Schedule · IST (Asia/Kolkata)', kn: 'ಕಾರ್ಯಕ್ರಮಗಳ ವೇಳಾಪಟ್ಟಿ · IST' },
    heading: {
      en: 'Three Days of Ritual, Music & Feast',
      kn: 'ಮೂರು ದಿನಗಳ ಸಂಪ್ರದಾಯ, ಸಂಗೀತ ಮತ್ತು ಭೋಜನ',
    },
    allDays: { en: 'All Ceremonies', kn: 'ಎಲ್ಲಾ ಸಮಾರಂಭಗಳು' },
    downloadSingleIcs: { en: 'Add to Calendar (.ics)', kn: 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ (.ics)' },
    downloadAllIcs: {
      en: 'Download Full Invited Schedule (.ics)',
      kn: 'ಎಲ್ಲಾ ಆಹ್ವಾನಿತ ಕಾರ್ಯಕ್ರಮಗಳು (.ics)',
    },
    attireLabel: { en: 'Attire', kn: 'ಉಡುಗೆ' },
    culturalNoteLabel: { en: 'Heritage Note', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಟಿಪ್ಪಣಿ' },
    personalizedBanner: {
      en: 'Curated for your invitation — showing your invited ceremonies.',
      kn: 'ನಿಮ್ಮ ಆಮಂತ್ರಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಆಹ್ವಾನಿತ ಸಮಾರಂಭಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    },
  },
  map: {
    eyebrow: { en: 'Interactive Estate Atlas', kn: 'ಎಸ್ಟೇಟ್ ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ' },
    heading: {
      en: 'Chandanavana Heritage Estate & Transit',
      kn: 'ಚಂದನವನ ಹೆರಿಟೇಜ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಮಾರ್ಗಸೂಚಿ',
    },
    transitHeading: {
      en: 'Arriving from Bengaluru, Mysuru & BLR Airport',
      kn: 'ಬೆಂಗಳೂರು, ಮೈಸೂರು ಮತ್ತು ವಿಮಾನ ನಿಲ್ದಾಣದಿಂದ ಮಾರ್ಗ',
    },
    openMaps: { en: 'Open in Google Maps', kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' },
  },
  stay: {
    eyebrow: { en: 'Hospitality & Transfers', kn: 'ವಸತಿ ಮತ್ತು ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ' },
    heading: {
      en: 'Hotel Room Blocks & Shuttle Tracker',
      kn: 'ಹೋಟೆಲ್ ಕೊಠಡಿಗಳು ಮತ್ತು ಶಟಲ್ ವೇಳಾಪಟ್ಟಿ',
    },
    copyCode: { en: 'Copy Code', kn: 'ಕೋಡ್ ಕಾಪಿ ಮಾಡಿ' },
    copied: { en: 'Copied', kn: 'ಕಾಪಿ ಆಯಿತು' },
    shuttleTimings: { en: 'Shuttle Pickups (IST)', kn: 'ಶಟಲ್ ಸಮಯಗಳು (IST)' },
  },
  rsvp: {
    eyebrow: { en: 'Respond Kindly', kn: 'ದಯವಿಟ್ಟು ಹಾಜರಾತಿ ತಿಳಿಸಿ' },
    heading: {
      en: 'RSVP & Banana-Leaf Dining Preferences',
      kn: 'ಹಾಜರಾತಿ ಮತ್ತು ಭೋಜನದ ಆಯ್ಕೆಗಳು',
    },
  },
  archive: {
    eyebrow: { en: 'Post-Wedding Memories Archive', kn: 'ವಿವಾಹೋತ್ತರ ನೆನಪುಗಳ ಸಂಗ್ರಹ' },
    heading: {
      en: 'Captured Moments & Guest Album Queue',
      kn: 'ಸುಂದರ ಕ್ಷಣಗಳು ಮತ್ತು ಅತಿಥಿಗಳ ಆಲ್ಬಮ್ ಸಂಗ್ರಹ',
    },
  },
} satisfies Record<string, LocalizedText | Record<string, LocalizedText>>;
