import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.resolve(__dirname, "..", "public");

const SITE = {
  name: "KML Plastering Solutions",
  origin: "https://kmlplastering.co.uk",
  assetOrigin: "https://kmlplastering.vercel.app",
  phoneDisplay: "07468 585240",
  phoneHref: "tel:+447468585240",
  phoneE164: "+447468585240",
  email: "kmlplastering@yahoo.co.uk",
  emailHref: "mailto:kmlplastering@yahoo.co.uk",
  googleReviewsUrl: "https://g.page/kmlplastering?we",
  year: 2026,
  publishedDate: "2026-11-30"
};

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ICONS = {
  star: `<svg aria-hidden="true" class="pbr-ico pbr-ico--star" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor"></path></svg>`,
  tickHero: `<svg aria-hidden="true" class="pbr-ico pbr-ico--tick" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M4.5 12.5l4.8 4.8L19.5 7.2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.9"></path></svg>`,
  tickBadge: `<svg aria-hidden="true" class="pbr-ico pbr-ico--tick" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"></path></svg>`,
  arrow: `<svg aria-hidden="true" class="pbr-ico pbr-ico--arrow" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"></path></svg>`,
  gallery: `<svg aria-hidden="true" class="pbr-ico pbr-ico--gallery" focusable="false" height="24" viewBox="0 0 24 24" width="24"><rect x="3" y="4.5" width="18" height="15" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.9"></rect><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor"></circle><path d="M3.5 17l5.2-4.8 3.8 3.5 3.2-2.9 4.8 4.2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg>`,
  phone: `<svg aria-hidden="true" class="pbr-ico pbr-ico--phone" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M6.6 3h3l1.5 4.2-2 1.5a12 12 0 0 0 6.2 6.2l1.5-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9"></path></svg>`,
  quote: `<svg aria-hidden="true" class="pbr-ico pbr-ico--quote" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v9.5a1.5 1.5 0 0 1-1.5 1.5h-6.5L8 20.5V17H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9"></path></svg>`,
  pin: `<svg aria-hidden="true" class="pbr-ico pbr-ico--pin" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M12 21.5s7-6.2 7-11.6A7 7 0 0 0 5 9.9c0 5.4 7 11.6 7 11.6z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9"></path><circle cx="12" cy="9.8" fill="none" r="2.6" stroke="currentColor" stroke-width="1.9"></circle></svg>`,
  plus: `<svg aria-hidden="true" class="pbr-ico pbr-ico--plus" focusable="false" height="24" viewBox="0 0 24 24" width="24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"></path></svg>`
};

const PROCESS_SVGS = [
  // Step 1: Discuss and quote — isometric blueprint sheet & floating chat bubble
  `<svg aria-hidden="true" class="pbr-motion-svg" fill="none" viewBox="0 0 320 206" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern height="28" id="mc1-grid" patternUnits="userSpaceOnUse" width="28">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(165, 172, 230, 0.09)" stroke-width="1"></path>
      <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="rgba(190, 196, 245, 0.17)" stroke-width="1"></path>
    </pattern>
    <radialGradient cx="56%" cy="52%" id="mc1-mask-grad" r="54%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop>
      <stop offset="72%" stop-color="#fff" stop-opacity="0.55"></stop>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
    </radialGradient>
    <mask id="mc1-grid-mask">
      <rect fill="url(#mc1-mask-grad)" height="206" width="320"></rect>
    </mask>
    <radialGradient cx="55%" cy="54%" id="mc1-stage-glow" r="50%">
      <stop offset="0%" stop-color="#474476" stop-opacity="0.5"></stop>
      <stop offset="65%" stop-color="#272544" stop-opacity="0.16"></stop>
      <stop offset="100%" stop-color="#141326" stop-opacity="0"></stop>
    </radialGradient>
    <filter height="180%" id="mc1-accent-glow" width="180%" x="-40%" y="-40%">
      <feGaussianBlur result="blur" stdDeviation="3.8"></feGaussianBlur>
      <feMerge>
        <feMergeNode in="blur"></feMergeNode>
        <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
    </filter>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc1-sheet" x1="110" x2="215" y1="38" y2="168">
      <stop offset="0%" stop-color="#3f3d6b"></stop>
      <stop offset="55%" stop-color="#282648"></stop>
      <stop offset="100%" stop-color="#191830"></stop>
    </linearGradient>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc1-fold" x1="98" x2="132" y1="68" y2="168">
      <stop offset="0%" stop-color="#312f57"></stop>
      <stop offset="100%" stop-color="#141328"></stop>
    </linearGradient>
    <radialGradient cx="50%" cy="50%" id="mc1-floor" r="50%">
      <stop offset="0%" style="stop-color:var(--kml-accent)" stop-opacity="0.3"></stop>
      <stop offset="55%" stop-color="#53508a" stop-opacity="0.2"></stop>
      <stop offset="100%" stop-color="#141326" stop-opacity="0"></stop>
    </radialGradient>
  </defs>
  <rect fill="url(#mc1-stage-glow)" height="206" width="320"></rect>
  <rect fill="url(#mc1-grid)" height="206" mask="url(#mc1-grid-mask)" width="320"></rect>
  <ellipse cx="168" cy="172" fill="url(#mc1-floor)" rx="74" ry="16"></ellipse>
  <g class="mc-line-draw" opacity="0.76">
    <line stroke="#9ca4dc" stroke-width="1.2" x1="72" x2="88" y1="78" y2="78"></line>
    <line stroke="#9ca4dc" stroke-width="1.2" x1="72" x2="96" y1="154" y2="154"></line>
    <line stroke="#9ca4dc" stroke-width="1.3" x1="80" x2="80" y1="81" y2="151"></line>
    <path d="M76.5 86 L80 80 L83.5 86" stroke="#9ca4dc" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"></path>
    <path d="M76.5 145 L80 151 L83.5 145" stroke="#9ca4dc" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"></path>
  </g>
  <g class="mc-line-draw" opacity="0.76">
    <line stroke="#9ca4dc" stroke-width="1.2" x1="115" x2="118" y1="31" y2="45"></line>
    <line stroke="#9ca4dc" stroke-width="1.2" x1="196" x2="199" y1="18" y2="32"></line>
    <line stroke="#9ca4dc" stroke-width="1.3" x1="119" x2="195" y1="36" y2="24"></line>
    <path d="M125 31.5 L118.5 36 L126 38.5" stroke="#9ca4dc" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"></path>
    <path d="M188 21.5 L195.5 24 L189.5 28.5" stroke="#9ca4dc" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"></path>
  </g>
  <g class="mc-float-slow">
    <polygon fill="url(#mc1-fold)" points="108,54 132,168 112,162" stroke="rgba(175,182,235,0.3)" stroke-width="1"></polygon>
    <polygon fill="url(#mc1-sheet)" points="108,52 196,38 224,152 132,168" stroke="#c0c6ee" stroke-linejoin="round" stroke-width="1.5"></polygon>
    <line filter="url(#mc1-accent-glow)" stroke="var(--kml-accent)" stroke-linecap="round" stroke-width="3.6" x1="132" x2="224" y1="168" y2="152"></line>
    <g class="mc-line-draw" stroke="#b6bde8" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35">
      <path d="M130 92 L159 68 L192 83 L187 86 L159 73 L134 94 Z" fill="rgba(182,189,232,0.14)"></path>
      <path d="M174 74 L173 65 L180 64 L181 77"></path>
      <polygon fill="rgba(165,172,228,0.1)" points="136,92 186,84 192,113 142,121"></polygon>
      <polygon points="143,97 153,95.5 155,104.5 145,106"></polygon>
      <polygon points="171,92.5 181,91 183,100 173,101.5"></polygon>
      <polygon points="160,101 168,99.8 171,116.3 163,117.6"></polygon>
      <line stroke="#dce0f9" stroke-width="1.5" x1="138" x2="196" y1="122" y2="112.5"></line>
    </g>
    <line stroke="#e2e5fb" stroke-linecap="round" stroke-width="2" x1="138" x2="198" y1="133" y2="123"></line>
    <line stroke="rgba(220,224,250,0.75)" stroke-linecap="round" stroke-width="1.8" x1="141" x2="203" y1="143" y2="133"></line>
    <line stroke="rgba(220,224,250,0.55)" stroke-linecap="round" stroke-width="1.8" x1="144" x2="184" y1="152" y2="145.5"></line>
  </g>
  <path d="M 184 114 Q 218 104 236 74" fill="none" stroke="rgba(241, 239, 46, 0.28)" stroke-linecap="round" stroke-width="2"></path>
  <path class="mc-comet" d="M 184 114 Q 218 104 236 74" fill="none" filter="url(#mc1-accent-glow)" stroke="var(--kml-accent)" stroke-linecap="round" stroke-width="2.6"></path>
  <g class="mc-bubble-float">
    <path d="M 232 42 H 268 A 14 14 0 0 1 282 56 V 60 A 14 14 0 0 1 268 74 H 246 L 234 83 L 237 74 H 232 A 14 14 0 0 1 218 60 V 56 A 14 14 0 0 1 232 42 Z" fill="#1b1a30" filter="url(#mc1-accent-glow)" stroke="var(--kml-accent)" stroke-linejoin="round" stroke-width="2.4"></path>
    <circle class="mc-dot-1" cx="239" cy="58" fill="#ffffff" r="2.7"></circle>
    <circle class="mc-dot-2" cx="250" cy="58" fill="#ffffff" r="2.7"></circle>
    <circle class="mc-dot-3" cx="261" cy="58" fill="#ffffff" r="2.7"></circle>
  </g>
</svg>`,

  // Step 2: Prepare the surfaces — 3 isometric wall/mesh/plasterboard layers sliding into place
  `<svg aria-hidden="true" class="pbr-motion-svg" fill="none" viewBox="0 0 320 206" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern height="28" id="mc2-grid" patternUnits="userSpaceOnUse" width="28">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(165, 172, 230, 0.09)" stroke-width="1"></path>
      <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="rgba(190, 196, 245, 0.17)" stroke-width="1"></path>
    </pattern>
    <radialGradient cx="56%" cy="52%" id="mc2-mask-grad" r="54%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop>
      <stop offset="72%" stop-color="#fff" stop-opacity="0.55"></stop>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
    </radialGradient>
    <mask id="mc2-grid-mask">
      <rect fill="url(#mc2-mask-grad)" height="206" width="320"></rect>
    </mask>
    <radialGradient cx="55%" cy="54%" id="mc2-stage-glow" r="50%">
      <stop offset="0%" stop-color="#474476" stop-opacity="0.5"></stop>
      <stop offset="65%" stop-color="#272544" stop-opacity="0.16"></stop>
      <stop offset="100%" stop-color="#141326" stop-opacity="0"></stop>
    </radialGradient>
    <filter height="180%" id="mc2-accent-glow" width="180%" x="-40%" y="-40%">
      <feGaussianBlur result="blur" stdDeviation="3.8"></feGaussianBlur>
      <feMerge>
        <feMergeNode in="blur"></feMergeNode>
        <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
    </filter>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc2-slab1" x1="68" x2="145" y1="48" y2="165">
      <stop offset="0%" stop-color="#606396"></stop>
      <stop offset="100%" stop-color="#29284b"></stop>
    </linearGradient>
    <pattern height="8" id="mc2-grain" patternUnits="userSpaceOnUse" width="8">
      <circle cx="2" cy="2" fill="rgba(225,228,252,0.28)" r="0.9"></circle>
      <circle cx="6" cy="5" fill="rgba(18,17,36,0.45)" r="0.7"></circle>
      <circle cx="3" cy="7" fill="rgba(225,228,252,0.2)" r="0.6"></circle>
    </pattern>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc2-slab3" x1="168" x2="252" y1="68" y2="176">
      <stop offset="0%" stop-color="#a2a8dc"></stop>
      <stop offset="48%" stop-color="#64689e"></stop>
      <stop offset="100%" stop-color="#313059"></stop>
    </linearGradient>
  </defs>
  <rect fill="url(#mc2-stage-glow)" height="206" width="320"></rect>
  <rect fill="url(#mc2-grid)" height="206" mask="url(#mc2-grid-mask)" width="320"></rect>
  <ellipse cx="164" cy="174" fill="rgba(8, 8, 20, 0.58)" rx="92" ry="16"></ellipse>
  <g class="mc-layer-back">
    <polygon fill="#9da3d8" points="68,68 144,36 150,39 74,71"></polygon>
    <polygon fill="#444675" points="68,68 74,71 74,164 68,160"></polygon>
    <polygon fill="url(#mc2-slab1)" points="74,71 150,39 150,132 74,164" stroke="#9096ce" stroke-width="1"></polygon>
    <polygon fill="url(#mc2-grain)" points="74,71 150,39 150,132 74,164"></polygon>
  </g>
  <g class="mc-layer-mid">
    <polygon fill="#b8bee9" points="118,74 194,42 198,45 122,77"></polygon>
    <polygon fill="#575a8e" points="118,74 122,77 122,168 118,165"></polygon>
    <polygon fill="rgba(36, 35, 68, 0.62)" points="122,77 198,45 198,136 122,168" stroke="#adb4e4" stroke-width="1.3"></polygon>
    <g opacity="0.86" stroke="#9ea5dc" stroke-width="1.05">
      <line x1="131.5" x2="131.5" y1="73" y2="164"></line>
      <line x1="141" x2="141" y1="69" y2="160"></line>
      <line x1="150.5" x2="150.5" y1="65" y2="156"></line>
      <line x1="160" x2="160" y1="61" y2="152"></line>
      <line x1="169.5" x2="169.5" y1="57" y2="148"></line>
      <line x1="179" x2="179" y1="53" y2="144"></line>
      <line x1="188.5" x2="188.5" y1="49" y2="140"></line>
      <line x1="122" x2="198" y1="88" y2="56"></line>
      <line x1="122" x2="198" y1="99" y2="67"></line>
      <line x1="122" x2="198" y1="110" y2="78"></line>
      <line x1="122" x2="198" y1="121" y2="89"></line>
      <line x1="122" x2="198" y1="132" y2="100"></line>
      <line x1="122" x2="198" y1="143" y2="111"></line>
      <line x1="122" x2="198" y1="154" y2="122"></line>
    </g>
  </g>
  <g class="mc-layer-front">
    <polygon fill="#d4d8f6" points="168,86 246,54 252,57 174,89"></polygon>
    <polygon fill="#676ba1" points="168,86 174,89 174,174 168,170"></polygon>
    <polygon fill="url(#mc2-slab3)" points="174,89 252,57 252,142 174,174" stroke="#c4c9ee" stroke-width="1.2"></polygon>
  </g>
  <g filter="url(#mc2-accent-glow)">
    <path d="M 134 146 Q 174 142 208 120" fill="none" stroke="rgba(241, 239, 46, 0.34)" stroke-linecap="round" stroke-width="3"></path>
    <path class="mc-comet" d="M 134 146 Q 174 142 208 120" fill="none" stroke="var(--kml-accent)" stroke-linecap="round" stroke-width="3.4"></path>
    <path d="M 198 118 L 210 119 L 205 130" fill="none" stroke="var(--kml-accent)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2"></path>
  </g>
</svg>`,

  // Step 3: Apply the finish — steel finishing trowel sweeping across fresh plaster swath
  `<svg aria-hidden="true" class="pbr-motion-svg" fill="none" viewBox="0 0 320 206" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern height="28" id="mc3-grid" patternUnits="userSpaceOnUse" width="28">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(165, 172, 230, 0.09)" stroke-width="1"></path>
      <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="rgba(190, 196, 245, 0.17)" stroke-width="1"></path>
    </pattern>
    <radialGradient cx="56%" cy="52%" id="mc3-mask-grad" r="54%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop>
      <stop offset="72%" stop-color="#fff" stop-opacity="0.55"></stop>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
    </radialGradient>
    <mask id="mc3-grid-mask">
      <rect fill="url(#mc3-mask-grad)" height="206" width="320"></rect>
    </mask>
    <radialGradient cx="55%" cy="54%" id="mc3-stage-glow" r="50%">
      <stop offset="0%" stop-color="#474476" stop-opacity="0.5"></stop>
      <stop offset="65%" stop-color="#272544" stop-opacity="0.16"></stop>
      <stop offset="100%" stop-color="#141326" stop-opacity="0"></stop>
    </radialGradient>
    <filter height="180%" id="mc3-accent-glow" width="180%" x="-40%" y="-40%">
      <feGaussianBlur result="blur" stdDeviation="3.8"></feGaussianBlur>
      <feMerge>
        <feMergeNode in="blur"></feMergeNode>
        <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
    </filter>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc3-ribbon" x1="34" x2="278" y1="150" y2="72">
      <stop offset="0%" stop-color="#29284a" stop-opacity="0.22"></stop>
      <stop offset="28%" stop-color="#6d72a8" stop-opacity="0.85"></stop>
      <stop offset="62%" stop-color="#adb3e6" stop-opacity="0.95"></stop>
      <stop offset="100%" stop-color="#313058" stop-opacity="0.25"></stop>
    </linearGradient>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc3-blade" x1="168" x2="262" y1="68" y2="112">
      <stop offset="0%" stop-color="#ced2f2"></stop>
      <stop offset="52%" stop-color="#6e73a8"></stop>
      <stop offset="100%" stop-color="#34335c"></stop>
    </linearGradient>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc3-handle" x1="205" x2="254" y1="42" y2="66">
      <stop offset="0%" stop-color="#fffca6"></stop>
      <stop offset="48%" style="stop-color:var(--kml-accent)"></stop>
      <stop offset="100%" stop-color="#b5b214"></stop>
    </linearGradient>
  </defs>
  <rect fill="url(#mc3-stage-glow)" height="206" width="320"></rect>
  <rect fill="url(#mc3-grid)" height="206" mask="url(#mc3-grid-mask)" width="320"></rect>
  <path d="M 28 134 Q 118 86 276 58 L 292 86 Q 150 116 74 172 Z" fill="url(#mc3-ribbon)"></path>
  <path d="M 46 142 Q 134 96 268 68" fill="none" stroke="rgba(232, 235, 255, 0.55)" stroke-linecap="round" stroke-width="1.3"></path>
  <path d="M 62 154 Q 148 108 278 78" fill="none" stroke="rgba(232, 235, 255, 0.38)" stroke-linecap="round" stroke-width="1.2"></path>
  <path class="mc-plaster-sheen" d="M 88 166 Q 162 122 252 96" fill="none" stroke="#dce0fa" stroke-linecap="round" stroke-width="1.6"></path>
  <g class="mc-trowel-glide">
    <polygon fill="rgba(8, 8, 22, 0.5)" points="164,96 244,68 278,90 196,120" transform="translate(2, 7)"></polygon>
    <path d="M 164 96 L 196 118" opacity="0.9" stroke="#eef0ff" stroke-linecap="round" stroke-width="3.5"></path>
    <polygon fill="url(#mc3-blade)" points="164,94 244,66 278,88 196,118" stroke="#e0e3fb" stroke-linejoin="round" stroke-width="1.4"></polygon>
    <polygon fill="rgba(255,255,255,0.22)" points="170,94 242,69 252,75 180,101"></polygon>
    <path d="M 204 94 L 238 82" stroke="#262547" stroke-linecap="round" stroke-width="4.5"></path>
    <path d="M 204 93 L 238 81" stroke="#a8aedf" stroke-linecap="round" stroke-width="2.2"></path>
    <path d="M 212 90 C 210 78, 212 72, 220 67" fill="none" stroke="#9ea4d8" stroke-linecap="round" stroke-width="4.2"></path>
    <ellipse cx="221" cy="66" fill="#21203d" rx="4.2" ry="5.6" stroke="#a8aedf" stroke-width="1" transform="rotate(-24 221 66)"></ellipse>
    <path d="M 219 61 L 252 45 C 257 43, 262 51, 257 55 L 224 71 C 220 72, 216 64, 219 61 Z" fill="url(#mc3-handle)" filter="url(#mc3-accent-glow)" stroke="#fffdc4" stroke-width="0.9"></path>
    <path d="M 223 62 L 251 48.5" stroke="rgba(255, 255, 235, 0.85)" stroke-linecap="round" stroke-width="1.8"></path>
  </g>
</svg>`,

  // Step 4: Tidy and hand over — finished room corner arris & coving with drawing tick badge
  `<svg aria-hidden="true" class="pbr-motion-svg" fill="none" viewBox="0 0 320 206" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern height="28" id="mc4-grid" patternUnits="userSpaceOnUse" width="28">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(165, 172, 230, 0.09)" stroke-width="1"></path>
      <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="rgba(190, 196, 245, 0.17)" stroke-width="1"></path>
    </pattern>
    <radialGradient cx="56%" cy="52%" id="mc4-mask-grad" r="54%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop>
      <stop offset="72%" stop-color="#fff" stop-opacity="0.55"></stop>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
    </radialGradient>
    <mask id="mc4-grid-mask">
      <rect fill="url(#mc4-mask-grad)" height="206" width="320"></rect>
    </mask>
    <radialGradient cx="55%" cy="54%" id="mc4-stage-glow" r="50%">
      <stop offset="0%" stop-color="#474476" stop-opacity="0.5"></stop>
      <stop offset="65%" stop-color="#272544" stop-opacity="0.16"></stop>
      <stop offset="100%" stop-color="#141326" stop-opacity="0"></stop>
    </radialGradient>
    <filter height="180%" id="mc4-accent-glow" width="180%" x="-40%" y="-40%">
      <feGaussianBlur result="blur" stdDeviation="3.8"></feGaussianBlur>
      <feMerge>
        <feMergeNode in="blur"></feMergeNode>
        <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
    </filter>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc4-left-wall" x1="38" x2="148" y1="54" y2="188">
      <stop offset="0%" stop-color="#4a4b7d"></stop>
      <stop offset="55%" stop-color="#2b2a50"></stop>
      <stop offset="100%" stop-color="#17162e"></stop>
    </linearGradient>
    <linearGradient gradientUnits="userSpaceOnUse" id="mc4-right-wall" x1="148" x2="276" y1="48" y2="184">
      <stop offset="0%" stop-color="#6e73aa"></stop>
      <stop offset="52%" stop-color="#383764"></stop>
      <stop offset="100%" stop-color="#1a1934"></stop>
    </linearGradient>
    <radialGradient cx="50%" cy="50%" id="mc4-sheen" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"></stop>
      <stop offset="45%" stop-color="#cbd0f6" stop-opacity="0.28"></stop>
      <stop offset="100%" stop-color="#383764" stop-opacity="0"></stop>
    </radialGradient>
  </defs>
  <rect fill="url(#mc4-stage-glow)" height="206" width="320"></rect>
  <rect fill="url(#mc4-grid)" height="206" mask="url(#mc4-grid-mask)" width="320"></rect>
  <polygon fill="url(#mc4-left-wall)" points="34,46 148,74 148,192 34,174"></polygon>
  <polygon fill="url(#mc4-right-wall)" points="148,74 282,26 282,168 148,192"></polygon>
  <circle class="mc-wall-sheen" cx="192" cy="96" fill="url(#mc4-sheen)" r="42"></circle>
  <polygon fill="#9da3d8" points="34,34 148,62 148,70 34,42"></polygon>
  <polygon fill="#525588" points="34,42 148,70 148,76 34,48"></polygon>
  <polygon fill="#d4d8f7" points="148,62 282,14 282,22 148,70"></polygon>
  <polygon fill="#7a80b6" points="148,70 282,22 282,28 148,76"></polygon>
  <line stroke="rgba(228, 232, 255, 0.64)" stroke-width="1.4" x1="148" x2="148" y1="62" y2="192"></line>
  <line stroke="#dfe3fb" stroke-width="1.3" x1="34" x2="148" y1="34" y2="62"></line>
  <line stroke="#f2f4ff" stroke-width="1.5" x1="148" x2="282" y1="62" y2="14"></line>
  <path d="M 188 128 Q 226 118 248 92" fill="none" stroke="rgba(241, 239, 46, 0.3)" stroke-linecap="round" stroke-width="2"></path>
  <path class="mc-comet" d="M 188 128 Q 226 118 248 92" fill="none" filter="url(#mc4-accent-glow)" stroke="var(--kml-accent)" stroke-linecap="round" stroke-width="2.6"></path>
  <circle class="mc-check-ring" cx="262" cy="78" fill="none" r="20" stroke="var(--kml-accent)" stroke-width="1.6"></circle>
  <g class="mc-check-badge">
    <circle cx="262" cy="78" fill="#1b1a30" filter="url(#mc4-accent-glow)" r="20" stroke="var(--kml-accent)" stroke-width="2.5"></circle>
    <path class="mc-check-draw" d="M 254 78.5 L 259.5 84 L 270.5 72.5" pathLength="1" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></path>
  </g>
</svg>`
];

