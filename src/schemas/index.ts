import { z } from 'zod';

export const LocaleSchema = z.enum(['en', 'kn']);
export type Locale = z.infer<typeof LocaleSchema>;

export const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  kn: z.string().min(1),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const CeremonyIdSchema = z.enum([
  'nishchitartha',
  'haldi',
  'muhurtham',
  'reception',
]);
export type CeremonyId = z.infer<typeof CeremonyIdSchema>;

export const CeremonySchema = z.object({
  id: CeremonyIdSchema,
  dayNumber: z.number().int().min(1).max(5),
  dayLabel: LocalizedTextSchema,
  dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTimeIst: z.string().regex(/^\d{2}:\d{2}$/),
  endTimeIst: z.string().regex(/^\d{2}:\d{2}$/),
  displayTime: LocalizedTextSchema,
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  description: LocalizedTextSchema,
  culturalNote: LocalizedTextSchema,
  attire: LocalizedTextSchema,
  venuePinId: z.string().min(1),
  locationName: LocalizedTextSchema,
  muhurthaTag: LocalizedTextSchema.optional(),
});
export type Ceremony = z.infer<typeof CeremonySchema>;

export const GuestManifestEntrySchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  partyName: LocalizedTextSchema,
  honorific: LocalizedTextSchema,
  greetingNote: LocalizedTextSchema,
  invitedCeremonies: z.array(CeremonyIdSchema).min(1),
  maxGuests: z.number().int().min(1).max(10),
  allowPlusOne: z.boolean(),
  defaultHotelCode: z.string().optional(),
  side: z.enum(['bride', 'groom', 'both']),
});
export type GuestManifestEntry = z.infer<typeof GuestManifestEntrySchema>;

export const SignedInvitePayloadSchema = z.object({
  slug: z.string().min(2).optional(),
  nameEn: z.string().min(1).max(80),
  nameKn: z.string().min(1).max(80).optional(),
  honorificEn: z.string().min(1).max(60).optional(),
  honorificKn: z.string().min(1).max(60).optional(),
  ceremonies: z.array(CeremonyIdSchema).min(1),
  maxGuests: z.number().int().min(1).max(10).default(2),
  allowPlusOne: z.boolean().default(true),
  sig: z.string().min(6),
});
export type SignedInvitePayload = z.infer<typeof SignedInvitePayloadSchema>;

export const MapPinCategorySchema = z.enum([
  'mandap',
  'dining',
  'parking',
  'shuttle',
  'courtyard',
]);
export type MapPinCategory = z.infer<typeof MapPinCategorySchema>;

export const MapPinSchema = z.object({
  id: z.string().min(1),
  category: MapPinCategorySchema,
  name: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  description: LocalizedTextSchema,
  accessibility: LocalizedTextSchema,
  walkTime: LocalizedTextSchema,
  x: z.number().min(0).max(1000),
  y: z.number().min(0).max(620),
});
export type MapPin = z.infer<typeof MapPinSchema>;

export const TransitRouteSchema = z.object({
  id: z.string().min(1),
  mode: z.enum(['metro', 'airport', 'highway']),
  title: LocalizedTextSchema,
  duration: LocalizedTextSchema,
  details: LocalizedTextSchema,
});
export type TransitRoute = z.infer<typeof TransitRouteSchema>;

export const HotelBlockSchema = z.object({
  id: z.string().min(1),
  name: LocalizedTextSchema,
  distance: LocalizedTextSchema,
  status: z.enum(['available', 'filling_fast', 'waitlist']),
  roomsRemaining: z.number().int().min(0),
  totalBlock: z.number().int().min(1),
  ratePerNightInr: z.number().int().positive(),
  bookingCode: z.string().min(3),
  checkInWindow: LocalizedTextSchema,
  checkOutWindow: LocalizedTextSchema,
  shuttlePickups: z.array(z.string().min(3)),
  boardingBay: LocalizedTextSchema,
  amenities: z.array(LocalizedTextSchema),
});
export type HotelBlock = z.infer<typeof HotelBlockSchema>;

export const VideoChapterSchema = z.object({
  id: z.string().min(1),
  startSeconds: z.number().min(0),
  endSeconds: z.number().positive(),
  title: LocalizedTextSchema,
  caption: LocalizedTextSchema,
  location: LocalizedTextSchema,
});
export type VideoChapter = z.infer<typeof VideoChapterSchema>;

export const MealPreferenceSchema = z.enum([
  'banana_leaf_traditional',
  'jain_sattvik',
  'south_indian_veg',
  'vegan_allergy_friendly',
]);
export type MealPreference = z.infer<typeof MealPreferenceSchema>;

export const RsvpSubmissionSchema = z.object({
  id: z.string().min(4),
  submittedAtIso: z.string().datetime(),
  guestSlug: z.string().min(1),
  primaryName: z.string().trim().min(2, 'Please enter your full name').max(100),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,20}$/, 'Please enter a valid phone number'),
  attending: z.boolean(),
  partyCount: z.number().int().min(0).max(10),
  plusOneName: z.string().trim().max(100).optional().default(''),
  ceremoniesAttending: z.array(CeremonyIdSchema),
  mealPreference: MealPreferenceSchema,
  dietaryNotes: z.string().trim().max(300).optional().default(''),
  needsShuttle: z.boolean(),
  hotelPreference: z.string().trim().max(80).optional().default(''),
  blessingNote: z.string().trim().max(500).optional().default(''),
});
export type RsvpSubmission = z.infer<typeof RsvpSubmissionSchema>;

export const ArchivePhotoSchema = z.object({
  id: z.string().min(1),
  category: z.enum(['muhurtham', 'haldi', 'portraits', 'family']),
  title: LocalizedTextSchema,
  caption: LocalizedTextSchema,
  photographer: z.string().min(1),
  aspect: z.enum(['landscape', 'portrait', 'square']),
  src: z.string().min(1),
});
export type ArchivePhoto = z.infer<typeof ArchivePhotoSchema>;

export const ArchiveAlbumSubmissionSchema = z.object({
  id: z.string().min(4),
  submittedAtIso: z.string().datetime(),
  contributorName: z.string().trim().min(2, 'Please enter your name').max(80),
  albumTitle: z.string().trim().min(2, 'Please enter an album title').max(100),
  albumUrl: z
    .string()
    .trim()
    .url('Please enter a valid https:// URL')
    .refine(
      (url) => url.startsWith('https://') || url.startsWith('http://'),
      'URL must start with http:// or https://'
    ),
  ceremonyTag: z.enum(['all', 'nishchitartha', 'haldi', 'muhurtham', 'reception']),
  memoryNote: z.string().trim().max(300).optional().default(''),
});
export type ArchiveAlbumSubmission = z.infer<typeof ArchiveAlbumSubmissionSchema>;
