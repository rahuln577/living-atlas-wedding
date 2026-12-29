/**
 * Generates personal editorial portraits for the Bride (Ananya), Groom (Karthik),
 * and Couple Medallion in the nocturnal smoked-sandalwood & 22k Mysuru gold palette.
 */
import fs from 'node:fs';
import path from 'node:path';

const mediaDir = path.resolve(process.cwd(), 'public/media');
fs.mkdirSync(mediaDir, { recursive: true });

const GRAIN = `
  <filter id="g" x="0%" y="0%" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" result="n"/>
    <feColorMatrix type="saturate" values="0" in="n" result="gn"/>
    <feComponentTransfer in="gn" result="sn"><feFuncA type="linear" slope="0.05"/></feComponentTransfer>
    <feBlend mode="overlay" in="SourceGraphic" in2="sn"/>
  </filter>
`;

// 1. Bride Portrait — Ananya (Mysuru silk kasavu, jasmine mallige, gold jhumkas & bindi)
const brideSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
  <defs>
    ${GRAIN}
    <radialGradient id="bBg" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#4A3220"/>
      <stop offset="55%" stop-color="#1E1510"/>
      <stop offset="100%" stop-color="#0D0907"/>
    </radialGradient>
    <linearGradient id="bGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE7B2"/>
      <stop offset="50%" stop-color="#D4AF6A"/>
      <stop offset="100%" stop-color="#8A611C"/>
    </linearGradient>
    <linearGradient id="bSilk" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6EBD6"/>
      <stop offset="65%" stop-color="#E5D1B0"/>
      <stop offset="100%" stop-color="#C9A86C"/>
    </linearGradient>
    <linearGradient id="bSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CFA07A"/>
      <stop offset="100%" stop-color="#A8744F"/>
    </linearGradient>
  </defs>
  <g filter="url(#g)">
    <rect width="400" height="480" fill="url(#bBg)"/>
    <!-- Hoysala Arch Halo -->
    <path d="M55 460 L55 185 C55 95 125 48 200 28 C275 48 345 95 345 185 L345 460" fill="none" stroke="url(#bGold)" stroke-width="2" opacity="0.65"/>
    <circle cx="200" cy="175" r="105" fill="#D4AF6A" opacity="0.1"/>
    <!-- Dark Lustrous Hair & Mallige (Jasmine) Gajra -->
    <ellipse cx="200" cy="178" rx="66" ry="74" fill="#17100C"/>
    <circle cx="250" cy="215" r="30" fill="#17100C"/>
    <!-- Jasmine Garlands -->
    <g fill="#FFFDF6" opacity="0.95">
      <circle cx="258" cy="186" r="7"/><circle cx="268" cy="197" r="7.5"/>
      <circle cx="272" cy="212" r="7.5"/><circle cx="267" cy="227" r="7"/>
      <circle cx="256" cy="238" r="6.5"/>
    </g>
    <!-- Neck & Shoulders in Mysuru Silk Kasavu Saree + Kumkum Border -->
    <path d="M180 232 L220 232 L224 275 L176 275 Z" fill="url(#bSkin)"/>
    <path d="M72 480 C84 360 128 286 200 278 C272 286 316 360 328 480 Z" fill="#7A241C"/>
    <!-- Kasavu Ivory & Gold Pallu Drape -->
    <path d="M108 480 C128 368 170 302 252 286 C292 315 318 386 328 480 Z" fill="url(#bSilk)"/>
    <path d="M126 480 C150 374 192 316 266 294" fill="none" stroke="url(#bGold)" stroke-width="14"/>
    <path d="M144 480 C168 384 206 328 274 306" fill="none" stroke="#8E291F" stroke-width="3"/>
    <!-- Traditional Temple Necklace (Kasina Sara) -->
    <path d="M164 272 Q200 318 236 272" fill="none" stroke="url(#bGold)" stroke-width="6" stroke-linecap="round"/>
    <path d="M154 282 Q200 342 246 282" fill="none" stroke="url(#bGold)" stroke-width="3.5" stroke-dasharray="5 5"/>
    <circle cx="200" cy="316" r="7" fill="#8E291F" stroke="#FCE7B2" stroke-width="2"/>
    <!-- Face -->
    <ellipse cx="200" cy="182" rx="48" ry="59" fill="url(#bSkin)"/>
    <!-- Hair Parting & Maang Tikka -->
    <path d="M152 168 Q200 124 248 168 Q232 130 200 125 Q168 130 152 168 Z" fill="#17100C"/>
    <line x1="200" y1="125" x2="200" y2="152" stroke="#F2D89B" stroke-width="2"/>
    <circle cx="200" cy="154" r="5" fill="#F2D89B"/>
    <!-- Kumkum Bindi -->
    <circle cx="200" cy="168" r="3.8" fill="#8E291F"/>
    <!-- Serene Eyes, Brows & Warm Smile -->
    <path d="M172 176 Q182 171 191 176" fill="none" stroke="#1E130D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M209 176 Q218 171 228 176" fill="none" stroke="#1E130D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M174 186 Q182 182 190 186" fill="none" stroke="#1E130D" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M210 186 Q218 182 226 186" fill="none" stroke="#1E130D" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M188 214 Q200 223 212 214" fill="none" stroke="#7A241C" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Gold Jhumka Earrings -->
    <path d="M148 202 L142 220 L154 220 Z" fill="url(#bGold)"/>
    <path d="M252 202 L246 220 L258 220 Z" fill="url(#bGold)"/>
  </g>
