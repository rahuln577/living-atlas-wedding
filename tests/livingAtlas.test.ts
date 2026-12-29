import { describe, expect, it } from 'vitest';
import { CEREMONIES, GUEST_MANIFEST } from '@/data/weddingData';
import {
  createSignedInviteToken,
  decodeAndVerifyInviteToken,
  resolveGuestFromSearch,
} from '@/utils/personalization';
import { generateIcsCalendar } from '@/utils/ics';
import { LocalStorageAdapter, rsvpsToCsv } from '@/adapters/storageAdapter';
import { RsvpSubmissionSchema } from '@/schemas';

describe('Living Atlas — Personalization Engine', () => {
  it('resolves manifest guest slug and filters invited ceremonies', () => {
    const resolved = resolveGuestFromSearch('?guest=dr-rao');
    expect(resolved.isPersonalized).toBe(true);
    expect(resolved.source).toBe('manifest');
    expect(resolved.partyName.en).toContain('Ramesh Rao');
    expect(resolved.invitedCeremonyIds).toEqual(['muhurtham', 'reception']);
    expect(resolved.invitedCeremonies).toHaveLength(2);
    expect(resolved.allowPlusOne).toBe(false);
  });

  it('gracefully falls back to default view for unknown guest slug', () => {
    const resolved = resolveGuestFromSearch('?guest=nonexistent-party');
    expect(resolved.isPersonalized).toBe(false);
    expect(resolved.source).toBe('default');
    expect(resolved.invitedCeremonies).toHaveLength(CEREMONIES.length);
  });

  it('creates, verifies, and resolves a signed invite token', () => {
    const token = createSignedInviteToken({
      nameEn: 'Meera & Vikram',
      nameKn: 'ಮೀರಾ ಮತ್ತು ವಿಕ್ರಮ್',
      ceremonies: ['haldi', 'muhurtham'],
      maxGuests: 3,
      allowPlusOne: true,
    });

    const verified = decodeAndVerifyInviteToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.nameEn).toBe('Meera & Vikram');

    const resolved = resolveGuestFromSearch(`?invite=${token}`);
    expect(resolved.isPersonalized).toBe(true);
    expect(resolved.source).toBe('signed-token');
    expect(resolved.invitedCeremonyIds).toEqual(['haldi', 'muhurtham']);
    expect(resolved.maxGuests).toBe(3);
  });

  it('rejects a tampered invite token and falls back gracefully', () => {
    const token = createSignedInviteToken({
      nameEn: 'Valid Guest',
      ceremonies: ['reception'],
      maxGuests: 2,
      allowPlusOne: false,
    });
    const tampered = token.slice(0, -4) + 'AAAA';
    expect(decodeAndVerifyInviteToken(tampered)).toBeNull();
    const resolved = resolveGuestFromSearch(`?invite=${tampered}`);
    expect(resolved.isPersonalized).toBe(false);
  });
});

describe('Living Atlas — IST (.ics) Calendar Generator', () => {
  it('includes Asia/Kolkata VTIMEZONE metadata and IST event timestamps', () => {
    const muhurtham = CEREMONIES.find((c) => c.id === 'muhurtham')!;
    const ics = generateIcsCalendar([muhurtham], 'en', '20261229T060000Z');
    expect(ics).toContain('BEGIN:VTIMEZONE');
    expect(ics).toContain('TZID:Asia/Kolkata');
    expect(ics).toContain('TZOFFSETFROM:+0530');
    expect(ics).toContain('TZOFFSETTO:+0530');
    expect(ics).toContain('DTSTART;TZID=Asia/Kolkata:20270221T083000');
    expect(ics).toContain('DTEND;TZID=Asia/Kolkata:20270221T133000');
    expect(ics).toContain('SUMMARY:Kashi Yatre\\, Jeerige Bella & Muhurtham');
  });

  it('generates Kannada titles when locale is kn', () => {
    const ics = generateIcsCalendar(CEREMONIES, 'kn', '20261229T060000Z');
    expect(ics).toContain('ನಿಶ್ಚಿತಾರ್ಥ ಮತ್ತು ತಾಂಬೂಲ');
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(CEREMONIES.length);
  });
});

describe('Living Atlas — Storage Adapter, Schema & Exports', () => {
  it('persists and retrieves validated RSVPs and archive links in memory store', async () => {
    const backing = new Map<string, string>();
    const adapter = new LocalStorageAdapter({
      getItem: (k) => backing.get(k) ?? null,
      setItem: (k, v) => {
        backing.set(k, v);
      },
    });

    const sample = RsvpSubmissionSchema.parse({
      id: 'rsvp-test1',
      submittedAtIso: '2026-12-29T06:00:00.000Z',
      guestSlug: GUEST_MANIFEST[0].slug,
      primaryName: 'Sri Arvind Sharma',
      email: 'arvind@example.com',
      phone: '+91 98450 11223',
      attending: true,
      partyCount: 4,
      plusOneName: 'Smt. Kavitha Sharma',
      ceremoniesAttending: ['nishchitartha', 'muhurtham'],
      mealPreference: 'banana_leaf_traditional',
      dietaryNotes: 'No peanuts',
      needsShuttle: true,
      hotelPreference: 'ATLAS-SANDAL27',
      blessingNote: 'Shubham Bhavatu!',
    });

    await adapter.saveRsvp(sample);
    const list = await adapter.listRsvps();
    expect(list).toHaveLength(1);
    expect(list[0].primaryName).toBe('Sri Arvind Sharma');

    const csv = rsvpsToCsv(list);
    expect(csv).toContain('Sri Arvind Sharma');
    expect(csv).toContain('banana_leaf_traditional');
    expect(csv).toContain('nishchitartha | muhurtham');

    await adapter.saveArchiveSubmission({
      id: 'alb-1',
      submittedAtIso: '2026-12-29T06:05:00.000Z',
      contributorName: 'Priya Menon',
      albumTitle: 'Haldi Moments',
      albumUrl: 'https://photos.app.goo.gl/example123',
      ceremonyTag: 'haldi',
      memoryNote: 'Best morning!',
    });

    const albums = await adapter.listArchiveSubmissions();
    expect(albums).toHaveLength(1);
    expect(albums[0].albumTitle).toBe('Haldi Moments');
  });
});
