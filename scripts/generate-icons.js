import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Hollow Knight Knight Mask & Nail Icon SVG
const regularSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#07090e" />
      <stop offset="50%" stop-color="#0b111a" />
      <stop offset="100%" stop-color="#040608" />
    </linearGradient>
    <linearGradient id="maskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="70%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <radialGradient id="soulGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35" />
      <stop offset="60%" stop-color="#0284c7" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#0369a1" stop-opacity="0" />
    </radialGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="512" height="512" rx="96" fill="url(#bgGrad)" />
  <rect width="504" height="504" x="4" y="4" rx="92" fill="none" stroke="#0ea5e9" stroke-opacity="0.25" stroke-width="2" />

  <!-- Soul Glow Center -->
  <circle cx="256" cy="240" r="180" fill="url(#soulGlow)" />

  <!-- Nail Behind Mask -->
  <g opacity="0.65" transform="rotate(45 256 256)">
    <!-- Nail Blade -->
    <path d="M256 90 L268 250 L256 380 L244 250 Z" fill="#94a3b8" />
    <path d="M256 90 L256 380" stroke="#f1f5f9" stroke-width="2" />
    <!-- Crossguard -->
    <rect x="238" y="380" width="36" height="8" rx="3" fill="#cbd5e1" />
    <!-- Grip & Pommel -->
    <rect x="252" y="388" width="8" height="42" fill="#64748b" />
    <circle cx="256" cy="436" r="8" fill="#cbd5e1" />
  </g>

  <!-- Knight Mask -->
  <g filter="url(#glow)">
    <!-- Horns & Mask Silhouette -->
    <!-- Left horn: curves up and outward -->
    <!-- Right horn: curves up and outward -->
    <path d="
      M 256 220
      C 220 220 185 240 180 290
      C 175 340 215 385 256 395
      C 297 385 337 340 332 290
      C 327 240 292 220 256 220 Z
    " fill="url(#maskGrad)" />

    <!-- Horns -->
    <path d="
      M 215 235
      C 200 200 170 145 140 120
      C 145 150 175 220 185 250
      Z
    " fill="url(#maskGrad)" />
    
    <path d="
      M 297 235
      C 312 200 342 145 372 120
      C 367 150 337 220 327 250
      Z
    " fill="url(#maskGrad)" />

    <!-- Mask Crown Bridge -->
    <path d="
      M 185 250
      C 210 230 256 230 256 230
      C 256 230 302 230 327 250
      C 300 220 212 220 185 250
      Z
    " fill="#f8fafc" />

    <!-- Eyes (Void Black with slight cyan rim) -->
    <!-- Left Eye -->
    <ellipse cx="225" cy="310" rx="19" ry="32" transform="rotate(12 225 310)" fill="#05070a" />
    <!-- Right Eye -->
    <ellipse cx="287" cy="310" rx="19" ry="32" transform="rotate(-12 287 310)" fill="#05070a" />

    <!-- Tiny Soul reflections in eyes -->
    <circle cx="223" cy="318" r="4" fill="#38bdf8" opacity="0.6" />
    <circle cx="289" cy="318" r="4" fill="#38bdf8" opacity="0.6" />
  </g>

  <!-- Geo / Soul Particle Accents -->
  <circle cx="120" cy="360" r="4" fill="#38bdf8" opacity="0.5" />
  <circle cx="390" cy="350" r="5" fill="#fbbf24" opacity="0.6" />
  <circle cx="370" cy="220" r="3" fill="#38bdf8" opacity="0.4" />
  <circle cx="140" cy="230" r="3" fill="#fbbf24" opacity="0.5" />
</svg>`;

// Maskable Icon SVG (with 15% safe padding around all edges, full bleed background)
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGradM" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#07090e" />
      <stop offset="50%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="maskGradM" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="70%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <radialGradient id="soulGlowM" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.4" />
      <stop offset="70%" stop-color="#0284c7" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#0369a1" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Full Bleed Background (no rounded corners for maskable) -->
  <rect width="512" height="512" fill="url(#bgGradM)" />

  <!-- Center contents scaled to ~74% to respect Android safe zone circle -->
  <g transform="translate(256 256) scale(0.74) translate(-256 -256)">
    <!-- Soul Glow Center -->
    <circle cx="256" cy="240" r="190" fill="url(#soulGlowM)" />

    <!-- Knight Mask -->
    <g>
      <path d="
        M 256 220
        C 220 220 185 240 180 290
        C 175 340 215 385 256 395
        C 297 385 337 340 332 290
        C 327 240 292 220 256 220 Z
      " fill="url(#maskGradM)" />

      <!-- Horns -->
      <path d="
        M 215 235
        C 200 200 170 145 140 120
        C 145 150 175 220 185 250
        Z
      " fill="url(#maskGradM)" />
      
      <path d="
        M 297 235
        C 312 200 342 145 372 120
        C 367 150 337 220 327 250
        Z
      " fill="url(#maskGradM)" />

      <path d="
        M 185 250
        C 210 230 256 230 256 230
        C 256 230 302 230 327 250
        C 300 220 212 220 185 250
        Z
      " fill="#ffffff" />

      <!-- Eyes -->
      <ellipse cx="225" cy="310" rx="19" ry="32" transform="rotate(12 225 310)" fill="#05070a" />
      <ellipse cx="287" cy="310" rx="19" ry="32" transform="rotate(-12 287 310)" fill="#05070a" />
      <circle cx="223" cy="318" r="4" fill="#38bdf8" opacity="0.6" />
      <circle cx="289" cy="318" r="4" fill="#38bdf8" opacity="0.6" />
    </g>

    <!-- Star accents -->
    <circle cx="130" cy="350" r="5" fill="#38bdf8" opacity="0.6" />
    <circle cx="380" cy="340" r="6" fill="#fbbf24" opacity="0.7" />
  </g>
</svg>`;

async function main() {
  // 1. Write icon.svg
  fs.writeFileSync(path.join(publicDir, 'icon.svg'), regularSvg);
  console.log('Saved public/icon.svg');

  // 2. Render pwa-192x192.png
  await sharp(Buffer.from(regularSvg))
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'pwa-192x192.png'));
  console.log('Saved public/pwa-192x192.png');

  // 3. Render pwa-512x512.png
  await sharp(Buffer.from(regularSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-512x512.png'));
  console.log('Saved public/pwa-512x512.png');

  // 4. Render pwa-maskable-512x512.png
  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-maskable-512x512.png'));
  console.log('Saved public/pwa-maskable-512x512.png');

  // 5. Render apple-touch-icon.png (180x180)
  await sharp(Buffer.from(regularSvg))
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Saved public/apple-touch-icon.png');

  // 6. Render favicon.png / favicon.ico
  await sharp(Buffer.from(regularSvg))
    .resize(64, 64)
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));
  console.log('Saved public/favicon.ico');
}

main().catch(console.error);