</svg>`;

// 2. Groom Portrait — Karthik (Ivory silk kurta, gold angavastram, Mysuru sandalwood tilak)
const groomSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
  <defs>
    ${GRAIN}
    <radialGradient id="gBg" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#3F2C1E"/>
      <stop offset="55%" stop-color="#1B140F"/>
      <stop offset="100%" stop-color="#0D0907"/>
    </radialGradient>
    <linearGradient id="gGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE7B2"/>
      <stop offset="50%" stop-color="#D4AF6A"/>
      <stop offset="100%" stop-color="#8A611C"/>
    </linearGradient>
    <linearGradient id="gSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#C4926B"/>
      <stop offset="100%" stop-color="#9A6945"/>
    </linearGradient>
  </defs>
  <g filter="url(#g)">
    <rect width="400" height="480" fill="url(#gBg)"/>
    <!-- Hoysala Arch Halo -->
    <path d="M55 460 L55 185 C55 95 125 48 200 28 C275 48 345 95 345 185 L345 460" fill="none" stroke="url(#gGold)" stroke-width="2" opacity="0.65"/>
    <circle cx="200" cy="175" r="105" fill="#D4AF6A" opacity="0.1"/>
    <!-- Neck & Ivory Silk Kurta + Gold Zari Angavastram -->
    <path d="M176 232 L224 232 L228 280 L172 280 Z" fill="url(#gSkin)"/>
    <path d="M62 480 C76 352 122 282 200 274 C278 282 324 352 338 480 Z" fill="#EFE4D0"/>
    <!-- Mandarin Collar Gold Trim -->
    <path d="M170 274 Q200 296 230 274" fill="none" stroke="url(#gGold)" stroke-width="6"/>
    <line x1="200" y1="286" x2="200" y2="368" stroke="url(#gGold)" stroke-width="2.5"/>
    <!-- Kasavu Gold & Crimson Angavastram Sash -->
    <path d="M110 296 L156 280 L256 480 L198 480 Z" fill="url(#gGold)" opacity="0.88"/>
    <path d="M126 292 L224 480" stroke="#7A241C" stroke-width="3.5"/>
    <!-- Hair -->
    <path d="M148 182 C145 118 175 102 204 102 C238 102 256 124 252 182 Z" fill="#17100C"/>
    <!-- Face -->
    <ellipse cx="200" cy="182" rx="49" ry="60" fill="url(#gSkin)"/>
    <path d="M152 158 Q186 122 248 156 Q236 116 200 112 Q162 114 152 158 Z" fill="#17100C"/>
    <!-- Subtle Sandalwood & Kumkum Tilak -->
    <line x1="200" y1="154" x2="200" y2="168" stroke="#FCE7B2" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="200" cy="166" r="2.2" fill="#8E291F"/>
    <!-- Eyes, Brows, Neat Groom Beard & Warm Smile -->
    <path d="M170 174 Q182 169 192 174" fill="none" stroke="#1B120C" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M208 174 Q218 169 230 174" fill="none" stroke="#1B120C" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="182" cy="185" r="3.4" fill="#1B120C"/>
    <circle cx="218" cy="185" r="3.4" fill="#1B120C"/>
    <!-- Subtle Jawline Shadow / Beard -->
    <path d="M156 202 C164 236 184 246 200 246 C216 246 236 236 244 202 C234 222 218 232 200 232 C182 232 166 222 156 202 Z" fill="#2A1B12" opacity="0.55"/>
    <path d="M186 214 Q200 222 214 214" fill="none" stroke="#4A271B" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`;

fs.writeFileSync(path.join(mediaDir, 'bride-ananya.svg'), brideSvg, 'utf8');
fs.writeFileSync(path.join(mediaDir, 'groom-karthik.svg'), groomSvg, 'utf8');
console.log('Generated bride-ananya.svg and groom-karthik.svg in public/media/');
