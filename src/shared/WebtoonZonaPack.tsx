import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";

// ============================================================================
// 1. NEW BACKGROUND — TONGKRONGAN KAFE RAME (NEON "NGOPI DULU" + CHATTER!)
// ============================================================================

export const BgTongkronganRame: React.FC<{ frame: number }> = ({ frame }) => {
  const neonPulse = 0.88 + Math.sin(frame * 0.14) * 0.12;
  const pop1 = Math.sin(frame * 0.12) * 7;
  const pop2 = Math.cos(frame * 0.11) * 7;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="tongkrongWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1824" />
            <stop offset="60%" stopColor="#2F2336" />
            <stop offset="100%" stopColor="#1B1520" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#tongkrongWall)" />

        {/* Brick / dark café wall subtle lines */}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="0" y1={160 + i * 95} x2="1080" y2={160 + i * 95} stroke="#140F1A" strokeWidth="3" opacity="0.45" />
        ))}

        {/* Festive Warm String Lights draped across ceiling */}
        <path d="M 0 185 Q 270 290 540 205 T 1080 195" fill="none" stroke="#14101A" strokeWidth="4" />
        {[95, 220, 355, 495, 635, 775, 915, 1020].map((lx, i) => (
          <g key={i}>
            <circle cx={lx} cy={225 + (i % 3) * 18} r="28" fill="#FFD178" opacity="0.22" />
            <circle cx={lx} cy={225 + (i % 3) * 18} r="9" fill="#FFF2B8" />
          </g>
        ))}

        {/* Glowing Neon Sign "NGOPI DULU!" */}
        <g transform="translate(310, 345)" opacity={neonPulse}>
          <rect x="0" y="0" width="460" height="118" rx="18" fill="#1A1224" stroke="#FF7B9C" strokeWidth="5" />
          <text x="230" y="76" textAnchor="middle" fill="#FF9EB5" fontSize="48" fontWeight="900" fontFamily="sans-serif" letterSpacing="4">
            NGOPI DULU!
          </text>
        </g>

        {/* Floating Noisy Background Chatter Bubbles (Social Overload!) */}
        <g transform={`translate(75, ${530 + pop1})`} opacity="0.72">
          <rect x="0" y="0" width="205" height="58" rx="28" fill="#3C2D47" stroke="#F2B84B" strokeWidth="2.5" />
          <text x="102" y="38" textAnchor="middle" fill="#FFE6A8" fontSize="24" fontWeight="800" fontFamily="sans-serif">
            HAHAHA WKWK!
          </text>
        </g>
        <g transform={`translate(770, ${555 + pop2})`} opacity="0.72">
          <rect x="0" y="0" width="235" height="58" rx="28" fill="#3C2D47" stroke="#6EC3FF" strokeWidth="2.5" />
          <text x="117" y="38" textAnchor="middle" fill="#D4EEFF" fontSize="23" fontWeight="800" fontFamily="sans-serif">
            GAS KARAOKE!!
          </text>
        </g>

        {/* Lower wall & cozy café sofa bench */}
        <rect x="0" y="1020" width="1080" height="900" fill="#231A29" />
        <rect x="55" y="1130" width="970" height="230" rx="22" fill="#593545" stroke={INK} strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. FLOATING SOCIAL BATTERY HUD ABOVE RAKA'S HEAD!
// ============================================================================

export const SocialBatteryHud: React.FC<{
  x: number;
  y: number;
  percent: number;
  charging?: boolean;
  frame: number;
}> = ({ x, y, percent, charging = false, frame }) => {
  const pct = Math.max(1, Math.min(100, Math.round(percent)));
  const isLow = pct <= 12 && !charging;
  const blink = isLow ? (Math.floor(frame / 10) % 2 === 0 ? 1 : 0.35) : 1;
  const fillCol = charging || pct > 40 ? "#4FD17B" : pct > 15 ? "#F2BE32" : "#F05454";
  const fillW = Math.max(6, (pct / 100) * 114);

  return (
    <g transform={`translate(${x}, ${y + Math.sin(frame * 0.1) * 4})`} opacity={blink}>
      {/* Pill background */}
      <rect x="-112" y="-36" width="224" height="72" rx="16" fill="#141824" stroke={fillCol} strokeWidth="3" opacity="0.94" />
      {/* Battery shell */}
      <rect x="-92" y="-14" width="122" height="28" rx="6" fill="#222838" stroke="#DCE5F2" strokeWidth="2.5" />
      <rect x="30" y="-6" width="7" height="12" rx="2" fill="#DCE5F2" />
      {/* Battery fill bar */}
      <rect x="-88" y="-10" width={fillW} height="20" rx="4" fill={fillCol} />
      {/* Percentage label */}
      <text x="68" y="8" textAnchor="middle" fill={fillCol} fontSize="22" fontWeight="900" fontFamily="monospace">
        {charging ? `⚡${pct}%` : `${pct}%`}
      </text>
      {/* Tiny status caption */}
      <text x="0" y="-44" textAnchor="middle" fill={fillCol} fontSize="19" fontWeight="800" fontFamily="sans-serif">
        {charging ? "RECHARGING ZONA NYAMAN" : isLow ? "BATERAI SOSIAL HABIS!" : "BATERAI SOSIAL"}
      </text>
    </g>
  );
};