function renderProcessSection({ heading = "How a project works", steps }) {
  const items = steps
    .map(
      (s, i) => `<li class="pbr-motion-card">
        <div class="pbr-step__stage">
          <span class="pbr-step__n">${i + 1}</span>
          ${PROCESS_SVGS[i] || PROCESS_SVGS[0]}
        </div>
        <div class="pbr-step__body">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </div>
      </li>`
    )
    .join("\n");

  return `<section class="pbr pbr-sec pbr-process">
  <div class="pbr-wrap">
    <h2 class="pbr-center">${esc(heading)}</h2>
    <ol class="pbr-steps">
      ${items}
    </ol>
  </div>
</section>`;
}

const FIVE_DECORATIVE_STARS = `<span aria-hidden="true" class="pbr-stars__set">${ICONS.star.repeat(5)}</span>`;

const SERVICE_CARDS = [
  {
    title: "Plastering & Skimming",
    text: "Fresh skim coats, patch repairs and re-plastering for walls and ceilings, from one room to a larger refurbishment.",
    href: "/plastering/",
    img: "/images/kml/skimmed-ceiling-drying-800x600.jpg",
    alt: "Freshly skimmed ceiling and walls drying inside a refurbished room"
  },
  {
    title: "Dry Lining",
    text: "Plasterboard for walls, ceilings and partitions, with skimming where the project calls for it.",
    href: "/dry-lining/",
    img: "/images/kml/barn-conversion-800x600.jpg",
    alt: "Boarded and skimmed upper floor inside a barn conversion"
  },
  {
    title: "Rendering",
    text: "Traditional and modern render finishes for internal and external walls, chosen to suit the property and its condition.",
    href: "/rendering/",
    img: "/images/kml/exterior-render-800x600.jpg",
    alt: "Exterior house wall with a sand-and-cement render finish"
  },
  {
    title: "Traditional Lime Plastering",
    text: "Lime plaster repairs and renewed finishes for period homes and traditional wall and ceiling backgrounds.",
    href: "/lime-plastering/",
    img: "/images/kml/traditional-lime-restoration-800x600.jpg",
    alt: "Exposed timbers during traditional lime plaster restoration"
  },
  {
    title: "Coving & Cornice",
    text: "Coving and cornice fitting to finish a room or tie in with its existing details.",
    href: "/plastering/#finishing-touches",
    img: "/images/kml/arched-niche-plastering-800x600.jpg",
    alt: "Skimmed interior wall with plastered arched recess detail"
  },
  {
    title: "Damp Proofing & Tanking",
    text: "Tell us where you’re seeing damp and what work has already been carried out so we can discuss suitable next steps.",
    href: "/plastering/#tanking",
    img: "/images/kml/chimney-breast-plastering-800x600.jpg",
    alt: "Skimmed chimney breast and prepared surrounding wall surface"
  }
];

const PROJECTS = [
  {
    id: "barn-conversion",
    title: "Barn conversion plastering",
    caption: "Pitched ceilings, walls and cupboard areas on the upper floor were boarded and skimmed as part of a barn conversion.",
    alt: "Skimmed walls and pitched ceilings inside a barn conversion",
    cardImg: "/images/kml/barn-conversion-800x600.jpg",
    fullImg: "/images/kml/barn-conversion-full.jpg",
    fullW: 1000,
    fullH: 750,
    cats: ["plastering", "dry-lining"]
  },
  {
    id: "traditional-lime-restoration",
    title: "Traditional lime plaster restoration",
    caption: "KML’s published farmhouse project included timber restoration and lime plastering on traditional backgrounds.",
    alt: "Exposed timbers during traditional lime plaster restoration",
    cardImg: "/images/kml/traditional-lime-restoration-800x600.jpg",
    fullImg: "/images/kml/traditional-lime-restoration-full.jpg",
    fullW: 750,
    fullH: 1000,
    cats: ["lime-plastering"]
  },
  {
    id: "exterior-render",
    title: "External sand-and-cement render",
    caption: "The front, side and rear elevations received a sand-and-cement render mix with lime.",
    alt: "Exterior house wall with a sand-and-cement render finish",
    cardImg: "/images/kml/exterior-render-800x600.jpg",
    fullImg: "/images/kml/exterior-render-full.jpg",
    fullW: 1000,
    fullH: 750,
    cats: ["rendering"]
  },
  {
    id: "garden-wall-render",
    title: "Garden wall rendering",
    caption: "A small garden wall was given a new render finish, with beaded corners and a lower edge kept clear of the ground.",
    alt: "Rendered garden wall with beaded edges",
    cardImg: "/images/kml/garden-wall-render-800x600.jpg",
    fullImg: "/images/kml/garden-wall-render-full.jpg",
    fullW: 1000,
    fullH: 750,
    cats: ["rendering"]
  },
  {
    id: "chimney-breast-plastering",
    title: "Chimney breast plastering",
    caption: "A base coat was applied to the chimney breast before skimming to finish the surface.",
    alt: "Skimmed chimney breast with surrounding wall surfaces",
    cardImg: "/images/kml/chimney-breast-plastering-800x600.jpg",
    fullImg: "/images/kml/chimney-breast-plastering-full.jpg",
    fullW: 563,
    fullH: 1000,
    cats: ["plastering"]
  },
  {
    id: "lime-on-laths",
    title: "Lime base coat on timber laths",
    caption: "A lime base coat was applied over new timber laths during work on a traditional surface.",
    alt: "Lime plaster base coat over timber laths",
    cardImg: "/images/kml/lime-on-laths-800x600.jpg",
    fullImg: "/images/kml/lime-on-laths-full.jpg",
    fullW: 750,
    fullH: 1000,
    cats: ["lime-plastering"]
  }
];

const REVIEWS = [
  {
    title: "Kitchen and diner skim",
    summary: "The customer was pleased with the skim and singled out the quality of the finish and the communication throughout the job.",
    attribution: "frazer_29 · MyBuilder"
  },
  {
    title: "Conservatory ceiling",
    summary: "The customer appreciated Kevin’s suggestions for the tricky areas and said the work was carried out conscientiously and tidily.",
    attribution: "samjuniper · MyBuilder"
  },
  {
    title: "Ceiling repair",
    summary: "The customer reported that Kevin arrived on time, repaired a hole in the ceiling and left the room clean.",
    attribution: "trevor34581 · MyBuilder"
  },
  {
    title: "Ceiling skimming",
    summary: "The customer was happy enough with the finished ceiling and how tidy the room was to ask Kevin about further ceilings.",
    attribution: "ted_505 · MyBuilder"
  }
];

