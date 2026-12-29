import { useState } from 'react';
import {
  Accessibility,
  Bus,
  Car,
  ExternalLink,
  Footprints,
  MapPin as MapPinIcon,
  Plane,
  TrainFront,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UI_COPY } from '@/data/copy';
import { COUPLE_INFO, MAP_PINS, TRANSIT_ROUTES } from '@/data/weddingData';
import { GopuramArchReveal, KasavuDivider } from '@/components/HeritageMotifs';

export function VenueMapSection() {
  const { locale, reducedMotion } = useApp();
  const [selectedPinId, setSelectedPinId] = useState<string>(MAP_PINS[0].id);

  const selectedPin =
    MAP_PINS.find((p) => p.id === selectedPinId) ?? MAP_PINS[0];

  const getTransitIcon = (mode: 'metro' | 'airport' | 'highway') => {
    if (mode === 'metro') return <TrainFront className="h-5 w-5 text-[#F2D89B]" />;
    if (mode === 'airport') return <Plane className="h-5 w-5 text-[#F2D89B]" />;
    return <Car className="h-5 w-5 text-[#F2D89B]" />;
  };

  return (
    <section
      id="map"
      aria-labelledby="map-heading"
      className="bg-[#0E0B09] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GopuramArchReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
            {UI_COPY.map.eyebrow[locale]}
          </p>
          <h2
            id="map-heading"
            className={`mt-2 font-display text-3xl font-semibold text-[#F4ECE1] sm:text-5xl ${
              locale === 'kn' ? 'font-kn' : ''
            }`}
          >
            {UI_COPY.map.heading[locale]}
          </h2>
          <p className="mt-2 text-sm text-[#C4B39B]">
            {COUPLE_INFO.estateAddress[locale]}
          </p>
          <KasavuDivider className="mx-auto mt-5 max-w-xs" />
        </GopuramArchReveal>

        {/* Pin Selector Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {MAP_PINS.map((pin) => {
            const active = pin.id === selectedPin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedPinId(pin.id)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#F2D89B] bg-[#D4AF6A] text-[#0E0B09]'
                    : 'border-[#D4AF6A]/35 bg-[#16110E] text-[#C4B39B] hover:border-[#D4AF6A] hover:text-[#F4ECE1]'
                }`}
              >
                <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pin.name[locale]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Architectural Campus SVG Map */}
          <div className="overflow-hidden rounded-3xl border border-[#D4AF6A]/35 bg-[#140F0C] p-3 shadow-2xl sm:p-5 lg:col-span-7">
            <svg
              viewBox="0 0 1000 620"
              role="img"
              aria-label="Interactive venue map of Chandanavana Heritage Estate"
              className="h-auto w-full rounded-2xl bg-[#1A130E]"
            >
              <defs>
                <pattern
                  id="estateGrid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#D4AF6A"
                    strokeOpacity="0.09"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="1000" height="620" fill="url(#estateGrid)" />

              <ellipse
                cx="500"
                cy="115"
                rx="185"
                ry="54"
                fill="#172A23"
                stroke="#D4AF6A"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <text
                x="500"
                y="120"
                textAnchor="middle"
                fill="#F2D89B"
                fontSize="13"
                letterSpacing="3"
              >
                LOTUS POND
              </text>

              <path
                d="M340 505 L340 390 L270 280 L500 230 L760 290 L690 505 L340 505"
                fill="none"
                stroke="#D4AF6A"
                strokeWidth="3"
                strokeDasharray="8 6"
                strokeOpacity="0.48"
              />

              <rect
                x="410"
                y="185"
                width="180"
                height="92"
                rx="14"
                fill="#291E16"
                stroke="#D4AF6A"
                strokeWidth="2"
              />
              <rect
                x="665"
                y="245"
                width="190"
                height="90"
                rx="14"
                fill="#241B14"
                stroke="#D4AF6A"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <circle
                cx="270"
                cy="280"
                r="76"
                fill="#241B14"
                stroke="#D4AF6A"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <rect
                x="235"
                y="468"
                width="210"
                height="72"
                rx="12"
                fill="#221913"
                stroke="#D4AF6A"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <rect
                x="585"
                y="468"
                width="215"
                height="72"
                rx="12"
                fill="#221913"
                stroke="#D4AF6A"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />

              <line
                x1="60"
                y1="585"
                x2="940"
                y2="585"
                stroke="#D4AF6A"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
              <text
                x="500"
                y="605"
                textAnchor="middle"
                fill="#C4B39B"
                fontSize="12"
                letterSpacing="2"
                opacity="0.75"
              >
                MYSURU–BENGALURU EXPRESSWAY APPROACH LANE
              </text>

              {MAP_PINS.map((pin) => {
                const active = pin.id === selectedPin.id;
                return (
                  <g
                    key={pin.id}
                    transform={`translate(${pin.x}, ${pin.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${pin.name[locale]} — ${pin.subtitle[locale]}`}
                    onClick={() => setSelectedPinId(pin.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPinId(pin.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {active && !reducedMotion && (
                      <circle
                        r="36"
                        fill="#D4AF6A"
                        fillOpacity="0.24"
                        stroke="#F2D89B"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      r={active ? 22 : 17}
                      fill={active ? '#D4AF6A' : '#120D0A'}
                      stroke="#F2D89B"
                      strokeWidth="2.5"
                    />
                    <circle
                      r="5"
                      fill={active ? '#0E0B09' : '#F2D89B'}
                    />
                    <rect
                      x="-78"
                      y="26"
                      width="156"
                      height="24"
                      rx="12"
                      fill={active ? '#F2D89B' : '#120D0A'}
                      fillOpacity="0.95"
                      stroke="#D4AF6A"
                      strokeOpacity="0.65"
                    />
                    <text
                      y="42"
                      textAnchor="middle"
                      fill={active ? '#0E0B09' : '#F4ECE1'}
                      fontSize="12"
                      fontWeight="600"
                    >
                      {pin.category === 'mandap'
                        ? 'Mandap'
                        : pin.category === 'dining'
                          ? 'Dining Hall'
                          : pin.category === 'courtyard'
                            ? 'Courtyard'
                            : pin.category === 'shuttle'
                              ? 'Shuttle Bay'
                              : 'Valet Parking'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Pin Detail Panel */}
          <div className="luxe-card flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#140F0C] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F2D89B]">
                <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{selectedPin.category}</span>
              </span>

              <h3
                className={`mt-4 font-display text-2xl font-semibold text-[#F4ECE1] sm:text-3xl ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {selectedPin.name[locale]}
              </h3>
              <p
                className={`mt-1 text-sm font-medium text-[#D4AF6A] ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {selectedPin.subtitle[locale]}
              </p>

              <p
                className={`mt-4 text-sm leading-relaxed text-[#E4D8C7] ${
                  locale === 'kn' ? 'font-kn' : ''
                }`}
              >
                {selectedPin.description[locale]}
              </p>

              <div className="mt-5 space-y-3 rounded-2xl border border-[#D4AF6A]/20 bg-[#120D0A] p-4 text-xs text-[#C4B39B]">
                <p className="flex items-start gap-2.5">
                  <Footprints className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <span>{selectedPin.walkTime[locale]}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <span>{selectedPin.accessibility[locale]}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF6A]/20 pt-5">
              <a
                href={COUPLE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0E0B09] transition-colors hover:bg-[#F2D89B]"
              >
                <span>{UI_COPY.map.openMaps[locale]}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#D4AF6A]">
                <Bus className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'kn' ? 'ಉಚಿತ ಎಸ್ಟೇಟ್ ಬಗ್ಗಿ' : 'Complimentary Buggy'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Transit Notes */}
        <div className="mt-12">
          <h3 className="text-center font-display text-2xl font-semibold text-[#F4ECE1] sm:text-3xl">
            {UI_COPY.map.transitHeading[locale]}
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TRANSIT_ROUTES.map((route) => (
              <div key={route.id} className="luxe-card rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/35 bg-[#140F0C]">
                    {getTransitIcon(route.mode)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#F4ECE1]">
                      {route.title[locale]}
                    </h4>
                    <p className="text-xs font-medium text-[#D4AF6A]">
                      {route.duration[locale]}
                    </p>
                  </div>
                </div>
                <p
                  className={`mt-3 text-xs leading-relaxed text-[#C4B39B] ${
                    locale === 'kn' ? 'font-kn' : ''
                  }`}
                >
                  {route.details[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
