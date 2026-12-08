import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP023 — "Kenapa Kita Suka Banget Masukin Barang ke Keranjang Belanjaan Berjam-jam... Tapi Nggak Pernah Di-Checkout?"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3550 frames (~118.33s @ 30 FPS)
 *
 * Visual Storyline (Continuous Human-Centric World):
 * - Act 1 (Hook): Bedroom midnight, full anatomical silhouette in bed holding phone, cart UI showing 28 items & Rp 4.850.000, finger taps close (X)
 * - Act 2 (Satisfaction): Floating item constellation (jacket, sneakers, camera, books) rising into glowing sky cart
 * - Act 3 (Science / Ancient Foraging): Neuroscience badge, digital hunting instinct inherited from ancient ancestors
 * - Act 4 (Anticipation Dopamine): Dopamine peak curve comparison: Peak on "Add to Cart" vs Drop on "Checkout Payment"
 * - Act 5 (Museum of Self): Floating gallery pedestals displaying items as aspirational versions of oneself
 * - Act 6 (Digital Therapy & Rest): Phone screen turns off, phone placed on bedside table, peaceful sleeping under warm blanket, crescent moon
 * - Act 7 (Official Outro): AOERVERSE Minimal Lockup
 */

export const AOERVERSE_023_CONFIG = {
  id: "AOERVERSE-023",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3550,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 490 }, // 20 - 510 (Hook)
    vo02: { from: 545, duration: 398 }, // 545 - 943 (Satisfaction)
    vo03: { from: 978, duration: 336 }, // 978 - 1314 (Science: Ancient Foraging)
    vo04: { from: 1349, duration: 624 }, // 1349 - 1973 (Dopamine of Anticipation)
    vo05: { from: 2008, duration: 515 }, // 2008 - 2523 (Museum of Self)
    vo06: { from: 2558, duration: 381 }, // 2558 - 2939 (Reframe & Digital Therapy)
    vo07: { from: 2974, duration: 360 }, // 2974 - 3334 (Closing: Sleep in peace)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 510)
  {
    start: 20,
    end: 260,
    parts: [
      { text: "Pernah nggak, tengah malam kamu membuka aplikasi belanja, memilih baju, sepatu, atau " },
      { text: "barang impian berjam-jam", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 265,
    end: 510,
    parts: [
      { text: "...memasukkannya ke keranjang sampai puluhan item, tapi pas lihat total harganya, " },
      { text: "langsung ditutup begitu saja", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Satisfaction (545 - 943)
  {
    start: 545,
    end: 740,
    parts: [
      { text: "Anehnya, kita tidak merasa kecewa. Justru ada " },
      { text: "perasaan puas dan lega yang aneh", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 745,
    end: 943,
    parts: [
      { text: "...seolah-olah barang-barang itu " },
      { text: "sudah menjadi milik kita", accent: true },
      { text: ", meski saldo rekening tidak berkurang sepeser pun." },
    ],
  },

  // Act 3: Science / Foraging (978 - 1314)
  {
    start: 978,
    end: 1140,
    parts: [
      { text: "Refleks kita mungkin " },
      { text: "merasa bersalah", accent: true },
      { text: ": 'Buang-buang waktu banget ya, cuma berkhayal'." },
    ],
  },
  {
    start: 1145,
    end: 1314,
    parts: [
      { text: "Padahal secara neurosains, otakmu baru saja menyelesaikan " },
      { text: "perburuan digital yang nyata", accent: true },
      { text: "." },
    ],
  },

  // Act 4: Anticipation (1349 - 1973)
  {
    start: 1349,
    end: 1630,
    parts: [
      { text: "Banyak orang mengira kepuasan belanja ada saat barang tiba di rumah. Padahal otak kita terprogram sejak zaman purba untuk " },
      { text: "menikmati proses berburu", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1635,
    end: 1973,
    parts: [
      { text: "Dopamin puncak meletup bukan saat kamu membayar, melainkan tepat saat jarimu menekan tombol: " },
      { text: "Masukkan ke Keranjang", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Museum of Self (2008 - 2523)
  {
    start: 2008,
    end: 2260,
    parts: [
      { text: "Keranjang belanjamu bukanlah daftar utang yang tertunda. Ia adalah " },
      { text: "museum batin", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2265,
    end: 2523,
    parts: [
      { text: "...galeri kecil tempat kamu menaruh " },
      { text: "versi dirimu yang ingin dicapai", accent: true },
      { text: ", atau sekadar mimpi yang ingin kamu wujudkan." },
    ],
  },

  // Act 6: Reframe (2558 - 2939)
  {
    start: 2558,
    end: 2740,
    parts: [
      { text: "Jadi kalau malam ini keranjang belanjamu penuh dengan barang yang tak pernah kamu beli, " },
      { text: "jangan merasa bersalah", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2745,
    end: 2939,
    parts: [
      { text: "Itu adalah terapi termurah untuk menghibur dirimu yang lelah setelah seharian bekerja keras, " },
      { text: "tanpa harus menyakiti dompetmu", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Closing (2974 - 3334)
  {
    start: 2974,
    end: 3150,
    parts: [
      { text: "Tutup aplikasimu, simpan ponselmu di samping. Apa yang paling berharga malam ini " },
      { text: "bukan barang di keranjang itu", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 3155,
    end: 3334,
    parts: [
      { text: "...melainkan istirahatmu yang tenang. " },
      { text: "Selamat tidur", accent: true },
      { text: "." },
    ],
  },
];

/**
 * Reusable, anatomically complete bedroom character propped up on bed,
 * holding phone with full torso, head, neck, shoulders, and arms.
 */
const CompleteBedtimeCharacter: React.FC<{
  frame: number;
  phoneGlowGradientId?: string;
  showPhoneScreenGlow?: boolean;
}> = ({ frame, phoneGlowGradientId = "screenGlow023", showPhoneScreenGlow = true }) => {
  return (
    <g>
      {/* 1. Bed Frame & Headboard */}
      <rect x="280" y="750" width="22" height="290" rx="4" fill="#1C242D" />
      <rect x="280" y="960" width="600" height="80" rx="6" fill="#14181E" />

      {/* 2. Soft Pillows propped against headboard */}
      <rect
        x="300"
        y="830"
        width="45"
        height="120"
        rx="18"
        fill="#222B36"
        transform="rotate(12 320 890)"
      />
      <ellipse cx="370" cy="910" rx="50" ry="22" fill="#2E4054" />

      {/* 3. Character Body — Fully Connected Anatomy */}
      <path
        d="M 330 960 C 330 900 340 850 375 835 C 395 825 435 840 435 875 C 435 910 425 935 410 960 Z"
        fill="#14181E"
      />
      <path
        d="M 370 835 L 390 835 L 390 815 L 370 815 Z"
        fill="#14181E"
      />
      <circle cx="380" cy="795" r="30" fill="#14181E" />

      {/* Primary Arm (Shoulder -> Elbow -> Forearm -> Hand) */}
      <path
        d="M 405 850 L 445 920"
        stroke="#14181E"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M 445 920 L 515 890"
        stroke="#14181E"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Secondary Arm (Supporting hand) */}
      <path
        d="M 380 870 L 420 930 L 495 905"
        stroke="#14181E"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.8"
      />
      <ellipse cx="518" cy="888" rx="8" ry="12" fill="#14181E" />

      {/* 4. Lower Body & Legs under Blanket */}
      <path
        d="M 410 960 C 470 935 550 935 640 960 C 700 965 760 970 820 980 L 820 1040 L 330 1040 Z"
        fill="#354B5E"
      />
      <path
        d="M 390 950 Q 520 915 720 945"
        fill="none"
        stroke="rgba(247, 242, 232, 0.4)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* 5. Smartphone Held in Hands */}
      <rect
        x="510"
        y="840"
        width="26"
        height="52"
        rx="4"
        transform="rotate(-12 523 866)"
        fill="#F7F2E8"
        stroke="#F5BE7C"
        strokeWidth="2"
      />

      {/* Screen Light Projection onto Character's Face */}
      {showPhoneScreenGlow && (
        <polygon
          points="510,845 528,890 405,820 380,785"
          fill={`url(#${phoneGlowGradientId})`}
        />
      )}

      {/* Thumb scrolling movement on the screen */}
      {(() => {
        const thumbY = 868 + Math.sin(frame * 0.18) * 6;
        return (
          <ellipse
            cx="520"
            cy={thumbY}
            rx="4.5"
            ry="7.5"
            fill="#14181E"
          />
        );
      })()}
    </g>
  );
};

export const AOERVERSE023: React.FC<{
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  // Atmosphere transition: midnight blue to serene pre-dawn
  const nightAmount = interpolate(
    frame,
    [0, 600, 2000, 3400],
    [0.72, 0.85, 0.92, 0.98],
    clamp
  );

  // Act Opacities
  const act1Opacity = interpolate(frame, [0, 20, 500, 545], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [525, 560, 940, 975], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [955, 990, 1310, 1345], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1325, 1360, 1970, 2005], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [1985, 2020, 2520, 2555], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [2535, 2570, 3330, 3365], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [3360, 3390, 3510, 3550], [0, 1, 1, 0], clamp);

  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0E14", overflow: "hidden" }}>
      {/* 1. Master Canvas: Dusty Blue 2D Horizon (Airy sky Y < 1040, Slate-blue ground Y > 1040) */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={1040} />

      {/* 2. Visual Story World (Continuous 2D Canvas) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* =================================================================== */}
        {/* ACT 1: HOOK — The Midnight Cart Collector (0 - 545)                 */}
        {/* =================================================================== */}
        {act1Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act1Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="screenGlow023" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
                  <stop offset="60%" stopColor="rgba(245, 190, 124, 0.12)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* Bedside table & digital clock 01:28 */}
              <rect x="160" y="860" width="90" height="180" rx="4" fill="#14181E" />
              <ellipse cx="205" cy="860" rx="45" ry="10" fill="#1C242D" />
              <rect x="175" y="825" width="60" height="32" rx="4" fill="#0D1117" stroke="#222B36" strokeWidth="2" />
              <text x="205" y="848" fill="#E07A5F" fontFamily="Courier, monospace" fontSize="18" fontWeight="bold" textAnchor="middle" letterSpacing="0.08em">
                01:28
              </text>

              {/* Full Anatomical Character in Bed */}
              <CompleteBedtimeCharacter frame={frame} />
            </svg>

            {/* Floating E-Commerce Cart Mini Card (X: 520, Y: 380) */}
            <div
              style={{
                position: "absolute",
                top: 380,
                left: 510,
                width: 480,
                backgroundColor: "rgba(20, 24, 30, 0.88)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(245, 190, 124, 0.35)",
                borderRadius: 20,
                padding: "24px 28px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {/* Shopping Cart Icon */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M1 1H5L7.68 14.39C7.77 14.85 8.02 15.26 8.38 15.55C8.74 15.84 9.19 16 9.65 16H19C19.46 16 19.91 15.84 20.27 15.55C20.63 15.26 20.88 14.85 20.97 14.39L23 5H6" stroke="#F5BE7C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9" cy="20" r="1" fill="#F5BE7C" />
                    <circle cx="19" cy="20" r="1" fill="#F5BE7C" />
                  </svg>
                  <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 18, fontWeight: 700, color: SURREAL_PALETTE.ivory }}>
                    Keranjang Belanja
                  </span>
                </div>
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#F5BE7C", fontWeight: 700, backgroundColor: "rgba(245, 190, 124, 0.15)", padding: "4px 10px", borderRadius: 8 }}>
                  28 Barang
                </span>
              </div>

              {/* Sample Wishlist Items preview */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { name: "Minimalist Linen Oversized Jacket", price: "Rp 890.000" },
                  { name: "Retro Running Sneaker '88", price: "Rp 1.450.000" },
                  { name: "Artisanal Pour-Over Coffee Set", price: "Rp 620.000" },
                ].map((item, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontFamily: SURREAL_FONTS.sans, color: "rgba(247, 242, 232, 0.75)", borderBottom: "1px solid rgba(247, 242, 232, 0.08)", paddingBottom: 6 }}>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 280 }}>
                      {item.name}
                    </span>
                    <span style={{ fontWeight: 600, color: SURREAL_PALETTE.ivory }}>{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Total & Checkout */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <div>
                  <div style={{ fontSize: 12, fontFamily: SURREAL_FONTS.sans, color: "rgba(247, 242, 232, 0.5)" }}>Total Pembayaran</div>
                  <div style={{ fontSize: 22, fontFamily: SURREAL_FONTS.sans, fontWeight: 800, color: "#F5BE7C" }}>Rp 4.850.000</div>
                </div>

                {/* Animated Close / Cancel Tap */}
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: "rgba(224, 122, 95, 0.2)", border: "1px solid #E07A5F", color: "#F8C98E", fontSize: 14, fontWeight: 700, fontFamily: SURREAL_FONTS.sans }}>
                    Tutup (X)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 2: SATISFACTION — Floating Item Constellation (525 - 975)       */}
        {/* =================================================================== */}
        {act2Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act2Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="screenGlowAct2_023" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
                  <stop offset="60%" stopColor="rgba(245, 190, 124, 0.12)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* Character propped on bed */}
              <CompleteBedtimeCharacter frame={frame} phoneGlowGradientId="screenGlowAct2_023" />

              {/* Luminous Sky Shopping Cart Wireframe Constellation (X: 540, Y: 440) */}
              <g transform="translate(540, 420)">
                <circle r="160" fill="none" stroke="rgba(245, 190, 124, 0.25)" strokeWidth="2" strokeDasharray="6 8" />
                <path d="M -70 -40 L -40 -40 L -20 40 L 50 40 L 70 -20 L -30 -20" fill="none" stroke="#F5BE7C" strokeWidth="3" />
                <circle cx="-10" cy="60" r="10" fill="#F5BE7C" />
                <circle cx="40" cy="60" r="10" fill="#F5BE7C" />
                <text x="0" y="-80" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="16" fontWeight="700" textAnchor="middle" letterSpacing="0.1em">
                  KEPUASAN TANPA PEMBAYARAN
                </text>
              </g>

              {/* Minimal Vector Items Orbiting the Cart Constellation */}
              {[
                { name: "Jacket", angle: 0, icon: "🧥" },
                { name: "Sneaker", angle: 72, icon: "👟" },
                { name: "Coffee", angle: 144, icon: "☕" },
                { name: "Camera", angle: 216, icon: "📷" },
                { name: "Book", angle: 288, icon: "📖" },
              ].map((item, iIdx) => {
                const curAngle = ((frame * 0.4 + item.angle) * Math.PI) / 180;
                const ix = 540 + Math.cos(curAngle) * 160;
                const iy = 420 + Math.sin(curAngle) * 160;
                return (
                  <g key={iIdx} transform={`translate(${ix}, ${iy})`}>
                    <circle r="26" fill="rgba(20, 24, 30, 0.85)" stroke="#F5BE7C" strokeWidth="1.5" />
                    <text x="0" y="8" fontSize="20" textAnchor="middle">
                      {item.icon}
                    </text>
                  </g>
                );
              })}

              <text x="540" y="670" fill="rgba(247, 242, 232, 0.75)" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" fontSize="22" textAnchor="middle">
                "Seolah-olah sudah menjadi milik kita, tanpa saldo berkurang sepeser pun."
              </text>
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 3: SCIENCE — Ancient Foraging Instinct (955 - 1345)              */}
        {/* =================================================================== */}
        {act3Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act3Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {/* Badge: Neuroscience & Foraging */}
              <g transform="translate(540, 360)">
                <rect x="-210" y="-24" width="420" height="48" rx="24" fill="rgba(20, 24, 30, 0.85)" stroke="#F5BE7C" strokeWidth="2" />
                <text x="0" y="7" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="16" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">
                  NEUROSAINS • INSTING PERBURUAN
                </text>
              </g>

              <text x="540" y="450" fill="rgba(247, 242, 232, 0.8)" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" fontSize="22" textAnchor="middle">
                "Otak manusia terprogram sejak zaman purba untuk berburu dan mengumpulkan."
              </text>

              {/* Comparison Visual: Ancient vs Modern Hunter */}
              {/* Left Column: Ancient Forest Foraging */}
              <g transform="translate(320, 620)">
                <rect x="-140" y="-60" width="280" height="120" rx="16" fill="rgba(34, 43, 54, 0.6)" stroke="rgba(245, 190, 124, 0.3)" strokeWidth="1.5" />
                <text x="0" y="-20" fill="rgba(247, 242, 232, 0.6)" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">
                  ZAMAN PURBA
                </text>
                <text x="0" y="10" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="16" fontWeight="600" textAnchor="middle">
                  Mencari Buah & Makanan
                </text>
                <text x="0" y="35" fill="rgba(247, 242, 232, 0.5)" fontFamily={SURREAL_FONTS.sans} fontSize="13" textAnchor="middle">
                  Menyusuri semak belukar
                </text>
              </g>

              {/* Right Column: Modern Digital Carting */}
              <g transform="translate(760, 620)">
                <rect x="-150" y="-60" width="300" height="120" rx="16" fill="rgba(20, 24, 30, 0.9)" stroke="#E07A5F" strokeWidth="2" />
                <text x="0" y="-20" fill="#E07A5F" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">
                  ERA DIGITAL
                </text>
                <text x="0" y="10" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="16" fontWeight="600" textAnchor="middle">
                  Scroll Katalog & Keranjang
                </text>
                <text x="0" y="35" fill="rgba(247, 242, 232, 0.75)" fontFamily={SURREAL_FONTS.sans} fontSize="13" textAnchor="middle">
                  Mengumpulkan barang impian
                </text>
              </g>

              {/* Complete Bedtime Character */}
              <CompleteBedtimeCharacter frame={frame} />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 4: ANTICIPATION — The Dopamine of The Hunt (1325 - 2005)         */}
        {/* =================================================================== */}
        {act4Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act4Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {/* Title & Insight */}
              <g transform="translate(540, 380)">
                <text x="0" y="0" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="18" fontWeight="700" textAnchor="middle" letterSpacing="0.1em">
                  THE MOLECULE OF ANTICIPATION
                </text>
                <text x="0" y="32" fill="rgba(247, 242, 232, 0.8)" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" fontSize="22" textAnchor="middle">
                  "Dopamin meletup saat memilih, bukan saat membayar."
                </text>
              </g>

              {/* Big Dopamine Curve Diagram (Y: 580 - 750) */}
              <path
                d="M 120 720 Q 340 700 500 520 Q 640 480 720 540 Q 860 680 960 740"
                fill="none"
                stroke="#F5BE7C"
                strokeWidth="4"
              />

              {/* Peak Dopamine Marker (Add to Cart) */}
              <g transform="translate(520, 500)">
                <circle r="22" fill="rgba(245, 190, 124, 0.25)" />
                <circle r="10" fill="#F5BE7C" />
                <rect x="-110" y="-55" width="220" height="34" rx="17" fill="rgba(20, 24, 30, 0.9)" stroke="#F5BE7C" strokeWidth="1.5" />
                <text x="0" y="-33" fill="#F5BE7C" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" textAnchor="middle">
                  ★ PUNCAK DOPAMIN (ADD TO CART)
                </text>
              </g>

              {/* Post-Checkout Remorse Drop */}
              <g transform="translate(880, 700)">
                <circle r="8" fill="#E07A5F" />
                <rect x="-95" y="20" width="190" height="30" rx="15" fill="rgba(20, 24, 30, 0.85)" stroke="#E07A5F" strokeWidth="1" />
                <text x="0" y="40" fill="#E07A5F" fontFamily={SURREAL_FONTS.sans} fontSize="12" fontWeight="600" textAnchor="middle">
                  Bayar (Kortisol / Penyesalan)
                </text>
              </g>

              {/* Complete Bedtime Character */}
              <CompleteBedtimeCharacter frame={frame} />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 5: MUSEUM OF SELF — Galeri Versi Diri Impian (1985 - 2555)       */}
        {/* =================================================================== */}
        {act5Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act5Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {/* Header */}
              <g transform="translate(540, 380)">
                <text x="0" y="0" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="18" fontWeight="700" textAnchor="middle" letterSpacing="0.1em">
                  MUSEUM BATIN • VERSI DIRI
                </text>
                <text x="0" y="32" fill="rgba(247, 242, 232, 0.8)" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" fontSize="22" textAnchor="middle">
                  "Galeri kecil tempat kamu menaruh mimpi dan versi dirimu yang baru."
                </text>
              </g>

              {/* Three Illuminated Gallery Pedestals */}
              {/* Pedestal 1: Fitness / Energy */}
              <g transform="translate(240, 640)">
                <rect x="-80" y="-60" width="160" height="110" rx="14" fill="rgba(20, 24, 30, 0.85)" stroke="rgba(245, 190, 124, 0.4)" strokeWidth="1.5" />
                <text x="0" y="-15" fontSize="26" textAnchor="middle">👟</text>
                <text x="0" y="18" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="600" textAnchor="middle">
                  Sepatu Lari
                </text>
                <text x="0" y="36" fill="rgba(247, 242, 232, 0.5)" fontFamily={SURREAL_FONTS.sans} fontSize="12" textAnchor="middle">
                  Diri yang Lebih Bugar
                </text>
              </g>

              {/* Pedestal 2: Creativity */}
              <g transform="translate(540, 600)">
                <rect x="-85" y="-60" width="170" height="110" rx="14" fill="rgba(20, 24, 30, 0.9)" stroke="#F5BE7C" strokeWidth="2" />
                <text x="0" y="-15" fontSize="26" textAnchor="middle">📷</text>
                <text x="0" y="18" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" textAnchor="middle">
                  Kamera / Jurnal
                </text>
                <text x="0" y="36" fill="rgba(247, 242, 232, 0.7)" fontFamily={SURREAL_FONTS.sans} fontSize="12" textAnchor="middle">
                  Diri yang Lebih Kreatif
                </text>
              </g>

              {/* Pedestal 3: Self-Comfort */}
              <g transform="translate(840, 640)">
                <rect x="-80" y="-60" width="160" height="110" rx="14" fill="rgba(20, 24, 30, 0.85)" stroke="rgba(245, 190, 124, 0.4)" strokeWidth="1.5" />
                <text x="0" y="-15" fontSize="26" textAnchor="middle">🧥</text>
                <text x="0" y="18" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="600" textAnchor="middle">
                  Jaket Hangat
                </text>
                <text x="0" y="36" fill="rgba(247, 242, 232, 0.5)" fontFamily={SURREAL_FONTS.sans} fontSize="12" textAnchor="middle">
                  Kenyamanan yang Layak
                </text>
              </g>

              {/* Warm light filaments connecting pedestals to character's chest */}
              <path d="M 540 680 L 405 850" stroke="rgba(245, 190, 124, 0.35)" strokeWidth="2" strokeDasharray="4 4" />

              {/* Complete Bedtime Character */}
              <CompleteBedtimeCharacter frame={frame} />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 6: REFRAME & REST — Screen Off & Sleeping in Peace (2535-3365)  */}
        {/* =================================================================== */}
        {act6Opacity > 0.001 && (
          <div style={{ position: "absolute", inset: 0, opacity: act6Opacity }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="lampCone023" cx="50%" cy="0%" r="90%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
                  <stop offset="70%" stopColor="rgba(245, 190, 124, 0.08)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* Crescent Moon & Stars in Window */}
              <g transform="translate(860, 320)">
                <path d="M 40 -40 A 55 55 0 1 0 40 40 A 42 42 0 1 1 40 -40 Z" fill="#F7F2E8" opacity="0.9" />
                {[
                  { x: -90, y: -40, s: 0.8 },
                  { x: 60, y: 80, s: 0.6 },
                  { x: -140, y: 70, s: 0.7 },
                ].map((star, sIdx) => {
                  const starTwinkle = 0.5 + 0.5 * Math.sin(frame * 0.08 + sIdx * 2);
                  return (
                    <g key={sIdx} transform={`translate(${star.x}, ${star.y}) scale(${star.s * starTwinkle})`}>
                      <path d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#F5BE7C" />
                    </g>
                  );
                })}
              </g>

              {/* Bedside Table & Warm Lamp on Left */}
              <rect x="160" y="860" width="90" height="180" rx="4" fill="#14181E" />
              <ellipse cx="205" cy="860" rx="45" ry="10" fill="#1C242D" />
              <line x1="205" y1="860" x2="205" y2="795" stroke="#F5BE7C" strokeWidth="3" />
              <polygon points="185,795 225,795 235,760 175,760" fill="#D97F3E" />
              <polygon points="175,795 235,795 440,1040 120,1040" fill="url(#lampCone023)" />

              {/* Smartphone placed flat on bedside table (Screen OFF) */}
              <rect x="180" y="852" width="48" height="8" rx="2" fill="#222B36" stroke="rgba(247, 242, 232, 0.2)" strokeWidth="1.5" />

              {/* The Cozy Bed Frame */}
              <rect x="280" y="750" width="22" height="290" rx="4" fill="#1C242D" />
              <rect x="280" y="960" width="600" height="80" rx="6" fill="#14181E" />

              {/* Pillow */}
              <ellipse cx="370" cy="920" rx="55" ry="24" fill="#2E4054" />

              {/* Sleeping Character lying peacefully with eyes closed */}
              <circle cx="375" cy="895" r="28" fill="#14181E" />

              {/* Shoulder & Arm resting on mattress */}
              <path d="M 370 918 C 370 940 400 950 440 950 L 440 980 L 340 980 Z" fill="#14181E" />
              <path d="M 400 935 Q 430 945 470 945" stroke="#14181E" strokeWidth="12" strokeLinecap="round" />

              {/* Warm Blanket pulled up over shoulders, with gentle breathing cycle */}
              {(() => {
                const breathOffset = Math.sin(frame * 0.07) * 4.5;
                return (
                  <path
                    d={`M 385 ${935 + breathOffset} Q 560 ${895 + breathOffset} 820 955 L 820 1040 L 320 1040 Z`}
                    fill="#354B5E"
                  />
                );
              })()}
              <path d="M 385 935 Q 540 905 700 930" fill="none" stroke="rgba(247, 242, 232, 0.4)" strokeWidth="4" strokeLinecap="round" />

              {/* Gentle floating dust motes of peace */}
              {[
                { x: 420, y: 760 },
                { x: 580, y: 720 },
                { x: 740, y: 780 },
                { x: 500, y: 840 },
                { x: 660, y: 820 },
              ].map((dot, dIdx) => {
                const floatY = dot.y + Math.sin(frame * 0.04 + dIdx) * 10;
                return (
                  <circle
                    key={dIdx}
                    cx={dot.x}
                    cy={floatY}
                    r="3.5"
                    fill="#F5BE7C"
                    opacity={0.6 + 0.3 * Math.sin(frame * 0.08 + dIdx)}
                  />
                );
              })}
            </svg>
          </div>
        )}
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 3. EDITORIAL SUBTITLE CONTAINER (Universal Safe Zone Y: 1215)          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && outroOpacity < 0.2 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "flex-start",
            alignItems: "center",
            top: 1215,
          }}
        >
          <div
            style={{
              maxWidth: 880,
              padding: "20px 32px",
              textAlign: "center",
              lineHeight: 1.45,
            }}
          >
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 34,
                fontWeight: 500,
                color: SURREAL_PALETTE.ivory,
                letterSpacing: "0.015em",
                textShadow: "0 2px 16px rgba(0,0,0,0.75)",
              }}
            >
              {activeCue.parts.map((p, i) =>
                p.accent ? (
                  <span
                    key={i}
                    style={{
                      fontFamily: SURREAL_FONTS.serif,
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: SURREAL_PALETTE.amberBright,
                      margin: "0 4px",
                    }}
                  >
                    {p.text}
                  </span>
                ) : (
                  <span key={i}>{p.text}</span>
                )
              )}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 7: 3360 - 3550)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "center",
            alignItems: "center",
            opacity: outroOpacity,
          }}
        >
          <AOERVERSEMinimalLockup
            frame={frame - 3360}
            tagline="Cerita, visual, dan ruang untuk bernapas."
            scale={1.05}
          />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 5. AUDIO PIPELINE (Sanitized Charon VO + Piano BGM + Spatial SFX)     */}
      {/* ===================================================================== */}
      <Sequence from={AOERVERSE_023_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-02-satisfaction.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-03-science-foraging.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-04-anticipation.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-05-museum-of-self.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-06-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_023_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_023_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse023/audio/vo-07-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Gentle Piano BGM */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [3450, 3550], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* SFX Cues */}
      {/* Pluck / App open */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.22} />
      </Sequence>

      {/* Silky transition as item constellation manifests */}
      <Sequence from={545} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      {/* Soft resolve as dopamine peak explains */}
      <Sequence from={1349} durationInFrames={90}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      {/* Warm chime as museum pedestals connect */}
      <Sequence from={2008} durationInFrames={90}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