const GUIDES = [
  {
    route: "/when-can-you-paint-new-plaster/",
    htmlTitle: "When Can You Paint New Plaster? | KML",
    metaDesc: "Learn what affects plaster drying, which signs to watch for and what to check with your paint manufacturer before decorating newly plastered walls.",
    category: "Plastering",
    h1: "When can you paint new plaster?",
    excerpt: "Find out what to look for before decorating a newly plastered wall or ceiling.",
    intro: "Fresh plaster needs time to dry before you paint. What matters is how the whole surface is drying and what the instructions for your plaster and paint say.",
    cardImg: "/images/kml/skimmed-ceiling-drying-800x600.jpg",
    featureImg: "/images/kml/skimmed-ceiling-drying-full.jpg",
    featureW: 1000,
    featureH: 750,
    featureAlt: "Fresh plaster drying on an interior ceiling and wall",
    featureNote: "Freshly skimmed ceiling and walls drying on a KML Plastering Solutions project.",
    sections: [
      {
        h2: "Look at the whole surface",
        body: "As many standard skim coats dry, the colour evens out. Areas close to corners or on repaired patches may change more slowly than the rest of the wall. If a section still looks damp or darker, give it more time and ask your plasterer if the difference persists."
      },
      {
        h2: "Allow for the room and the plaster",
        body: "Temperature, ventilation and the thickness of the underlying plaster can affect how quickly it dries. A newly repaired patch may behave differently from the rest of a skimmed wall. Follow the drying advice given at handover before booking the decorator."
      },
      {
        h2: "Check the first coat",
        body: "Check the paint manufacturer’s instructions for new plaster. Some systems call for a suitable primer or a diluted first coat, depending on the product and surface. Follow the stated instructions for preparation, dilution and application."
      }
    ],
    ctaHtml: `Planning a room refresh? See our <a href="/plastering/">plastering and skimming service</a> or <a href="/contact-us/">ask us for a quote</a>.`
  },
  {
    route: "/dry-lining-vs-skimming/",
    htmlTitle: "Dry Lining vs Skimming: What’s the Difference? | KML",
    metaDesc: "Find out how dry lining and skimming differ, when a job might need both and what to ask before choosing a finish for walls and ceilings.",
    category: "Dry Lining",
    h1: "Dry lining vs skimming: what’s the difference?",
    excerpt: "Work out when a wall needs new plasterboard, a skim coat or both.",
    intro: "Dry lining and skimming refer to different stages of getting a surface ready. Whether you need one or both depends on the wall or ceiling you’re working with.",
    cardImg: "/images/kml/barn-conversion-800x600.jpg",
    featureImg: "/images/kml/barn-conversion-full.jpg",
    featureW: 1000,
    featureH: 750,
    featureAlt: "Boarded and skimmed pitched ceiling and walls inside a barn conversion",
    featureNote: "Boarded and skimmed upper floor completed by KML Plastering Solutions.",
    sections: [
      {
        h2: "Dry lining creates the surface",
        body: "Dry lining uses plasterboard fixed to a suitable background or framework. It can be useful for new partitions, ceilings and refurbishments where a board lining is specified. Board choice also depends on the room and any performance requirements in the brief."
      },
      {
        h2: "Skimming finishes the surface",
        body: "A skim is a thin layer of plaster applied to a suitable background to leave a smooth finish. It can be used on new plasterboard or a sound existing surface, subject to the condition and preparation needed. Loose or damaged underlying material should be assessed first."
      },
      {
        h2: "Ask what the quote includes",
        body: "Check which walls or ceilings are included, what will be repaired and whether the proposed finish is a skim or a taped and jointed board finish. That way you can plan subsequent trades around the surface you will actually receive."
      }
    ],
    ctaHtml: `Compare <a href="/dry-lining/">dry lining</a> and <a href="/plastering/">plastering and skimming</a>, or <a href="/contact-us/">send us the details</a>.`
  },
  {
    route: "/lime-plaster-in-older-homes/",
    htmlTitle: "Lime Plaster in Older Homes | KML",
    metaDesc: "Find out why the existing wall matters when repairing lime plaster and what to share when asking about plastering work on an older property.",
    category: "Lime Plastering",
    h1: "Lime plaster in older homes",
    excerpt: "Understand why the existing wall matters when planning repairs in a period property.",
    intro: "An older wall can contain several materials and layers from previous repairs. Start by finding out what is already there and what condition it is in.",
    cardImg: "/images/kml/lime-on-laths-800x600.jpg",
    featureImg: "/images/kml/lime-on-laths-full.jpg",
    featureW: 750,
    featureH: 1000,
    featureAlt: "Lime base coat applied over timber laths",
    featureNote: "Lime base coat work on a period property by KML Plastering Solutions.",
    sections: [
      {
        h2: "Check the background first",
        body: "Traditional masonry and timber laths call for different types of preparation. The existing plaster and any later coatings can also influence what a suitable repair looks like. An inspection gives a better basis for deciding what to keep and what to remove."
      },
      {
        h2: "Discuss the extent of the repair",
        body: "A small defect can sometimes be treated locally if the surrounding material is sound. Larger failed areas may need a wider scope. Identify details you want to retain, such as curves or mouldings, before any work is agreed."
      },
      {
        h2: "Share existing advice",
        body: "If you have a survey, a specification or advice from a conservation adviser, share it when you enquire. Include photos of the damaged areas and adjoining surfaces. Ask how the proposed materials should be finished and decorated once ready."
      }
    ],
    ctaHtml: `Read about <a href="/lime-plastering/">traditional lime plastering</a> or <a href="/contact-us/">tell us about your property</a>.`
  },
  {
    route: "/how-exterior-render-protects-your-home/",
    htmlTitle: "How Exterior Render Protects Your Home | KML",
    metaDesc: "Learn what external render can do for a wall, how material and detailing affect it, and what to look out for before getting a quote.",
    category: "Rendering",
    h1: "How exterior render protects your home",
    excerpt: "Find out how the render, wall and surrounding details work together.",
    intro: "A suitable external render gives a wall a more even appearance and can help it manage everyday weather. Its performance depends on the surface it covers and how the work is detailed.",
    cardImg: "/images/kml/rendered-outbuilding-window-800x600.jpg",
    featureImg: "/images/kml/rendered-outbuilding-window-full.jpg",
    featureW: 1000,
    featureH: 750,
    featureAlt: "Rendered exterior wall around a window",
    featureNote: "Sand, cement and lime exterior render around a window by KML Plastering Solutions.",
    sections: [
      {
        h2: "Look beyond the finish",
        body: "Window junctions, sills, lower edges and rainwater goods all affect how water moves around a wall. Cracks, loose areas and staining give a reason to look more closely. Check what may be causing the issue before choosing a new coating."
      },
      {
        h2: "Choose for the wall and the property",
        body: "A traditional sand-and-cement finish and a modern silicone or acrylic system can suit different situations. What’s already on the wall, how exposed it is and the appearance you want all matter. Older solid walls may warrant specialist advice before a system is chosen."
      },
      {
        h2: "Ask what preparation is included",
        body: "Show each affected wall when you ask for a quote. Ask what old material will stay, how the edges will be handled and what care the new finish will need. That gives you a clearer comparison between quotes."
      }
    ],
    ctaHtml: `Explore our <a href="/rendering/">rendering options</a> and <a href="/contact-us/">ask us about a quote</a>.`
  },
  {
    route: "/pebbledash-render-solutions/",
    htmlTitle: "Can You Render Over Pebbledash? | KML",
    metaDesc: "Find out what makes old pebbledash suitable or unsuitable for a new render finish and what a plasterer should assess before quoting.",
    category: "Rendering",
    h1: "Can you render over pebbledash?",
    excerpt: "Find out which checks matter before keeping or removing an existing pebbledash finish.",
    intro: "The answer depends on the state of the existing pebbledash, the wall behind it and the system you want to use. The first step is to assess the existing finish.",
    cardImg: null,
    featureImg: null,
    sections: [
      {
        h2: "When keeping the old finish may work",
        body: "An existing finish may be considered if it is sound, well bonded and suitable for the specified system. Window edges, sills and low points also need checking, particularly where a new layer would alter the detail."
      },
      {
        h2: "When removal may make sense",
        body: "Loose material, extensive cracking or evidence of damp can change the plan. In some cases the underlying wall needs attention before a new finish is specified. An on-site assessment helps establish whether repairs or removal should be part of the work."
      },
      {
        h2: "What to show when asking for a quote",
        body: "Include photos of the whole wall and close-ups of any damage or awkward details. Explain what you want the finished exterior to look like and tell us about current access around the property."
      }
    ],
    ctaHtml: `See <a href="/rendering/">rendering in Colchester</a> or <a href="/contact-us/">get in touch about your wall</a>.`
  },
  {
    route: "/colours-for-rendering/",
    htmlTitle: "How to Choose Exterior Render Colours | KML",
    metaDesc: "Compare exterior render colours against your brickwork, windows and roof. Find out how to use real samples before choosing a finish.",
    category: "Rendering",
    h1: "How to choose exterior render colours",
    excerpt: "Compare finish samples against the brickwork, windows and roof you’ll see alongside them.",
    intro: "A render colour will look different in daylight than it does on a screen. Start with the bits of the property you plan to keep, then compare samples in place.",
    cardImg: null,
    featureImg: null,
    sections: [
      {
        h2: "Start with the features that will stay",
        body: "Stand back and look at the roof, window frames, front door and any brickwork. Warm neutrals can sit well alongside warm brick tones, while a cooler shade may tie in with certain frames or roof colours. Compare against your own property to see what works."
      },
      {
        h2: "Try samples on more than one wall",
        body: "A sheltered wall and a wall that gets direct sun can make the same shade look different. Compare a physical sample in different light and check the planned texture as well as the colour. Look at any joins with neighbouring finishes."
      },
      {
        h2: "Confirm the finish on the quote",
        body: "Ask which colours are available for the proposed render system and whether preparation or detailing changes between walls. Record the agreed colour and texture in the quote before placing an order."
      }
    ],
    ctaHtml: `Explore <a href="/rendering/">rendering finishes</a> or <a href="/contact-us/">discuss your exterior</a>.`
  }
];

function buildJsonLd({ route, title, description, breadcrumbs, serviceName, article }) {
  const graph = [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE.origin}/#business`,
      name: SITE.name,
      url: `${SITE.origin}/`,
      telephone: SITE.phoneE164,
      email: SITE.email,
      logo: `${SITE.origin}/images/brand/kml-logo.png`,
      areaServed: [
        { "@type": "City", name: "Colchester" },
        { "@type": "AdministrativeArea", name: "Essex" },
        { "@type": "AdministrativeArea", name: "Suffolk" }
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.origin}/#website`,
      url: `${SITE.origin}/`,
      name: SITE.name,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE.origin}/#business` }
    }
  ];

  if (breadcrumbs && breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${SITE.origin}${route}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: `${SITE.origin}${b.href}`
      }))
    });
  }

  if (serviceName) {
    graph.push({
      "@type": "Service",
      "@id": `${SITE.origin}${route}#service`,
      name: serviceName,
      url: `${SITE.origin}${route}`,
      provider: { "@id": `${SITE.origin}/#business` },
      areaServed: [
        { "@type": "City", name: "Colchester" },
        { "@type": "AdministrativeArea", name: "Essex" },
        { "@type": "AdministrativeArea", name: "Suffolk" }
      ]
    });
  }

  if (article) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${SITE.origin}${route}#article`,
      headline: article.h1,
      description,
      url: `${SITE.origin}${route}`,
      mainEntityOfPage: `${SITE.origin}${route}`,
      datePublished: SITE.publishedDate,
      dateModified: SITE.publishedDate,
      articleSection: article.category,
      inLanguage: "en-GB",
      author: { "@id": `${SITE.origin}/#business` },
      publisher: { "@id": `${SITE.origin}/#business` },
      image: article.featureImg
        ? `${SITE.origin}${article.featureImg}`
        : `${SITE.origin}/assets/og-preview.png`
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function renderQuoteCard({
  id = "pbr-quote",
  title = "Request a plastering quote",
  intro = "Tell us about your project and we’ll be in touch.",
  altLine = `Prefer to talk? Call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>.`,
  requireMessage = false,
  inlineCard = false,
  showShield = false,
  idPrefix = "hero"
}) {
  const cardClass = inlineCard ? "kml-quote-card kml-quote-card--inline" : "pbr-hero__form";
  const msgPlaceholder = requireMessage
    ? "Include the postcode, what needs doing and your preferred timescale."
    : "Include the postcode, what needs doing and your preferred timescale (optional)";
  const msgLabel = requireMessage ? "Your message (required)" : "Your message (optional)";
  const reqAttr = requireMessage ? ` required aria-required="true"` : "";

  return `<div class="pbr-hero__form-wrap">
  <div class="${cardClass}" id="${esc(id)}" data-kml-quote-card>
    <p class="pbr-form__title">${esc(title)}</p>
    <p class="pbr-form__sub">${esc(intro)}</p>
    <form class="kml-form" action="/api/enquiry" method="post" novalidate aria-label="${esc(title)}">
      <div class="kml-field">
        <label for="${esc(idPrefix)}-name">Your name (required)</label>
        <input id="${esc(idPrefix)}-name" name="name" type="text" autocomplete="name" placeholder="Your name" required aria-required="true" aria-invalid="false" aria-describedby="${esc(idPrefix)}-name-err" />
        <span class="kml-field__error" id="${esc(idPrefix)}-name-err" hidden></span>
      </div>
      <div class="kml-field">
        <label for="${esc(idPrefix)}-email">Your email (required)</label>
        <input id="${esc(idPrefix)}-email" name="email" type="email" autocomplete="email" placeholder="Your email" required aria-required="true" aria-invalid="false" aria-describedby="${esc(idPrefix)}-email-err" />
        <span class="kml-field__error" id="${esc(idPrefix)}-email-err" hidden></span>
      </div>
      <div class="kml-field">
        <label for="${esc(idPrefix)}-phone">Contact number (optional)</label>
        <input id="${esc(idPrefix)}-phone" name="phone" type="tel" autocomplete="tel" placeholder="Contact number (optional)" aria-invalid="false" />
      </div>
      <div class="kml-field">
        <label for="${esc(idPrefix)}-message">${esc(msgLabel)}</label>
        <textarea id="${esc(idPrefix)}-message" name="message" rows="4" placeholder="${esc(msgPlaceholder)}"${reqAttr} aria-invalid="false" aria-describedby="${esc(idPrefix)}-msg-err"></textarea>
        <span class="kml-field__error" id="${esc(idPrefix)}-msg-err" hidden></span>
      </div>
      <button class="kml-submit" type="submit">REQUEST A QUOTE</button>
      <div class="kml-form-status" role="status" aria-live="polite" aria-atomic="true" hidden></div>
      <p class="kml-privacy-note">We use the details you provide to respond to your enquiry. Read our <a href="/privacy-policy/">privacy notice</a>.</p>
    </form>
    <div class="kml-fallback-box" hidden>
      <a class="pbr-btn pbr-btn--primary pbr-btn--block" href="${SITE.phoneHref}">${ICONS.phone} Call ${SITE.phoneDisplay}</a>
      <a class="pbr-btn pbr-btn--line pbr-btn--block" href="${SITE.emailHref}?subject=Quote%20enquiry%20for%20KML%20Plastering%20Solutions">Email KML</a>
    </div>
    <p class="pbr-form__alt">${altLine}</p>
  </div>${
    showShield
      ? `<svg aria-hidden="true" class="pbr-hero__shield" focusable="false" height="276" viewBox="0 0 240 276" width="240" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="kmlShieldBody" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#25252d"></stop><stop offset="55%" stop-color="#1b1b22"></stop><stop offset="100%" stop-color="#14141a"></stop></linearGradient></defs><path d="M120 6 L226 37 V130 C226 197 180 244 120 270 C60 244 14 197 14 130 V37 Z" fill="var(--kml-accent)"></path><path d="M120 17 L215 45 V129 C215 189 173 233 120 258 C67 233 25 189 25 129 V45 Z" fill="url(#kmlShieldBody)" stroke="#ffffff" stroke-linejoin="round" stroke-width="3.5"></path><text fill="#ffffff" font-family="Poppins, 'Helvetica Neue', Arial, sans-serif" font-size="18.5" font-weight="600" letter-spacing="0.8" text-anchor="middle" x="120" y="92">QUALITY WORK</text><text fill="var(--kml-accent)" font-family="Poppins, 'Helvetica Neue', Arial, sans-serif" font-size="25" font-weight="700" letter-spacing="1" text-anchor="middle" x="120" y="126">YOU CAN</text><text fill="#ffffff" font-family="Poppins, 'Helvetica Neue', Arial, sans-serif" font-size="39" font-weight="800" letter-spacing="1.2" text-anchor="middle" x="120" y="169">TRUST</text><g fill="var(--kml-accent)" transform="translate(56, 186)"><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" transform="translate(0,0) scale(0.88)"></path><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" transform="translate(26,0) scale(0.88)"></path><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" transform="translate(52,0) scale(0.88)"></path><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" transform="translate(78,0) scale(0.88)"></path><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" transform="translate(104,0) scale(0.88)"></path></g></svg>`
      : ""
  }
