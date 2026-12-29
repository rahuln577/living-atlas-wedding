import { z } from 'zod';
import {
  ArchiveAlbumSubmissionSchema,
  RsvpSubmissionSchema,
  type ArchiveAlbumSubmission,
  type RsvpSubmission,
} from '@/schemas';

/**
 * Clean, swappable storage adapter interface.
 * Implement this interface with a REST/Supabase/Firebase adapter when a backend is added.
 */
export interface LivingAtlasStorageAdapter {
  readonly kind: 'localStorage' | 'remote';
  listRsvps(): Promise<RsvpSubmission[]>;
  saveRsvp(submission: RsvpSubmission): Promise<RsvpSubmission>;
  deleteRsvp(id: string): Promise<void>;
  listArchiveSubmissions(): Promise<ArchiveAlbumSubmission[]>;
  saveArchiveSubmission(
    submission: ArchiveAlbumSubmission
  ): Promise<ArchiveAlbumSubmission>;
  deleteArchiveSubmission(id: string): Promise<void>;
}

const RSVP_STORAGE_KEY = 'living_atlas:rsvps:v1';
const ARCHIVE_STORAGE_KEY = 'living_atlas:archive_queue:v1';

interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function getBrowserStore(): KeyValueStore {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  const memory = new Map<string, string>();
  return {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => {
      memory.set(k, v);
    },
  };
}

export class LocalStorageAdapter implements LivingAtlasStorageAdapter {
  readonly kind = 'localStorage' as const;
  private readonly store: KeyValueStore;

  constructor(store?: KeyValueStore) {
    this.store = store ?? getBrowserStore();
  }

  async listRsvps(): Promise<RsvpSubmission[]> {
    const raw = this.store.getItem(RSVP_STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      const result = z.array(RsvpSubmissionSchema).safeParse(parsed);
      return result.success ? result.data : [];
    } catch {
      return [];
    }
  }

  async saveRsvp(submission: RsvpSubmission): Promise<RsvpSubmission> {
    const validated = RsvpSubmissionSchema.parse(submission);
    const existing = await this.listRsvps();
    const filtered = existing.filter((item) => item.id !== validated.id);
    const next = [validated, ...filtered];
    this.store.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
    return validated;
  }

  async deleteRsvp(id: string): Promise<void> {
    const existing = await this.listRsvps();
    const next = existing.filter((item) => item.id !== id);
    this.store.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
  }

  async listArchiveSubmissions(): Promise<ArchiveAlbumSubmission[]> {
    const raw = this.store.getItem(ARCHIVE_STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      const result = z.array(ArchiveAlbumSubmissionSchema).safeParse(parsed);
      return result.success ? result.data : [];
    } catch {
      return [];
    }
  }

  async saveArchiveSubmission(
    submission: ArchiveAlbumSubmission
  ): Promise<ArchiveAlbumSubmission> {
    const validated = ArchiveAlbumSubmissionSchema.parse(submission);
    const existing = await this.listArchiveSubmissions();
    const filtered = existing.filter((item) => item.id !== validated.id);
    const next = [validated, ...filtered];
    this.store.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(next));
    return validated;
  }

  async deleteArchiveSubmission(id: string): Promise<void> {
    const existing = await this.listArchiveSubmissions();
    const next = existing.filter((item) => item.id !== id);
    this.store.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(next));
  }
}

export const defaultStorageAdapter: LivingAtlasStorageAdapter =
  new LocalStorageAdapter();

function escapeCsvCell(value: string | number | boolean): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function rsvpsToCsv(rsvps: RsvpSubmission[]): string {
  const headers = [
    'ID',
    'Submitted At (ISO)',
    'Guest Slug',
    'Primary Name',
    'Email',
    'Phone',
    'Attending',
    'Party Count',
    'Plus One Name',
    'Ceremonies',
    'Meal Preference',
    'Dietary Notes',
    'Needs Shuttle',
    'Hotel Preference',
    'Blessing Note',
  ];

  const rows = rsvps.map((r) => [
    r.id,
    r.submittedAtIso,
    r.guestSlug,
    r.primaryName,
    r.email,
    r.phone,
    r.attending ? 'Yes' : 'No',
    r.partyCount,
    r.plusOneName,
    r.ceremoniesAttending.join(' | '),
    r.mealPreference,
    r.dietaryNotes,
    r.needsShuttle ? 'Yes' : 'No',
    r.hotelPreference,
    r.blessingNote,
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');
}

export function downloadTextFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
