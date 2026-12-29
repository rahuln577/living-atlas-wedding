import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileJson,
  FileSpreadsheet,
  HeartHandshake,
  Trash2,
  Utensils,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { HOTEL_BLOCKS } from '@/data/weddingData';
import {
  RsvpSubmissionSchema,
  type CeremonyId,
  type MealPreference,
  type RsvpSubmission,
} from '@/schemas';
import {
  defaultStorageAdapter,
  downloadTextFile,
  rsvpsToCsv,
} from '@/adapters/storageAdapter';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';

const MEAL_OPTIONS: {
  value: MealPreference;
  labelEn: string;
  labelKn: string;
  descEn: string;
}[] = [
  {
    value: 'banana_leaf_traditional',
    labelEn: 'Traditional Bale Ele Oota (Banana-Leaf Feast)',
    labelKn: 'ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆ ಎಲೆ ಊಟ',
    descEn: 'Authentic Karnataka pankti with Holige, Bisibele Bath, Kosambari & Payasa',
  },
  {
    value: 'jain_sattvik',
    labelEn: 'Jain Sattvik Menu (No Onion / Garlic / Root Veg)',
    labelKn: 'ಜೈನ್ ಸಾತ್ವಿಕ್ ಭೋಜನ (ಈರುಳ್ಳಿ-ಬೆಳ್ಳುಳ್ಳಿ ರಹಿತ)',
    descEn: 'Prepared in a dedicated Sattvik kitchen wing',
  },
  {
    value: 'south_indian_veg',
    labelEn: 'South Indian Vegetarian (Seated Table Service)',
    labelKn: 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಸಸ್ಯಾಹಾರಿ (ಟೇಬಲ್ ಸೇವೆ)',
    descEn: 'Seated dining with milder spice profile and elder-friendly service',
  },
  {
    value: 'vegan_allergy_friendly',
    labelEn: 'Vegan / Dairy-Free & Allergy-Conscious',
    labelKn: 'ವೀಗನ್ / ಡೈರಿ-ಮುಕ್ತ ಮತ್ತು ಅಲರ್ಜಿ-ಸುರಕ್ಷಿತ',
    descEn: 'Ghee-free and nut-safe preparation upon note below',
  },
];