</div>`;
}

function renderBreadcrumbs(items) {
  if (!items || items.length < 2) return "";
  const parts = items.map((item, idx) => {
    if (idx === items.length - 1) {
      return `<span aria-current="page">${esc(item.name)}</span>`;
    }
    return `<a href="${esc(item.href)}">${esc(item.name)}</a><span aria-hidden="true">/</span>`;
  });
  return `<nav aria-label="Breadcrumb" class="pbr-crumbs">${parts.join(" ")}</nav>`;
}

function renderReviewsSection({
  heading = "What our customers say",
  intro = "Read feedback from customers who have used KML for skimming, plaster repairs and renovation work."
} = {}) {
  const cards = REVIEWS.map(
    (r) => `<figure class="pbr-quote">
      <span class="kml-review-tag">Review summary</span>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.summary)}</p>
      <figcaption>${esc(r.attribution)}</figcaption>
    </figure>`
  ).join("\n");

  return `<section class="pbr pbr-sec pbr-reviews">
  <div class="pbr-wrap">
    <div class="pbr-center">
      <p class="pbr-stars pbr-stars--dark">${FIVE_DECORATIVE_STARS}</p>
      <h2>${esc(heading)}</h2>
      <p style="max-width:640px;margin:0 auto;color:var(--pbr-muted);">${esc(intro)}</p>
    </div>
    <div class="pbr-quotes">
      ${cards}
    </div>
    <div class="pbr-btns" style="justify-content:center;margin-top:32px;">
      <a class="pbr-btn pbr-btn--line" href="${SITE.googleReviewsUrl}" rel="noopener" target="_blank">Read our Google reviews ${ICONS.arrow}</a>
    </div>
  </div>
</section>`;
}

function renderAreasSection({
  eyebrow = "Based in Colchester",
  heading = "Areas we cover",
  body = "We’re based in Colchester and take on work across Essex and Suffolk. Tell us the property postcode when you enquire so we can check availability for the location and the work you need.",
  ctaText = "Check your area",
  ctaHref = "/contact-us/#quote",
  includeAnchor = false
} = {}) {
  return `<section class="pbr pbr-sec pbr-areas"${includeAnchor ? ' id="areas"' : ""}>
  <div class="pbr-wrap">
    <div class="pbr-areas__head">
      <div>
        <p class="pbr-eyebrow">${ICONS.pin} ${esc(eyebrow)}</p>
        <h2>${esc(heading)}</h2>
        <p>${esc(body)}</p>
      </div>
      <a class="pbr-btn pbr-btn--ghost" href="${esc(ctaHref)}">${esc(ctaText)} ${ICONS.arrow}</a>
    </div>
    <ul class="pbr-chips pbr-chips--dark">
      <li><a href="/#areas">Colchester</a></li>
      <li><a href="/#areas">Essex</a></li>
      <li><a href="/#areas">Suffolk</a></li>
    </ul>
  </div>
</section>`;
}

function renderFaqSection({ eyebrow = "Questions and answers", heading, items }) {
  const list = items
    .map(
      (qa, idx) => `<details class="pbr-qa"${idx === 0 ? " open" : ""}>
        <summary><h3>${esc(qa.q)}</h3>${ICONS.plus}</summary>
        <div class="pbr-qa__a"><p>${qa.aHtml || esc(qa.a)}</p></div>
      </details>`
    )
    .join("\n");

  return `<section class="pbr pbr-sec pbr-faq">
  <div class="pbr-wrap">
    <div class="pbr-faq__grid">
      <div class="pbr-faq__head">
        <p class="pbr-eyebrow">${esc(eyebrow)}</p>
        <h2>${esc(heading)}</h2>
        <p>Prefer to talk through your job? Call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a> or <a href="/contact-us/#quote">send an enquiry</a>.</p>
      </div>
      <div class="pbr-faq__list">
        ${list}
      </div>
    </div>
  </div>
</section>`;
}

function renderClosingCta({
  heading = "Ready for a free quote?",
  body = "Tell us what needs doing and where the property is. We’ll talk through the work and what we need to put a quote together.",
  primaryLabel = "Request a free quote",
  primaryHref = "/contact-us/#quote"
} = {}) {
  return `<section class="pbr pbr-cta">
  <div class="pbr-wrap">
    <div>
      <h2>${esc(heading)}</h2>
      <p>${esc(body)}</p>
    </div>
    <div class="pbr-btns">
      <a class="pbr-btn pbr-btn--dark" href="${esc(primaryHref)}">${esc(primaryLabel)} ${ICONS.arrow}</a>
      <a class="pbr-btn pbr-btn--white" href="${SITE.phoneHref}">${ICONS.phone} Call ${SITE.phoneDisplay}</a>
    </div>
  </div>
</section>`;
}

function renderProjectStrip({ heading, intro, projectIds }) {
  const selected = projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean);
  const gridMod = selected.length === 2 ? " pbr-gallery__grid--two" : "";
  const figs = selected
    .map(
      (p) => `<figure>
      <a class="pbr-gallery__card" href="/gallery/#${esc(p.id)}">
        <img alt="${esc(p.alt)}" decoding="async" height="600" loading="lazy" src="${esc(p.cardImg)}" width="800"/>
        <figcaption><strong>${esc(p.title)}</strong><span>${esc(p.caption)}</span></figcaption>
      </a>
    </figure>`
    )
    .join("\n");

  return `<section class="pbr pbr-sec pbr-gallery">
  <div class="pbr-wrap">
    <div class="pbr-gallery__head">
      <div>
        <h2>${esc(heading)}</h2>
        ${intro ? `<p class="pbr-gallery__lead">${esc(intro)}</p>` : ""}
      </div>
      <a class="pbr-link" href="/gallery/">See the full gallery ${ICONS.arrow}</a>
    </div>
    <div class="pbr-gallery__grid${gridMod}">
      ${figs}
    </div>
  </div>
</section>`;
}

function renderPageShell({
  route,
  title,
  description,
  canonical = true,
  noindex = false,
  ogType = "website",
  ogImage = "/assets/og-preview.png",
  ogImageW = 2400,
  ogImageH = 1260,
  ogImageAlt = "KML Plastering Solutions",
  transparentHeader = true,
  breadcrumbs = null,
  serviceName = null,
  article = null,
  mainHtml
}) {
  const prodUrl = `${SITE.origin}${route}`;
  const fullOgImg = `${SITE.assetOrigin}${ogImage}`;
  const robotsContent = noindex
    ? "noindex, follow"
    : "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large";

  const jsonLd = !noindex
    ? `<script type="application/ld+json">${buildJsonLd({
        route,
        title,
        description,
        breadcrumbs,
        serviceName,
        article
      })}</script>`
    : "";

  const articleMeta =
    ogType === "article"
      ? `<meta property="article:published_time" content="${SITE.publishedDate}T09:00:00+00:00" />
<meta property="article:modified_time" content="${SITE.publishedDate}T09:00:00+00:00" />`
      : "";

  const headerClass = transparentHeader ? "transparent" : "";
  const dataTransparent = transparentHeader ? "true" : "false";

  const serviceSubRoutes = ["/plastering/", "/dry-lining/", "/rendering/", "/lime-plastering/"];
  const isServicesActive = route === "/plastering-in-colchester/" || serviceSubRoutes.includes(route);
  const isGalleryActive = route === "/gallery/";
  const isBlogActive = route === "/blog/" || GUIDES.some((g) => g.route === route);
  const isContactActive = route === "/contact-us/";

  const subCls = (href) => (route === href ? " current-menu-item" : "");
  const ariaCur = (href) => (route === href ? ' aria-current="page"' : "");

  const navLinksDesktop = `<ul class="sf-menu">
  <li class="menu-item menu-item-has-children nectar-regular-menu-item menu-item-815${route === "/plastering-in-colchester/" ? " current-menu-item" : isServicesActive ? " current-menu-ancestor" : ""}" id="menu-item-815">
    <a aria-expanded="false" aria-haspopup="true" href="/plastering-in-colchester/"${ariaCur("/plastering-in-colchester/")}><span class="menu-title-text">Services</span></a>
    <ul class="sub-menu">
      <li class="menu-item nectar-regular-menu-item${subCls("/plastering-in-colchester/")}"><a href="/plastering-in-colchester/"${ariaCur("/plastering-in-colchester/")}><span class="menu-title-text">All Services</span></a></li>
      <li class="menu-item nectar-regular-menu-item${subCls("/plastering/")}"><a href="/plastering/"${ariaCur("/plastering/")}><span class="menu-title-text">Plastering</span></a></li>
      <li class="menu-item nectar-regular-menu-item${subCls("/dry-lining/")}"><a href="/dry-lining/"${ariaCur("/dry-lining/")}><span class="menu-title-text">Dry Lining</span></a></li>
      <li class="menu-item nectar-regular-menu-item${subCls("/rendering/")}"><a href="/rendering/"${ariaCur("/rendering/")}><span class="menu-title-text">Rendering</span></a></li>
      <li class="menu-item nectar-regular-menu-item${subCls("/lime-plastering/")}"><a href="/lime-plastering/"${ariaCur("/lime-plastering/")}><span class="menu-title-text">Lime Plastering</span></a></li>
      <li class="menu-item nectar-regular-menu-item"><a href="/plastering/#finishing-touches"><span class="menu-title-text">Coving &amp; Finishing</span></a></li>
    </ul>
  </li>
  <li class="menu-item nectar-regular-menu-item menu-item-918${isGalleryActive ? " current-menu-item" : ""}" id="menu-item-918"><a href="/gallery/"${ariaCur("/gallery/")}><span class="menu-title-text">Gallery</span></a></li>
  <li class="menu-item nectar-regular-menu-item menu-item-916${route === "/blog/" ? " current-menu-item" : isBlogActive ? " current-menu-ancestor" : ""}" id="menu-item-916"><a href="/blog/"${ariaCur("/blog/")}><span class="menu-title-text">Blog</span></a></li>
  <li class="menu-item menu-item-btn-style-button_accent-color nectar-regular-menu-item menu-item-37${isContactActive ? " current-menu-item" : ""}" id="menu-item-37"><a href="/contact-us/"${ariaCur("/contact-us/")}><span class="menu-title-text">Contact</span></a></li>
</ul>`;

  const navLinksMobile = `<ul class="menu">
  <li class="menu-item menu-item-has-children menu-item-815${route === "/plastering-in-colchester/" ? " current-menu-item" : isServicesActive ? " current-menu-ancestor" : ""}">
    <a aria-expanded="false" aria-haspopup="true" href="/plastering-in-colchester/"${ariaCur("/plastering-in-colchester/")}>Services</a>
    <ul class="sub-menu">
      <li class="menu-item${subCls("/plastering-in-colchester/")}"><a href="/plastering-in-colchester/"${ariaCur("/plastering-in-colchester/")}>All Services</a></li>
      <li class="menu-item${subCls("/plastering/")}"><a href="/plastering/"${ariaCur("/plastering/")}>Plastering</a></li>
      <li class="menu-item${subCls("/dry-lining/")}"><a href="/dry-lining/"${ariaCur("/dry-lining/")}>Dry Lining</a></li>
      <li class="menu-item${subCls("/rendering/")}"><a href="/rendering/"${ariaCur("/rendering/")}>Rendering</a></li>
      <li class="menu-item${subCls("/lime-plastering/")}"><a href="/lime-plastering/"${ariaCur("/lime-plastering/")}>Lime Plastering</a></li>
      <li class="menu-item"><a href="/plastering/#finishing-touches">Coving &amp; Finishing</a></li>
    </ul>
  </li>
  <li class="menu-item${isGalleryActive ? " current-menu-item" : ""}"><a href="/gallery/"${ariaCur("/gallery/")}>Gallery</a></li>
  <li class="menu-item${route === "/blog/" ? " current-menu-item" : isBlogActive ? " current-menu-ancestor" : ""}"><a href="/blog/"${ariaCur("/blog/")}>Blog</a></li>
  <li class="menu-item${isContactActive ? " current-menu-item" : ""}"><a href="/contact-us/"${ariaCur("/contact-us/")}>Contact</a></li>
</ul>`;

  return `<!DOCTYPE html>
