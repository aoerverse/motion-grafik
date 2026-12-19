import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";

// ============================================================================
// 1. SCENE 1 BACKGROUND — KANTOR LEMBUR JAM 23:00 (BURNOUT VIBES)
// ============================================================================

export const BgOfficeOvertimeNight: React.FC<{ frame: number }> = ({ frame }) => {
  const notif1Y = Math.sin(frame * 0.08) * 5;
  const notif2Y = Math.sin(frame * 0.08 + 1.8) * 5;
  const lampPulse = 0.92 + Math.sin(frame * 0.05) * 0.08;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="officeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141A26" />
            <stop offset="65%" stopColor="#1E2738" />
            <stop offset="100%" stopColor="#131822" />
          </linearGradient>
          <radialGradient id="deskLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE1A3" stopOpacity={0.48 * lampPulse} />
            <stop offset="60%" stopColor="#F0A848" stopOpacity={0.14 * lampPulse} />
            <stop offset="100%" stopColor="#F0A848" stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#officeWall)" />

        {/* Huge night city office window */}
        <rect x="75" y="160" width="930" height="690" rx="10" fill="#0B111E" stroke="#2D3A52" strokeWidth="10" />
        {/* Distant skyscraper silhouettes */}
        {[
          { x: 105, w: 120, h: 420 },
          { x: 245, w: 145, h: 520 },
          { x: 420, w: 130, h: 380 },
          { x: 580, w: 165, h: 550 },
          { x: 775, w: 195, h: 460 },
        ].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={845 - b.h} width={b.w} height={b.h} fill="#141E33" />
            {Array.from({ length: 10 }, (_, w) => (
              <rect
                key={w}
                x={b.x + 18 + (w % 3) * 34}
                y={845 - b.h + 34 + Math.floor(w / 3) * 58}
                width="16"
                height="22"
                fill={(w + i) % 3 === 0 ? "#FFD782" : "#6EB8FF"}
                opacity={0.22 + ((w + i) % 3) * 0.14}
              />
            ))}
          </g>
        ))}
        {/* Window frames */}
        <line x1="385" y1="160" x2="385" y2="850" stroke="#2D3A52" strokeWidth="8" />
        <line x1="695" y1="160" x2="695" y2="850" stroke="#2D3A52" strokeWidth="8" />
        <line x1="75" y1="540" x2="1005" y2="540" stroke="#2D3A52" strokeWidth="8" />

        {/* Wall clock showing 23:05! */}
        <g transform="translate(915, 965)">
          <circle cx="0" cy="0" r="62" fill="#E8E4DC" stroke="#2D3A52" strokeWidth="8" />
          <line x1="0" y1="0" x2="-22" y2="-28" stroke="#181C24" strokeWidth="6" strokeLinecap="round" />
          <line x1="0" y1="0" x2="14" y2="-40" stroke="#C94A4A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="0" r="5" fill="#181C24" />
        </g>

        {/* Subtle dim cubicle divider wall behind Raka */}
        <rect x="0" y="1060" width="1080" height="860" fill="#1A2230" />
        <line x1="0" y1="1060" x2="1080" y2="1060" stroke="#35445E" strokeWidth="8" />

        {/* Warm desk lamp glow from left */}
        <circle cx="290" cy="1180" r="320" fill="url(#deskLampGlow)" />

        {/* Floating work notification pills (subtle burnout cue!) */}
        <g transform={`translate(110, ${920 + notif1Y})`}>
          <rect x="0" y="0" width="315" height="58" rx="14" fill="#232E42" stroke="#E06D6D" strokeWidth="2.5" opacity="0.92" />
          <circle cx="28" cy="29" r="8" fill="#F26D6D" />
          <text x="50" y="36" fill="#F0F4FA" fontSize="21" fontWeight="600" fontFamily="sans-serif">
            Revisi_v7_FINAL_BGT.pdf
          </text>
        </g>
        <g transform={`translate(515, ${940 + notif2Y})`}>
          <rect x="0" y="0" width="295" height="58" rx="14" fill="#232E42" stroke="#F0B45A" strokeWidth="2.5" opacity="0.9" />
          <circle cx="28" cy="29" r="8" fill="#F0B45A" />
          <text x="50" y="36" fill="#F0F4FA" fontSize="21" fontWeight="600" fontFamily="sans-serif">
            Besok jam 8 pagi ya!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const OfficeDeskForeground: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {/* Office desk surface */}
    <rect x="0" y="1430" width="1080" height="490" fill="#2C2523" stroke={INK} strokeWidth="6" />
    <rect x="0" y="1430" width="1080" height="34" fill="#3F3633" />

    {/* Open glowing laptop in center */}
    <path d="M 355 1300 L 725 1300 L 740 1455 L 340 1455 Z" fill="#1C2330" stroke="#4D5C75" strokeWidth="5" />
    <path d="M 368 1314 L 712 1314 L 724 1442 L 356 1442 Z" fill="#6D95C9" opacity="0.28" />
    <circle cx="540" cy="1378" r="14" fill="#D5E4F7" opacity="0.55" />

    {/* Stack of messy documents on left */}
    <rect x="75" y="1392" width="165" height="20" rx="3" fill="#EAE4D8" stroke={INK} strokeWidth="2.5" />
    <rect x="85" y="1374" width="155" height="20" rx="3" fill="#F5F1E8" stroke={INK} strokeWidth="2.5" />
    <rect x="80" y="1356" width="160" height="20" rx="3" fill="#FFFDF8" stroke={INK} strokeWidth="2.5" />

    {/* Two empty iced coffee cups on right (overtime fuel!) */}
    <path d="M 825 1345 L 882 1345 L 872 1448 L 835 1448 Z" fill="#C9B39B" opacity="0.85" stroke={INK} strokeWidth="3.2" />
    <line x1="862" y1="1305" x2="855" y2="1365" stroke="#222" strokeWidth="4" />
    <path d="M 915 1368 L 966 1368 L 958 1448 L 923 1448 Z" fill="#EFE8DC" stroke={INK} strokeWidth="3.2" />
  </svg>
);