export function RsvpWizard() {
  const { locale, reducedMotion, personalization, ringBrassBell } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [primaryName, setPrimaryName] = useState(
    personalization.isPersonalized ? personalization.partyName.en : ''
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState(true);
  const [partyCount, setPartyCount] = useState(1);
  const [plusOneName, setPlusOneName] = useState('');
  const [ceremoniesAttending, setCeremoniesAttending] = useState<CeremonyId[]>(
    personalization.invitedCeremonyIds
  );
  const [mealPreference, setMealPreference] = useState<MealPreference>(
    'banana_leaf_traditional'
  );
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [needsShuttle, setNeedsShuttle] = useState(true);
  const [hotelPreference, setHotelPreference] = useState(
    personalization.defaultHotelCode ?? ''
  );
  const [blessingNote, setBlessingNote] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<RsvpSubmission | null>(
    null
  );
  const [savedRsvps, setSavedRsvps] = useState<RsvpSubmission[]>([]);

  useEffect(() => {
    setPrimaryName(
      personalization.isPersonalized ? personalization.partyName.en : ''
    );
    setCeremoniesAttending(personalization.invitedCeremonyIds);
    setPartyCount((prev) => Math.min(prev, personalization.maxGuests));
    setHotelPreference(personalization.defaultHotelCode ?? '');
  }, [personalization]);

  useEffect(() => {
    defaultStorageAdapter.listRsvps().then(setSavedRsvps);
  }, []);

  const toggleCeremony = (id: CeremonyId) => {
    setCeremoniesAttending((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (primaryName.trim().length < 2) {
      nextErrors.primaryName =
        locale === 'kn'
          ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ'
          : 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email =
        locale === 'kn'
          ? 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ'
          : 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,20}$/.test(phone.trim())) {
      nextErrors.phone =
        locale === 'kn'
          ? 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ'
          : 'Please enter a valid phone number (e.g. +91 98450 12345).';
    }
    if (attending && ceremoniesAttending.length === 0) {
      nextErrors.ceremoniesAttending =
        locale === 'kn'
          ? 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಕಾರ್ಯಕ್ರಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ'
          : 'Please select at least one ceremony you plan to attend.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(attending ? 2 : 3);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const candidate: RsvpSubmission = {
      id: `rsvp-${Date.now().toString(36)}`,
      submittedAtIso: new Date().toISOString(),
      guestSlug: personalization.slug,
      primaryName: primaryName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      attending,
      partyCount: attending ? partyCount : 0,
      plusOneName:
        attending && personalization.allowPlusOne && partyCount > 1
          ? plusOneName.trim()
          : '',
      ceremoniesAttending: attending ? ceremoniesAttending : [],
      mealPreference,
      dietaryNotes: dietaryNotes.trim(),
      needsShuttle: attending ? needsShuttle : false,
      hotelPreference: attending ? hotelPreference : '',
      blessingNote: blessingNote.trim(),
    };

    const parsed = RsvpSubmissionSchema.safeParse(candidate);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStep(1);
      return;
    }

    const saved = await defaultStorageAdapter.saveRsvp(parsed.data);
    const all = await defaultStorageAdapter.listRsvps();
    setSavedRsvps(all);
    setSubmittedRecord(saved);
    setErrors({});
    ringBrassBell();
  };

  const handleDeleteRsvp = async (id: string) => {
    await defaultStorageAdapter.deleteRsvp(id);
    const all = await defaultStorageAdapter.listRsvps();
    setSavedRsvps(all);
  };

  const handleExportJson = () => {
    downloadTextFile(
      JSON.stringify(savedRsvps, null, 2),
      'living-atlas-rsvps.json',
      'application/json;charset=utf-8'
    );
  };

  const handleExportCsv = () => {
    downloadTextFile(
      rsvpsToCsv(savedRsvps),
      'living-atlas-rsvps.csv',
      'text/csv;charset=utf-8'
    );
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="sandalwood-grain bg-[#0E0B09] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            {UI_COPY.rsvp.eyebrow[locale]}
          </p>
          <h2
            id="rsvp-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.rsvp.heading[locale]}
          </h2>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />
        </GopuramArchReveal>

        <div className="luxe-card mt-10 rounded-3xl p-6 sm:p-8">
          {submittedRecord ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2E5440]/25 text-[#9EE2B8]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold text-[#F4ECE1]">
                {locale === 'kn'
                  ? 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಹಾಜರಾತಿ ದಾಖಲಾಗಿದೆ'
                  : 'Dhanyavaadagalu · RSVP Confirmed'}
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#C4B39B]">
                {submittedRecord.attending
                  ? `We look forward to welcoming ${submittedRecord.primaryName} (Party of ${submittedRecord.partyCount}) to Chandanavana Heritage Estate.`
                  : `Thank you for letting us know, ${submittedRecord.primaryName}. We will cherish your warm blessings from afar.`}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setStep(1);
                  }}
                  className="min-h-11 rounded-full border border-[#D4AF6A]/55 px-5 py-2.5 text-xs font-semibold text-[#F4ECE1] hover:bg-[#1B140F]"
                >
                  {locale === 'kn' ? 'ಮತ್ತೊಂದು RSVP ಸೇರಿಸಿ' : 'Submit Another Response'}
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0E0B09]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Export JSON Summary</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div
                aria-label="RSVP wizard progress"
                className="mb-8 grid grid-cols-3 gap-2"
              >
                {[
                  { num: 1 as const, label: locale === 'kn' ? '1. ಅತಿಥಿ ವಿವರ' : '1. Party & Events' },
                  { num: 2 as const, label: locale === 'kn' ? '2. ಭೋಜನ & ಶಟಲ್' : '2. Dining & Stay' },
                  { num: 3 as const, label: locale === 'kn' ? '3. ಆಶೀರ್ವಾದ' : '3. Blessings' },
                ].map((s) => (
                  <div
                    key={s.num}
                    className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-colors ${
                      step === s.num
                        ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                        : step > s.num
                          ? 'border-[#D4AF6A]/50 bg-[#241B14] text-[#F2D89B]'
                          : 'border-[#D4AF6A]/20 bg-[#120D0A] text-[#C4B39B]/70'
                    }`}
                  >
                    {s.label}
                  </div>
                ))}
              </div>

              <motion.div
                key={step}
                initial={reducedMotion ? false : { opacity: 0, x: 10 }}
                animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
              >
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                        >
                          Full Name / Party Name *
                        </label>
                        <input
                          id="rsvp-name"
                          type="text"
                          required
                          value={primaryName}
                          onChange={(e) => setPrimaryName(e.target.value)}
                          aria-invalid={Boolean(errors.primaryName)}
                          aria-describedby={errors.primaryName ? 'err-name' : undefined}
                          placeholder="e.g., Sri Arvind Sharma"
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1] placeholder:text-[#C4B39B]/45"
                        />
                        {errors.primaryName && (
                          <p id="err-name" className="mt-1 text-xs text-[#F8C8BE]">
                            {errors.primaryName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="rsvp-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          placeholder="name@example.com"
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1] placeholder:text-[#C4B39B]/45"
                        />
                        {errors.email && (
                          <p id="err-email" className="mt-1 text-xs text-[#F8C8BE]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                        >
                          WhatsApp / Phone Number *
                        </label>
                        <input
                          id="rsvp-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          placeholder="+91 98450 12345"
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1] placeholder:text-[#C4B39B]/45"
                        />
                        {errors.phone && (
                          <p id="err-phone" className="mt-1 text-xs text-[#F8C8BE]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
                          Will you be joining us?
                        </span>
                        <div className="mt-1.5 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setAttending(true)}
                            aria-pressed={attending}
                            className={`min-h-11 rounded-xl border text-xs font-semibold ${
                              attending
                                ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                                : 'border-[#D4AF6A]/30 bg-[#120D0A] text-[#C4B39B]'
                            }`}
                          >
                            Joyfully Accepts
                          </button>
                          <button
                            type="button"
                            onClick={() => setAttending(false)}
                            aria-pressed={!attending}
                            className={`min-h-11 rounded-xl border text-xs font-semibold ${
                              !attending
                                ? 'border-[#F8C8BE]/60 bg-[#8E291F] text-[#F4ECE1]'
                                : 'border-[#D4AF6A]/30 bg-[#120D0A] text-[#C4B39B]'
                            }`}
                          >
                            Send Blessings
                          </button>
                        </div>
                      </div>
                    </div>

                    {attending && (
                      <>
                        <div className="grid gap-4 rounded-2xl border border-[#D4AF6A]/22 bg-[#120D0A] p-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="rsvp-party-count"
                              className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                            >
                              Number of Guests (Max {personalization.maxGuests})
                            </label>
                            <select
                              id="rsvp-party-count"
                              value={partyCount}
                              onChange={(e) => setPartyCount(Number(e.target.value))}
                              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#1B140F] px-3 text-sm text-[#F4ECE1]"
                            >
                              {Array.from(
                                { length: personalization.maxGuests },
                                (_, i) => i + 1
                              ).map((num) => (
                                <option key={num} value={num}>
                                  {num} {num === 1 ? 'Guest' : 'Guests'}
                                </option>
                              ))}
                            </select>
                          </div>

                          {personalization.allowPlusOne && partyCount > 1 && (
                            <div>
                              <label
                                htmlFor="rsvp-plus-one"
                                className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                              >
                                Accompanying Guest / Plus-One Name(s)
                              </label>
                              <input
                                id="rsvp-plus-one"
                                type="text"
                                value={plusOneName}
                                onChange={(e) => setPlusOneName(e.target.value)}
                                placeholder="e.g., Smt. Kavitha Sharma"
                                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#1B140F] px-3.5 text-sm text-[#F4ECE1]"
                              />
                            </div>
                          )}
                        </div>

                        <div>
                          <span className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
                            Select Ceremonies Attending *
                          </span>
                          <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                            {personalization.invitedCeremonies.map((ceremony) => {
                              const checked = ceremoniesAttending.includes(ceremony.id);
                              return (
                                <label
                                  key={ceremony.id}
                                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors ${
                                    checked
                                      ? 'border-[#D4AF6A] bg-[#241B14] text-[#F4ECE1]'
                                      : 'border-[#D4AF6A]/25 bg-[#120D0A] text-[#C4B39B]'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleCeremony(ceremony.id)}
                                    className="h-4 w-4 accent-[#D4AF6A]"
                                  />
                                  <span className="font-medium">
                                    {ceremony.title[locale]}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                          {errors.ceremoniesAttending && (
                            <p className="mt-1.5 text-xs text-[#F8C8BE]">
                              {errors.ceremoniesAttending}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
                        <Utensils className="h-4 w-4" aria-hidden="true" />
                        <span>Dining & Banana-Leaf Preference</span>
                      </span>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {MEAL_OPTIONS.map((opt) => (
                          <label
                            key={opt.value}
                            className={`flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors ${
                              mealPreference === opt.value
                                ? 'border-[#F2D89B] bg-[#241B14]'
                                : 'border-[#D4AF6A]/25 bg-[#120D0A]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <input
                                type="radio"
                                name="mealPreference"
                                value={opt.value}
                                checked={mealPreference === opt.value}
                                onChange={() => setMealPreference(opt.value)}
                                className="h-4 w-4 accent-[#D4AF6A]"
                              />
                              <span className="text-sm font-semibold text-[#F4ECE1]">
                                {locale === 'kn' ? opt.labelKn : opt.labelEn}
                              </span>
                            </div>
                            <p className="mt-1.5 pl-6 text-xs text-[#C4B39B]">
                              {opt.descEn}
                            </p>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-dietary"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                        >
                          Allergies or Elder Seating Notes
                        </label>
                        <input
                          id="rsvp-dietary"
                          type="text"
                          value={dietaryNotes}
                          onChange={(e) => setDietaryNotes(e.target.value)}
                          placeholder="e.g., Nut allergy, wheelchair ramp needed"
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3.5 text-sm text-[#F4ECE1]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-hotel"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                        >
                          Hotel Block / Stay Preference
                        </label>
                        <select
                          id="rsvp-hotel"
                          value={hotelPreference}
                          onChange={(e) => setHotelPreference(e.target.value)}
                          className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-[#120D0A] px-3 text-sm text-[#F4ECE1]"
                        >
                          <option value="">Staying locally / Own arrangements</option>
                          {HOTEL_BLOCKS.map((h) => (
                            <option key={h.id} value={h.bookingCode}>
                              {h.name.en} ({h.bookingCode})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-[#D4AF6A]/25 bg-[#120D0A] p-4 text-sm text-[#F4ECE1]">
                      <input
                        type="checkbox"
                        checked={needsShuttle}
                        onChange={(e) => setNeedsShuttle(e.target.checked)}
                        className="h-4 w-4 accent-[#D4AF6A]"
                      />
                      <span>
                        Yes, please include our party in the Challaghatta Metro / Hotel
                        shuttle coach schedule.
                      </span>
                    </label>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="rsvp-blessing"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]"
                      >
                        <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {locale === 'kn'
                            ? 'ವಧೂವರರಿಗೆ ನಿಮ್ಮ ಶುಭಾಶೀರ್ವಾದ (ಐಚ್ಛಿಕ)'
                            : 'Leave an Ashirvada Blessing for Ananya & Karthik (Optional)'}
                        </span>
                      </label>
                      <textarea
                        id="rsvp-blessing"
                        rows={4}
                        value={blessingNote}
                        onChange={(e) => setBlessingNote(e.target.value)}
                        placeholder="Write a warm wish in English or ಕನ್ನಡ..."
                        className="mt-2 w-full rounded-2xl border border-[#D4AF6A]/35 bg-[#120D0A] p-3.5 text-sm text-[#F4ECE1]"
                      />
                    </div>

                    <div className="rounded-2xl border border-[#D4AF6A]/30 bg-[#120D0A] p-4 text-xs text-[#E4D8C7]">
                      <p className="font-semibold uppercase tracking-wider text-[#F2D89B]">
                        Review Your Response
                      </p>
                      <dl className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        <div>
                          <dt className="inline font-semibold text-[#D4AF6A]">Guest: </dt>
                          <dd className="inline">{primaryName}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#D4AF6A]">Status: </dt>
                          <dd className="inline">
                            {attending
                              ? `Attending (${partyCount} ${partyCount === 1 ? 'guest' : 'guests'})`
                              : 'Sending Blessings'}
                          </dd>
                        </div>
                        {attending && (
                          <>
                            <div>
                              <dt className="inline font-semibold text-[#D4AF6A]">
                                Ceremonies:{' '}
                              </dt>
                              <dd className="inline">{ceremoniesAttending.join(', ')}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-[#D4AF6A]">
                                Dining:{' '}
                              </dt>
                              <dd className="inline">
                                {MEAL_OPTIONS.find((m) => m.value === mealPreference)
                                  ?.labelEn}
                              </dd>
                            </div>
                          </>
                        )}
                      </dl>
                    </div>
                  </div>
                )}
              </motion.div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#D4AF6A]/20 pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setStep(step === 3 && !attending ? 1 : ((step - 1) as 1 | 2))
                    }
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 px-5 py-2.5 text-xs font-semibold text-[#F4ECE1] hover:bg-[#1B140F]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#C4B39B]">
                    Saved locally · Swappable backend adapter ready
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#D4AF6A] px-6 py-2.5 text-xs font-semibold text-[#0E0B09] hover:bg-[#F2D89B]"
                  >
                    <span>Continue</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D4AF6A] px-7 py-3 text-sm font-semibold text-[#0E0B09] shadow-lg transition-colors hover:bg-[#F2D89B]"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm RSVP</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Couple's Client-Side Export Ledger */}
        <div className="luxe-card mt-8 rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4ECE1]">
                Couple’s Local RSVP Ledger ({savedRsvps.length})
              </h3>
              <p className="text-xs text-[#C4B39B]">
                Persisted in browser localStorage via{' '}
                <code className="rounded bg-[#120D0A] px-1.5 py-0.5 text-[11px] text-[#F2D89B]">
                  LivingAtlasStorageAdapter
                </code>
                . Export anytime as JSON or CSV.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={savedRsvps.length === 0}
                onClick={handleExportJson}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4AF6A]/45 bg-[#140F0C] px-4 py-2 text-xs font-semibold text-[#F4ECE1] disabled:opacity-35"
              >
                <FileJson className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                disabled={savedRsvps.length === 0}
                onClick={handleExportCsv}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0E0B09] disabled:opacity-35"
              >
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {savedRsvps.length > 0 && (
            <div className="mt-4 space-y-2">
              {savedRsvps.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4AF6A]/22 bg-[#120D0A] px-4 py-3 text-xs"
                >
                  <div>
                    <span className="font-semibold text-[#F4ECE1]">
                      {item.primaryName}
                    </span>{' '}
                    <span className="text-[#C4B39B]">
                      · {item.attending ? `Party of ${item.partyCount}` : 'Blessings only'} ·{' '}
                      {item.mealPreference.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteRsvp(item.id)}
                    aria-label={`Remove RSVP for ${item.primaryName}`}
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-[#F8C8BE] hover:bg-[#8E291F]/25"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