<html class="js" lang="en-GB" prefix="og: https://ogp.me/ns#">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="robots" content="${robotsContent}" />
${canonical ? `<link rel="canonical" href="${esc(prodUrl)}" />` : ""}
<link rel="icon" href="/favicon.ico" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#333152" />
<meta property="og:locale" content="en_GB" />
<meta property="og:type" content="${esc(ogType)}" />
<meta property="og:site_name" content="${esc(SITE.name)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
${canonical ? `<meta property="og:url" content="${esc(prodUrl)}" />` : ""}
<meta property="og:image" content="${esc(fullOgImg)}" />
<meta property="og:image:secure_url" content="${esc(fullOgImg)}" />
<meta property="og:image:width" content="${ogImageW}" />
<meta property="og:image:height" content="${ogImageH}" />
<meta property="og:image:alt" content="${esc(ogImageAlt)}" />
<meta property="og:image:type" content="image/png" />
${articleMeta}
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${esc(fullOgImg)}" />
<meta name="twitter:image:alt" content="${esc(ogImageAlt)}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/font-awesome-legacy.min.css?ver=4.7.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/grid-system.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/style.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/header/header-secondary-nav.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/responsive.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/skin-material.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/uploads/salient/menu-dynamic.css?ver=2641" rel="stylesheet" />
<link href="/site-assets/uploads/salient/salient-dynamic-styles.css?ver=35253" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/style-non-critical.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/off-canvas/core.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/off-canvas/slide-out-right-material.css?ver=18.4.1" rel="stylesheet" />
<link href="/site-assets/themes/salient/css/build/off-canvas/slide-out-right-hover.css?ver=18.4.1" rel="stylesheet" />
<style>
  .screen-reader-text,.nectar-skip-to-content:not(:focus){border:0;clip:rect(1px,1px,1px,1px);clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute!important;width:1px;word-wrap:normal!important;}
  .menu-title-text,.sf-menu > li > a{color:#ffffff!important;opacity:1!important;}
  #header-space{display:none;}
</style>
<link href="/site-assets/plugins/pbr-core/assets/pbr.css?ver=2.3.2" rel="stylesheet" />
${jsonLd}
<script src="/site-core/js/jquery/jquery.min.js?ver=3.7.1"></script>
<script src="/site-core/js/jquery/jquery-migrate.min.js?ver=3.4.1"></script>
</head>
<body class="pbr-page pbr-has-bar material vc_responsive" data-ajax-transitions="false" data-animated-anchors="true" data-bg-header="true" data-body-border="off" data-button-style="slightly_rounded_shadow" data-cad="750" data-cae="easeOutCubic" data-cart="false" data-col-gap="default" data-dropdown-style="minimal" data-ext-padding="90" data-ext-responsive="true" data-flex-cols="true" data-footer-reveal="false" data-force-header-trans-color="light" data-full-width-header="true" data-header-breakpoint="1000" data-header-color="custom" data-header-format="default" data-header-resize="0" data-header-search="false" data-hhun="1" data-is="minimal" data-loading-animation="none" data-m-animate="0" data-megamenu-width="contained" data-permanent-transparent="false" data-responsive="1" data-slide-out-widget-area="true" data-slide-out-widget-area-style="slide-out-from-right" data-smooth-scrolling="0" data-user-account-button="false" data-user-set-ocm="off">
<nav aria-label="Skip links" class="nectar-skip-to-content-wrap"><a class="nectar-skip-to-content" href="#ajax-content-wrap">Skip to content</a></nav>
<div class="ocm-effect-wrap"><div class="ocm-effect-wrap-inner">
<div data-header-mobile-fixed="1" id="header-space"></div>
<div class="${headerClass}" data-box-shadow="large" data-cart="false" data-condense="false" data-format="default" data-full-width="true" data-has-buttons="no" data-has-menu="true" data-header-button_style="default" data-header-resize="0" data-lhe="animated_underline" data-logo-height="118" data-m-logo-height="70" data-megamenu-rt="0" data-mobile-fixed="1" data-padding="4" data-permanent-transparent="false" data-ptnm="false" data-remove-border="true" data-remove-fixed="1" data-shrink-num="6" data-transparency-option="1" data-transparent-header="${dataTransparent}" data-transparent-shadow-helper="false" data-user-set-bg="#222038" data-using-logo="1" data-using-pr-menu="false" data-using-secondary="1" id="header-outer">
  <div class="default" data-full-width="true" data-lhe="animated_underline" data-mobile="default" data-mobile-fixed="1" data-permanent-transparent="false" data-remove-fixed="1" data-secondary-text="true" id="header-secondary-outer">
    <div class="container">
      <nav aria-label="Secondary Navigation">
        <ul id="social">
          <li><a aria-label="Email KML Plastering Solutions" href="${SITE.emailHref}"><i aria-hidden="true" class="fa fa-envelope"></i></a></li>
          <li><a aria-label="KML Plastering Solutions on Google Reviews" href="${SITE.googleReviewsUrl}" rel="noopener" target="_blank"><i aria-hidden="true" class="fa fa-google"></i></a></li>
        </ul>
        <div class="nectar-center-text">
          CALL US TODAY ON <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a><span class="st-promo-email"> &nbsp;|&nbsp; <a href="${SITE.emailHref}">${SITE.email}</a></span>
        </div>
        <div aria-label="No job too big, no job too small" class="st-topbar-tagline">
          <span aria-hidden="true" class="st-plaster-ghost">NO JOB TOO BIG, NO JOB TOO SMALL</span>
          <span class="st-plaster-reveal">NO JOB TOO BIG, NO JOB TOO SMALL</span>
          <span aria-hidden="true" class="st-plaster-trowel">
            <svg fill="none" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5.5C6.2 12 6.2 24 8 30.5" opacity="0.95" stroke="var(--kml-accent)" stroke-linecap="round" stroke-width="3.2"></path>
              <path d="M9.5 4L16.5 7.5L15 31.5L8 29Z" fill="#E8ECF2" stroke="#1e1d32" stroke-linejoin="round" stroke-width="1.3"></path>
              <path d="M10.4 6L14.8 8.3L13.6 29.5L9.3 27.8Z" fill="#FFFFFF" opacity="0.55"></path>
              <path d="M15.5 18.5L22.5 16.5" stroke="#B8C2D1" stroke-linecap="round" stroke-width="2.4"></path>
              <rect fill="#222038" height="5.4" rx="2.7" stroke="#FFFFFF" stroke-width="1.1" transform="rotate(-10 21.5 13.2)" width="11.5" x="21.5" y="13.2"></rect>
            </svg>
          </span>
        </div>
      </nav>
    </div>
  </div>
  <header aria-label="Main Menu" id="top" role="banner">
    <div class="container">
      <div class="row">
        <div class="col span_3">
          <a aria-label="KML Plastering Solutions home" class="disable-opacity-transition" href="/" id="logo">
            <img alt="KML Plastering Solutions" class="stnd skip-lazy dark-version" height="430" src="/images/brand/kml-header-badge.png" width="540"/>
            <img alt="KML Plastering Solutions" class="starting-logo skip-lazy" height="430" src="/images/brand/kml-header-badge.png" width="540"/>
          </a>
        </div>
        <div class="col span_9 col_last">
          <div class="nectar-mobile-only mobile-header"><div class="inner"></div></div>
          <div class="slide-out-widget-area-toggle mobile-icon slide-out-from-right" data-custom-color="false" data-icon-animation="simple-transform">
            <div>
              <a aria-expanded="false" aria-label="Open menu" class="closed" href="#slide-out-widget-area" role="button">
                <span class="screen-reader-text">Open menu</span>
                <span aria-hidden="true"><i class="lines-button x2"><i class="lines"></i></i></span>
              </a>
            </div>
          </div>
          <nav aria-label="Main Menu">
            ${navLinksDesktop}
            <ul class="buttons sf-menu" data-user-set-ocm="off"></ul>
          </nav>
        </div>
      </div>
    </div>
  </header>
</div>

<div id="ajax-content-wrap">
  <main id="main-content" role="main">
    ${mainHtml}
  </main>

  <section class="pbr pbr-footer" role="contentinfo" aria-label="Site footer">
    <div class="pbr-wrap pbr-footer__grid">
      <div class="pbr-footer__brand">
        <a aria-label="KML Plastering Solutions home" href="/">
          <img alt="" aria-hidden="true" decoding="async" height="369" loading="lazy" src="/images/brand/kml-logo-white.png" width="913"/>
        </a>
        <p>Plastering, dry lining, rendering and traditional lime work in Colchester, Essex and Suffolk.</p>
        <a aria-label="Call KML Plastering Solutions" class="pbr-btn pbr-btn--primary" href="${SITE.phoneHref}">
          ${ICONS.phone} ${SITE.phoneDisplay}
        </a>
      </div>
      <nav aria-label="Services">
        <p class="pbr-footer__title">Services</p>
        <ul>
          <li><a href="/plastering-in-colchester/">All Services</a></li>
          <li><a href="/plastering/">Plastering &amp; Skimming</a></li>
          <li><a href="/dry-lining/">Dry Lining</a></li>
          <li><a href="/rendering/">Rendering</a></li>
          <li><a href="/lime-plastering/">Traditional Lime Plastering</a></li>
          <li><a href="/plastering/#finishing-touches">Coving &amp; Cornice</a></li>
        </ul>
      </nav>
      <nav aria-label="Areas We Cover">
        <p class="pbr-footer__title">Areas We Cover</p>
        <ul>
          <li><a href="/#areas">Colchester</a></li>
          <li><a href="/#areas">Essex</a></li>
          <li><a href="/#areas">Suffolk</a></li>
          <li><a href="/#areas">Areas We Cover</a></li>
        </ul>
      </nav>
      <div>
        <p class="pbr-footer__title">Get in Touch</p>
        <ul>
          <li><a aria-label="Call KML Plastering Solutions" href="${SITE.phoneHref}">${SITE.phoneDisplay}</a></li>
          <li><a aria-label="Email KML Plastering Solutions" href="${SITE.emailHref}">${SITE.email}</a></li>
          <li><a href="${SITE.googleReviewsUrl}" rel="noopener" target="_blank">Google Reviews</a></li>
          <li><a href="/blog/">Plastering &amp; Rendering Advice</a></li>
          <li><a href="/privacy-policy/">Privacy Notice</a></li>
        </ul>
        <address>
          <strong>KML Plastering Solutions</strong><br/>
          Colchester · Serving Essex and Suffolk
        </address>
      </div>
    </div>
  </section>

  <div data-cols="4" data-disable-copyright="false" id="footer-outer">
    <div class="row" id="copyright">
      <div class="container">
        <div class="col span_12">
          <p>© ${SITE.year} KML Plastering Solutions. &nbsp;|&nbsp; Built by <a href="https://cornerstonedg.com/" rel="noopener" target="_blank">Cornerstone Digital</a></p>
        </div>
      </div>
    </div>
  </div>

  <div class="slide-out-from-right dark" id="slide-out-widget-area-bg"></div>
  <div aria-label="Mobile Navigation Menu" aria-modal="true" class="slide-out-from-right" data-back-txt="Back" data-dropdown-func="separate-dropdown-parent-link" id="slide-out-widget-area" role="dialog">
    <div class="inner-wrap">
      <div class="inner" data-prepend-menu-mobile="false">
        <a aria-label="Close menu" class="slide_out_area_close" href="#">
          <span class="screen-reader-text">Close menu</span>
          <span class="close-wrap"><span class="close-line close-line1" role="presentation"></span><span class="close-line close-line2" role="presentation"></span></span>
        </a>
        <div class="off-canvas-menu-container mobile-only" role="navigation" aria-label="Mobile Menu">
          <div class="secondary-header-text">CALL <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a></div>
          ${navLinksMobile}
        </div>
      </div>
      <div class="bottom-meta-wrap">
        <ul class="off-canvas-social-links mobile-only">
          <li><a aria-label="Email KML Plastering Solutions" href="${SITE.emailHref}"><i aria-hidden="true" class="fa fa-envelope"></i></a></li>
          <li><a aria-label="KML Plastering Solutions on Google Reviews" href="${SITE.googleReviewsUrl}" rel="noopener" target="_blank"><i aria-hidden="true" class="fa fa-google"></i></a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<a aria-label="Back to top" class="mobile-disabled" href="#" id="to-top" role="button"><i aria-hidden="true" class="fa fa-angle-up"></i></a>
</div></div>

<div aria-label="Quick actions" class="pbr pbr-bar" role="region">
  <a aria-label="Call KML Plastering Solutions" class="pbr-bar__call" href="${SITE.phoneHref}">
    ${ICONS.phone} <span>Call Us</span>
  </a>
  <a class="pbr-bar__quote" href="/contact-us/#quote">
    ${ICONS.quote} <span>Request a Quote</span>
  </a>
</div>

<script src="/site-assets/themes/salient/js/build/third-party/jquery.easing.min.js?ver=1.3"></script>
<script src="/site-assets/themes/salient/js/build/priority.js?ver=18.4.1"></script>
<script src="/site-assets/themes/salient/js/build/third-party/transit.min.js?ver=0.9.9"></script>
<script src="/site-assets/themes/salient/js/build/third-party/waypoints.js?ver=4.0.2"></script>
<script src="/site-assets/themes/salient/js/build/third-party/hoverintent.min.js?ver=1.9"></script>
<script src="/site-assets/themes/salient/js/build/third-party/anime.min.js?ver=4.5.1"></script>
<script src="/site-assets/themes/salient/js/build/third-party/superfish.js?ver=1.5.8"></script>
<script>
var nectarLove = {"ajaxurl":"","postID":"1","rooturl":"","disqusComments":"false","loveNonce":"","mapApiKey":""};
var nectarOptions = {"delay_js":"false","smooth_scroll":"false","smooth_scroll_strength":"50","quick_search":"false","react_compat":"disabled","header_entrance":"false","body_border_func":"default","disable_box_roll_mobile":"false","body_border_mobile":"0","dropdown_hover_intent":"default","simplify_ocm_mobile":"0","mobile_header_format":"default","ocm_btn_position":"default","left_header_dropdown_func":"default","ajax_add_to_cart":"0","ocm_remove_ext_menu_items":"remove_images","woo_product_filter_toggle":"0","woo_sidebar_toggles":"true","woo_sticky_sidebar":"0","woo_minimal_product_hover":"default","woo_minimal_product_effect":"default","woo_related_upsell_carousel":"false","woo_product_variable_select":"default","woo_using_cart_addons":"false","view_transitions_effect":""};
var nectar_front_i18n = {"menu":"Menu","next":"Next","previous":"Previous","close":"Close","slide_of":"Slide %1$s of %2$s","slide":"slide"};
</script>
<script src="/site-assets/themes/salient/js/build/init.js?ver=18.4.1"></script>
<script src="/site-assets/plugins/salient-core/js/third-party/touchswipe.min.js?ver=3.1.8"></script>
<script src="/js/site-enhancements.js?ver=2.2.0"></script>
</body>
</html>`;
}

// ============================================================================
// 1. HOMEPAGE (/)
// ============================================================================
function buildHomePage() {
  const homeCards = SERVICE_CARDS.slice(0, 4)
    .map(
      (c) => `<a class="pbr-card" href="${esc(c.href)}">
        <span class="pbr-card__img">
          <img alt="${esc(c.alt)}" decoding="async" height="600" loading="lazy" src="${esc(c.img)}" width="800"/>
        </span>
        <span class="pbr-card__body">
          <span class="pbr-card__title">${esc(c.title)}</span>
          <span class="pbr-card__text">${esc(c.text)}</span>
          <span class="pbr-card__more">Find out more ${ICONS.arrow}</span>
        </span>
      </a>`
    )
    .join("\n");

  const homeFaqs = [
    {
      q: "Where do you take on work?",
      a: "We’re based in Colchester and work across Essex and Suffolk. Send the property postcode and a brief description and we’ll let you know whether we can take on the work."
    },
    {
      q: "What type of render do you offer?",
      a: "We offer traditional sand-and-cement render, including mixes with lime, and can discuss silicone or acrylic finishes where suitable. We’ll look at the wall and its condition before suggesting a system."
    },
    {
      q: "What affects the price of rendering?",
      a: "The quote depends on the size and condition of the walls, access, preparation and the finish you choose. Photos of each wall help us understand what you’re considering."
    },
    {
      q: "How long will a render finish last?",
      a: "It depends on the system, the wall underneath, how exposed the property is and how the finish is maintained. We’ll explain the care needed for the finish we quote."
    },
    {
      q: "Can you render over pebbledash?",
      a: "It depends on how sound the existing surface is and what the new render system requires. Loose, cracked or damp areas need assessing before a new finish can be specified."
    },
    {
      q: "Can I book interior plastering?",
      a: "Yes. We carry out plaster repairs, skimming and re-plastering for walls and ceilings. We also offer dry lining, coving and traditional lime plastering."
    },
    {
      q: "How do I get a quote?",
      aHtml: `Call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a> or <a href="/contact-us/#quote">contact us</a> with your postcode, the work you need and your preferred timescale. Photos are helpful if you have them.`
    }
  ];

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--home">
  <div class="pbr-hero__bg">
    <img alt="" aria-hidden="true" class="skip-lazy" decoding="sync" fetchpriority="high" height="1440" loading="eager" sizes="100vw" src="/images/brand/hero-interior-1920.jpg?v=2" srcset="/images/brand/hero-interior-800.jpg?v=2 800w, /images/brand/hero-interior-1280.jpg?v=2 1280w, /images/brand/hero-interior-1920.jpg?v=2 1920w, /images/brand/hero-interior-2880.jpg?v=2 2880w" width="2880"/>
  </div>
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      <p class="pbr-stars">${FIVE_DECORATIVE_STARS}<span>Quality work you can trust</span></p>
      <h1 class="pbr-hero__title">PLASTERING <br/>PERFECTION <span class="pbr-hero__script"><img alt="Every Time" class="skip-lazy" decoding="sync" height="215" src="/images/brand/every-time-script.png" width="760"/></span></h1>
      <p class="pbr-hero__sub">KML Plastering Solutions provides plastering and skimming, from patch repairs to full-room finishes.</p>
      <ul class="pbr-ticks">
        <li>${ICONS.tickHero}<span>Smooth walls and ceilings</span></li>
        <li>${ICONS.tickHero}<span>Patch repairs and full-room skimming</span></li>
        <li>${ICONS.tickHero}<span>Friendly, professional service</span></li>
        <li>${ICONS.tickHero}<span>Request a quote for your project</span></li>
      </ul>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="#pbr-quote">Get a quote ${ICONS.arrow}</a>
        <a class="pbr-btn pbr-btn--ghost" href="/gallery/">${ICONS.gallery} View our work</a>
      </div>
    </div>
    ${renderQuoteCard({
      id: "pbr-quote",
      title: "Request a plastering quote",
      intro: "Tell us about your project and we’ll be in touch.",
      showShield: true,
      idPrefix: "home"
    })}
  </div>
</section>

<section class="pbr pbr-sec pbr-intro">
  <div class="pbr-wrap">
    <div class="pbr-intro__grid">
      <div class="pbr-intro__copy">
        <p class="pbr-eyebrow">KML Plastering Solutions</p>
        <h2>Your local plasterer in Colchester</h2>
        <div class="pbr-prose">
          <p class="pbr-answer">KML Plastering Solutions is based in Colchester and works across Essex and Suffolk. We help homeowners and businesses with skimming, plaster repairs, dry lining and rendering, as well as traditional lime plastering and coving.</p>
          <p>Whether you’re getting a single room ready to decorate or planning a larger refurbishment, tell us what stage you’re at. We’ll talk through the condition of the surfaces, the finish you want and how the work fits around the rest of your project.</p>
        </div>
        <div class="pbr-btns">
          <a class="pbr-btn pbr-btn--primary" href="#pbr-quote">Get a free quote ${ICONS.arrow}</a>
          <a class="pbr-btn pbr-btn--line" href="${SITE.phoneHref}">${ICONS.phone} ${SITE.phoneDisplay}</a>
        </div>
      </div>
      <div class="pbr-intro__media">
        <div class="pbr-intro__img pbr-intro__img--a">
          <img alt="Boarded and skimmed upper floor inside a barn conversion" decoding="async" height="600" loading="lazy" src="/images/kml/barn-conversion-800x600.jpg" width="800"/>
        </div>
        <div class="pbr-intro__img pbr-intro__img--b">
          <img alt="Boarded and skimmed pitched ceiling and recessed cupboards" decoding="async" height="600" loading="lazy" src="/images/kml/barn-alcoves-skimmed-800x600.jpg" width="800"/>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="pbr pbr-sec pbr-services">
  <div class="pbr-wrap">
    <h2 class="pbr-center">Our services</h2>
    <div class="pbr-cards">
      ${homeCards}
    </div>
    <p class="kml-services-note">Also offering <a href="/plastering/#finishing-touches" style="color:var(--kml-indigo);font-weight:600;text-decoration:underline;">coving and cornice</a> and <a href="/plastering-in-colchester/" style="color:var(--kml-indigo);font-weight:600;text-decoration:underline;">all plastering and rendering services</a>.</p>
  </div>
</section>

${renderProcessSection({
  heading: "How a project works",
  steps: [
    {
      title: "Discuss and quote",
      text: "Tell us the postcode, what needs doing and when you’re aiming to start. We’ll discuss the work and arrange a visit if one is needed for the quote."
    },
    {
      title: "Prepare the surfaces",
      text: "We check the background, agree what needs attention and protect nearby surfaces before work begins."
    },
    {
      title: "Apply the finish",
      text: "We carry out the agreed plastering, boarding or rendering, paying attention to edges, corners and junctions."
    },
    {
      title: "Tidy and hand over",
      text: "We tidy the work area and explain what needs to happen before decorating, tiling or the next trade starts."
    }
  ]
})}

${renderProjectStrip({
  heading: "Plastering and rendering projects",
  intro: "See how different finishes come together, from a boarded and skimmed barn conversion to traditional lime work and exterior rendering.",
  projectIds: ["barn-conversion", "traditional-lime-restoration", "exterior-render"]
})}

<section class="pbr pbr-sec pbr-why">
  <div class="pbr-wrap">
    <div class="pbr-why__grid">
      <div class="pbr-why__media">
        <img alt="Freshly skimmed ceiling and roof lights drying inside a bright room" decoding="async" height="600" loading="lazy" src="/images/kml/skimmed-ceiling-drying-800x600.jpg" width="800"/>
      </div>
      <div>
        <p class="pbr-eyebrow">Why choose KML</p>
        <h2>Plastering and rendering in Colchester</h2>
        <div class="pbr-prose">
          <p>Preparation matters on a ceiling patch just as much as it does on a full renovation. We look at what’s already on the wall or ceiling and explain which finish makes sense for the job. You’ll know what the quote covers before work starts and what to expect once it’s finished.</p>
        </div>
        <ul class="pbr-points">
          <li>${ICONS.tickBadge}<div><strong>Surface-led advice</strong><span>We check the background before recommending a repair, skim, board lining or render system.</span></div></li>
          <li>${ICONS.tickBadge}<div><strong>Attention to detail</strong><span>Edges, corners, reveals and junctions are finished cleanly ready for the next stage.</span></div></li>
          <li>${ICONS.tickBadge}<div><strong>Tidy working areas</strong><span>Nearby surfaces are protected before work starts and tidied before handover.</span></div></li>
          <li>${ICONS.tickBadge}<div><strong>Free, clear quotes</strong><span>You’ll know what is included before work begins and how drying fits around other trades.</span></div></li>
        </ul>
      </div>
    </div>
  </div>
</section>

${renderReviewsSection()}

<section class="pbr pbr-sec pbr-text pbr-text--cream">
  <div class="pbr-wrap">
    <div class="pbr-text__inner">
      <h2>Plastering and rendering services</h2>
      <div class="pbr-prose">
        <p>From preparing walls for decoration to renewing an exterior finish, we’ll help you choose a starting point. If you’re unsure whether to repair, re-skim or board a surface, send us a few details and photos by <a href="${SITE.emailHref}">email</a>. We can then discuss the options for your property.</p>
      </div>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--line" href="/plastering/">Plastering &amp; Skimming</a>
        <a class="pbr-btn pbr-btn--line" href="/rendering/">Rendering</a>
        <a class="pbr-btn pbr-btn--line" href="/dry-lining/">Dry Lining</a>
        <a class="pbr-btn pbr-btn--line" href="/lime-plastering/">Traditional Lime Plastering</a>
      </div>
    </div>
  </div>
</section>

${renderAreasSection({ includeAnchor: true })}
${renderFaqSection({ heading: "Plastering & rendering questions answered", items: homeFaqs })}
${renderClosingCta({ primaryHref: "#pbr-quote" })}
`;

  return renderPageShell({
    route: "/",
    title: "Plasterers in Colchester | KML Plastering Solutions",
    description: "Colchester plasterers for skimming, repairs, dry lining, rendering and traditional lime work across Essex and Suffolk. Request a free quote from KML.",
    mainHtml
  });
}