// ============================================================================
// 3. NEW BACKGROUND — KAMAR KOS CHILL + KIPAS ANGIN MUTER (INTROVERT HEAVEN!)
// ============================================================================

export const BgKosFanChill: React.FC<{ frame: number }> = ({ frame }) => {
  const bladeRot = (frame * 26) % 360;
  const windShift = (frame * 3.5) % 85;
  const lampGlow = 0.92 + Math.sin(frame * 0.06) * 0.08;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="kosChillWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141B2B" />
            <stop offset="100%" stopColor="#1E273B" />
          </linearGradient>
          <radialGradient id="chillLamp" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE1A3" stopOpacity={0.52 * lampGlow} />
            <stop offset="60%" stopColor="#E69B4A" stopOpacity={0.14 * lampGlow} />
            <stop offset="100%" stopColor="#E69B4A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#kosChillWall)" />

        {/* Night window with peaceful crescent moon & stars */}
        <rect x="85" y="235" width="330" height="430" rx="10" fill="#0B111F" stroke="#364461" strokeWidth="8" />
        <circle cx="290" cy="335" r="24" fill="#FFF3C9" />
        <circle cx="300" cy="328" r="20" fill="#0B111F" />
        <circle cx="155" cy="300" r="3" fill="#FFF7D6" opacity="0.8" />
        <circle cx="210" cy="390" r="2.5" fill="#FFF7D6" opacity="0.7" />
        <line x1="250" y1="235" x2="250" y2="665" stroke="#364461" strokeWidth="6" />
        <line x1="85" y1="450" x2="415" y2="450" stroke="#364461" strokeWidth="6" />

        {/* Warm cozy bedside lamp glow */}
        <circle cx="850" cy="1090" r="310" fill="url(#chillLamp)" />

        {/* Cozy bed on right */}
        <rect x="590" y="1200" width="460" height="220" rx="14" fill="#3B4D6B" stroke={INK} strokeWidth="5" />
        <rect x="860" y="1158" width="145" height="58" rx="16" fill="#EFEBE2" stroke={INK} strokeWidth="4" />
        <path d="M 600 1215 Q 740 1190 880 1225 L 880 1400 L 600 1400 Z" fill="#4E668C" stroke={INK} strokeWidth="4" />

        {/* SPINNING STANDING ELECTRIC FAN (KIPAS ANGIN BERDIRI!) ON LEFT */}
        <g transform="translate(215, 1185)">
          {/* Fan base & pole */}
          <ellipse cx="0" cy="240" rx="68" ry="16" fill="#2A3242" stroke={INK} strokeWidth="3.5" />
          <rect x="-9" y="15" width="18" height="225" fill="#9AA6B8" stroke={INK} strokeWidth="3" />
          {/* Fan cage */}
          <circle cx="0" cy="-32" r="92" fill="#1D2638" stroke="#CBD5E2" strokeWidth="6" />
          {/* Spinning fan blades! */}
          <g transform={`translate(0, -32) rotate(${bladeRot})`}>
            {[0, 120, 240].map((ang) => (
              <ellipse
                key={ang}
                cx="0"
                cy="-36"
                rx="20"
                ry="38"
                transform={`rotate(${ang})`}
                fill="#5B8AC4"
                opacity="0.88"
              />
            ))}
            <circle cx="0" cy="0" r="14" fill="#E8EDF5" stroke={INK} strokeWidth="2.5" />
          </g>
          {/* Outer grille ring */}
          <circle cx="0" cy="-32" r="92" fill="none" stroke="#CBD5E2" strokeWidth="5" />
          <line x1="-90" y1="-32" x2="90" y2="-32" stroke="#CBD5E2" strokeWidth="2" opacity="0.45" />
          <line x1="0" y1="-122" x2="0" y2="58" stroke="#CBD5E2" strokeWidth="2" opacity="0.45" />

          {/* Soft cool breeze lines blowing toward Raka */}
          <path
            d={`M ${105 + windShift} -58 Q ${145 + windShift} -70 ${185 + windShift} -58`}
            fill="none"
            stroke="#9AD4FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={Math.max(0, 0.55 - windShift / 160)}
          />
          <path
            d={`M ${115 + windShift} -12 Q ${155 + windShift} -24 ${195 + windShift} -12`}
            fill="none"
            stroke="#9AD4FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity={Math.max(0, 0.5 - windShift / 160)}
          />
        </g>

        {/* Quiet Kos Floor */}
        <rect x="0" y="1420" width="1080" height="500" fill="#192030" />
        <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#313D57" strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};
