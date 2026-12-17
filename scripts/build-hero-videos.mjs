import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/videos");
const TMP_DIR = path.resolve(".tmp-video-assets");
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

async function buildOverlayAssets() {
  // 1. Soft billowing mist cloud strip for parallax & Hero foreground bottle nestling
  const mistSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="2560" height="360" viewBox="0 0 2560 360">
      <defs>
        <radialGradient id="c1" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stop-color="#F7F2E5" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#EDE1C9" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#F7F2E5" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="c2" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
          <stop offset="60%" stop-color="#E8D6DF" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="240" rx="340" ry="130" fill="url(#c1)"/>
      <ellipse cx="640" cy="215" rx="360" ry="150" fill="url(#c2)"/>
      <ellipse cx="1060" cy="245" rx="400" ry="140" fill="url(#c1)"/>
      <ellipse cx="1520" cy="220" rx="380" ry="145" fill="url(#c2)"/>
      <ellipse cx="1960" cy="240" rx="390" ry="135" fill="url(#c1)"/>
      <ellipse cx="2350" cy="225" rx="340" ry="145" fill="url(#c2)"/>
    </svg>
  `;
  await sharp(Buffer.from(mistSvg)).png().toFile(path.join(TMP_DIR, "mist-strip.png"));

  // Save a compact bottle-base cloud veil for Hero React overlay as well
  const heroVeilSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="320" viewBox="0 0 900 320">
      <defs>
        <radialGradient id="v1" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#F7F2E5" stop-opacity="0.88"/>
          <stop offset="52%" stop-color="#EDE1C9" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#F7F2E5" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="v2" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.80"/>
          <stop offset="58%" stop-color="#E8D6DF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="240" cy="200" rx="220" ry="95" fill="url(#v1)"/>
      <ellipse cx="450" cy="185" rx="270" ry="115" fill="url(#v2)"/>
      <ellipse cx="660" cy="205" rx="220" ry="90" fill="url(#v1)"/>
    </svg>
  `;
  await sharp(Buffer.from(heroVeilSvg)).png().toFile(path.resolve("public/images/hero-cloud-veil.png"));

  // 2. Luminous floating bokeh dust particles (1280x1440 seamless vertical loop)
  const particles = [];
  for (let i = 0; i < 42; i++) {
    const cx = ((i * 197 + 73) % 1220) + 30;
    const cy = ((i * 251 + 41) % 680) + 20;
    const r = 1.6 + (i % 4) * 1.1;
    const op = (0.35 + (i % 5) * 0.12).toFixed(2);
    const fill = i % 2 === 0 ? "#EDE1C9" : "#F7F2E5";
    particles.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${op}"/>`);
    particles.push(`<circle cx="${cx}" cy="${cy + 720}" r="${r}" fill="${fill}" opacity="${op}"/>`);
  }
  const dustSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="1440" viewBox="0 0 1280 1440">${particles.join("")}</svg>`;
  await sharp(Buffer.from(dustSvg)).png().toFile(path.join(TMP_DIR, "dust-loop.png"));

  // 3. Three campaign slide UI/HUD plates for atelier-hero-film.mp4 (matching hero screenshot aesthetic)
  const slides = [
    {
      file: "plate-rose.png",
      flacon: "public/images/flacon-rose.png",
      word: "LUXEAURIC",
      title: "LUXEAURIC VELOURS DE ROSE",
      notes: ["Centifolia Rose", "Cashmere Musk", "White Peony", "White Orris"],
      ml: "50 ML",
      price: "Rs. 3,150",
      desc1: "Harvested at dawn in Grasse, luminous",
      desc2: "Centifolia rose petals melt into Florentine",
      desc3: "orris and creamy cashmere musk.",
    },
    {
      file: "plate-oud.png",
      flacon: "public/images/flacon-oud.png",
      word: "IMPERIAL",
      title: "LUXEAURIC OUD IMPERIAL",
      notes: ["Assam Agarwood", "Kashmiri Saffron", "Turkish Rose", "Ambergris"],
      ml: "50 ML",
      price: "Rs. 3,890",
      desc1: "Rare Assam agarwood aged ninety days",
      desc2: "with Kashmiri saffron and Turkish rose",
      desc3: "for monumental resinous depth.",
    },
    {
      file: "plate-champagne.png",
      flacon: "public/images/flacon-champagne.png",
      word: "MYSTIQUE",
      title: "LUXEAURIC AMBRE MYSTIQUE",
      notes: ["Golden Amber", "Cinnamon Bark", "Madagascar Vanilla", "Warm Tonka"],
      ml: "50 ML",
      price: "Rs. 3,690",
      desc1: "Molten golden amber spun through",
      desc2: "warm Ceylon spice and toasted tonka",
      desc3: "for glowing nocturnal elegance.",
    },
  ];

  for (const s of slides) {
    const flaconResized = await sharp(s.flacon)
      .resize({ height: 460, fit: "inside" })
      .png()
      .toBuffer();

    const plateSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
        <defs>
          <linearGradient id="plumBtn" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#210D1D"/>
            <stop offset="50%" stop-color="#481B35"/>
            <stop offset="100%" stop-color="#89546F"/>
          </linearGradient>
        </defs>
        <!-- Orbital Rings -->
        <circle cx="640" cy="360" r="325" fill="none" stroke="#F7F2E5" stroke-opacity="0.48" stroke-width="1.4"/>
        <circle cx="640" cy="360" r="275" fill="none" stroke="#F7F2E5" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="6 8"/>

        <!-- Top Eyebrows -->
        <text x="120" y="102" fill="#F7F2E5" font-family="Georgia, serif" font-size="14" font-weight="600" letter-spacing="5">FEEL THE</text>
        <text x="1160" y="102" text-anchor="end" fill="#F7F2E5" fill-opacity="0.88" font-family="Georgia, serif" font-size="12" font-weight="600" letter-spacing="4">GRASSE &amp; INDIA</text>

        <!-- Watermark Display Title -->
        <text x="640" y="218" text-anchor="middle" fill="#F7F2E5" fill-opacity="0.72" font-family="Georgia, serif" font-size="136" font-weight="600" letter-spacing="8">${s.word}</text>

        <!-- Left Frosted Notes Capsule -->
        <rect x="64" y="210" width="228" height="330" rx="28" fill="#F7F2E5" fill-opacity="0.34" stroke="#F7F2E5" stroke-opacity="0.72" stroke-width="1.4"/>
        ${s.notes
          .map(
            (n, i) => `
          <circle cx="88" cy="${252 + i * 26}" r="2.6" fill="#210D1D"/>
          <text x="100" y="${257 + i * 26}" fill="#210D1D" font-family="Georgia, serif" font-size="13.5" font-weight="600">${n}</text>`
          )
          .join("")}
        <line x1="178" y1="364" x2="178" y2="392" stroke="#210D1D" stroke-opacity="0.6" stroke-width="1.2"/>
        <path d="M174 388 L178 394 L182 388" fill="none" stroke="#210D1D" stroke-opacity="0.6" stroke-width="1.2"/>
        <text x="178" y="424" text-anchor="middle" fill="#210D1D" font-family="Georgia, serif" font-style="italic" font-size="22" font-weight="500">${s.ml}</text>
        <line x1="178" y1="438" x2="178" y2="466" stroke="#210D1D" stroke-opacity="0.6" stroke-width="1.2"/>
        <path d="M174 462 L178 468 L182 462" fill="none" stroke="#210D1D" stroke-opacity="0.6" stroke-width="1.2"/>
        <text x="178" y="506" text-anchor="middle" fill="#210D1D" font-family="Georgia, serif" font-style="italic" font-size="29" font-weight="700">${s.price}</text>

        <!-- Right Frosted Editorial Card -->
        <rect x="852" y="218" width="364" height="174" rx="24" fill="#F7F2E5" fill-opacity="0.58" stroke="#F7F2E5" stroke-opacity="0.82" stroke-width="1.4"/>
        <text x="878" y="256" fill="#210D1D" font-family="Georgia, serif" font-style="italic" font-size="16" font-weight="700" letter-spacing="1.5">${s.title}</text>
        <text x="878" y="290" fill="#210D1D" fill-opacity="0.85" font-family="Georgia, serif" font-size="13.5">${s.desc1}</text>
        <text x="878" y="312" fill="#210D1D" fill-opacity="0.85" font-family="Georgia, serif" font-size="13.5">${s.desc2}</text>
        <text x="878" y="334" fill="#210D1D" fill-opacity="0.85" font-family="Georgia, serif" font-size="13.5">${s.desc3}</text>

        <!-- Discover Pill CTA -->
        <rect x="852" y="410" width="364" height="50" rx="25" fill="url(#plumBtn)"/>
        <text x="884" y="440" fill="#F7F2E5" font-family="Georgia, serif" font-size="12" font-weight="700" letter-spacing="2.6">DISCOVER FRAGRANCE</text>
        <line x1="1124" y1="435" x2="1186" y2="435" stroke="#F7F2E5" stroke-width="1.4"/>
        <path d="M1180 430 L1187 435 L1180 440" fill="none" stroke="#F7F2E5" stroke-width="1.4"/>
      </svg>
    `;

    // Compose centered bottle + mist veil onto transparent HUD plate
    await sharp(Buffer.from(plateSvg))
      .composite([
        { input: flaconResized, top: 145, left: 498 },
        {
          input: await sharp("public/images/hero-cloud-veil.png").resize(620, 220).toBuffer(),
          top: 470,
          left: 330,
        },
      ])
      .png()
      .toFile(path.join(TMP_DIR, s.file));
  }
}