// ============================================================================
// 2. SERVICES DIRECTORY (/plastering-in-colchester/)
// ============================================================================
function buildServicesDirectoryPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/plastering-in-colchester/" }
  ];

  const cardsHtml = SERVICE_CARDS.map((c, idx) => {
    const extraLine =
      idx === 0
        ? `<span class="pbr-card__text" style="font-size:14px;padding-top:4px;border-top:1px solid var(--pbr-line);">Ask us about float and set for a solid plaster finish, or about coving and cornice work to finish the room.</span>`
        : "";
    return `<a class="pbr-card" href="${esc(c.href)}">
      <span class="pbr-card__img">
        <img alt="${esc(c.alt)}" decoding="async" height="600" loading="lazy" src="${esc(c.img)}" width="800"/>
      </span>
      <span class="pbr-card__body">
        <span class="pbr-card__title">${esc(c.title)}</span>
        <span class="pbr-card__text">${esc(c.text)}</span>
        ${extraLine}
        <span class="pbr-card__more">Explore service ${ICONS.arrow}</span>
      </span>
    </a>`;
  }).join("\n");

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">Plastering and rendering services</h1>
      <p class="pbr-hero__sub">KML Plastering Solutions works on walls, ceilings and exteriors for homes and businesses in Colchester, Essex and Suffolk. From a ceiling patch to a full refurbishment, we’ll help you understand what needs doing and what finish makes sense for the property.</p>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="/contact-us/#quote">Request a free quote ${ICONS.arrow}</a>
        <a class="pbr-btn pbr-btn--ghost" href="/gallery/">${ICONS.gallery} View our work</a>
      </div>
    </div>
  </div>
</section>

<section class="pbr pbr-sec pbr-services">
  <div class="pbr-wrap">
    <h2 class="pbr-center">Find the right service for your project</h2>
    <div class="pbr-cards pbr-cards--three">
      ${cardsHtml}
    </div>
  </div>
</section>

<section class="pbr pbr-sec pbr-text">
  <div class="pbr-wrap">
    <div class="pbr-text__inner">
      <h2>Unsure what the surface needs?</h2>
      <div class="pbr-prose">
        <p>Send a description of the work and, if available, a photo of the surface as it is now. We can discuss what to check next and arrange a look at the property if needed.</p>
      </div>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="/contact-us/#quote">Request a free quote ${ICONS.arrow}</a>
        <a class="pbr-btn pbr-btn--line" href="/gallery/">View our work</a>
      </div>
    </div>
  </div>
</section>

${renderAreasSection()}
${renderClosingCta()}
`;

  return renderPageShell({
    route: "/plastering-in-colchester/",
    title: "Plastering & Rendering Services | KML Plastering Solutions",
    description: "Explore KML’s plastering, dry lining, rendering, traditional lime plastering and coving services for homes and businesses in Essex and Suffolk.",
    breadcrumbs,
    mainHtml
  });
}

// ============================================================================
// 3. SHARED SERVICE PAGE TEMPLATE (/plastering/, /dry-lining/, /rendering/, /lime-plastering/)
// ============================================================================
function buildServicePage(cfg) {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/plastering-in-colchester/" },
    { name: cfg.crumbName, href: cfg.route }
  ];

  const ticksHtml = cfg.ticks
    .map((t) => `<li>${ICONS.tickHero}<span>${esc(t)}</span></li>`)
    .join("");

  const detailCardsHtml = cfg.detailCards
    .map(
      (d) => `<div class="kml-detail-card"${d.id ? ` id="${esc(d.id)}"` : ""}>
        <h3>${esc(d.title)}</h3>
        <div class="pbr-prose"><p>${d.html || esc(d.text)}</p></div>
      </div>`
    )
    .join("\n");

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--sub">
  <div class="pbr-hero__bg">
    <img alt="${esc(cfg.heroImgAlt)}" class="skip-lazy" decoding="sync" fetchpriority="high" height="600" loading="eager" src="${esc(cfg.heroImg)}" width="800"/>
  </div>
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">${esc(cfg.h1)}</h1>
      <p class="pbr-hero__sub">${esc(cfg.heroIntro)}</p>
      <ul class="pbr-ticks">
        ${ticksHtml}
      </ul>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="#pbr-quote">Get a quote ${ICONS.arrow}</a>
        <a class="pbr-btn pbr-btn--ghost" href="/gallery/">${ICONS.gallery} View our work</a>
      </div>
    </div>
    ${renderQuoteCard({
      id: "pbr-quote",
      title: cfg.quoteHeading,
      intro: "Tell us about your project and we’ll be in touch.",
      idPrefix: cfg.slug
    })}
  </div>
</section>

<section class="pbr pbr-sec pbr-intro">
  <div class="pbr-wrap">
    <div class="pbr-intro__grid">
      <div class="pbr-intro__copy">
        <p class="pbr-eyebrow">${esc(SITE.name)}</p>
        <h2>${esc(cfg.intro1Heading)}</h2>
        <div class="pbr-prose">
          <p class="pbr-answer">${cfg.intro1Html || esc(cfg.intro1Text)}</p>
        </div>
        <h3 style="margin-top:24px;margin-bottom:10px;">${esc(cfg.intro2Heading)}</h3>
        <div class="pbr-prose">
          <p>${cfg.intro2Html || esc(cfg.intro2Text)}</p>
        </div>
        <div class="pbr-btns">
          <a class="pbr-btn pbr-btn--primary" href="#pbr-quote">Request a free quote ${ICONS.arrow}</a>
        </div>
      </div>
      <div class="pbr-intro__media">
        <div class="pbr-intro__img pbr-intro__img--a">
          <img alt="${esc(cfg.mediaAAlt)}" decoding="async" height="600" loading="lazy" src="${esc(cfg.mediaA)}" width="800"/>
        </div>
        <div class="pbr-intro__img pbr-intro__img--b">
          <img alt="${esc(cfg.mediaBAlt)}" decoding="async" height="600" loading="lazy" src="${esc(cfg.mediaB)}" width="800"/>
        </div>
      </div>
    </div>
  </div>
</section>

${renderProcessSection({ heading: cfg.processHeading, steps: cfg.steps })}

<section class="pbr pbr-sec pbr-text pbr-text--cream">
  <div class="pbr-wrap">
    <h2 class="pbr-center">${esc(cfg.detailsHeading)}</h2>
    <div class="kml-detail-split">
      ${detailCardsHtml}
    </div>
  </div>
</section>

${renderProjectStrip({
  heading: cfg.projectHeading,
  intro: "",
  projectIds: cfg.projectIds
})}

<section class="pbr pbr-sec pbr-why">
  <div class="pbr-wrap">
    <div class="pbr-why__grid">
      <div class="pbr-why__media">
        <img alt="${esc(cfg.whyImgAlt)}" decoding="async" height="600" loading="lazy" src="${esc(cfg.whyImg)}" width="800"/>
      </div>
      <div>
        <p class="pbr-eyebrow">Colchester · Essex · Suffolk</p>
        <h2>Why choose KML Plastering Solutions?</h2>
        <div class="pbr-prose">
          <p class="pbr-answer">${esc(cfg.whyBody)}</p>
        </div>
        <div class="pbr-btns">
          <a class="pbr-btn pbr-btn--primary" href="#pbr-quote">Request a free quote ${ICONS.arrow}</a>
          <a class="pbr-btn pbr-btn--line" href="${SITE.phoneHref}">${ICONS.phone} Call ${SITE.phoneDisplay}</a>
        </div>
      </div>
    </div>
  </div>
</section>

${renderReviewsSection()}
${renderFaqSection({ heading: cfg.faqHeading, items: cfg.faqs })}
${renderAreasSection({
  heading: cfg.localHeading,
  body: "Based in Colchester, we work across Essex and Suffolk. Tell us the property postcode so we can check availability for your job."
})}
${renderClosingCta({
  heading: cfg.ctaHeading,
  body: "Tell us what you’d like done, where the property is and what stage the project has reached.",
  primaryHref: "#pbr-quote"
})}
`;

  return renderPageShell({
    route: cfg.route,
    title: cfg.htmlTitle,
    description: cfg.metaDesc,
    breadcrumbs,
    serviceName: cfg.serviceSchemaName,
    mainHtml
  });
}

