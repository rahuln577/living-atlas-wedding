import { CEREMONIES, GUEST_MANIFEST } from '@/data/weddingData';
import {
  SignedInvitePayloadSchema,
  type Ceremony,
  type CeremonyId,
  type GuestManifestEntry,
  type LocalizedText,
  type SignedInvitePayload,
} from '@/schemas';

const INVITE_SALT = 'LIVING_ATLAS_KARNATAKA_2027_V1';

export interface ResolvedPersonalization {
  isPersonalized: boolean;
  source: 'default' | 'manifest' | 'signed-token';
  slug: string;
  partyName: LocalizedText;
  honorific: LocalizedText;
  greetingNote: LocalizedText;
  invitedCeremonyIds: CeremonyId[];
  invitedCeremonies: Ceremony[];
  maxGuests: number;
  allowPlusOne: boolean;
  defaultHotelCode?: string;
}

/**
 * Deterministic lightweight signature (FNV-1a 32-bit hex) for client-side invite tokens.
 * Note: This prevents accidental tampering with URL tokens in a static frontend-only deployment.
 */
export function computeInviteSignature(payload: {
  nameEn: string;
  ceremonies: CeremonyId[];
  maxGuests: number;
  allowPlusOne: boolean;
}): string {
  const canonical = `${INVITE_SALT}|${payload.nameEn.trim()}|${payload.ceremonies.join(',')}|${payload.maxGuests}|${payload.allowPlusOne ? '1' : '0'}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < canonical.length; i += 1) {
    hash ^= canonical.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(token: string): string {
  const padded = token.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function createSignedInviteToken(
  input: Omit<SignedInvitePayload, 'sig'>
): string {
  const sig = computeInviteSignature({
    nameEn: input.nameEn,
    ceremonies: input.ceremonies,
    maxGuests: input.maxGuests ?? 2,
    allowPlusOne: input.allowPlusOne ?? true,
  });
  const payload: SignedInvitePayload = SignedInvitePayloadSchema.parse({
    ...input,
    sig,
  });
  return toBase64Url(JSON.stringify(payload));
}

export function decodeAndVerifyInviteToken(
  token: string
): SignedInvitePayload | null {
  try {
    const decoded = fromBase64Url(token);
    const parsed = JSON.parse(decoded);
    const validated = SignedInvitePayloadSchema.safeParse(parsed);
    if (!validated.success) return null;

    const expectedSig = computeInviteSignature({
      nameEn: validated.data.nameEn,
      ceremonies: validated.data.ceremonies,
      maxGuests: validated.data.maxGuests,
      allowPlusOne: validated.data.allowPlusOne,
    });
    if (validated.data.sig !== expectedSig) return null;
    return validated.data;
  } catch {
    return null;
  }
}

export function getDefaultPersonalization(): ResolvedPersonalization {
  return {
    isPersonalized: false,
    source: 'default',
    slug: 'honored-guest',
    partyName: {
      en: 'Honored Guest & Family',
      kn: 'ಗೌರವಾನ್ವಿತ ಅತಿಥಿಗಳು ಮತ್ತು ಕುಟುಂಬ',
    },
    honorific: {
      en: 'With Warmth & Reverence, We Invite You',
      kn: 'ಆತ್ಮೀಯತೆಯಿಂದ ತಮ್ಮನ್ನು ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ',
    },
    greetingNote: {
      en: 'We joyfully invite you to witness the sacred union of Ananya & Karthik amidst sandalwood courtyards, Mysuru silk, and timeless Karnataka hospitality.',
      kn: 'ಗಂಧದ ಅಂಗಳ, ಮೈಸೂರು ರೇಷ್ಮೆಯ ಸೊಬಗು ಮತ್ತು ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಆತಿಥ್ಯದ ನಡುವೆ ಅನನ್ಯಾ ಮತ್ತು ಕಾರ್ತಿಕ್ ಅವರ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.',
    },
    invitedCeremonyIds: CEREMONIES.map((c) => c.id),
    invitedCeremonies: CEREMONIES,
    maxGuests: 4,
    allowPlusOne: true,
  };
}

function fromManifestEntry(entry: GuestManifestEntry): ResolvedPersonalization {
  const invitedSet = new Set(entry.invitedCeremonies);
  const invitedCeremonies = CEREMONIES.filter((c) => invitedSet.has(c.id));
  return {
    isPersonalized: true,
    source: 'manifest',
    slug: entry.slug,
    partyName: entry.partyName,
    honorific: entry.honorific,
    greetingNote: entry.greetingNote,
    invitedCeremonyIds: entry.invitedCeremonies,
    invitedCeremonies:
      invitedCeremonies.length > 0 ? invitedCeremonies : CEREMONIES,
    maxGuests: entry.maxGuests,
    allowPlusOne: entry.allowPlusOne,
    defaultHotelCode: entry.defaultHotelCode,
  };
}

export function resolveGuestFromSearch(
  search: string
): ResolvedPersonalization {
  const params = new URLSearchParams(search);
  const guestSlug = params.get('guest')?.trim().toLowerCase();
  const inviteToken = params.get('invite')?.trim();

  if (guestSlug) {
    const match = GUEST_MANIFEST.find((g) => g.slug === guestSlug);
    if (match) {
      return fromManifestEntry(match);
    }
  }

  if (inviteToken) {
    const verified = decodeAndVerifyInviteToken(inviteToken);
    if (verified) {
      const invitedSet = new Set(verified.ceremonies);
      const invitedCeremonies = CEREMONIES.filter((c) => invitedSet.has(c.id));
      return {
        isPersonalized: true,
        source: 'signed-token',
        slug:
          verified.slug ??
          verified.nameEn
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, ''),
        partyName: {
          en: verified.nameEn,
          kn: verified.nameKn ?? verified.nameEn,
        },
        honorific: {
          en: verified.honorificEn ?? `Dear ${verified.nameEn}`,
          kn: verified.honorificKn ?? `ಆತ್ಮೀಯ ${verified.nameKn ?? verified.nameEn}`,
        },
        greetingNote: {
          en: 'You are personally invited to join our celebration of love, heritage, and blessings at Chandanavana Heritage Estate.',
          kn: 'ಚಂದನವನ ಹೆರಿಟೇಜ್ ಎಸ್ಟೇಟ್‌ನಲ್ಲಿ ನಡೆಯುವ ನಮ್ಮ ವಿವಾಹ ಸಂಭ್ರಮಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.',
        },
        invitedCeremonyIds: verified.ceremonies,
        invitedCeremonies:
          invitedCeremonies.length > 0 ? invitedCeremonies : CEREMONIES,
        maxGuests: verified.maxGuests,
        allowPlusOne: verified.allowPlusOne,
      };
    }
  }

  return getDefaultPersonalization();
}