function buildVideos() {
  const backdrop = path.resolve("public/images/hero-ether-backdrop.jpg");
  const mist = path.join(TMP_DIR, "mist-strip.png");
  const dust = path.join(TMP_DIR, "dust-loop.png");

  // 1) Seamless 8s 30fps live Hero Ambient Clouds + Drifting Mist + Floating Stardust
  const ambientOut = path.join(OUT_DIR, "hero-ether-ambient.mp4");
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-loop", "1", "-t", "8", "-r", "30", "-i", backdrop,
      "-loop", "1", "-t", "8", "-r", "30", "-i", mist,
      "-loop", "1", "-t", "8", "-r", "30", "-i", dust,
      "-filter_complex",
      [
        "[0:v]scale=1500:844,crop=1280:720:'110+65*sin(2*PI*t/8)':'62+22*cos(2*PI*t/8)',eq=brightness=0.02:saturation=1.06[bg]",
        "[bg][1:v]overlay=x='-mod(t*160,1280)':y='430+14*sin(2*PI*t/8)'[m1]",
        "[m1][2:v]overlay=x='0':y='-mod(t*90,720)'[out]",
      ].join(";"),
      "-map", "[out]",
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-r", "30",
      "-t", "8",
      "-movflags", "+faststart",
      "-crf", "21",
      ambientOut,
    ],
    { stdio: "inherit" }
  );

  // 2) Full 12s Hero Campaign Film (shows all 3 LUXEAURIC signature compositions from the screenshot aesthetic)
  const plate1 = path.join(TMP_DIR, "plate-rose.png");
  const plate2 = path.join(TMP_DIR, "plate-oud.png");
  const plate3 = path.join(TMP_DIR, "plate-champagne.png");
  const filmOut = path.join(OUT_DIR, "atelier-hero-film.mp4");

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-loop", "1", "-t", "12", "-r", "30", "-i", backdrop,
      "-loop", "1", "-t", "12", "-r", "30", "-i", mist,
      "-loop", "1", "-t", "12", "-r", "30", "-i", dust,
      "-loop", "1", "-t", "4", "-r", "30", "-i", plate1,
      "-loop", "1", "-t", "4", "-r", "30", "-i", plate2,
      "-loop", "1", "-t", "4", "-r", "30", "-i", plate3,
      "-filter_complex",
      [
        "[0:v]scale=1500:844,crop=1280:720:'110+65*sin(2*PI*t/12)':'62+22*cos(2*PI*t/12)'[bg]",
        "[bg][1:v]overlay=x='-mod(t*140,1280)':y='435+12*sin(2*PI*t/6)'[m1]",
        "[m1][2:v]overlay=x='0':y='-mod(t*85,720)'[canvas]",
        "[3:v]fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=3.55:d=0.45:alpha=1[p1]",
        "[4:v]fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=3.55:d=0.45:alpha=1,setpts=PTS+4/TB[p2]",
        "[5:v]fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=3.55:d=0.45:alpha=1,setpts=PTS+8/TB[p3]",
        "[canvas][p1]overlay=x='0':y='6*sin(2*PI*t/4)':enable='between(t,0,4)'[s1]",
        "[s1][p2]overlay=x='0':y='6*sin(2*PI*t/4)':enable='between(t,4,8)'[s2]",
        "[s2][p3]overlay=x='0':y='6*sin(2*PI*t/4)':enable='between(t,8,12)'[out]",
      ].join(";"),
      "-map", "[out]",
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-r", "30",
      "-t", "12",
      "-movflags", "+faststart",
      "-crf", "20",
      filmOut,
    ],
    { stdio: "inherit" }
  );
}

(async () => {
  await buildOverlayAssets();
  buildVideos();
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
  console.log("Generated videos + hero cloud veil cleanly.");
})();