// ============================================================================
// 4. GALLERY PAGE (/gallery/)
// ============================================================================
function buildGalleryPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery/" }
  ];

  const figsHtml = PROJECTS.map(
    (p, idx) => `<figure id="${esc(p.id)}" data-cat="${esc(p.cats.join(","))}">
      <button type="button" class="pbr-gallery__card" data-lightbox-item data-full-src="${esc(p.fullImg)}" data-title="${esc(p.title)}" data-caption="${esc(p.caption)}" data-alt="${esc(p.alt)}" aria-label="Open project photo: ${esc(p.title)}">
        <img alt="${esc(p.alt)}" decoding="async" height="600" loading="${idx < 3 ? "eager" : "lazy"}" src="${esc(p.cardImg)}" width="800"/>
        <figcaption><strong>${esc(p.title)}</strong><span>${esc(p.caption)}</span></figcaption>
      </button>
    </figure>`
  ).join("\n");

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">Plastering and rendering gallery</h1>
      <p class="pbr-hero__sub">Browse KML’s plastering, rendering and traditional lime work. See the surfaces, details and finishes that go into a completed job.</p>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="/contact-us/#quote">Get a quote ${ICONS.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="pbr pbr-sec">
  <div class="pbr-wrap">
    <div class="kml-filters" role="toolbar" aria-label="Filter projects by service" data-kml-filters>
      <button type="button" class="kml-filter-btn" data-filter="all" aria-pressed="true">All Work</button>
      <button type="button" class="kml-filter-btn" data-filter="plastering" aria-pressed="false">Plastering</button>
      <button type="button" class="kml-filter-btn" data-filter="dry-lining" aria-pressed="false">Dry Lining</button>
      <button type="button" class="kml-filter-btn" data-filter="rendering" aria-pressed="false">Rendering</button>
      <button type="button" class="kml-filter-btn" data-filter="lime-plastering" aria-pressed="false">Lime Plastering</button>
    </div>
    <div class="pbr-gallery__grid" data-kml-gallery>
      ${figsHtml}
    </div>
  </div>
</section>

<div class="pbr kml-lightbox" id="kml-lightbox" role="dialog" aria-modal="true" aria-label="Project photo viewer" hidden>
  <div class="kml-lightbox__dialog">
    <button type="button" class="kml-lightbox__close" aria-label="Close gallery">×</button>
    <div class="kml-lightbox__media">
      <img src="/images/kml/barn-conversion-full.jpg" alt="Skimmed walls and pitched ceilings inside a barn conversion" />
    </div>
    <div class="kml-lightbox__meta">
      <div>
        <p class="kml-lightbox__title"></p>
        <p class="kml-lightbox__caption"></p>
      </div>
      <div class="kml-lightbox__controls">
        <button type="button" class="kml-lightbox__nav" data-lb-prev aria-label="Previous project photo">‹</button>
        <button type="button" class="kml-lightbox__nav" data-lb-next aria-label="Next project photo">›</button>
      </div>
    </div>
  </div>
</div>

${renderClosingCta({
  heading: "Planning something similar?",
  body: "Tell us about your project and request a free quote."
})}
`;

  return renderPageShell({
    route: "/gallery/",
    title: "Plastering & Rendering Projects | KML Plastering Solutions",
    description: "See KML’s plastering, dry lining, traditional lime work and rendering projects. Browse photographs and find ideas for your own plans.",
    breadcrumbs,
    mainHtml
  });
}

// ============================================================================
// 5. CONTACT PAGE (/contact-us/)
// ============================================================================
function buildContactPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact-us/" }
  ];

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">Contact KML Plastering Solutions</h1>
      <p class="pbr-hero__sub">Get in touch for a free quote on plastering, dry lining, rendering or traditional lime work. Let us know the postcode, what needs doing and when you’d like to start.</p>
    </div>
  </div>
</section>

<section class="pbr pbr-sec">
  <div class="pbr-wrap">
    <div class="kml-contact-grid">
      <div>
        <h2>Ways to reach us</h2>
        <p style="color:var(--pbr-muted);margin-bottom:22px;">Call, email or send your project details using the enquiry form.</p>
        <div class="kml-contact-cards">
          <a aria-label="Call KML Plastering Solutions" class="kml-contact-card" href="${SITE.phoneHref}">
            <span class="kml-contact-card__label">Call us</span>
            <span class="kml-contact-card__val">${SITE.phoneDisplay}</span>
          </a>
          <a aria-label="Email KML Plastering Solutions" class="kml-contact-card" href="${SITE.emailHref}">
            <span class="kml-contact-card__label">Email us</span>
            <span class="kml-contact-card__val kml-contact-card__val--email">${SITE.email}</span>
          </a>
          <div class="kml-contact-card">
            <span class="kml-contact-card__label">Based in Colchester</span>
            <span class="kml-contact-card__val">Working across Essex and Suffolk</span>
          </div>
          <a class="kml-contact-card" href="${SITE.googleReviewsUrl}" rel="noopener" target="_blank">
            <span class="kml-contact-card__label">Customer feedback</span>
            <span class="kml-contact-card__val">Read our Google reviews&nbsp;→</span>
          </a>
        </div>
        <p class="kml-photo-note">If you have photos, email them to <a href="${SITE.emailHref}" style="font-weight:600;text-decoration:underline;white-space:nowrap;">${SITE.email}</a> with a short description of the work.</p>
      </div>
      <div>
        ${renderQuoteCard({
          id: "quote",
          title: "Tell us about your project",
          intro: "A few details about the property and the work you need will help us respond to your enquiry.",
          altLine: `Prefer to talk it through? Call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>.`,
          requireMessage: true,
          inlineCard: true,
          idPrefix: "contact"
        })}
      </div>
    </div>
  </div>
</section>

${renderAreasSection()}
`;

  return renderPageShell({
    route: "/contact-us/",
    title: "Contact KML Plastering Solutions | Get a Free Quote",
    description: "Contact KML Plastering Solutions for a free plastering, rendering or dry lining quote in Colchester, Essex or Suffolk. Call 07468 585240.",
    breadcrumbs,
    mainHtml
  });
}

// ============================================================================
// 6. BLOG INDEX (/blog/) & SIX REPLACEMENT GUIDES
// ============================================================================
function buildBlogIndexPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Advice & Guides", href: "/blog/" }
  ];

  const cardsHtml = GUIDES.map((g) => {
    const mediaHtml = g.cardImg
      ? `<span class="pbr-card__img">
          <img alt="${esc(g.featureAlt)}" decoding="async" height="600" loading="lazy" src="${esc(g.cardImg)}" width="800"/>
        </span>`
      : `<span class="pbr-card__img" style="background:linear-gradient(135deg,#222038 0%,#333152 65%,#43406b 100%);display:flex;align-items:center;justify-content:center;padding:24px;">
          <img alt="" aria-hidden="true" decoding="async" height="369" loading="lazy" src="/images/brand/kml-logo-white.png" style="position:static;width:62%!important;height:auto!important;object-fit:contain;opacity:.92;" width="913"/>
        </span>`;

    return `<a class="pbr-card" href="${esc(g.route)}">
      ${mediaHtml}
      <span class="pbr-card__body">
        <span class="pbr-card__cat">${esc(g.category)}</span>
        <span class="pbr-card__title">${esc(g.h1)}</span>
        <span class="pbr-card__text">${esc(g.excerpt)}</span>
        <span class="pbr-card__more">Read the guide ${ICONS.arrow}</span>
      </span>
    </a>`;
  }).join("\n");

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">Plastering and rendering advice</h1>
      <p class="pbr-hero__sub">Straightforward guides to preparing for plastering, comparing finishes and looking after walls and ceilings.</p>
    </div>
  </div>
</section>

<section class="pbr pbr-sec pbr-services">
  <div class="pbr-wrap">
    <div class="pbr-cards pbr-cards--three">
      ${cardsHtml}
    </div>
  </div>
</section>

${renderClosingCta({
  heading: "Want advice on your own project?",
  body: "Get in touch for a free quote."
})}
`;

  return renderPageShell({
    route: "/blog/",
    title: "Plastering & Rendering Advice | KML Plastering Solutions",
    description: "Practical guides from KML on drying plaster, choosing render colours, dry lining and caring for traditional lime finishes.",
    breadcrumbs,
    mainHtml
  });
}

function buildGuideArticlePage(guide, idx) {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Advice & Guides", href: "/blog/" },
    { name: guide.h1, href: guide.route }
  ];

  const prev = GUIDES[(idx - 1 + GUIDES.length) % GUIDES.length];
  const next = GUIDES[(idx + 1) % GUIDES.length];

  const figureHtml = guide.featureImg
    ? `<figure class="kml-article__figure">
        <img alt="${esc(guide.featureAlt)}" decoding="async" fetchpriority="high" height="${guide.featureH}" src="${esc(guide.featureImg)}" width="${guide.featureW}"/>
        ${guide.featureNote ? `<figcaption>${esc(guide.featureNote)}</figcaption>` : ""}
      </figure>`
    : "";

  const bodySections = guide.sections
    .map(
      (s) => `<h2>${esc(s.h2)}</h2>
      <p>${esc(s.body)}</p>`
    )
    .join("\n");

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <p class="pbr-eyebrow">${esc(guide.category)} · ${esc(SITE.name)}</p>
      <h1 class="pbr-hero__title">${esc(guide.h1)}</h1>
      <p style="font-size:14.5px;color:rgba(255,255,255,.76);">Published 30 November 2026 by ${esc(SITE.name)}</p>
    </div>
  </div>
</section>

<section class="pbr pbr-sec">
  <div class="pbr-wrap">
    <article class="kml-article pbr-prose">
      <p class="kml-article__lead">${esc(guide.intro)}</p>
      ${figureHtml}
      ${bodySections}
      <div class="kml-article__cta">
        <p style="margin:0;font-size:17px;">${guide.ctaHtml}</p>
      </div>
      <nav aria-label="More plastering and rendering guides" class="kml-article__nav">
        <a href="${esc(prev.route)}">
          <span>Previous guide</span>
          <strong>${esc(prev.h1)}</strong>
        </a>
        <a href="${esc(next.route)}">
          <span>Next guide</span>
          <strong>${esc(next.h1)}</strong>
        </a>
      </nav>
    </article>
  </div>
</section>

${renderClosingCta({
  heading: "Want advice on your own project?",
  body: "Get in touch for a free quote."
})}
`;

  return renderPageShell({
    route: guide.route,
    title: guide.htmlTitle,
    description: guide.metaDesc,
    ogType: "article",
    breadcrumbs,
    article: guide,
    mainHtml
  });
}

// ============================================================================
// 7. PRIVACY NOTICE (/privacy-policy/) — Draft notice (marked noindex until finalised)
// ============================================================================
function buildPrivacyPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Privacy notice", href: "/privacy-policy/" }
  ];

  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      ${renderBreadcrumbs(breadcrumbs)}
      <h1 class="pbr-hero__title">Privacy notice</h1>
      <p class="pbr-hero__sub">This notice explains how KML Plastering Solutions handles the personal information you share when you get in touch or ask for a quote.</p>
    </div>
  </div>
</section>

<section class="pbr pbr-sec">
  <div class="pbr-wrap">
    <div class="kml-article pbr-prose">
      <h2>Who we are</h2>
      <p>KML Plastering Solutions is a plastering business based in Colchester. You can ask us about your personal information at <a href="${SITE.emailHref}">${SITE.email}</a> or by calling <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>.</p>

      <h2>Information we collect and why</h2>
      <p>When you contact us by phone, email or through our enquiry form, we receive the name, contact details and project information you choose to share. We use those details to respond to your enquiry, arrange a site visit where needed and prepare or follow up on a quote.</p>

      <h2>Who receives your information and how long we keep it</h2>
      <p>Your enquiry details are handled by KML Plastering Solutions and the website hosting and email providers used to deliver messages and run this site. We do not sell your personal information or use advertising cookies on this website. Enquiry correspondence is kept only as long as needed to deal with your quote, carry out agreed work and maintain standard business records.</p>

      <h2>Your rights and how to contact us</h2>
      <p>Under UK data protection law, you have the right to ask for a copy of the personal information we hold about you, to ask us to correct inaccurate details, or to ask us to delete or restrict how we use your information where applicable. To make a request, email <a href="${SITE.emailHref}">${SITE.email}</a> or call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>. You can also raise a concern with the <a href="https://ico.org.uk/" rel="noopener" target="_blank">Information Commissioner’s Office (ICO)</a>.</p>
    </div>
  </div>
</section>
`;

  return renderPageShell({
    route: "/privacy-policy/",
    title: "Privacy Notice | KML Plastering Solutions",
    description: "How KML Plastering Solutions handles information you share when contacting us or asking for a quote.",
    noindex: true,
    breadcrumbs,
    mainHtml
  });
}

// ============================================================================
// 8. 404 PAGE (public/404.html)
// ============================================================================
function build404Page() {
  const mainHtml = `
<section class="pbr pbr-hero pbr-hero--compact">
  <div class="pbr-wrap pbr-hero__grid">
    <div class="pbr-hero__copy">
      <p class="pbr-eyebrow">404</p>
      <h1 class="pbr-hero__title">Page not found</h1>
      <p class="pbr-hero__sub">This page may have moved. Browse our services or get in touch and we’ll help you find what you need.</p>
      <div class="pbr-btns">
        <a class="pbr-btn pbr-btn--primary" href="/plastering-in-colchester/">View services ${ICONS.arrow}</a>
        <a class="pbr-btn pbr-btn--ghost" href="/contact-us/">Contact us</a>
      </div>
    </div>
  </div>
