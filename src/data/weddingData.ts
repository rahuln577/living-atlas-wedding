import { z } from 'zod';
import {
  ArchivePhotoSchema,
  CeremonySchema,
  GuestManifestEntrySchema,
  HotelBlockSchema,
  MapPinSchema,
  TransitRouteSchema,
  VideoChapterSchema,
  type ArchivePhoto,
  type Ceremony,
  type GuestManifestEntry,
  type HotelBlock,
  type MapPin,
  type TransitRoute,
  type VideoChapter,
} from '@/schemas';

export const COUPLE_INFO = {
  platformName: {
    en: 'Living Atlas',
    kn: 'ಜೀವಂತ ನಕ್ಷೆ — ಲಿವಿಂಗ್ ಅಟ್ಲಾಸ್',
  },
  bride: {
    first: { en: 'Ananya', kn: 'ಅನನ್ಯಾ' },
    full: { en: 'Ananya Kulkarni', kn: 'ಅನನ್ಯಾ ಕುಲಕರ್ಣಿ' },
    parents: {
      en: 'Daughter of Smt. Vasundhara & Sri Raghuram Kulkarni (Mysuru)',
      kn: 'ಶ್ರೀಮತಿ ವಸುಂಧರಾ ಮತ್ತು ಶ್ರೀ ರಘುರಾಮ್ ಕುಲಕರ್ಣಿ (ಮೈಸೂರು) ಅವರ ಸುಪುತ್ರಿ',
    },
  },
  groom: {
    first: { en: 'Karthik', kn: 'ಕಾರ್ತಿಕ್' },
    full: { en: 'Karthik Deshpande', kn: 'ಕಾರ್ತಿಕ್ ದೇಶಪಾಂಡೆ' },
    parents: {
      en: 'Son of Smt. Meenakshi & Sri Vishwanath Deshpande (Bengaluru)',
      kn: 'ಶ್ರೀಮತಿ ಮೀನಾಕ್ಷಿ ಮತ್ತು ಶ್ರೀ ವಿಶ್ವನಾಥ್ ದೇಶಪಾಂಡೆ (ಬೆಂಗಳೂರು) ಅವರ ಸುಪುತ್ರ',
    },
  },
  blessing: {
    en: 'Shubha Vivaha · Mangalashtaka',
    kn: 'ಶುಭ ವಿವಾಹ · ಮಂಗಳಾಷ್ಟಕಂ',
  },
  sanskritVerse: {
    en: '“May this sacred union blossom in harmony, wisdom, and enduring grace.”',
    kn: '“ಸಪ್ತಪದಿಯ ಈ ಪವಿತ್ರ ಬಂಧನವು ಸುಖ, ಶಾಂತಿ, ಸಮೃದ್ಧಿ ಮತ್ತು ಅನಂತ ಪ್ರೀತಿಯಿಂದ ಬೆಳಗಲಿ.”',
  },
  datesSummary: {
    en: 'February 19 – 21, 2027 · Mysuru Road, Bengaluru',
    kn: 'ಫೆಬ್ರವರಿ 19 – 21, 2027 · ಮೈಸೂರು ರಸ್ತೆ, ಬೆಂಗಳೂರು',
  },
  estateName: {
    en: 'Chandanavana Heritage Estate',
    kn: 'ಚಂದನವನ ಹೆರಿಟೇಜ್ ಎಸ್ಟೇಟ್',
  },
  estateAddress: {
    en: 'Survey 42, Sandalwood Grove, Off Mysuru–Bengaluru Expressway, Kengeri Hobli, Bengaluru 560060',
    kn: 'ಸರ್ವೆ 42, ಗಂಧದ ವನ, ಮೈಸೂರು–ಬೆಂಗಳೂರು ಎಕ್ಸ್‌ಪ್ರೆಸ್‌ವೇ ಪಕ್ಕ, ಕೆಂಗೇರಿ ಹೋಬಳಿ, ಬೆಂಗಳೂರು 560060',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kengeri+Mysuru+Road+Bengaluru+Karnataka',
} as const;

const rawCeremonies: Ceremony[] = [
  {
    id: 'nishchitartha',
    dayNumber: 1,
    dayLabel: {
      en: 'Day 1 · Fri, Feb 19',
      kn: 'ದಿನ 1 · ಶುಕ್ರವಾರ, ಫೆ. 19',
    },
    dateIso: '2027-02-19',
    startTimeIst: '17:00',
    endTimeIst: '20:30',
    displayTime: {
      en: '5:00 PM – 8:30 PM IST',
      kn: 'ಸಂಜೆ 5:00 – ರಾತ್ರಿ 8:30 IST',
    },
    title: {
      en: 'Nishchitartha & Tambula',
      kn: 'ನಿಶ್ಚಿತಾರ್ಥ ಮತ್ತು ತಾಂಬೂಲ',
    },
    subtitle: {
      en: 'Formal Betrothal, Lagna Patrika & Filter Kaapi High Tea',
      kn: 'ಲಗ್ನ ಪತ್ರಿಕೆ ವಿನಿಮಯ ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿ ಸತ್ಕಾರ',
    },
    description: {
      en: 'Both families exchange sacred tambula platters with betel leaves, areca nut, Mysuru silk sarees, and the hand-inscribed Lagna Patrika beneath the courtyard colonnade.',
      kn: 'ಎರಡೂ ಕುಟುಂಬಗಳು ವೀಳ್ಯದೆಲೆ, ಅಡಿಕೆ, ಮೈಸೂರು ರೇಷ್ಮೆ ವಸ್ತ್ರಗಳು ಮತ್ತು ಶುಭ ಲಗ್ನ ಪತ್ರಿಕೆಯನ್ನು ಅಂಗಳದ ಮಂಟಪದಲ್ಲಿ ಪರಸ್ಪರ ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳುವ ಶುಭ ಘಳಿಗೆ.',
    },
    culturalNote: {
      en: 'Vedic chanting accompanies the reading of the ancestral lineage (Gotra) and auspicious Muhurtham time.',
      kn: 'ಪುರೋಹಿತರ ವೇದಘೋಷಗಳ ನಡುವೆ ಗೋತ್ರ-ಪ್ರವರ ಪಠಣ ಮತ್ತು ಶುಭ ಮುಹೂರ್ತದ ಘೋಷಣೆ ನಡೆಯಲಿದೆ.',
    },
    attire: {
      en: 'Handloom Silk · Pastel Kasavu, Kurta or Mysuru Crepe',
      kn: 'ಕೈಮಗ್ಗ ರೇಷ್ಮೆ · ಪೇಸ್ಟಲ್ ಕಸವು ಸೀರೆ, ಕುರ್ತಾ ಅಥವಾ ಮೈಸೂರು ಕ್ರೇಪ್',
    },
    venuePinId: 'courtyard',
    locationName: {
      en: 'Mallige Courtyard Pavilion',
      kn: 'ಮಲ್ಲಿಗೆ ಅಂಗಳ ಮಂಟಪ',
    },
  },
  {
    id: 'haldi',
    dayNumber: 2,
    dayLabel: {
      en: 'Day 2 · Sat, Feb 20',
      kn: 'ದಿನ 2 · ಶನಿವಾರ, ಫೆ. 20',
    },
    dateIso: '2027-02-20',
    startTimeIst: '10:00',
    endTimeIst: '14:00',
    displayTime: {
      en: '10:00 AM – 2:00 PM IST',
      kn: 'ಬೆಳಿಗ್ಗೆ 10:00 – ಮಧ್ಯಾಹ್ನ 2:00 IST',
    },
    title: {
      en: 'Arishina (Haldi) & Mehendi',
      kn: 'ಅರಿಶಿನ ಶಾಸ್ತ್ರ ಮತ್ತು ಮೆಹಂದಿ',
    },
    subtitle: {
      en: 'Turmeric Blessings, Folk Percussion & Malnad Lunch',
      kn: 'ಮಂಗಳ ಅರಿಶಿನ, ಜಾನಪದ ವಾದ್ಯ ಮತ್ತು ಮಲೆನಾಡು ಭೋಜನ',
    },
    description: {
      en: 'A sunlit morning of turmeric-sandalwood blessings, fresh jasmine strands, dollu percussion, and a relaxed Malnad coastal & coffee-estate brunch.',
      kn: 'ಬೆಳಗಿನ ಸೂರ್ಯನ ಕಿರಣಗಳ ನಡುವೆ ಅರಿಶಿನ-ಗಂಧದ ಲೇಪನ, ತಾಜಾ ಮಲ್ಲಿಗೆ ಹೂಮಾಲೆ, ಜಾನಪದ ವಾದ್ಯಗೋಷ್ಠಿ ಮತ್ತು ಮಲೆನಾಡು ಶೈಲಿಯ ಭೋಜನ.',
    },
    culturalNote: {
      en: 'Elders apply freshly ground Erode turmeric and Mysuru sandalwood paste using mango leaves for radiance and protection.',
      kn: 'ಹಿರಿಯರು ಮಾವಿನ ಎಲೆಗಳಿಂದ ಅರಿಶಿನ ಮತ್ತು ಮೈಸೂರು ಗಂಧವನ್ನು ಹಚ್ಚಿ ವಧೂವರರಿಗೆ ಶುಭ ಹಾರೈಸುತ್ತಾರೆ.',
    },
    attire: {
      en: 'Sunlit Ochre, Marigold Yellow, or Ivory Linen',
      kn: 'ಹಳದಿ, ಚೆಂಡುಹೂವಿನ ಬಣ್ಣ ಅಥವಾ ದಂತದ ಬಣ್ಣದ ಉಡುಪು',
    },
    venuePinId: 'courtyard',
    locationName: {
      en: 'Mallige Courtyard & Uruli Lawn',
      kn: 'ಮಲ್ಲಿಗೆ ಅಂಗಳ ಮತ್ತು ಉರುಳಿ ಹುಲ್ಲುಹಾಸು',
    },
  },
  {
    id: 'muhurtham',
    dayNumber: 3,
    dayLabel: {
      en: 'Day 3 · Sun, Feb 21',
      kn: 'ದಿನ 3 · ಭಾನುವಾರ, ಫೆ. 21',
    },
    dateIso: '2027-02-21',
    startTimeIst: '08:30',
    endTimeIst: '13:30',
    displayTime: {
      en: '8:30 AM – 1:30 PM IST (Muhurtham 10:12 AM)',
      kn: 'ಬೆಳಿಗ್ಗೆ 8:30 – ಮಧ್ಯಾಹ್ನ 1:30 IST (ಮುಹೂರ್ತ ಬೆ. 10:12)',
    },
    title: {
      en: 'Kashi Yatre, Jeerige Bella & Muhurtham',
      kn: 'ಕಾಶಿ ಯಾತ್ರೆ, ಜೀರಿಗೆ ಬೆಲ್ಲ ಮತ್ತು ಧಾರೆ ಮುಹೂರ್ತ',
    },
    subtitle: {
      en: 'Sacred Vedic Wedding & Traditional Bale Ele Oota',
      kn: 'ವೈದಿಕ ವಿವಾಹ ಮಹೋತ್ಸವ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆ ಎಲೆ ಊಟ',
    },
    description: {
      en: 'Beginning with the playful Kashi Yatre procession, followed by Antarapata, Jeerige Bella, Dhare, Mangalya Dharana at the auspicious Abhijit Muhurtham, and Saptapadi—concluding with a grand banana-leaf feast.',
      kn: 'ರಂಜನೀಯ ಕಾಶಿ ಯಾತ್ರೆಯೊಂದಿಗೆ ಆರಂಭವಾಗಿ, ಅಂತರಪಟ, ಜೀರಿಗೆ ಬೆಲ್ಲ, ಕನ್ಯಾದಾನ ಧಾರೆ, ಶುಭ ಲಗ್ನದಲ್ಲಿ ಮಾಂಗಲ್ಯ ಧಾರಣೆ, ಸಪ್ತಪದಿ ಮತ್ತು ಭವ್ಯ ಬಾಳೆ ಎಲೆ ಊಟದೊಂದಿಗೆ ಸಂಪನ್ನಗೊಳ್ಳಲಿದೆ.',
    },
    culturalNote: {
      en: 'During Jeerige Bella, the bride and groom place cumin and jaggery paste on each other’s heads, symbolizing an inseparable bond through life’s bitter and sweet moments.',
      kn: 'ಜೀರಿಗೆ-ಬೆಲ್ಲದ ಶಾಸ್ತ್ರವು ಬದುಕಿನ ಕಹಿ-ಸಿಹಿಗಳನ್ನು ಸಮನಾಗಿ ಸ್ವೀಕರಿಸಿ ಒಂದಾಗಿ ಬಾಳುವ ಸಂಕೇತವಾಗಿದೆ.',
    },
    attire: {
      en: 'Traditional Karnataka Silk · Mysuru Silk / Kanjeevaram Saree, Panche & Angavastram',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಕರ್ನಾಟಕ ರೇಷ್ಮೆ · ಮೈಸೂರು/ಕಾಂಜೀವರಂ ಸೀರೆ, ಪಂಚೆ ಮತ್ತು ಅಂಗವಸ್ತ್ರ',
    },
    venuePinId: 'mandap',
    locationName: {
      en: 'Hoysala Kalyana Mantapa & Bhojana Shala',
      kn: 'ಹೊಯ್ಸಳ ಕಲ್ಯಾಣ ಮಂಟಪ ಮತ್ತು ಭೋಜನ ಶಾಲೆ',
    },
    muhurthaTag: {
      en: 'Auspicious Muhurtham · 10:12 AM IST',
      kn: 'ಶುಭ ಮುಹೂರ್ತ · ಬೆಳಿಗ್ಗೆ 10:12 IST',
    },
  },
  {
    id: 'reception',
    dayNumber: 3,
    dayLabel: {
      en: 'Day 3 · Sun, Feb 21',
      kn: 'ದಿನ 3 · ಭಾನುವಾರ, ಫೆ. 21',
    },
    dateIso: '2027-02-21',
    startTimeIst: '18:30',
    endTimeIst: '22:30',
    displayTime: {
      en: '6:30 PM – 10:30 PM IST',
      kn: 'ಸಂಜೆ 6:30 – ರಾತ್ರಿ 10:30 IST',
    },
    title: {
      en: 'Sangeetha Sandhya & Reception',
      kn: 'ಸಂಗೀತ ಸಂಧ್ಯಾ ಮತ್ತು ಆರತಕ್ಷತೆ',
    },
    subtitle: {
      en: 'Carnatic Fusion Quartet, Candlelit Portraits & Royal Mysuru Dinner',
      kn: 'ಕರ್ನಾಟಕ ಶಾಸ್ತ್ರೀಯ ಫ್ಯೂಷನ್ ಸಂಗೀತ ಮತ್ತು ಭೋಜನ ಕೂಟ',
    },
    description: {
      en: 'An intimate evening beneath brass deepas and jasmine arches—live veena-flute fusion, warm family toasts, and a curated heritage Karnataka tasting dinner.',
      kn: 'ಹಿತ್ತಾಳೆ ದೀಪಗಳು ಮತ್ತು ಮಲ್ಲಿಗೆ ತೋರಣಗಳ ನಡುವೆ ವೀಣೆ-ಕೊಳಲು ಜುಗಲ್‌ಬಂದಿ, ಕುಟುಂಬದ ಶುಭಾಶಯಗಳು ಮತ್ತು ಕರ್ನಾಟಕದ ವಿಶೇಷ ರಾತ್ರಿ ಭೋಜನ.',
    },
    culturalNote: {
      en: 'Guests are invited to leave handwritten blessings on hand-pressed sandalwood paper at the reception desk.',
      kn: 'ಆಗಮಿಸಿದ ಬಂಧುಮಿತ್ರರು ಸ್ವಾಗತ ಪೀಠದಲ್ಲಿರುವ ಗಂಧದ ಹಾಳೆಗಳಲ್ಲಿ ತಮ್ಮ ಶುಭಾಶೀರ್ವಾದಗಳನ್ನು ಬರೆಯಬಹುದು.',
    },
    attire: {
      en: 'Evening Heritage Formal · Silk, Bandhgala, or Contemporary Ethnic',
      kn: 'ಸಂಜೆ ಶುಭ ವಸ್ತ್ರ · ರೇಷ್ಮೆ, ಬಂದ್‌ಗಲಾ ಅಥವಾ ಆಧುನಿಕ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪು',
    },
    venuePinId: 'mandap',
    locationName: {
      en: 'Hoysala Kalyana Mantapa & Lantern Terrace',
      kn: 'ಹೊಯ್ಸಳ ಕಲ್ಯಾಣ ಮಂಟಪ ಮತ್ತು ದೀಪದ ಅಂಗಳ',
    },
  },
];

export const CEREMONIES: Ceremony[] = z.array(CeremonySchema).parse(rawCeremonies);

const rawGuestManifest: GuestManifestEntry[] = [
  {
    slug: 'family-sharma',
    partyName: {
      en: 'Sharma Family',
      kn: 'ಶರ್ಮಾ ಕುಟುಂಬ',
    },
    honorific: {
      en: 'Sri & Smt. Arvind Sharma & Family',
      kn: 'ಶ್ರೀ ಮತ್ತು ಶ್ರೀಮತಿ ಅರವಿಂದ್ ಶರ್ಮಾ ಹಾಗೂ ಕುಟುಂಬದವರಿಗೆ',
    },
    greetingNote: {
      en: 'Your warmth and guidance have shaped our journey from the very beginning. We would be deeply honored to celebrate every sacred moment of the weekend with your family.',
      kn: 'ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ನಮ್ಮ ಬದುಕಿಗೆ ದಾರಿದೀಪವಾಗಿದೆ. ಈ ಶುಭ ಸಮಾರಂಭದ ಪ್ರತಿಯೊಂದು ಘಳಿಗೆಯಲ್ಲೂ ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ನಮಗೆ ಅತ್ಯಂತ ಆನಂದ ತರಲಿದೆ.',
    },
    invitedCeremonies: ['nishchitartha', 'haldi', 'muhurtham', 'reception'],
    maxGuests: 4,
    allowPlusOne: true,
    defaultHotelCode: 'ATLAS-SANDAL27',
    side: 'both',
  },
  {
    slug: 'dr-rao',
    partyName: {
      en: 'Dr. Ramesh Rao & Smt. Padma Rao',
      kn: 'ಡಾ. ರಮೇಶ್ ರಾವ್ ಮತ್ತು ಶ್ರೀಮತಿ ಪದ್ಮಾ ರಾವ್',
    },
    honorific: {
      en: 'Respected Dr. Ramesh & Smt. Padma Rao',
      kn: 'ಗೌರವಾನ್ವಿತ ಡಾ. ರಮೇಶ್ ಮತ್ತು ಶ್ರೀಮತಿ ಪದ್ಮಾ ರಾವ್ ಅವರಿಗೆ',
    },
    greetingNote: {
      en: 'We humbly seek your cherished blessings at the auspicious Muhurtham and look forward to hosting you at the evening Sangeetha Sandhya.',
      kn: 'ಶುಭ ಮುಹೂರ್ತದಂದು ತಮ್ಮ ಅಮೂಲ್ಯ ಆಶೀರ್ವಾದಗಳನ್ನು ಕೋರುತ್ತಾ, ಸಂಜೆಯ ಸಂಗೀತ ಸಂಧ್ಯಾ ಮತ್ತು ಆರತಕ್ಷತೆಗೆ ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.',
    },
    invitedCeremonies: ['muhurtham', 'reception'],
    maxGuests: 2,
    allowPlusOne: false,
    defaultHotelCode: 'ATLAS-MYSURU27',
    side: 'bride',
  },
  {
    slug: 'priya-friends',
    partyName: {
      en: 'Priya Menon & Guest',
      kn: 'ಪ್ರಿಯಾ ಮೆನನ್ ಮತ್ತು ಅತಿಥಿ',
    },
    honorific: {
      en: 'Dearest Priya Menon',
      kn: 'ಆತ್ಮೀಯ ಪ್ರಿಯಾ ಮೆನನ್ ಅವರಿಗೆ',
    },
    greetingNote: {
      en: 'From college filter-kaapi runs to the mandap! Pack your brightest marigold yellows for Haldi and your dancing shoes for the Reception.',
      kn: 'ಕಾಲೇಜು ದಿನಗಳ ಫಿಲ್ಟರ್ ಕಾಫಿಯಿಂದ ಮದುವೆ ಮಂಟಪದವರೆಗೆ! ಅರಿಶಿನ ಶಾಸ್ತ್ರಕ್ಕೆ ಹಳದಿ ಉಡುಪು ಮತ್ತು ಆರತಕ್ಷತೆಗೆ ಸಿದ್ಧರಾಗಿ ಬನ್ನಿ.',
    },
    invitedCeremonies: ['haldi', 'muhurtham', 'reception'],
    maxGuests: 2,
    allowPlusOne: true,
    defaultHotelCode: 'ATLAS-GARDEN27',
    side: 'bride',
  },
  {
    slug: 'arjun-colleagues',
    partyName: {
      en: 'Arjun & Indiranagar Studio Team',
      kn: 'ಅರ್ಜುನ್ ಮತ್ತು ಇಂದಿರಾನಗರ ಸ್ಟುಡಿಯೋ ತಂಡ',
    },
    honorific: {
      en: 'Dear Arjun & Friends',
      kn: 'ಪ್ರೀತಿಯ ಅರ್ಜುನ್ ಮತ್ತು ಸ್ನೇಹಿತರಿಗೆ',
    },
    greetingNote: {
      en: 'Join us for an evening of Carnatic fusion, warm conversations, and a royal Mysuru feast as we celebrate our new chapter.',
      kn: 'ಕರ್ನಾಟಕ ಶಾಸ್ತ್ರೀಯ ಫ್ಯೂಷನ್ ಸಂಗೀತ, ಆತ್ಮೀಯ ಮಾತುಕತೆ ಮತ್ತು ಮೈಸೂರು ಶೈಲಿಯ ಭೋಜನದೊಂದಿಗೆ ನಮ್ಮ ಹೊಸ ಪಯಣವನ್ನು ಸಂಭ್ರಮಿಸಲು ಬನ್ನಿ.',
    },
    invitedCeremonies: ['reception'],
    maxGuests: 3,
    allowPlusOne: true,
    side: 'groom',
  },
];

export const GUEST_MANIFEST: GuestManifestEntry[] = z
  .array(GuestManifestEntrySchema)
  .parse(rawGuestManifest);

const rawMapPins: MapPin[] = [
  {
    id: 'mandap',
    category: 'mandap',
    name: {
      en: 'Hoysala Kalyana Mantapa',
      kn: 'ಹೊಯ್ಸಳ ಕಲ್ಯಾಣ ಮಂಟಪ',
    },
    subtitle: {
      en: 'Main Sacred Mandap · Muhurtham & Reception',
      kn: 'ಮುಖ್ಯ ವಿವಾಹ ಮಂಟಪ · ಮುಹೂರ್ತ ಮತ್ತು ಆರತಕ್ಷತೆ',
    },
    description: {
      en: 'Hand-carved sandstone colonnade overlooking the lotus pond with shaded seating for 420 guests, acoustic nadaswaram alcove, and dedicated elder seating in rows 1–3.',
      kn: 'ಕಮಲದ ಕೊಳದ ಎದುರು ನಿರ್ಮಿಸಿದ ಸುಂದರ ಶಿಲಾ ಮಂಟಪ. 420 ಅತಿಥಿಗಳಿಗೆ ನೆರಳಿನ ಆಸನ ವ್ಯವಸ್ಥೆ ಹಾಗೂ ಹಿರಿಯರಿಗೆ ಮೊದಲ ಮೂರು ಸಾಲುಗಳಲ್ಲಿ ವಿಶೇಷ ವ್ಯವಸ್ಥೆ.',
    },
    accessibility: {
      en: 'Step-free granite ramp from Shuttle Bay & wheelchair golf-cart drop-off.',
      kn: 'ಶಟಲ್ ಬೇಯಿಂದ ಮೆಟ್ಟಿಲುಗಳಿಲ್ಲದ ರ‍್ಯಾಂಪ್ ಮತ್ತು ಗಾಲ್ಫ್-ಕಾರ್ಟ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.',
    },
    walkTime: {
      en: '2 min walk from Courtyard',
      kn: 'ಅಂಗಳದಿಂದ 2 ನಿಮಿಷದ ನಡಿಗೆ',
    },
    x: 500,
    y: 230,
  },
  {
    id: 'dining',
    category: 'dining',
    name: {
      en: 'Bhojana Shala (Dining Hall)',
      kn: 'ಭೋಜನ ಶಾಲೆ',
    },
    subtitle: {
      en: 'Traditional Bale Ele Oota & Jain Sattvik Wing',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆ ಎಲೆ ಊಟ ಮತ್ತು ಜೈನ್ ಸಾತ್ವಿಕ್ ವಿಭಾಗ',
    },
    description: {
      en: 'Airy teakwood dining pavilion hosting seated banana-leaf pankti service (60-minute batches) alongside a dedicated Jain & allergy-conscious dining lounge.',
      kn: 'ತೇಗದ ಮರದ ವಿಶಾಲ ಭೋಜನ ಮಂಟಪದಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆ ಎಲೆ ಪಂಕ್ತಿ ಊಟ ಹಾಗೂ ಪ್ರತ್ಯೇಕ ಜೈನ್ ಮತ್ತು ಅಲರ್ಜಿ-ಮುಕ್ತ ಭೋಜನ ವಿಭಾಗ.',
    },
    accessibility: {
      en: 'Ground-level entry with wide aisles and high-chair seating on request.',
      kn: 'ನೆಲಮಹಡಿಯ ಪ್ರವೇಶ, ವಿಶಾಲ ದಾರಿಗಳು ಮತ್ತು ಮಕ್ಕಳ ಆಸನ ವ್ಯವಸ್ಥೆ.',
    },
    walkTime: {
      en: '1 min covered walkway from Mandap',
      kn: 'ಮಂಟಪದಿಂದ 1 ನಿಮಿಷದ ನೆರಳಿನ ದಾರಿ',
    },
    x: 760,
    y: 290,
  },
  {
    id: 'courtyard',
    category: 'courtyard',
    name: {
      en: 'Mallige Courtyard & Uruli Lawn',
      kn: 'ಮಲ್ಲಿಗೆ ಅಂಗಳ ಮತ್ತು ಉರುಳಿ ಹುಲ್ಲುಹಾಸು',
    },
    subtitle: {
      en: 'Nishchitartha, Arishina (Haldi) & Filter Kaapi Bar',
      kn: 'ನಿಶ್ಚಿತಾರ್ಥ, ಅರಿಶಿನ ಶಾಸ್ತ್ರ ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿ ಕೌಂಟರ್',
    },
    description: {
      en: 'Open-to-sky sandalwood stone courtyard framed by champaca trees, brass urulis, and a live Chikmagalur estate filter-kaapi & Holige counter.',
      kn: 'ಸಂಪಿಗೆ ಮರಗಳು ಮತ್ತು ಹಿತ್ತಾಳೆ ಉರುಳಿಗಳಿಂದ ಅಲಂಕೃತವಾದ ತೆರೆದ ಅಂಗಳ. ಚಿಕ್ಕಮಗಳೂರು ಫಿಲ್ಟರ್ ಕಾಫಿ ಮತ್ತು ಬಿಸಿ ಹೋಳಿಗೆ ಕೌಂಟರ್ ಇಲ್ಲಿದೆ.',
    },
    accessibility: {
      en: 'Flat sandstone paving; shaded canopies throughout daytime ceremonies.',
      kn: 'ಸಮತಟ್ಟಾದ ಕಲ್ಲಿನ ಹಾಸು ಹಾಗೂ ಹಗಲು ಹೊತ್ತಿನಲ್ಲಿ ತಂಪಾದ ಚಪ್ಪರ.',
    },
    walkTime: {
      en: 'Central estate heart',
      kn: 'ಎಸ್ಟೇಟ್‌ನ ಮಧ್ಯಭಾಗ',
    },
    x: 270,
    y: 280,
  },
  {
    id: 'shuttle',
    category: 'shuttle',
    name: {
      en: 'Shuttle Bay & Hospitality Desk',
      kn: 'ಶಟಲ್ ಬೇ ಮತ್ತು ಅತಿಥಿ ಸ್ವಾಗತ ಕೇಂದ್ರ',
    },
    subtitle: {
      en: 'Hotel Coaches, Metro Shuttles & Electric Buggies',
      kn: 'ಹೋಟೆಲ್ ಬಸ್‌ಗಳು, ಮೆಟ್ರೋ ಶಟಲ್ ಮತ್ತು ಎಲೆಕ್ಟ್ರಿಕ್ ಬಗ್ಗಿಗಳು',
    },
    description: {
      en: 'Covered arrival porch where hotel coaches and Challaghatta Metro shuttles arrive every 20 minutes. Chilled tender coconut water and jasmine gajras await here.',
      kn: 'ಹೋಟೆಲ್ ಬಸ್‌ಗಳು ಮತ್ತು ಚಲ್ಲಘಟ್ಟ ಮೆಟ್ರೋ ಶಟಲ್‌ಗಳು ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಆಗಮಿಸುವ ಸ್ವಾಗತ ಮಂಟಪ. ತಂಪಾದ ಎಳನೀರು ಮತ್ತು ಮಲ್ಲಿಗೆ ಹೂವು ಇಲ್ಲಿ ಲಭ್ಯ.',
    },
    accessibility: {
      en: 'Direct electric buggy transfer to Mandap and Dining Hall.',
      kn: 'ಮಂಟಪ ಮತ್ತು ಭೋಜನ ಶಾಲೆಗೆ ನೇರ ಎಲೆಕ್ಟ್ರಿಕ್ ಬಗ್ಗಿ ಸೇವೆ.',
    },
    walkTime: {
      en: '3 min walk · 45 sec by buggy',
      kn: '3 ನಿಮಿಷದ ನಡಿಗೆ · ಬಗ್ಗಿಯಲ್ಲಿ 45 ಸೆಕೆಂಡ್',
    },
    x: 340,
    y: 505,
  },
  {
    id: 'parking',
    category: 'parking',
    name: {
      en: 'Sandalwood Grove Valet & Parking',
      kn: 'ಗಂಧದ ವನ ವಾಲೆಟ್ ಮತ್ತು ಪಾರ್ಕಿಂಗ್',
    },
    subtitle: {
      en: 'Complimentary Valet · 220 Shaded Bays · EV Charging',
      kn: 'ಉಚಿತ ವಾಲೆಟ್ · 220 ನೆರಳಿನ ಪಾರ್ಕಿಂಗ್ · EV ಚಾರ್ಜಿಂಗ್',
    },
    description: {
      en: 'Dedicated shaded parking off the Mysuru Road service lane with complimentary uniformed valet and 6 Type-2 EV charging points.',
      kn: 'ಮೈಸೂರು ರಸ್ತೆ ಸರ್ವಿಸ್ ಲೇನ್ ಪಕ್ಕದಲ್ಲಿ 220 ವಾಹನಗಳಿಗೆ ನೆರಳಿನ ಪಾರ್ಕಿಂಗ್, ಉಚಿತ ವಾಲೆಟ್ ಸೇವೆ ಮತ್ತು 6 EV ಚಾರ್ಜಿಂಗ್ ಪಾಯಿಂಟ್‌ಗಳು.',
    },
    accessibility: {
      en: 'Priority accessible bays closest to the Shuttle Bay ramp.',
      kn: 'ಶಟಲ್ ಬೇ ರ‍್ಯಾಂಪ್ ಸಮೀಪದಲ್ಲೇ ವಿಶೇಷ ಚೇತನರಿಗೆ ಆದ್ಯತಾ ಪಾರ್ಕಿಂಗ್.',
    },
    walkTime: {
      en: '4 min walk · Continuous valet buggies',
      kn: '4 ನಿಮಿಷದ ನಡಿಗೆ · ನಿರಂತರ ವಾಲೆಟ್ ಬಗ್ಗಿಗಳು',
    },
    x: 690,
    y: 505,
  },
];

export const MAP_PINS: MapPin[] = z.array(MapPinSchema).parse(rawMapPins);

const rawTransitRoutes: TransitRoute[] = [
  {
    id: 'metro',
    mode: 'metro',
    title: {
      en: 'Namma Metro (Purple Line)',
      kn: 'ನಮ್ಮ ಮೆಟ್ರೋ (ನೇರಳೆ ಮಾರ್ಗ)',
    },
    duration: {
      en: '12 mins from Challaghatta Terminus',
      kn: 'ಚಲ್ಲಘಟ್ಟ ನಿಲ್ದಾಣದಿಂದ 12 ನಿಮಿಷ',
    },
    details: {
      en: 'Alight at Challaghatta Metro Station (Exit B). Branded “Living Atlas” AC shuttles depart every 20 minutes from 7:30 AM to 11:00 PM.',
      kn: 'ಚಲ್ಲಘಟ್ಟ ಮೆಟ್ರೋ ನಿಲ್ದಾಣದಲ್ಲಿ (ನಿರ್ಗಮನ B) ಇಳಿಯಿರಿ. ಬೆಳಿಗ್ಗೆ 7:30 ರಿಂದ ರಾತ್ರಿ 11:00 ರವರೆಗೆ ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ “ಲಿವಿಂಗ್ ಅಟ್ಲಾಸ್” ಎಸಿ ಶಟಲ್ ಲಭ್ಯ.',
    },
  },
  {
    id: 'airport',
    mode: 'airport',
    title: {
      en: 'Kempegowda Intl. Airport (BLR)',
      kn: 'ಕೆಂಪೇಗೌಡ ಅಂತರಾಷ್ಟ್ರೀಯ ವಿಮಾನ ನಿಲ್ದಾಣ (BLR)',
    },
    duration: {
      en: '75 – 90 mins via NICE Ring Road',
      kn: 'NICE ರಿಂಗ್ ರಸ್ತೆ ಮೂಲಕ 75 – 90 ನಿಮಿಷ',
    },
    details: {
      en: 'Take Hebbal → Tumakuru Road → NICE Road Exit towards Mysuru Road. Share your flight number in RSVP for coordinated airport cab pickups.',
      kn: 'ಹೆಬ್ಬಾಳ → ತುಮಕೂರು ರಸ್ತೆ → NICE ರಸ್ತೆ ಮೂಲಕ ಮೈಸೂರು ರಸ್ತೆ ನಿರ್ಗಮನ. ವಿಮಾನ ನಿಲ್ದಾಣದಿಂದ ಕ್ಯಾಬ್ ವ್ಯವಸ್ಥೆಗೆ RSVP ನಲ್ಲಿ ವಿವರ ನಮೂದಿಸಿ.',
    },
  },
  {
    id: 'highway',
    mode: 'highway',
    title: {
      en: 'Mysuru–Bengaluru Expressway (NH-275)',
      kn: 'ಮೈಸೂರು–ಬೆಂಗಳೂರು ಎಕ್ಸ್‌ಪ್ರೆಸ್‌ವೇ (NH-275)',
    },
    duration: {
      en: '95 mins from Mysuru Palace · 35 mins from Jayanagar',
      kn: 'ಮೈಸೂರು ಅರಮನೆಯಿಂದ 95 ನಿಮಿಷ · ಜಯನಗರದಿಂದ 35 ನಿಮಿಷ',
    },
    details: {
      en: 'Exit at Kengeri / Bidadi service corridor (Milestone 19). Look for brass-gold “Ananya & Karthik · Chandanavana” directional totems along the approach lane.',
      kn: 'ಕೆಂಗೇರಿ / ಬಿಡದಿ ಸರ್ವಿಸ್ ರಸ್ತೆಯಲ್ಲಿ (ಮೈಲಿಗಲ್ಲು 19) ನಿರ್ಗಮಿಸಿ. ದಾರಿಯುದ್ದಕ್ಕೂ ಚಿನ್ನದ ಬಣ್ಣದ “ಅನನ್ಯಾ & ಕಾರ್ತಿಕ್ · ಚಂದನವನ” ಸೂಚನಾ ಫಲಕಗಳಿವೆ.',
    },
  },
];

export const TRANSIT_ROUTES: TransitRoute[] = z
  .array(TransitRouteSchema)
  .parse(rawTransitRoutes);

const rawHotelBlocks: HotelBlock[] = [
  {
    id: 'sandalwood-pavilion',
    name: {
      en: 'The Sandalwood Pavilion',
      kn: 'ದಿ ಸ್ಯಾಂಡಲ್‌ವುಡ್ ಪೆವಿಲಿಯನ್',
    },
    distance: {
      en: '8 mins from Estate · Primary Family Hub',
      kn: 'ಎಸ್ಟೇಟ್‌ನಿಂದ 8 ನಿಮಿಷ · ಮುಖ್ಯ ಕುಟುಂಬ ಹೋಟೆಲ್',
    },
    status: 'available',
    roomsRemaining: 14,
    totalBlock: 40,
    ratePerNightInr: 7800,
    bookingCode: 'ATLAS-SANDAL27',
    checkInWindow: {
      en: 'Check-in: 12:00 PM (Early 9:00 AM on request)',
      kn: 'ಚೆಕ್-ಇನ್: ಮಧ್ಯಾಹ್ನ 12:00 (ಬೆಳಿಗ್ಗೆ 9:00 ವಿನಂತಿಯ ಮೇರೆಗೆ)',
    },
    checkOutWindow: {
      en: 'Check-out: 11:00 AM (Late 2:00 PM Sun)',
      kn: 'ಚೆಕ್-ಔಟ್: ಬೆಳಿಗ್ಗೆ 11:00 (ಭಾನುವಾರ ಮಧ್ಯಾಹ್ನ 2:00 ರವರೆಗೆ)',
    },
    shuttlePickups: ['07:45 AM', '08:15 AM', '09:15 AM', '05:45 PM', '06:15 PM'],
    boardingBay: {
      en: 'Main Porch · Coach A (Gold Ribbon)',
      kn: 'ಮುಖ್ಯ ದ್ವಾರ · ಕೋಚ್ A (ಚಿನ್ನದ ರಿಬ್ಬನ್)',
    },
    amenities: [
      { en: 'South Indian Breakfast', kn: 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಉಪಹಾರ' },
      { en: 'Saree Draping Desk', kn: 'ಸೀರೆ ಉಡಿಸುವ ಸಹಾಯ ಕೇಂದ್ರ' },
      { en: '24/7 Hospitality Host', kn: '24/7 ಅತಿಥಿ ಸಹಾಯಕರು' },
    ],
  },
  {
    id: 'mysuru-courtyard',
    name: {
      en: 'Royal Mysuru Courtyard',
      kn: 'ರಾಯಲ್ ಮೈಸೂರು ಕೋರ್ಟ್‌ಯಾರ್ಡ್',
    },
    distance: {
      en: '14 mins via Expressway · Heritage Suites',
      kn: 'ಎಕ್ಸ್‌ಪ್ರೆಸ್‌ವೇ ಮೂಲಕ 14 ನಿಮಿಷ · ಹೆರಿಟೇಜ್ ಸೂಟ್‌ಗಳು',
    },
    status: 'filling_fast',
    roomsRemaining: 4,
    totalBlock: 25,
    ratePerNightInr: 9500,
    bookingCode: 'ATLAS-MYSURU27',
    checkInWindow: {
      en: 'Check-in: 1:00 PM (Luggage hold from 7:00 AM)',
      kn: 'ಚೆಕ್-ಇನ್: ಮಧ್ಯಾಹ್ನ 1:00 (ಬೆಳಿಗ್ಗೆ 7:00 ರಿಂದ ಲಗೇಜ್ ವ್ಯವಸ್ಥೆ)',
    },
    checkOutWindow: {
      en: 'Check-out: 12:00 PM',
      kn: 'ಚೆಕ್-ಔಟ್: ಮಧ್ಯಾಹ್ನ 12:00',
    },
    shuttlePickups: ['07:30 AM', '08:00 AM', '09:00 AM', '05:30 PM', '06:00 PM'],
    boardingBay: {
      en: 'Heritage Courtyard Gate · Coach B',
      kn: 'ಹೆರಿಟೇಜ್ ಗೇಟ್ · ಕೋಚ್ B',
    },
    amenities: [
      { en: 'Ayurveda Spa', kn: 'ಆಯುರ್ವೇದ ಸ್ಪಾ' },
      { en: 'Elder-Friendly Elevators', kn: 'ಹಿರಿಯರಿಗೆ ಅನುಕೂಲಕರ ಲಿಫ್ಟ್' },
      { en: 'Express Ironing', kn: 'ತ್ವರಿತ ಇಸ್ತ್ರಿ ಸೇವೆ' },
    ],
  },
  {
    id: 'gardenia-suites',
    name: {
      en: 'Gardenia Metro Suites',
      kn: 'ಗಾರ್ಡೇನಿಯಾ ಮೆಟ್ರೋ ಸೂಟ್‌ಗಳು',
    },
    distance: {
      en: '11 mins · Adjacent to Challaghatta Metro',
      kn: '11 ನಿಮಿಷ · ಚಲ್ಲಘಟ್ಟ ಮೆಟ್ರೋ ಪಕ್ಕದಲ್ಲಿ',
    },
    status: 'waitlist',
    roomsRemaining: 0,
    totalBlock: 20,
    ratePerNightInr: 5400,
    bookingCode: 'ATLAS-GARDEN27',
    checkInWindow: {
      en: 'Check-in: 12:00 PM',
      kn: 'ಚೆಕ್-ಇನ್: ಮಧ್ಯಾಹ್ನ 12:00',
    },
    checkOutWindow: {
      en: 'Check-out: 11:00 AM',
      kn: 'ಚೆಕ್-ಔಟ್: ಬೆಳಿಗ್ಗೆ 11:00',
    },
    shuttlePickups: ['07:50 AM', '08:20 AM', '09:20 AM', '05:50 PM'],
    boardingBay: {
      en: 'Metro Plaza Lobby · Mini-Coach C',
      kn: 'ಮೆಟ್ರೋ ಪ್ಲಾಜಾ ಲಾಬಿ · ಮಿನಿ-ಕೋಚ್ C',
    },
    amenities: [
      { en: 'Metro Access', kn: 'ಮೆಟ್ರೋ ಸಂಪರ್ಕ' },
      { en: 'Filter Kaapi Lounge', kn: 'ಫಿಲ್ಟರ್ ಕಾಫಿ ಲಾಂಜ್' },
      { en: 'Group Suites', kn: 'ಗುಂಪು ಕೊಠಡಿಗಳು' },
    ],
  },
];

export const HOTEL_BLOCKS: HotelBlock[] = z
  .array(HotelBlockSchema)
  .parse(rawHotelBlocks);

const rawVideoChapters: VideoChapter[] = [
  {
    id: 'engagement',
    startSeconds: 0,
    endSeconds: 8,
    title: {
      en: '01 · Engagement (Nishchitartha)',
      kn: '01 · ನಿಶ್ಚಿತಾರ್ಥದ ನೆನಪುಗಳು',
    },
    caption: {
      en: 'Exchanging jasmine garlands and sacred tambula in Mysuru as two families became one.',
      kn: 'ಮೈಸೂರಿನಲ್ಲಿ ಮಲ್ಲಿಗೆ ಹಾರ ಮತ್ತು ತಾಂಬೂಲ ವಿನಿಮಯದೊಂದಿಗೆ ಎರಡು ಕುಟುಂಬಗಳು ಒಂದಾದ ಶುಭ ಕ್ಷಣ.',
    },
    location: {
      en: 'Vontikoppal Heritage Home, Mysuru',
      kn: 'ಒಂಟಿಕೊಪ್ಪಲ್ ಹೆರಿಟೇಜ್ ಮನೆ, ಮೈಸೂರು',
    },
  },
  {
    id: 'pre-wedding',
    startSeconds: 8,
    endSeconds: 16,
    title: {
      en: '02 · Pre-Wedding (Heritage Walk)',
      kn: '02 · ವಿವಾಹ ಪೂರ್ವ ಪಯಣ',
    },
    caption: {
      en: 'Golden hour beneath carved sandstone arches, silk drapes, and quiet conversations over Chikmagalur coffee.',
      kn: 'ಶಿಲಾ ಕಮಾನುಗಳ ಕೆಳಗೆ, ರೇಷ್ಮೆ ವಸ್ತ್ರಗಳ ಹೊಳಪಿನಲ್ಲಿ ಮತ್ತು ಚಿಕ್ಕಮಗಳೂರು ಕಾಫಿಯ ಸವಿಯೊಂದಿಗೆ ಕಳೆದ ಸುಂದರ ಸಂಜೆ.',
    },
    location: {
      en: 'Lalitha Mahal & Sandalwood Groves',
      kn: 'ಲಲಿತ ಮಹಲ್ ಮತ್ತು ಗಂಧದ ವನ',
    },
  },
  {
    id: 'family-blessings',
    startSeconds: 16,
    endSeconds: 24,
    title: {
      en: '03 · Family Blessings (Ashirvada)',
      kn: '03 · ಹಿರಿಯರ ಆಶೀರ್ವಾದ',
    },
    caption: {
      en: 'Sacred Agni, brass deepas lit at dusk, and the joyful countdown to February 2027.',
      kn: 'ಪವಿತ್ರ ಅಗ್ನಿ, ಮುಸ್ಸಂಜೆಯ ಹಿತ್ತಾಳೆ ದೀಪಗಳು ಮತ್ತು ಫೆಬ್ರವರಿ 2027 ರ ಶುಭ ದಿನದ ಸಂಭ್ರಮ.',
    },
    location: {
      en: 'Jayanagar & Mysuru Family Courtyards',
      kn: 'ಜಯನಗರ ಮತ್ತು ಮೈಸೂರು ಕುಟುಂಬದ ಅಂಗಳಗಳು',
    },
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = z
  .array(VideoChapterSchema)
  .parse(rawVideoChapters);

const rawArchivePhotos: ArchivePhoto[] = [
  {
    id: 'arch-1',
    category: 'muhurtham',
    title: {
      en: 'The Abhijit Muhurtham Mantapa',
      kn: 'ಅಭಿಜಿತ್ ಮುಹೂರ್ತ ಮಂಟಪ',
    },
    caption: {
      en: 'Sunlight streaming through fresh mallige garlands as the nadaswaram echoed across the lotus courtyard.',
      kn: 'ಮಲ್ಲಿಗೆ ತೋರಣಗಳ ನಡುವೆ ಸೂರ್ಯಕಿರಣಗಳು ಹರಡಿ, ನಾದಸ್ವರದ ನಿನಾದವು ಕಮಲದ ಅಂಗಳದಲ್ಲಿ ಮೊಳಗಿದ ಕ್ಷಣ.',
    },
    photographer: 'Kaveri Editorial Studio',
    aspect: 'landscape',
    src: '/media/hero-mandap.svg',
  },
  {
    id: 'arch-2',
    category: 'portraits',
    title: {
      en: 'Dusk Beneath the Hoysala Arch',
      kn: 'ಹೊಯ್ಸಳ ಕಮಾನಿನ ಕೆಳಗೆ ಮುಸ್ಸಂಜೆ',
    },
    caption: {
      en: 'Ananya in heirloom Mysuru silk kasavu and Karthik in ivory panche during the golden-hour portrait walk.',
      kn: 'ಮೈಸೂರು ರೇಷ್ಮೆ ಸೀರೆಯಲ್ಲಿ ಅನನ್ಯಾ ಮತ್ತು ದಂತದ ಬಣ್ಣದ ಪಂಚೆಯಲ್ಲಿ ಕಾರ್ತಿಕ್ ಅವರ ಸುಂದರ ಭಾವಚಿತ್ರ.',
    },
    photographer: 'Kaveri Editorial Studio',
    aspect: 'landscape',
    src: '/media/film-poster.svg',
  },
  {
    id: 'arch-3',
    category: 'haldi',
    title: {
      en: 'Sunlit Arishina & Marigold Urulis',
      kn: 'ಅರಿಶಿನ ಶಾಸ್ತ್ರ ಮತ್ತು ಚೆಂಡುಹೂವಿನ ಉರುಳಿ',
    },
    caption: {
      en: 'Freshly ground turmeric, sandalwood paste, and laughter echoing through Mallige Courtyard.',
      kn: 'ತಾಜಾ ಅರಿಶಿನ, ಮೈಸೂರು ಗಂಧ ಮತ್ತು ಮಲ್ಲಿಗೆ ಅಂಗಳದಲ್ಲಿ ತುಂಬಿದ್ದ ಸಂಭ್ರಮದ ನಗು.',
    },
    photographer: 'Mysuru Light Collective',
    aspect: 'square',
    src: '/media/gallery-haldi.svg',
  },
  {
    id: 'arch-4',
    category: 'family',
    title: {
      en: 'Bale Ele Oota & Sacred Tambula',
      kn: 'ಬಾಳೆ ಎಲೆ ಊಟ ಮತ್ತು ಮಂಗಳ ತಾಂಬೂಲ',
    },
    caption: {
      en: 'Brass urulis, fragrant sandalwood, and the grand banana-leaf feast shared by four generations.',
      kn: 'ಹಿತ್ತಾಳೆ ಉರುಳಿ, ಗಂಧದ ಸುವಾಸನೆ ಮತ್ತು ನಾಲ್ಕು ತಲೆಮಾರುಗಳು ಒಟ್ಟಾಗಿ ಸವಿದ ಬಾಳೆ ಎಲೆ ಊಟ.',
    },
    photographer: 'Mysuru Light Collective',
    aspect: 'square',
    src: '/media/gallery-rituals.svg',
  },
  {
    id: 'arch-5',
    category: 'muhurtham',
    title: {
      en: 'Saptapadi & The Sacred Agni',
      kn: 'ಸಪ್ತಪದಿ ಮತ್ತು ಪವಿತ್ರ ಅಗ್ನಿ ಸಾಕ್ಷಿ',
    },
    caption: {
      en: 'Seven vows taken around the copper homa kunda as golden embers rose into the twilight.',
      kn: 'ತಾಮ್ರದ ಹೋಮ ಕುಂಡದ ಸುತ್ತ ಏಳು ಹೆಜ್ಜೆಗಳನ್ನು ಇಟ್ಟು ಜೀವನದ ಪವಿತ್ರ ಪ್ರತಿಜ್ಞೆ ಕೈಗೊಂಡ ಕ್ಷಣ.',
    },
    photographer: 'Kaveri Editorial Studio',
    aspect: 'landscape',
    src: '/media/ritual-saptapadi.svg',
  },
  {
    id: 'arch-6',
    category: 'family',
    title: {
      en: 'Kashi Yatre Procession',
      kn: 'ಕಾಶಿ ಯಾತ್ರೆ ಮೆರವಣಿಗೆ',
    },
    caption: {
      en: 'Crimson silk umbrella, palm-leaf fan, and joyful banter as the bride’s family welcomed Karthik back to the mandap.',
      kn: 'ಕೆಂಪು ರೇಷ್ಮೆ ಛತ್ರಿ, ಬೀಸಣಿಗೆ ಮತ್ತು ಕುಟುಂಬದವರ ಹಾಸ್ಯದ ನಡುವೆ ಕಾರ್ತಿಕ್ ಅವರನ್ನು ಮಂಟಪಕ್ಕೆ ಸ್ವಾಗತಿಸಿದ ಕ್ಷಣ.',
    },
    photographer: 'Mysuru Light Collective',
    aspect: 'square',
    src: '/media/ritual-kashi-yatre.svg',
  },
];

export const ARCHIVE_PHOTOS: ArchivePhoto[] = z
  .array(ArchivePhotoSchema)
  .parse(rawArchivePhotos);

export const RITUAL_DECK = [
  {
    id: 'kashi-yatre',
    step: '01',
    title: { en: 'Kashi Yatre', kn: 'ಕಾಶಿ ಯಾತ್ರೆ' },
    subtitle: {
      en: 'The Playful Pilgrimage & Family Persuasion',
      kn: 'ರಂಜನೀಯ ಕಾಶಿ ಯಾತ್ರೆ ಮತ್ತು ಸ್ವಾಗತ',
    },
    story: {
      en: 'Carrying a crimson silk umbrella, palm-leaf fan, and sandalwood staff, the groom playfully departs for Kashi—until the bride’s father persuades him toward the joys of Grihastha (married life).',
      kn: 'ಕೆಂಪು ರೇಷ್ಮೆ ಛತ್ರಿ, ಬೀಸಣಿಗೆ ಮತ್ತು ಗಂಧದ ಕೋಲು ಹಿಡಿದು ಕಾಶಿಗೆ ಹೊರಡುವ ವರನನ್ನು, ವಧುವಿನ ತಂದೆ ಗೃಹಸ್ಥಾಶ್ರಮದ ಮಹತ್ವ ತಿಳಿಸಿ ಮಂಟಪಕ್ಕೆ ಕರೆತರುವ ಸುಂದರ ಶಾಸ್ತ್ರ.',
    },
    image: '/media/ritual-kashi-yatre.svg',
  },
  {
    id: 'jeerige-bella',
    step: '02',
    title: { en: 'Jeerige Bella', kn: 'ಜೀರಿಗೆ ಬೆಲ್ಲ' },
    subtitle: {
      en: 'Cumin & Jaggery at the Auspicious Moment',
      kn: 'ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ಜೀರಿಗೆ-ಬೆಲ್ಲ ಶಾಸ್ತ್ರ',
    },
    story: {
      en: 'As the silk Antarapata curtain parts at 10:12 AM, Ananya & Karthik place ground cumin and jaggery on each other’s heads—vowing to stay inseparable through life’s bitter and sweet seasons.',
      kn: 'ಬೆಳಿಗ್ಗೆ 10:12 ಕ್ಕೆ ಅಂತರಪಟ ಸರಿಯುತ್ತಿದ್ದಂತೆ ವಧೂವರರು ಪರಸ್ಪರ ಶಿರದ ಮೇಲೆ ಜೀರಿಗೆ-ಬೆಲ್ಲ ಇಟ್ಟು, ಬದುಕಿನ ಸಿಹಿ-ಕಹಿಗಳಲ್ಲಿ ಒಂದಾಗಿ ಬಾಳುವ ಸಂಕಲ್ಪ ಮಾಡುತ್ತಾರೆ.',
    },
    image: '/media/ritual-jeerige-bella.svg',
  },
  {
    id: 'saptapadi',
    step: '03',
    title: { en: 'Saptapadi & Agni', kn: 'ಸಪ್ತಪದಿ ಮತ್ತು ಅಗ್ನಿ ಸಾಕ್ಷಿ' },
    subtitle: {
      en: 'Seven Sacred Steps Around the Fire',
      kn: 'ಪವಿತ್ರ ಅಗ್ನಿಯ ಸುತ್ತ ಏಳು ಹೆಜ್ಜೆಗಳು',
    },
    story: {
      en: 'With Vedic hymns echoing through the sandstone colonnade, the couple takes seven deliberate steps around the copper homa kunda—honoring nourishment, strength, prosperity, harmony, and friendship.',
      kn: 'ವೇದ ಮಂತ್ರಗಳ ಘೋಷದ ನಡುವೆ ಅಗ್ನಿಸಾಕ್ಷಿಯಾಗಿ ಏಳು ಹೆಜ್ಜೆಗಳನ್ನು ಇಟ್ಟು ಆಹಾರ, ಶಕ್ತಿ, ಸಮೃದ್ಧಿ, ಸೌಹಾರ್ದ ಮತ್ತು ಶಾಶ್ವತ ಸ್ನೇಹಕ್ಕೆ ಬದ್ಧರಾಗುವ ಪವಿತ್ರ ಕ್ಷಣ.',
    },
    image: '/media/ritual-saptapadi.svg',
  },
  {
    id: 'bale-ele-oota',
    step: '04',
    title: { en: 'Bale Ele Oota', kn: 'ಬಾಳೆ ಎಲೆ ಊಟ' },
    subtitle: {
      en: 'The Royal Karnataka Banana-Leaf Feast',
      kn: 'ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆ ಎಲೆ ಭೋಜನ',
    },
    story: {
      en: 'Celebration culminates in seated pankti dining on fresh emerald banana leaves—featuring warm Obattu (Holige) with ghee, Bisibele Bath, Kosambari, Chitranna, and cardamom-infused Payasa.',
      kn: 'ಹಸಿರು ಬಾಳೆ ಎಲೆಯಲ್ಲಿ ಬಿಸಿ ಹೋಳಿಗೆ ತುಪ್ಪ, ಬಿಸಿಬೇಳೆ ಬಾತ್, ಕೋಸಂಬರಿ, ಚಿತ್ರಾನ್ನ ಮತ್ತು ಏಲಕ್ಕಿ ಪಾಯಸದೊಂದಿಗೆ ನಾಲ್ಕು ತಲೆಮಾರುಗಳು ಸವಿಯುವ ಭವ್ಯ ಭೋಜನ.',
    },
    image: '/media/gallery-rituals.svg',
  },
] as const;
