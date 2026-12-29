import type { Ceremony, Locale } from '@/schemas';

const IST_VTIMEZONE = [
  'BEGIN:VTIMEZONE',
  'TZID:Asia/Kolkata',
  'X-LIC-LOCATION:Asia/Kolkata',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0530',
  'TZOFFSETTO:+0530',
  'TZNAME:IST',
  'DTSTART:19700101T000000',
  'END:STANDARD',
  'END:VTIMEZONE',
].join('\r\n');

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function formatLocalDateTime(dateIso: string, timeIst: string): string {
  const datePart = dateIso.replace(/-/g, '');
  const timePart = `${timeIst.replace(':', '')}00`;
  return `${datePart}T${timePart}`;
}

function formatUtcStamp(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

export function buildCeremonyVEvent(
  ceremony: Ceremony,
  locale: Locale = 'en',
  dtStamp?: string
): string {
  const summary = `${ceremony.title[locale]} — Ananya & Karthik`;
  const description = [
    ceremony.subtitle[locale],
    ceremony.description[locale],
    `Attire: ${ceremony.attire[locale]}`,
    `Cultural Note: ${ceremony.culturalNote[locale]}`,
  ].join('\n\n');

  const location = `${ceremony.locationName[locale]}, Chandanavana Heritage Estate, Mysuru Road, Bengaluru, Karnataka`;

  return [
    'BEGIN:VEVENT',
    `UID:living-atlas-${ceremony.id}-${ceremony.dateIso}@ananyakarthik.wedding`,
    `DTSTAMP:${dtStamp ?? formatUtcStamp()}`,
    `DTSTART;TZID=Asia/Kolkata:${formatLocalDateTime(ceremony.dateIso, ceremony.startTimeIst)}`,
    `DTEND;TZID=Asia/Kolkata:${formatLocalDateTime(ceremony.dateIso, ceremony.endTimeIst)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
  ].join('\r\n');
}

export function generateIcsCalendar(
  ceremonies: Ceremony[],
  locale: Locale = 'en',
  dtStamp?: string
): string {
  const events = ceremonies.map((c) => buildCeremonyVEvent(c, locale, dtStamp)).join('\r\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Living Atlas//Karnataka Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Living Atlas — Ananya & Karthik Wedding',
    'X-WR-TIMEZONE:Asia/Kolkata',
    IST_VTIMEZONE,
    events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadIcsFile(
  ceremonies: Ceremony[],
  filename: string,
  locale: Locale = 'en'
): void {
  const content = generateIcsCalendar(ceremonies, locale);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