</section>
`;

  return renderPageShell({
    route: "/404.html",
    title: "Page Not Found | KML Plastering Solutions",
    description: "This page may have moved. Browse KML Plastering Solutions services or get in touch.",
    canonical: false,
    noindex: true,
    mainHtml
  });
}

// ============================================================================
// SERVICE CONFIGURATIONS (Section 6)
// ============================================================================
const SERVICES_CONFIG = [
  {
    slug: "plastering",
    route: "/plastering/",
    crumbName: "Plastering",
    serviceSchemaName: "Plastering and Skimming",
    htmlTitle: "Skimming & Plastering in Colchester | KML",
    metaDesc: "Wall and ceiling skimming, patch repairs, float and set, and coving in Colchester, Essex and Suffolk. Ask KML for a free plastering quote.",
    h1: "Plastering and skimming in Colchester",
    heroIntro: "Wall and ceiling plastering, skimming and repairs for homes and businesses across Colchester, Essex and Suffolk.",
    ticks: [
      "Wall and ceiling skimming",
      "Patch repairs and re-plastering",
      "Coving and finishing touches",
      "Free quotes"
    ],
    quoteHeading: "Request a plastering quote",
    heroImg: "/images/kml/skimmed-ceiling-drying-800x600.jpg",
    heroImgAlt: "Freshly skimmed ceiling and walls drying before decoration",
    intro1Heading: "What is plastering?",
    intro1Text: "Plastering prepares walls and ceilings for their final finish. A thin skim may be enough on a sound surface. Damaged or uneven areas might need repair, backing plaster or boarding first.",
    intro2Heading: "Inside and outside finishes",
    intro2Html: `We use different approaches for internal plastering and exterior walls. If you need work on the outside of the property, see our <a href="/rendering/">rendering options</a>.`,
    mediaA: "/images/kml/barn-conversion-800x600.jpg",
    mediaAAlt: "Skimmed walls and pitched ceilings inside a barn conversion",
    mediaB: "/images/kml/chimney-breast-plastering-800x600.jpg",
    mediaBAlt: "Skimmed chimney breast with surrounding wall surfaces",
    processHeading: "How a plastering job works",
    steps: [
      { title: "Assess and quote", text: "Discuss the areas and finish, then check the background." },
      { title: "Protect and prepare", text: "Agree what needs removing or repairing and protect the working area." },
      { title: "Apply the plaster", text: "Build up or skim the surfaces as agreed and finish the edges." },
      { title: "Tidy and explain aftercare", text: "Talk through drying and the next decorating step." }
    ],
    detailsHeading: "Interior plastering and finishing options",
    detailCards: [
      {
        title: "Walls, ceilings and patch repairs",
        text: "We can skim walls and ceilings, repair damaged patches and re-plaster areas during a renovation. Let us know what the surface is like now and how you want to finish it."
      },
      {
        title: "Float and set",
        text: "A base coat is built up on a suitable background before the final skim. It’s an option where a solid plaster finish is appropriate. We’ll explain what would work on your wall."
      },
      {
        id: "finishing-touches",
        title: "Coving and finishing touches",
        text: "We fit coving and cornice where the ceiling meets the wall. Tell us whether you’re fitting new details or hoping to match what is already in the room."
      },
      {
        id: "tanking",
        title: "Damp proofing and tanking enquiries",
        text: "If you’ve noticed damp, tell us where it shows up and whether the wall has been treated before. The next step depends on the likely source of moisture and the condition of the background."
      }
    ],
    projectHeading: "Recent plastering work",
    projectIds: ["barn-conversion", "chimney-breast-plastering"],
    whyImg: "/images/kml/arched-niche-plastering-800x600.jpg",
    whyImgAlt: "Arched recessed feature skimmed smoothly into an interior wall",
    whyBody: "We check whether a surface can take a skim or needs more preparation. We’ll explain the proposed finish and what it means for the next stage of your renovation.",
    faqHeading: "Plastering questions answered",
    localHeading: "Find a plasterer near Colchester",
    ctaHeading: "Get a free plastering quote",
    faqs: [
      { q: "What plastering work can you help with?", a: "We work on skimming, patch repairs, re-plastering, float and set, and coving. Get in touch if you’re unsure what the wall or ceiling needs." },
      { q: "When do I need plastering and when do I need render?", a: "Plastering usually refers to the finish on internal walls and ceilings. Render is often used outside and can also be used as an internal base coat in suitable situations." },
      { q: "What are the signs my walls need plastering?", a: "Loose finishes, damage left after alterations and visibly uneven areas are reasons to have the surface checked. We can advise whether a repair, skim or more preparation makes sense." },
      { q: "Will new plaster blend with the existing finish?", a: "We aim to make repairs sit neatly against the existing surface. The background, shape of the edge and finish already on the wall affect what can be achieved." },
      { q: "How do you choose the right plaster?", a: "We look at what the surface is made from, its condition and the finish needed. Older solid walls may call for a different approach from new plasterboard." },
      { q: "How long should I allow?", a: "It depends on the room size, prep and drying conditions. Tell us your proposed dates and whether other trades are booked so we can discuss sequencing." },
      { q: "Can I get a free quote?", a: "Yes. Tell us which surfaces need work and include the postcode. We’ll let you know if a visit is needed to give you a quote." },
      { q: "When can I paint newly plastered walls?", aHtml: `Allow the plaster to dry fully, then follow the instructions for the plaster and chosen paint. Read <a href="/when-can-you-paint-new-plaster/">when you can paint new plaster</a> for the signs to look for.` }
    ]
  },
  {
    slug: "dry-lining",
    route: "/dry-lining/",
    crumbName: "Dry Lining",
    serviceSchemaName: "Dry Lining",
    htmlTitle: "Dry Lining in Colchester | KML Plastering Solutions",
    metaDesc: "Dry lining for walls, ceilings and partitions across Colchester, Essex and Suffolk. Discuss plasterboard options and the finish you need.",
    h1: "Dry lining in Colchester",
    heroIntro: "Plasterboard for walls, ceilings and partitions, with a finish to suit the next stage of your project.",
    ticks: [
      "Walls and ceilings",
      "Plasterboard partitions",
      "Skimming where specified",
      "Free quotes"
    ],
    quoteHeading: "Request a dry lining quote",
    heroImg: "/images/kml/barn-conversion-800x600.jpg",
    heroImgAlt: "Boarded and skimmed upper floor inside a barn conversion",
    intro1Heading: "What is dry lining?",
    intro1Text: "Dry lining uses plasterboard to form a wall or ceiling surface. It can be used on a suitable existing background, as part of a new ceiling or to form an internal partition.",
    intro2Heading: "When dry lining makes sense",
    intro2Text: "Boarding can be useful when a renovation includes new partitions or ceilings, or when the existing background needs a different approach. We’ll check the fixing method and the finish the room needs.",
    mediaA: "/images/kml/barn-alcoves-skimmed-800x600.jpg",
    mediaAAlt: "Boarded and skimmed pitched ceiling and built-in cupboards",
    mediaB: "/images/kml/loft-room-plastering-800x600.jpg",
    mediaBAlt: "Boarded and skimmed pitched loft conversion ceiling and doorway",
    processHeading: "How a dry lining job works",
    steps: [
      { title: "Assess and quote", text: "Check the background and discuss board and finish options." },
      { title: "Prepare for boarding", text: "Agree the fixing points and the sequence with any other trades." },
      { title: "Fit the boards", text: "Cut and fit boards around openings and edges." },
      { title: "Finish and hand over", text: "Complete the agreed joint or skim finish and explain the next steps." }
    ],
    detailsHeading: "Plasterboard walls, ceilings and partitions",
    detailCards: [
      {
        title: "Dry lining for walls",
        text: "We board suitable wall backgrounds to create a surface ready for the agreed finish. We discuss boards and fixings before work starts."
      },
      {
        title: "Ceiling boarding and replacement",
        text: "We can board ceilings during a refurbishment and discuss replacement where the existing surface has been damaged or disturbed."
      },
      {
        title: "Plasterboard partitions",
        text: "We can discuss the board and finish needed for internal partitions. Let us know if moisture, acoustic or fire performance is part of the project brief."
      },
      {
        title: "Skimmed or jointed finishes",
        html: `Ask whether a full skim coat or taped and jointed finish suits your project. Read <a href="/dry-lining-vs-skimming/">dry lining vs skimming</a> to compare how both stages work.`
      }
    ],
    projectHeading: "Recent dry lining work",
    projectIds: ["barn-conversion"],
    whyImg: "/images/kml/barn-conversion-800x600.jpg",
    whyImgAlt: "Skimmed walls and pitched ceilings inside a barn conversion",
    whyBody: "We explain which boards are proposed, how they will be fixed and whether taping, jointing or a skim is part of the quote.",
    faqHeading: "Dry lining questions answered",
    localHeading: "Dry lining near Colchester",
    ctaHeading: "Get a free dry lining quote",
    faqs: [
      { q: "What is dry lining?", a: "It means fitting plasterboard to form a wall or ceiling surface. The method depends on the existing building and the intended finish." },
      { q: "What are the benefits?", a: "It gives you a new board surface and offers different board options for different rooms and specifications." },
      { q: "Can you board over an existing wall?", a: "Sometimes. We need to check what is there, how sound it is and whether there are issues such as moisture that need attention first." },
      { q: "How long does dry lining take?", a: "The scope, access, number of openings and finish all affect timing. We’ll go through these when we quote." },
      { q: "Will dry lining reduce the room size?", a: "It adds some thickness to the wall or ceiling. How much depends on the board and method, so check details around doors, fittings and tight spaces early." },
      { q: "Can you dry line walls and ceilings?", a: "Yes. We can discuss both and check which board and fixing method the project needs." },
      { q: "Is there much mess?", a: "Cutting and fixing boards can create dust and waste. We’ll explain what needs moving or protecting and what is included in the tidy-up." },
      { q: "Can I decorate straight over the boards?", a: "That depends on the finish specified. The boards may need taping and jointing or a skim and suitable preparation before decoration." },
      { q: "What boards do you use?", a: "Board choice depends on the room and the project requirements, such as moisture resistance, sound reduction or fire performance." },
      { q: "Can you skim the boards too?", a: "Yes. Ask us to include the required finish in the quote so you can plan the next stage." },
      { q: "How much does dry lining cost?", a: "Price depends on the area, boards, fixing method, access and finish. Tell us which walls or ceilings are involved and include dimensions if you have them." }
    ]
  },
  {
    slug: "rendering",
    route: "/rendering/",
    crumbName: "Rendering",
    serviceSchemaName: "Internal and External Rendering",
    htmlTitle: "Rendering in Colchester | KML Plastering Solutions",
    metaDesc: "Traditional sand-and-cement rendering and suitable silicone or acrylic finishes for properties in Colchester, Essex and Suffolk. Get a free quote.",
    h1: "Rendering in Colchester",
    heroIntro: "Traditional and modern render finishes for homes and businesses across Colchester, Essex and Suffolk.",
    ticks: [
      "Traditional sand-and-cement render",
      "Silicone and acrylic options",
      "Advice on suitable finishes",
      "Free quotes"
    ],
    quoteHeading: "Request a rendering quote",
    heroImg: "/images/kml/exterior-render-800x600.jpg",
    heroImgAlt: "Exterior house wall with a sand-and-cement render finish",
    intro1Heading: "What is rendering?",
    intro1Text: "Render is a finish applied to suitable walls. On the outside it changes the appearance of the property and can help manage normal weather exposure when the right system is specified for the background.",
    intro2Heading: "Traditional sand-and-cement render",
    intro2Text: "We offer traditional render and can discuss a mix that includes lime where appropriate. We’ll look at the wall, the surrounding details and the finish you want before quoting.",
    mediaA: "/images/kml/exterior-render-800x600.jpg",
    mediaAAlt: "Exterior house wall with a sand-and-cement render finish",
    mediaB: "/images/kml/rendered-outbuilding-window-800x600.jpg",
    mediaBAlt: "Rendered exterior wall around a window",
    processHeading: "How a rendering project works",
    steps: [
      { title: "Visit and quote", text: "Check the condition and access and discuss the finish." },
      { title: "Prepare the walls", text: "Agree how to handle loose material, cracks and edges." },
      { title: "Apply the specified system", text: "Build up base and finishing coats, with reinforcement where specified." },
      { title: "Tidy and hand over", text: "Explain practical aftercare and what to look out for." }
    ],
    detailsHeading: "Render systems and wall backgrounds",
    detailCards: [
      {
        id: "silicone-render",
        title: "Silicone and acrylic finishes",
        text: "We can discuss modern render options for suitable walls. Some systems offer a through-coloured textured finish. The available colours, texture and required preparation depend on the system."
      },
      {
        title: "Internal render and float and set",
        html: `A suitable base coat can be used on certain interior backgrounds before skimming. See <a href="/plastering/">plastering and skimming</a> for interior finish options.`
      },
      {
        title: "Existing finishes",
        html: `Painted walls, older pebbledash and boarded backgrounds need individual assessment. We check how sound the surface is, how edges are detailed and whether a system is suitable. If an older building calls for a traditional approach, see <a href="/lime-plastering/">lime plastering</a>.`
      },
      {
        title: "Comparing colours and preparation",
        html: `Read our guides on <a href="/pebbledash-render-solutions/">rendering over pebbledash</a> and <a href="/colours-for-rendering/">choosing exterior render colours</a> before requesting samples.`
      }
    ],
    projectHeading: "Recent rendering work",
    projectIds: ["exterior-render", "garden-wall-render"],
    whyImg: "/images/kml/garden-wall-render-800x600.jpg",
    whyImgAlt: "Rendered garden wall with beaded edges",
    whyBody: "We discuss preparation, material choice, access and finish before quoting. That gives you a clear basis for comparing systems and deciding how the exterior should look.",
    faqHeading: "Rendering questions answered",
    localHeading: "Rendering near Colchester",
    ctaHeading: "Get a free rendering quote",
    faqs: [
      { q: "Which types of render do you offer?", a: "We offer traditional sand-and-cement finishes, including mixes with lime where appropriate, and can discuss silicone and acrylic systems for suitable backgrounds." },
      { q: "What does a silicone finish look like?", a: "It typically has an even, textured appearance. Many systems offer colour in the top coat. The range of colours and textures depends on the product." },
      { q: "How is render applied?", a: "We prepare the wall and apply the coats, primers and reinforcement specified for the system. The sequence depends on the background and product." },
      { q: "Can an existing finish be rendered over?", a: "It can be possible on a suitably sound and compatible background. We check the condition and how well the existing layers are bonded before advising." },
      { q: "What affects how long it lasts?", a: "The finish depends on the wall underneath, detailing, exposure, installation and aftercare. We’ll explain what applies to the quoted system." },
      { q: "Can I paint over render?", a: "Check that the render and proposed coating are compatible. The right product and preparation depend on the render already on the wall." },
      { q: "How should a rendered wall be cleaned?", a: "Follow the system’s care instructions. If there’s damage or unusual staining, get advice before using harsh products or high-pressure cleaning." },
      { q: "What determines the cost?", a: "The wall area, condition, access, preparation and chosen system all affect the price. Tell us which elevations need work when you enquire." }
    ]
  },
  {
    slug: "lime",
    route: "/lime-plastering/",
    crumbName: "Lime Plastering",
    serviceSchemaName: "Traditional Lime Plastering",
    htmlTitle: "Lime Plastering in Colchester | KML Plastering Solutions",
    metaDesc: "Traditional lime plastering and repairs for older homes and period properties across Colchester, Essex and Suffolk. Ask KML about your project.",
    h1: "Traditional lime plastering in Colchester",
    heroIntro: "Lime plaster repairs and renewal for traditional buildings across Colchester, Essex and Suffolk.",
    ticks: [
      "Traditional wall and ceiling finishes",
      "Lime plaster repairs",
      "Period property projects",
      "Free quotes"
    ],
    quoteHeading: "Request a lime plastering quote",
    heroImg: "/images/kml/traditional-lime-restoration-800x600.jpg",
    heroImgAlt: "Exposed timbers during traditional lime plaster restoration",
    intro1Heading: "Lime plaster for older buildings",
    intro1Text: "The condition and construction of an older wall matter when choosing a repair. We look at the existing background and finishes before discussing a suitable lime plaster approach.",
    intro2Heading: "Repair or renewal",
    intro2Text: "We can talk through a local repair or more extensive work where larger areas are damaged. If you already have a specification or conservation advice, include it with your enquiry.",
    mediaA: "/images/kml/traditional-lime-restoration-800x600.jpg",
    mediaAAlt: "Exposed timbers during traditional lime plaster restoration",
    mediaB: "/images/kml/lime-on-laths-800x600.jpg",
    mediaBAlt: "Lime plaster base coat over timber laths",
    processHeading: "How a lime plastering project works",
    steps: [
      { title: "Assess the background", text: "Discuss the building, the existing finish and any paperwork." },
      { title: "Agree the scope", text: "Decide which areas need attention and what should be protected." },
      { title: "Carry out the agreed work", text: "Prepare the areas and apply compatible coats as specified." },
      { title: "Explain the next steps", text: "Discuss drying and suitable decoration for the job." }
    ],
    detailsHeading: "Working with traditional walls and ceilings",
    detailCards: [
      {
        title: "Lime on traditional backgrounds",
        text: "Traditional masonry and timber laths can call for different preparation and coat specifications. We’ll discuss the approach after looking at the wall or ceiling."
      },
      {
        title: "Period property finishes",
        text: "Tell us which original details you want to retain. Send photos of adjoining finishes and any profiles you need the work to meet."
      },
      {
        title: "Lime render enquiries",
        html: `If your project concerns an exterior, we can discuss the wall construction and the render options. See <a href="/rendering/">rendering</a> for the wider service.`
      },
      {
        title: "Planning repairs in an older home",
        html: `Read our guide to <a href="/lime-plaster-in-older-homes/">lime plaster in older homes</a> for what to share when enquiring.`
      }
    ],
    projectHeading: "Traditional lime work",
    projectIds: ["traditional-lime-restoration", "lime-on-laths"],
    whyImg: "/images/kml/period-house-lime-finish-800x600.jpg",
    whyImgAlt: "Completed lime finish on a period house exterior",
    whyBody: "We start with the construction of the wall, the existing finish and the repair needed. That helps us discuss what can stay and which materials should be considered for the new work.",
    faqHeading: "Lime plastering questions answered",
    localHeading: "Lime plastering near Colchester",
    ctaHeading: "Get a free lime plastering quote",
    faqs: [
      { q: "Is lime plaster right for my property?", a: "It depends on how the wall is built and what materials are already there. Send details and photos so we can discuss whether an assessment would help." },
      { q: "Can you repair just a patch of lime plaster?", a: "Local repairs may be possible where the surrounding material is sound. We’ll look at where the existing finish has failed and discuss a sensible repair boundary." },
      { q: "Can lime be used on laths?", a: "Lime plaster can be specified for suitable lath backgrounds. The laths and surrounding construction need to be inspected before deciding how to proceed." },
      { q: "Can you work to a project specification?", a: "Send through any existing specification and advice supplied for the property. We’ll discuss what the job involves and whether it fits the work we can take on." },
      { q: "When can I decorate?", a: "Timing depends on the materials, coat thickness and site conditions. Confirm the drying and decorating sequence for your finish before starting." },
      { q: "Is lime plaster a fix for damp?", a: "Damp can have several causes. Tell us what symptoms you’ve seen and what investigations or repairs have already been carried out so we can discuss the appropriate next step." }
    ]
  }
];

function writeRoute(route, html) {
  const outPath =
    route === "/"
      ? path.join(PUB, "index.html")
      : route.endsWith(".html")
        ? path.join(PUB, route.replace(/^\//, ""))
        : path.join(PUB, route.replace(/^\/|\/$/g, ""), "index.html");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
  return outPath;
}

const INDEXABLE_ROUTES = [
  "/",
  "/plastering-in-colchester/",
  "/plastering/",
  "/dry-lining/",
  "/rendering/",
  "/lime-plastering/",
  "/gallery/",
  "/contact-us/",
  "/blog/",
  ...GUIDES.map((g) => g.route)
];

// Write all 16 HTML pages + 404.html
writeRoute("/", buildHomePage());
writeRoute("/plastering-in-colchester/", buildServicesDirectoryPage());
for (const svc of SERVICES_CONFIG) {
  writeRoute(svc.route, buildServicePage(svc));
}
writeRoute("/gallery/", buildGalleryPage());
writeRoute("/contact-us/", buildContactPage());
writeRoute("/blog/", buildBlogIndexPage());
GUIDES.forEach((g, idx) => writeRoute(g.route, buildGuideArticlePage(g, idx)));
writeRoute("/privacy-policy/", buildPrivacyPage());
writeRoute("/404.html", build404Page());

// Write robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`;
fs.writeFileSync(path.join(PUB, "robots.txt"), robotsTxt, "utf8");

// Write sitemap.xml (only 200, indexable, canonical content routes — excludes redirects, hashes, and noindex /privacy-policy/)
const sitemapEntries = INDEXABLE_ROUTES.map(
  (r) => `  <url>
    <loc>${SITE.origin}${r}</loc>
    <lastmod>${SITE.publishedDate}</lastmod>
  </url>`
).join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(PUB, "sitemap.xml"), sitemapXml, "utf8");

console.log(`Generated ${INDEXABLE_ROUTES.length + 2} HTML files, robots.txt, and sitemap.xml (${INDEXABLE_ROUTES.length} indexable URLs) in ${PUB}`);

