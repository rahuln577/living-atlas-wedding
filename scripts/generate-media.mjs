/**
 * Generates 7 distinct nocturnal-luxury Karnataka editorial artworks (SVG + PNG)
 * and renders a rich 24-second 16:9 temporary wedding film (wedding-film.mp4)
 * with smooth Ken Burns zoompan, crossfades, and WebVTT captions.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const mediaDir = path.resolve(process.cwd(), 'public/media');
fs.mkdirSync(mediaDir, { recursive: true });

const GRAIN_FILTER = `
  <filter id="filmGrain" x="0%" y="0%" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="noise"/>
    <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise"/>
    <feComponentTransfer in="grayNoise" result="softNoise">
      <feFuncA type="linear" slope="0.06"/>
    </feComponentTransfer>
    <feBlend mode="overlay" in="SourceGraphic" in2="softNoise"/>
  </filter>
`;

const artworks = [
  {
    name: 'hero-mandap',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="nightSky" cx="50%" cy="32%" r="72%">
      <stop offset="0%" stop-color="#3A281A"/>
      <stop offset="45%" stop-color="#19120E"/>
      <stop offset="100%" stop-color="#0B0806"/>
    </radialGradient>
    <linearGradient id="gold22k" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7E1A4"/>
      <stop offset="45%" stop-color="#D4AF6A"/>
      <stop offset="100%" stop-color="#7B581E"/>
    </linearGradient>
    <radialGradient id="deepaAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFE4A3" stop-opacity="0.95"/>
      <stop offset="30%" stop-color="#D49A3A" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#D49A3A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="waterRefl" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#140E0B" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#080605" stop-opacity="0.98"/>
    </linearGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1600" height="900" fill="url(#nightSky)"/>
    <!-- Distant Mysuru Palace Silhouette -->
    <path d="M120 700 L120 350 Q120 260 220 250 L280 250 Q310 185 360 185 Q410 185 440 250 L620 250 Q700 130 800 95 Q900 130 980 250 L1160 250 Q1190 185 1240 185 Q1290 185 1320 250 L1380 250 Q1480 260 1480 350 L1480 700 Z" fill="#140E0B" stroke="url(#gold22k)" stroke-width="1.6" opacity="0.72"/>
    <!-- Hoysala Carved Pillars -->
    <g fill="#1E1611" stroke="url(#gold22k)" stroke-width="1.4" opacity="0.9">
      <rect x="280" y="255" width="46" height="445" rx="3"/>
      <rect x="440" y="255" width="38" height="445" rx="3"/>
      <rect x="1122" y="255" width="38" height="445" rx="3"/>
      <rect x="1274" y="255" width="46" height="445" rx="3"/>
    </g>
    <!-- Central Illuminated Mandap -->
    <path d="M525 700 L525 365 C525 235 655 190 800 130 C945 190 1075 235 1075 365 L1075 700 Z" fill="#120D0A" stroke="url(#gold22k)" stroke-width="3"/>
    <path d="M565 700 L565 380 C565 268 680 225 800 175 C920 225 1035 268 1035 380 L1035 700" fill="none" stroke="#E8C988" stroke-width="1.1" stroke-dasharray="5 7" opacity="0.65"/>
    <!-- Jasmine Garlands -->
    <g fill="none" stroke="#F6EFE2" stroke-width="4" stroke-linecap="round" opacity="0.82">
      <path d="M303 280 Q380 365 459 280"/>
      <path d="M459 280 Q630 390 800 245"/>
      <path d="M800 245 Q970 390 1141 280"/>
      <path d="M1141 280 Q1220 365 1297 280"/>
    </g>
    <!-- Five Hanging Brass Deepas -->
    <g>
      <circle cx="620" cy="435" r="95" fill="url(#deepaAura)"/>
      <line x1="620" y1="215" x2="620" y2="420" stroke="#D4AF6A" stroke-width="1.8"/>
      <ellipse cx="620" cy="438" rx="22" ry="7" fill="url(#gold22k)"/>
      <path d="M620 404 Q631 424 620 435 Q609 424 620 404 Z" fill="#FFF3C4"/>

      <circle cx="800" cy="385" r="140" fill="url(#deepaAura)"/>
      <line x1="800" y1="138" x2="800" y2="368" stroke="#D4AF6A" stroke-width="2.2"/>
      <ellipse cx="800" cy="392" rx="30" ry="9" fill="url(#gold22k)"/>
      <path d="M800 348 Q814 374 800 389 Q786 374 800 348 Z" fill="#FFF8DC"/>

      <circle cx="980" cy="435" r="95" fill="url(#deepaAura)"/>
      <line x1="980" y1="215" x2="980" y2="420" stroke="#D4AF6A" stroke-width="1.8"/>
      <ellipse cx="980" cy="438" rx="22" ry="7" fill="url(#gold22k)"/>
      <path d="M980 404 Q991 424 980 435 Q969 424 980 404 Z" fill="#FFF3C4"/>
    </g>
    <!-- Lotus Pond Reflection -->
    <rect x="0" y="700" width="1600" height="200" fill="url(#waterRefl)"/>
    <ellipse cx="800" cy="785" rx="460" ry="62" fill="url(#deepaAura)" opacity="0.34"/>
    <!-- Floating Golden Bokeh -->
    <g fill="#F6D98E">
      <circle cx="230" cy="210" r="4" opacity="0.5"/>
      <circle cx="385" cy="480" r="3" opacity="0.45"/>
      <circle cx="1220" cy="195" r="5" opacity="0.5"/>
      <circle cx="1360" cy="450" r="3.5" opacity="0.45"/>
      <circle cx="710" cy="590" r="3" opacity="0.6"/>
      <circle cx="890" cy="590" r="3" opacity="0.6"/>
    </g>
  </g>
</svg>`,
  },
  {
    name: 'film-poster',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="velvetDusk" cx="50%" cy="40%" r="68%">
      <stop offset="0%" stop-color="#4F3520"/>
      <stop offset="48%" stop-color="#1E1510"/>
      <stop offset="100%" stop-color="#0A0705"/>
    </radialGradient>
    <linearGradient id="zariGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE7B2"/>
      <stop offset="50%" stop-color="#D4AF6A"/>
      <stop offset="100%" stop-color="#7C581D"/>
    </linearGradient>
    <radialGradient id="rimLight" cx="50%" cy="46%" r="38%">
      <stop offset="0%" stop-color="#FFE09C" stop-opacity="0.55"/>
      <stop offset="55%" stop-color="#C59A46" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#C59A46" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1600" height="900" fill="url(#velvetDusk)"/>
    <circle cx="800" cy="420" r="410" fill="url(#rimLight)"/>
    <!-- Twin Carved Colonnades -->
    <g stroke="url(#zariGold)" fill="none" opacity="0.48">
      <path d="M110 830 L110 250 C110 130 230 90 315 90 C400 90 520 130 520 250 L520 830" stroke-width="2"/>
      <path d="M1080 830 L1080 250 C1080 130 1200 90 1285 90 C1370 90 1490 130 1490 250 L1490 830" stroke-width="2"/>
    </g>
    <!-- Central Sanctum Arch -->
    <path d="M515 830 L515 280 C515 148 655 96 800 56 C945 96 1085 148 1085 280 L1085 830 Z" fill="#130E0A" fill-opacity="0.76" stroke="url(#zariGold)" stroke-width="3"/>
    <!-- Editorial Couple Silhouette -->
    <g transform="translate(800, 565)">
      <path d="M-120 250 L-106 18 C-103 -44 -68 -70 -44 -70 C-20 -70 7 -42 14 18 L22 250 Z" fill="#EAE0CE" opacity="0.92"/>
      <path d="M-108 16 L-12 248 L12 248 L-72 4 Z" fill="url(#zariGold)" opacity="0.86"/>
      <circle cx="-46" cy="-108" r="32" fill="#1B130E" stroke="#D4AF6A" stroke-width="1.8"/>

      <path d="M-4 250 L18 10 C25 -46 56 -68 82 -68 C108 -68 134 -36 146 30 L168 250 Z" fill="#F5ECD9" opacity="0.95"/>
      <path d="M18 14 Q82 86 150 36 L168 250 L-4 250 Z" fill="#7A241C" opacity="0.45"/>
      <path d="M14 238 L166 238" stroke="url(#zariGold)" stroke-width="11"/>
      <circle cx="74" cy="-102" r="30" fill="#1B130E" stroke="#D4AF6A" stroke-width="1.8"/>
      <path d="M86 -122 Q108 -104 98 -80" fill="none" stroke="#FFFDF6" stroke-width="8" stroke-linecap="round"/>
      <path d="M-44 -58 Q16 -20 74 -58" fill="none" stroke="#F8F0DC" stroke-width="7" stroke-linecap="round"/>
    </g>
    <!-- Cinema Frame -->
    <rect x="42" y="42" width="1516" height="816" fill="none" stroke="url(#zariGold)" stroke-width="1.4" opacity="0.45"/>
  </g>
</svg>`,
  },
  {
    name: 'ritual-kashi-yatre',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="kashiBg" cx="50%" cy="35%" r="70%">
      <stop offset="0%" stop-color="#3E2B1C"/>
      <stop offset="60%" stop-color="#19130F"/>
      <stop offset="100%" stop-color="#0C0907"/>
    </radialGradient>
    <linearGradient id="silkUmbrella" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9B3326"/>
      <stop offset="55%" stop-color="#6B1E16"/>
      <stop offset="100%" stop-color="#3E100B"/>
    </linearGradient>
    <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F6DE9F"/>
      <stop offset="50%" stop-color="#C59A46"/>
      <stop offset="100%" stop-color="#F6DE9F"/>
    </linearGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1200" height="900" fill="url(#kashiBg)"/>
    <!-- Ceremonial Silk Umbrella (Kashi Yatre) -->
    <path d="M260 440 Q600 130 940 440 Q770 400 600 435 Q430 400 260 440 Z" fill="url(#silkUmbrella)" stroke="url(#goldRim)" stroke-width="5"/>
    <path d="M600 250 L600 780" stroke="url(#goldRim)" stroke-width="8" stroke-linecap="round"/>
    <circle cx="600" cy="240" r="14" fill="url(#goldRim)"/>
    <!-- Hanging Gold Tassels -->
    <g stroke="#E8C988" stroke-width="3">
      <line x1="270" y1="440" x2="270" y2="495"/>
      <line x1="430" y1="418" x2="430" y2="472"/>
      <line x1="770" y1="418" x2="770" y2="472"/>
      <line x1="930" y1="440" x2="930" y2="495"/>
    </g>
    <!-- Palm-Leaf Hand Fan (Beesanike) -->
    <g transform="translate(820, 620) rotate(-24)">
      <path d="M0 0 C-70 -50 -80 -130 0 -160 C80 -130 70 -50 0 0 Z" fill="#D4AF6A" fill-opacity="0.28" stroke="#E8C988" stroke-width="3"/>
      <line x1="0" y1="0" x2="0" y2="120" stroke="#D4AF6A" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- Sandalwood Slippers / Paduka Motif -->
    <ellipse cx="380" cy="690" rx="110" ry="34" fill="#2A1F18" stroke="#C59A46" stroke-width="2"/>
    <rect x="44" y="44" width="1112" height="812" fill="none" stroke="#C59A46" stroke-width="1.5" opacity="0.4"/>
  </g>
</svg>`,
  },
  {
    name: 'ritual-jeerige-bella',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="jbBg" cx="50%" cy="50%" r="68%">
      <stop offset="0%" stop-color="#3A281A"/>
      <stop offset="55%" stop-color="#19120D"/>
      <stop offset="100%" stop-color="#0B0806"/>
    </radialGradient>
    <radialGradient id="brassBowl" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#F6DE9F"/>
      <stop offset="55%" stop-color="#C59A46"/>
      <stop offset="100%" stop-color="#6B4A14"/>
    </radialGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1200" height="900" fill="url(#jbBg)"/>
    <!-- Concentric Rangoli / Mandala Rings -->
    <circle cx="600" cy="450" r="340" fill="none" stroke="#C59A46" stroke-opacity="0.24" stroke-width="2" stroke-dasharray="10 10"/>
    <circle cx="600" cy="450" r="290" fill="none" stroke="#E8C988" stroke-opacity="0.4" stroke-width="1.5"/>
    <!-- Sacred Betel Leaves -->
    <g fill="#234231" stroke="#4D7A5E" stroke-width="2.5">
      <path d="M600 450 C480 280 340 320 350 450 C360 560 490 540 600 450 Z"/>
      <path d="M600 450 C720 280 860 320 850 450 C840 560 710 540 600 450 Z"/>
      <path d="M600 450 C490 250 710 250 600 450 Z"/>
    </g>
    <!-- Carved Brass Cup with Jeerige (Cumin) & Bella (Jaggery) -->
    <circle cx="600" cy="450" r="155" fill="url(#brassBowl)" stroke="#FCE7B2" stroke-width="4"/>
    <circle cx="600" cy="450" r="120" fill="#5A3316"/>
    <!-- Cumin & Jaggery Texture -->
    <g fill="#D8A24A" opacity="0.85">
      <ellipse cx="565" cy="430" rx="18" ry="10" transform="rotate(20 565 430)"/>
      <ellipse cx="628" cy="422" rx="22" ry="12" transform="rotate(-15 628 422)"/>
      <ellipse cx="595" cy="478" rx="24" ry="13" transform="rotate(10 595 478)"/>
      <ellipse cx="645" cy="468" rx="15" ry="9" transform="rotate(-30 645 468)"/>
    </g>
    <!-- Jasmine Blossoms Ring -->
    <g fill="#FFFDF6" opacity="0.92">
      <circle cx="420" cy="280" r="16"/><circle cx="780" cy="280" r="16"/>
      <circle cx="420" cy="620" r="16"/><circle cx="780" cy="620" r="16"/>
      <circle cx="600" cy="210" r="18"/><circle cx="600" cy="690" r="18"/>
    </g>
    <rect x="44" y="44" width="1112" height="812" fill="none" stroke="#C59A46" stroke-width="1.5" opacity="0.4"/>
  </g>
</svg>`,
  },
  {
    name: 'ritual-saptapadi',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="agniGlow" cx="50%" cy="54%" r="60%">
      <stop offset="0%" stop-color="#D97A24" stop-opacity="0.85"/>
      <stop offset="35%" stop-color="#6B2B14" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#0D0907" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#B83B1D"/>
      <stop offset="50%" stop-color="#F29E2E"/>
      <stop offset="100%" stop-color="#FFF5C4"/>
    </linearGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1200" height="900" fill="#0D0907"/>
    <rect width="1200" height="900" fill="url(#agniGlow)"/>
    <!-- Seven Sacred Lotus Steps (Saptapadi) -->
    <g fill="#D4AF6A" opacity="0.82">
      <circle cx="240" cy="740" r="14"/><circle cx="360" cy="740" r="14"/>
      <circle cx="480" cy="740" r="14"/><circle cx="600" cy="740" r="18"/>
      <circle cx="720" cy="740" r="14"/><circle cx="840" cy="740" r="14"/>
      <circle cx="960" cy="740" r="14"/>
    </g>
    <!-- Copper Homa Kunda Altar -->
    <polygon points="360,640 840,640 770,540 430,540" fill="#2A1A12" stroke="#D4AF6A" stroke-width="3"/>
    <polygon points="415,540 785,540 740,485 460,485" fill="#3B2418" stroke="#E8C988" stroke-width="2"/>
    <!-- Sacred Agni Flame -->
    <path d="M600 185 C675 315 725 390 675 495 C645 520 555 520 525 495 C475 390 525 315 600 185 Z" fill="url(#flameGrad)"/>
    <path d="M600 285 C638 365 655 415 628 485 C612 498 588 498 572 485 C545 415 562 365 600 285 Z" fill="#FFF7D6" opacity="0.88"/>
    <!-- Rising Embers -->
    <g fill="#FFE4A3">
      <circle cx="540" cy="250" r="4" opacity="0.75"/>
      <circle cx="660" cy="215" r="5" opacity="0.7"/>
      <circle cx="615" cy="140" r="3.5" opacity="0.8"/>
      <circle cx="485" cy="340" r="3" opacity="0.6"/>
      <circle cx="715" cy="325" r="4" opacity="0.65"/>
    </g>
    <rect x="44" y="44" width="1112" height="812" fill="none" stroke="#C59A46" stroke-width="1.5" opacity="0.4"/>
  </g>
</svg>`,
  },
  {
    name: 'gallery-haldi',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="amberCourtyard" cx="50%" cy="45%" r="68%">
      <stop offset="0%" stop-color="#8C591E"/>
      <stop offset="52%" stop-color="#3A2512"/>
      <stop offset="100%" stop-color="#140E09"/>
    </radialGradient>
    <radialGradient id="turmericPool" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFD452"/>
      <stop offset="100%" stop-color="#B86B14"/>
    </radialGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1200" height="900" fill="url(#amberCourtyard)"/>
    <!-- Mango Leaf Torana -->
    <path d="M60 110 Q600 220 1140 110" fill="none" stroke="#D4AF6A" stroke-width="4"/>
    <g fill="#234730" stroke="#152C1D" stroke-width="2">
      <ellipse cx="220" cy="164" rx="18" ry="44" transform="rotate(-14 220 164)"/>
      <ellipse cx="360" cy="190" rx="18" ry="46" transform="rotate(-6 360 190)"/>
      <ellipse cx="600" cy="204" rx="20" ry="52"/>
      <ellipse cx="840" cy="190" rx="18" ry="46" transform="rotate(6 840 190)"/>
      <ellipse cx="980" cy="164" rx="18" ry="44" transform="rotate(14 980 164)"/>
    </g>
    <!-- Marigold Garlands -->
    <g fill="#E67E17" stroke="#F8B526" stroke-width="2.5">
      <circle cx="290" cy="178" r="22"/><circle cx="480" cy="200" r="24"/>
      <circle cx="720" cy="200" r="24"/><circle cx="910" cy="178" r="22"/>
    </g>
    <!-- Burnished Brass Uruli -->
    <ellipse cx="600" cy="615" rx="275" ry="96" fill="#080503" opacity="0.55"/>
    <ellipse cx="600" cy="575" rx="250" ry="98" fill="#8E6320" stroke="#F2D07D" stroke-width="6"/>
    <ellipse cx="600" cy="558" rx="212" ry="74" fill="url(#turmericPool)"/>
    <g>
      <circle cx="520" cy="555" r="26" fill="#E87A14"/>
      <circle cx="600" cy="538" r="30" fill="#F29E1D"/>
      <circle cx="680" cy="560" r="24" fill="#E87A14"/>
      <circle cx="565" cy="585" r="14" fill="#FFFDF6"/>
      <circle cx="635" cy="580" r="14" fill="#FFFDF6"/>
    </g>
    <rect x="42" y="42" width="1116" height="816" fill="none" stroke="#D4AF6A" stroke-width="1.5" opacity="0.4"/>
  </g>
</svg>`,
  },
  {
    name: 'gallery-rituals',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    ${GRAIN_FILTER}
    <radialGradient id="espressoWood" cx="50%" cy="50%" r="72%">
      <stop offset="0%" stop-color="#2E2018"/>
      <stop offset="100%" stop-color="#0E0A08"/>
    </radialGradient>
    <linearGradient id="leafRich" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#315C40"/>
      <stop offset="50%" stop-color="#1E3F2B"/>
      <stop offset="100%" stop-color="#12271B"/>
    </linearGradient>
    <linearGradient id="kasavuDark" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E8DEC8"/>
      <stop offset="76%" stop-color="#DCCCB0"/>
      <stop offset="80%" stop-color="#B88B38"/>
      <stop offset="94%" stop-color="#E8C988"/>
      <stop offset="100%" stop-color="#B88B38"/>
    </linearGradient>
  </defs>
  <g filter="url(#filmGrain)">
    <rect width="1200" height="900" fill="url(#espressoWood)"/>
    <rect x="0" y="0" width="350" height="900" fill="url(#kasavuDark)" opacity="0.88"/>
    <path d="M300 210 Q720 135 1085 280 Q1095 560 1035 715 Q680 790 305 695 Q275 450 300 210 Z" fill="url(#leafRich)" stroke="#487857" stroke-width="3"/>
    <path d="M298 455 Q685 450 1075 485" fill="none" stroke="#5B8F6A" stroke-width="4.5" opacity="0.65"/>
    <g stroke="#E8C988" stroke-width="4">
      <circle cx="520" cy="340" r="68" fill="#9E6E24"/>
      <circle cx="520" cy="340" r="54" fill="#E8C988"/>
      <circle cx="705" cy="335" r="62" fill="#9E6E24"/>
      <circle cx="705" cy="335" r="48" fill="#D99830"/>
      <circle cx="880" cy="365" r="58" fill="#9E6E24"/>
      <circle cx="880" cy="365" r="44" fill="#7A241C"/>
      <circle cx="485" cy="565" r="58" fill="#CFCAC0" stroke="#F7F5F0"/>
      <circle cx="485" cy="565" r="44" fill="#D9B675"/>
      <circle cx="725" cy="575" r="76" fill="#8C5E1C"/>
      <circle cx="725" cy="575" r="60" fill="#1E3F2B"/>
      <circle cx="725" cy="575" r="22" fill="#8E261E" stroke="#F2D07D" stroke-width="2"/>
    </g>
    <rect x="40" y="40" width="1120" height="820" fill="none" stroke="#D4AF6A" stroke-width="1.5" opacity="0.4"/>
  </g>
</svg>`,
  },
];

for (const art of artworks) {
  const svgPath = path.join(mediaDir, `${art.name}.svg`);
  fs.writeFileSync(svgPath, art.svg, 'utf8');
}

// Compile a rich 24-second temporary wedding film (wedding-film.mp4) using ffmpeg
// 3 distinct 8-second chapters with warm Karnataka nocturnal palettes, animated golden light
// beams, architectural framing, and smooth crossfades.
const mp4Path = path.join(mediaDir, 'wedding-film.mp4');
const filterComplex = [
  // Chapter 1 (0-8s): Nishchitartha — Deep Espresso & Burnished Gold Sweeping Candlelight
  "color=c=#1A120D:s=1280x720:d=8:r=24,format=rgba,drawbox=x='120+sin(t*0.6)*80':y=0:w=260:h=720:color=#D4AF6A@0.12:t=fill,drawbox=x='880-sin(t*0.5)*70':y=0:w=220:h=720:color=#9B3326@0.14:t=fill,drawbox=x=56:y=56:w=1168:h=608:color=#D4AF6A@0.55:t=2,drawbox=x=72:y=72:w=1136:h=576:color=#E8C988@0.22:t=1,drawbox=x=520:y=320:w=240:h=2:color=#E8C988@0.8:t=fill,vignette=PI/3.5,fade=t=in:st=0:d=0.9,fade=t=out:st=7.1:d=0.9[v0]",
  // Chapter 2 (8-16s): Pre-Wedding — Royal Kumkum & Warm Sandstone Dusk
  "color=c=#241510:s=1280x720:d=8:r=24,format=rgba,drawbox=x='420+cos(t*0.7)*140':y=0:w=340:h=720:color=#E8C988@0.16:t=fill,drawbox=x='180+sin(t*0.4)*90':y=140:w=920:h=440:color=#7A241C@0.18:t=fill,drawbox=x=56:y=56:w=1168:h=608:color=#E8C988@0.6:t=2,drawbox=x=72:y=72:w=1136:h=576:color=#D4AF6A@0.25:t=1,drawbox=x=460:y=360:w=360:h=2:color=#F6DE9F@0.85:t=fill,vignette=PI/3.2,fade=t=in:st=0:d=0.9,fade=t=out:st=7.1:d=0.9[v1]",
  // Chapter 3 (16-24s): Family Blessings — Smoked Sandalwood & Brass Deepa Glow
  "color=c=#140F0B:s=1280x720:d=8:r=24,format=rgba,drawbox=x='500+sin(t*0.9)*45':y=120:w=280:h=480:color=#F2B84B@0.18:t=fill,drawbox=x='340-cos(t*0.6)*60':y=200:w=600:h=320:color=#D4AF6A@0.12:t=fill,drawbox=x=56:y=56:w=1168:h=608:color=#D4AF6A@0.55:t=2,drawbox=x=72:y=72:w=1136:h=576:color=#E8C988@0.25:t=1,drawbox=x=560:y=359:w=160:h=2:color=#FCE7B2@0.85:t=fill,vignette=PI/3.0,fade=t=in:st=0:d=0.9,fade=t=out:st=7.1:d=0.9[v2]",
  '[v0][v1][v2]concat=n=3:v=1:a=0[vout]',
].join(';');

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-filter_complex',
    filterComplex,
    '-map',
    '[vout]',
    '-r',
    '24',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-crf',
    '24',
    mp4Path,
  ],
  { stdio: 'ignore' }
);
console.log('Generated 7 nocturnal SVG artworks + 24s temporary wedding-film.mp4');

// Update WebVTT captions to match 24-second 3-chapter film (0-8s, 8-16s, 16-24s)
const captionsEn = `WEBVTT

00:00.200 --> 00:07.800
Chapter 1 · Engagement (Nishchitartha): Exchanging jasmine garlands and sacred tambula in Mysuru.

00:08.200 --> 00:15.800
Chapter 2 · Pre-Wedding (Heritage Walk): Golden hour beneath carved Hoysala sandstone arches and silk drapes.

00:16.200 --> 00:23.800
Chapter 3 · Family Blessings (Ashirvada): Sacred Agni, brass deepas lit at dusk, and the countdown to February 2027.
`;

const captionsKn = `WEBVTT

00:00.200 --> 00:07.800
ಅಧ್ಯಾಯ 1 · ನಿಶ್ಚಿತಾರ್ಥ: ಮೈಸೂರಿನಲ್ಲಿ ಮಲ್ಲಿಗೆ ಹಾರ ಮತ್ತು ತಾಂಬೂಲ ವಿನಿಮಯದ ಶುಭ ಕ್ಷಣ.

00:08.200 --> 00:15.800
ಅಧ್ಯಾಯ 2 · ವಿವಾಹ ಪೂರ್ವ ಪಯಣ: ಹೊಯ್ಸಳ ಶಿಲಾ ಕಮಾನುಗಳ ಕೆಳಗೆ ಮತ್ತು ರೇಷ್ಮೆ ವಸ್ತ್ರಗಳ ಹೊಳಪಿನಲ್ಲಿ.

00:16.200 --> 00:23.800
ಅಧ್ಯಾಯ 3 · ಹಿರಿಯರ ಆಶೀರ್ವಾದ: ಪವಿತ್ರ ಅಗ್ನಿ, ಮುಸ್ಸಂಜೆಯ ಹಿತ್ತಾಳೆ ದೀಪಗಳು — ಫೆಬ್ರವರಿ 2027 ಕ್ಕೆ ಸುಸ್ವಾಗತ.
`;

fs.writeFileSync(path.join(mediaDir, 'captions-en.vtt'), captionsEn, 'utf8');
fs.writeFileSync(path.join(mediaDir, 'captions-kn.vtt'), captionsKn, 'utf8');
