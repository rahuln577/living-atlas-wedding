import { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  FileJson,
  Link2,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { ARCHIVE_PHOTOS } from '@/data/weddingData';
import {
  ArchiveAlbumSubmissionSchema,
  type ArchiveAlbumSubmission,
  type ArchivePhoto,
} from '@/schemas';
import {
  defaultStorageAdapter,
  downloadTextFile,
} from '@/adapters/storageAdapter';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';
import { MagneticTiltCard } from '@/components/LuxuryMechanics';

type GalleryFilter = 'all' | ArchivePhoto['category'];

export function MemoriesArchive() {
  const { locale, setMode } = useApp();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivePhoto | null>(null);

  const [contributorName, setContributorName] = useState('');
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumUrl, setAlbumUrl] = useState('');
  const [ceremonyTag, setCeremonyTag] =
    useState<ArchiveAlbumSubmission['ceremonyTag']>('muhurtham');
  const [memoryNote, setMemoryNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const [queue, setQueue] = useState<ArchiveAlbumSubmission[]>([]);

  useEffect(() => {
    defaultStorageAdapter.listArchiveSubmissions().then(setQueue);
  }, []);

  const filteredPhotos =
    filter === 'all'
      ? ARCHIVE_PHOTOS
      : ARCHIVE_PHOTOS.filter((p) => p.category === filter);

  const handleQueueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const candidate: ArchiveAlbumSubmission = {
      id: `alb-${Date.now().toString(36)}`,
      submittedAtIso: new Date().toISOString(),
      contributorName: contributorName.trim(),
      albumTitle: albumTitle.trim(),
      albumUrl: albumUrl.trim(),
      ceremonyTag,
      memoryNote: memoryNote.trim(),
    };

    const parsed = ArchiveAlbumSubmissionSchema.safeParse(candidate);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Please check the fields.');
      return;
    }

    await defaultStorageAdapter.saveArchiveSubmission(parsed.data);
    const updated = await defaultStorageAdapter.listArchiveSubmissions();
    setQueue(updated);
    setContributorName('');
    setAlbumTitle('');
    setAlbumUrl('');
    setMemoryNote('');
    setFormError(null);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 3000);
  };

  const handleDelete = async (id: string) => {
    await defaultStorageAdapter.deleteArchiveSubmission(id);
    setQueue(await defaultStorageAdapter.listArchiveSubmissions());
  };

  const handleExportQueue = () => {
    downloadTextFile(
      JSON.stringify(queue, null, 2),
      'living-atlas-memories-queue.json',
      'application/json;charset=utf-8'
    );
  };

  return (
    <section
      aria-labelledby="archive-heading"
      className="sandalwood-grain min-h-dvh bg-[#EDEAE4] py-14 text-[#1A211D] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1F4E3D]/30 bg-[#1F4E3D]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#1F4E3D]">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.archive.eyebrow[locale]}</span>
          </span>
          <h1
            id="archive-heading"
            className={`mt-4 font-display text-4xl font-semibold text-[#1A211D] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.archive.heading[locale]}
          </h1>
          <p className="mt-3 text-sm text-[#525853]">
            {locale === 'kn'
              ? 'ಅನನ್ಯಾ ಮತ್ತು ಕಾರ್ತಿಕ್ ಅವರ ವಿವಾಹ ಮಹೋತ್ಸವದ ಆಯ್ದ ಕ್ಷಣಗಳು. ನಿಮ್ಮ ಫೋಟೋ ಆಲ್ಬಮ್ ಲಿಂಕ್‌ಗಳನ್ನು ಕೆಳಗೆ ಹಂಚಿಕೊಳ್ಳಿ.'
              : 'Six curated frames from Ananya & Karthik’s wedding weekend. Share your Google Photos or Drive album links into the client-side archive queue below.'}
          </p>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setMode('invitation')}
              className="min-h-11 rounded-full border border-[#1F4E3D]/40 bg-[#FAF8F4] px-5 py-2 text-xs font-semibold text-[#1F4E3D] hover:bg-[#1F4E3D] hover:text-[#FAF8F4]"
            >
              ← Return to Live Invitation
            </button>
          </div>
          <KasavuDivider className="mx-auto mt-6 max-w-xs" />
        </GopuramArchReveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(['all', 'muhurtham', 'haldi', 'portraits', 'family'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold capitalize transition-colors ${
                  filter === cat
                    ? 'border-[#1F4E3D] bg-[#1F4E3D] text-[#FAF8F4]'
                    : 'border-[#A3684F]/30 bg-[#FAF8F4] text-[#525853] hover:border-[#1F4E3D] hover:text-[#1A211D]'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* Curated Editorial Gallery */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo) => (
            <MagneticTiltCard key={photo.id}>
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="luxe-card group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition-all hover:border-[#F2D89B]/60"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#080605]">
                  <img
                    src={photo.src}
                    alt={photo.title[locale]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3684F]">
                    {photo.category} · {photo.photographer}
                  </span>
                  <h2
                    className={`mt-1.5 font-display text-2xl font-semibold text-[#1A211D] ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {photo.title[locale]}
                  </h2>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-[#525853] ${
                      locale === 'kn' ? 'font-kn' : ''
                    }`}
                  >
                    {photo.caption[locale]}
                  </p>
                </div>
              </button>
            </MagneticTiltCard>
          ))}
        </div>

        {/* Client-Side Album / Link Submission Queue */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="luxe-card rounded-3xl p-6 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[#F4ECE1]">
              Submit a Guest Photo Album Link
            </h2>
            <p className="mt-1 text-xs text-[#C4B39B]">
              Links are validated with Zod and queued in localStorage until a backend
              is connected.
            </p>

            <form onSubmit={handleQueueSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="arch-contributor"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                >
                  Your Name *
                </label>
                <input
                  id="arch-contributor"
                  type="text"
                  required
                  value={contributorName}
                  onChange={(e) => setContributorName(e.target.value)}
                  placeholder="e.g., Priya Menon"
                  className="mt-1 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="arch-title"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                  >
                    Album Title *
                  </label>
                  <input
                    id="arch-title"
                    type="text"
                    required
                    value={albumTitle}
                    onChange={(e) => setAlbumTitle(e.target.value)}
                    placeholder="e.g., Haldi Candid Reels"
                    className="mt-1 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="arch-tag"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                  >
                    Ceremony
                  </label>
                  <select
                    id="arch-tag"
                    value={ceremonyTag}
                    onChange={(e) =>
                      setCeremonyTag(
                        e.target.value as ArchiveAlbumSubmission['ceremonyTag']
                      )
                    }
                    className="mt-1 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3 text-sm text-[#F4ECE1]"
                  >
                    <option value="all">Full Weekend</option>
                    <option value="nishchitartha">Nishchitartha</option>
                    <option value="haldi">Arishina (Haldi)</option>
                    <option value="muhurtham">Muhurtham</option>
                    <option value="reception">Reception</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="arch-url"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                >
                  Album URL (Google Photos / Drive / iCloud) *
                </label>
                <input
                  id="arch-url"
                  type="url"
                  required
                  value={albumUrl}
                  onChange={(e) => setAlbumUrl(e.target.value)}
                  placeholder="https://photos.app.goo.gl/..."
                  className="mt-1 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1]"
                />
              </div>

              <div>
                <label
                  htmlFor="arch-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                >
                  Memory Note (Optional)
                </label>
                <input
                  id="arch-note"
                  type="text"
                  value={memoryNote}
                  onChange={(e) => setMemoryNote(e.target.value)}
                  placeholder="Favorite moment from the album"
                  className="mt-1 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1]"
                />
              </div>

              {formError && <p className="text-xs text-[#F8C8BE]">{formError}</p>}
              {justAdded && (
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9EE2B8]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Added to local Memories Archive queue!</span>
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-2.5 text-xs font-semibold text-[#0E0B09] hover:bg-[#F2D89B]"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
                <span>Queue Album Link</span>
              </button>
            </form>
          </div>

          <div className="luxe-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold text-[#F4ECE1]">
                  Queued Guest Albums ({queue.length})
                </h2>
                <button
                  type="button"
                  disabled={queue.length === 0}
                  onClick={handleExportQueue}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#140F0C] px-4 py-2 text-xs font-semibold text-[#F4ECE1] disabled:opacity-35"
                >
                  <FileJson className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Export Queue JSON</span>
                </button>
              </div>

              {queue.length === 0 ? (
                <p className="mt-6 rounded-2xl border border-dashed border-[#D4AF6A]/30 bg-[#120D0A] p-6 text-center text-xs text-[#C4B39B]">
                  No guest album links queued yet. Add a link on the left to test
                  local persistence and JSON export.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {queue.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[#D4AF6A]/22 bg-[#120D0A] p-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F4ECE1]">
                          {entry.albumTitle}
                        </p>
                        <p className="text-xs text-[#C4B39B]">
                          By {entry.contributorName} · #{entry.ceremonyTag}
                        </p>
                        {entry.memoryNote && (
                          <p className="mt-1 text-xs italic text-[#C4B39B]">
                            “{entry.memoryNote}”
                          </p>
                        )}
                        <a
                          href={entry.albumUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 break-all text-xs font-medium text-[#F2D89B] underline"
                        >
                          <span>{entry.albumUrl}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id)}
                        aria-label={`Delete album ${entry.albumTitle}`}
                        className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full text-[#F8C8BE] hover:bg-[#8E291F]/25"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title[locale]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080605]/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-3xl border border-[#D4AF6A]/50 bg-[#140F0C] text-[#F4ECE1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#0E0B09]/85 text-[#F4ECE1] hover:bg-[#D4AF6A] hover:text-[#0E0B09]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title[locale]}
              className="max-h-[70vh] w-full bg-black object-contain"
            />
            <div className="p-5">
              <h3 className="font-display text-2xl font-semibold text-[#F2D89B]">
                {lightboxPhoto.title[locale]}
              </h3>
              <p className="mt-1 text-sm text-[#C4B39B]">
                {lightboxPhoto.caption[locale]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