// ============================================================================
// 2. SCENE 3 BACKGROUND — TERAS MINIMARKET 24 JAM MALAM HARI + KUCING OREN!
// ============================================================================

export const BgMinimarketNight: React.FC<{ frame: number }> = ({ frame }) => {
  const tailWag = Math.sin(frame * 0.14) * 14;
  const catBlink = frame % 110 > 103;
  const neonGlow = 0.92 + Math.sin(frame * 0.12) * 0.08;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="miniNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A101D" />
            <stop offset="100%" stopColor="#172338" />
          </linearGradient>
          <radialGradient id="miniNeonWash" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#FFF7E0" stopOpacity={0.35 * neonGlow} />
            <stop offset="100%" stopColor="#FFF7E0" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Night sky above minimarket */}
        <rect width="1080" height="1920" fill="url(#miniNightSky)" />

        {/* Classic Indonesian 24h Minimarket Building Fascia */}
        <rect x="0" y="340" width="1080" height="175" fill="#F7F5EE" stroke={INK} strokeWidth="6" />
        {/* Iconic Red / Blue / Yellow Horizontal Stripes */}
        <rect x="0" y="340" width="1080" height="36" fill="#D9383A" />
        <rect x="0" y="376" width="1080" height="22" fill="#F2BE32" />
        <rect x="0" y="398" width="1080" height="34" fill="#235AA6" />
        {/* Signboard text */}
        <text x="540" y="486" textAnchor="middle" fill="#1C2738" fontSize="48" fontWeight="900" fontFamily="sans-serif" letterSpacing="4">
          MINIMART 24 JAM
        </text>

        {/* Brightly lit Minimarket Glass Storefront */}
        <rect x="40" y="515" width="1000" height="755" fill="#DCE9F5" stroke="#2B3442" strokeWidth="10" />
        {/* Warm interior shelves visible through glass */}
        {[120, 340, 580, 810].map((sx, idx) => (
          <g key={idx} opacity="0.65">
            <rect x={sx} y="650" width="150" height="580" fill="#B5C7D9" />
            {[700, 790, 880, 970, 1060].map((sy) => (
              <rect
                key={sy}
                x={sx + 14}
                y={sy}
                width="122"
                height="48"
                rx="6"
                fill={(sy + idx * 30) % 2 === 0 ? "#E88B68" : "#6BA8D9"}
              />
            ))}
          </g>
        ))}
        {/* Glass sliding door frame in center */}
        <rect x="380" y="590" width="320" height="680" fill="#EBF5FF" fillOpacity="0.28" stroke="#364152" strokeWidth="8" />
        <line x1="540" y1="590" x2="540" y2="1270" stroke="#364152" strokeWidth="6" />
        {/* "BUKA 24 JAM" door sticker */}
        <rect x="445" y="795" width="190" height="58" rx="8" fill="#235AA6" />
        <text x="540" y="833" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="700" fontFamily="sans-serif">
          BUKA 24 JAM
        </text>

        {/* Bright terrace overhead glow */}
        <rect x="0" y="515" width="1080" height="900" fill="url(#miniNeonWash)" />

        {/* Tiled Minimarket Front Terrace Floor */}
        <rect x="0" y="1270" width="1080" height="270" fill="#C9C4B8" stroke={INK} strokeWidth="4" />
        {/* Tile lines */}
        {[180, 360, 540, 720, 900].map((tx) => (
          <line key={tx} x1={tx} y1="1270" x2={tx - 60} y2="1540" stroke="#A6A093" strokeWidth="2.5" opacity="0.6" />
        ))}
        <line x1="0" y1="1385" x2="1080" y2="1385" stroke="#A6A093" strokeWidth="2.5" opacity="0.6" />

        {/* Dark parking lot asphalt at bottom */}
        <rect x="0" y="1540" width="1080" height="380" fill="#1C222D" />

        {/* CHUBBY SLEEPY KUCING OREN (ORANGE CAT) SITTING BY THE MINIMARKET DOOR! */}
        <g transform="translate(175, 1420)">
          {/* Soft shadow */}
          <ellipse cx="0" cy="48" rx="54" ry="12" fill="#181C24" opacity="0.28" />
          {/* Tail wagging lazily */}
          <path
            d={`M -34 28 Q ${-68 + tailWag * 0.5} ${12 + tailWag * 0.4} ${-62 + tailWag} -18`}
            fill="none"
            stroke="#E58B3A"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Chubby orange cat body */}
          <ellipse cx="0" cy="14" rx="44" ry="36" fill="#F09A43" stroke={INK} strokeWidth="3.5" />
          {/* White belly patch */}
          <ellipse cx="6" cy="24" rx="22" ry="20" fill="#FFF7EB" />
          {/* Cat head */}
          <circle cx="14" cy="-24" r="28" fill="#F09A43" stroke={INK} strokeWidth="3.5" />
          {/* Pointy ears */}
          <polygon points="-8,-42 -2,-64 12,-48" fill="#F09A43" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="18,-48 34,-64 38,-40" fill="#F09A43" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          {/* Cute tabby forehead stripes */}
          <line x1="10" y1="-48" x2="10" y2="-38" stroke="#C46B1E" strokeWidth="3" strokeLinecap="round" />
          <line x1="18" y1="-48" x2="18" y2="-38" stroke="#C46B1E" strokeWidth="3" strokeLinecap="round" />
          {/* Sleepy eyes */}
          {catBlink ? (
            <>
              <line x1="2" y1="-24" x2="12" y2="-24" stroke={INK} strokeWidth="3" strokeLinecap="round" />
              <line x1="20" y1="-24" x2="30" y2="-24" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="7" cy="-24" r="3.6" fill={INK} />
              <circle cx="25" cy="-24" r="3.6" fill={INK} />
            </>
          )}
          {/* Tiny pink nose & :3 mouth */}
          <polygon points="14,-18 19,-18 16.5,-14" fill="#E8848A" />
          <path d="M 11 -12 Q 14 -9 16.5 -13 Q 19 -9 22 -12" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Minimarket terrace bench behind Raka & Nara */}
        <rect x="295" y="1355" width="665" height="32" rx="8" fill="#235AA6" stroke={INK} strokeWidth="4" />
        <rect x="335" y="1387" width="18" height="90" fill="#183D73" stroke={INK} strokeWidth="3" />
        <rect x="900" y="1387" width="18" height="90" fill="#183D73" stroke={INK} strokeWidth="3" />
      </svg>
    </AbsoluteFill>
  );
};
