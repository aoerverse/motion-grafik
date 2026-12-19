import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";

// ============================================================================
// 1. NEW BACKGROUND — DALAM GERBONG KRL (SUNSET / NIGHT WITH SCROLLING CITY!)
// ============================================================================

export const BgTrainInterior: React.FC<{
  frame: number;
  mood?: "sunset" | "night";
}> = ({ frame, mood = "sunset" }) => {
  const isNight = mood === "night";
  const scroll = (frame * 6) % 1200;
  const strapSwing = Math.sin(frame * 0.14) * 5;
  const trainRumble = Math.sin(frame * 0.55) * 1.4;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id={`krlSky_${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isNight ? "#0B1120" : "#5D6996"} />
            <stop offset="55%" stopColor={isNight ? "#162440" : "#D6826A"} />
            <stop offset="100%" stopColor={isNight ? "#223457" : "#F7C57C"} />
          </linearGradient>
        </defs>

        {/* Commuter train interior walls (clean off-white / cool slate at night) */}
        <rect width="1080" height="1920" fill={isNight ? "#242B38" : "#E6E2DA"} />

        {/* Train ceiling & fluorescent light strip */}
        <rect x="0" y="0" width="1080" height="230" fill={isNight ? "#1B212E" : "#D4CFC4"} />
        <rect x="180" y="75" width="720" height="22" rx="11" fill={isNight ? "#CBE0FF" : "#FFFBF0"} opacity="0.88" />

        {/* KRL Route Map Strip above window */}
        <rect x="120" y="255" width="840" height="62" rx="8" fill="#1F3B6D" stroke={INK} strokeWidth="3.5" />
        <line x1="185" y1="286" x2="895" y2="286" stroke="#F2B830" strokeWidth="6" strokeLinecap="round" />
        {[195, 365, 540, 715, 885].map((cx, i) => (
          <circle key={i} cx={cx} cy="286" r="10" fill={i === 2 ? "#F25C54" : "#FFFFFF"} stroke="#1F3B6D" strokeWidth="3" />
        ))}

        {/* Wide Commuter Train Window with Scrolling Cityscape */}
        <clipPath id="krlWindowClip">
          <rect x="70" y="365" width="940" height="630" rx="22" />
        </clipPath>
        <g clipPath="url(#krlWindowClip)">
          <rect x="70" y="365" width="940" height="630" fill={`url(#krlSky_${mood})`} />
          {/* Scrolling distant skyline */}
          {[0, 1].map((rep) => (
            <g key={rep} transform={`translate(${rep * 1200 - scroll}, 0)`}>
              {[
                { x: 40, w: 130, h: 330 },
                { x: 200, w: 170, h: 420 },
                { x: 410, w: 140, h: 290 },
                { x: 590, w: 190, h: 460 },
                { x: 820, w: 150, h: 360 },
                { x: 1010, w: 160, h: 310 },
              ].map((b, i) => (
                <g key={i}>
                  <rect
                    x={b.x}
                    y={995 - b.h}
                    width={b.w}
                    height={b.h}
                    fill={isNight ? "#0E1626" : "#4E4A63"}
                    opacity={isNight ? 0.92 : 0.65}
                  />
                  {isNight &&
                    Array.from({ length: 8 }, (_, w) => (
                      <rect
                        key={w}
                        x={b.x + 18 + (w % 3) * 34}
                        y={995 - b.h + 36 + Math.floor(w / 3) * 62}
                        width="16"
                        height="22"
                        fill={(w + i) % 2 === 0 ? "#FFD782" : "#7EC4FF"}
                        opacity="0.45"
                      />
                    ))}
                </g>
              ))}
              {/* Passing electric utility pole */}
              <rect x="520" y="365" width="16" height="630" fill={isNight ? "#0A0F1A" : "#302D3D"} opacity="0.6" />
            </g>
          ))}
          {/* Warm sunset sunbeam slanting into carriage */}
          {!isNight && (
            <polygon points="150,365 720,365 1010,995 360,995" fill="#FFE0A3" opacity="0.18" />
          )}
        </g>

        {/* Window metallic frame & divider */}
        <rect x="70" y="365" width="940" height="630" rx="22" fill="none" stroke={isNight ? "#3A465C" : "#6E7582"} strokeWidth="14" />
        <line x1="540" y1="365" x2="540" y2="995" stroke={isNight ? "#3A465C" : "#6E7582"} strokeWidth="10" />

        {/* Overhead Stainless Handrail + Swinging Hanging Hand-Straps (KRL!) */}
        <g transform={`translate(0, ${trainRumble})`}>
          <line x1="0" y1="340" x2="1080" y2="340" stroke="#9AA5B4" strokeWidth="12" />
          {[180, 380, 700, 900].map((sx, idx) => (
            <g key={idx} transform={`translate(${sx}, 340) rotate(${strapSwing * (idx % 2 === 0 ? 1 : 0.85)})`}>
              <line x1="0" y1="0" x2="0" y2="96" stroke="#525B69" strokeWidth="7" />
              <circle cx="0" cy="118" r="24" fill="none" stroke="#E8EDF2" strokeWidth="10" />
            </g>
          ))}
        </g>

        {/* Commuter Blue Bench Seats along wall */}
        <rect x="40" y="1210" width="1000" height="230" rx="18" fill={isNight ? "#1D3559" : "#2B538C"} stroke={INK} strokeWidth="5" />
        <rect x="40" y="1385" width="1000" height="70" rx="12" fill={isNight ? "#264470" : "#3A68A8"} stroke={INK} strokeWidth="5" />

        {/* Train Carriage Floor */}
        <rect x="0" y="1455" width="1080" height="465" fill={isNight ? "#1C222E" : "#B5B2AA"} />
        <line x1="0" y1="1455" x2="1080" y2="1455" stroke={INK} strokeWidth="4" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. NEW BACKGROUND — PERON STASIUN KRL SENJA + ANIMATED PASSING KRL TRAIN!
// ============================================================================

export const BgTrainStationPlatform: React.FC<{
  frame: number;
  trainX?: number;
}> = ({ frame, trainX = -1400 }) => {
  const clockPulse = Math.floor(frame / 20) % 2 === 0;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="stationDuskSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2540" />
            <stop offset="48%" stopColor="#4F5878" />
            <stop offset="82%" stopColor="#C97F6B" />
            <stop offset="100%" stopColor="#E6B27E" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#stationDuskSky)" />

        {/* Station canopy roof */}
        <polygon points="0,0 1080,0 1080,270 0,320" fill="#232B3B" stroke={INK} strokeWidth="5" />
        {/* Canopy support pillars */}
        <rect x="65" y="290" width="28" height="1060" fill="#2F394D" stroke={INK} strokeWidth="4" />
        <rect x="985" y="265" width="28" height="1085" fill="#2F394D" stroke={INK} strokeWidth="4" />

        {/* Hanging Digital Departure Signboard (PERON 2) */}
        <g transform="translate(275, 290)">
          <line x1="80" y1="-40" x2="80" y2="0" stroke="#181C24" strokeWidth="6" />
          <line x1="450" y1="-40" x2="450" y2="0" stroke="#181C24" strokeWidth="6" />
          <rect x="0" y="0" width="530" height="115" rx="10" fill="#162133" stroke="#4D5F7D" strokeWidth="5" />
          <rect x="14" y="14" width="125" height="87" rx="6" fill="#D9383A" />
          <text x="76" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="sans-serif">
            PERON
          </text>
          <text x="76" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="sans-serif">
            2
          </text>
          <text x="162" y="52" fill="#FFD57E" fontSize="24" fontWeight="700" fontFamily="sans-serif">
            TUJUAN AKHIR
          </text>
          <text x="162" y="86" fill="#DCE8F5" fontSize="22" fontFamily="monospace">
            17{clockPulse ? ":" : " "}42  •  BERANGKAT
          </text>
        </g>

        {/* Distant station fence & tracks horizon */}
        <rect x="0" y="1140" width="1080" height="220" fill="#293140" />
        <line x1="0" y1="1265" x2="1080" y2="1265" stroke="#5A667A" strokeWidth="6" />
        <line x1="0" y1="1305" x2="1080" y2="1305" stroke="#5A667A" strokeWidth="6" />

        {/* ANIMATED INDONESIAN KRL COMMUTER TRAIN ON BACKGROUND TRACKS! */}
        <g transform={`translate(${trainX}, 935)`}>
          {/* Silver/White KRL Carriage body */}
          <rect x="0" y="0" width="1180" height="330" rx="18" fill="#D7DEE6" stroke={INK} strokeWidth="5" />
          {/* Iconic Red & Yellow Indonesian KRL Commuter Stripes */}
          <rect x="0" y="210" width="1180" height="44" fill="#C93434" />
          <rect x="0" y="254" width="1180" height="20" fill="#F2BE32" />
          {/* Train Doors & Glowing Windows */}
          {[75, 290, 505, 720, 935].map((wx, i) => (
            <g key={i}>
              <rect x={wx} y="55" width="155" height="125" rx="10" fill="#FFECC2" opacity="0.82" stroke="#364254" strokeWidth="5" />
              <line x1={wx + 77} y1="55" x2={wx + 77} y2="180" stroke="#364254" strokeWidth="4" />
            </g>
          ))}
          {/* Train Headlight */}
          <circle cx="1152" cy="240" r="16" fill="#FFF2B8" />
        </g>

        {/* Station Platform Concrete Floor */}
        <rect x="0" y="1350" width="1080" height="570" fill="#8C9099" stroke={INK} strokeWidth="5" />
        {/* Iconic Yellow Tactile Warning Line along platform edge! */}
        <rect x="0" y="1376" width="1080" height="24" fill="#F2C230" />
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={i * 60 + 10} y="1382" width="38" height="12" rx="3" fill="#D9A31E" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
