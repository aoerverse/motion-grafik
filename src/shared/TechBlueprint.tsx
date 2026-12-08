import React from "react";
import { interpolate } from "remotion";

/**
 * AOERTECH PALETTE (Inherited from Master AOER Brand with Technical Precision)
 */
export const TECH_PALETTE = {
  bgDark: "#070B10",
  bgNavy: "#0E1520",
  charcoal: "#14181E",
  white: "#FFFFFF",
  ivory: "#F6F4EE",
  goldAmber: "#F0AE64",
  deepAmber: "#D97F3E",
  lightGold: "#FFF4DC",
  accentOrange: "#FF5A36",
  slateBlue: "#8EA8C3",
};

/**
 * Official AOER Master Emblem SVG (Chevron-A + Tilted Golden Orbit + Crown Star + Halo Arc)
 * Identical to the official AOERVERSE brand icon, preserving 100% brand lineage.
 */
export const AOERMasterEmblem: React.FC<{
  width?: number;
  height?: number;
  starPulse?: number;
  chevronColor?: string;
  showHalo?: boolean;
}> = ({
  width = 500,
  height = 370,
  starPulse = 1.0,
  chevronColor = "#FFFFFF",
  showHalo = true,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 420 310"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        {/* Warm gold-amber metallic sweep gradient for the orbital ring */}
        <linearGradient id="aoertech-orbit-front" x1="0%" y1="80%" x2="100%" y2="15%">
          <stop offset="0%" stopColor="#D97F3E" />
          <stop offset="45%" stopColor="#F0AE64" />
          <stop offset="85%" stopColor="#F9DFB2" />
          <stop offset="100%" stopColor="#FFF7E6" />
        </linearGradient>
        <linearGradient id="aoertech-orbit-back" x1="0%" y1="60%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#F5BE7C" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFF4DC" stopOpacity="0.95" />
        </linearGradient>
        {/* Pure metallic chrome gradient for the 'A' chevron */}
        <linearGradient id="aoertech-chevron-fill" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        {/* Soft radial star glow */}
        <radialGradient id="aoertech-star-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#F5BE7C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer delicate celestial halo arc + crown 4-point star on apex */}
      {showHalo && (
        <g>
          {/* Thin celestial arc */}
          <path
            d="M 50 282 A 174 174 0 1 1 370 282"
            stroke="#F6F4EE"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Subtle vertical meridian hairline */}
          <line
            x1="210"
            y1="8"
            x2="210"
            y2="90"
            stroke="#F6F4EE"
            strokeWidth="0.9"
            opacity="0.35"
          />
          {/* Top crown 4-point star seated directly on arc apex (210, 40) */}
          <g transform={`translate(210, 40) scale(${starPulse})`}>
            <path
              d="M 0 -14 Q 1.8 -1.8 14 0 Q 1.8 1.8 0 14 Q -1.8 1.8 -14 0 Q -1.8 -1.8 0 -14 Z"
              fill="#FFF8EB"
            />
          </g>
          {/* Tiny accent stars */}
          <circle cx="134" cy="126" r="2.2" fill="#F6F4EE" opacity="0.65" />
          <circle cx="256" cy="88" r="1.8" fill="#F6F4EE" opacity="0.6" />
          {/* Minimalist shooting streak on upper-left */}
          <line
            x1="86"
            y1="142"
            x2="130"
            y2="112"
            stroke="#F6F4EE"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>
      )}

      {/* Central Monogram Group (A Chevron + Orbit Ring) */}
      <g>
        {/* LAYER 1: Back half of the tilted orbital ring (passes BEHIND the 'A') */}
        <path
          d="M 88 242 C 74 222, 134 172, 212 148 C 272 130, 322 126, 332 142"
          fill="none"
          stroke="url(#aoertech-orbit-back)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* LAYER 2: Architectural Crossbar-less 'A' Chevron */}
        <path
          d="M 210 112 L 292 252 L 260 252 L 210 166 L 160 252 L 128 252 Z"
          fill={chevronColor === "#FFFFFF" ? "url(#aoertech-chevron-fill)" : chevronColor}
        />

        {/* LAYER 3: Front half of the sleek tapered orbital swoosh (passes IN FRONT of the 'A') */}
        <path
          d="M 88 242
             C 82 260, 152 246, 234 210
             C 298 182, 338 154, 332 142
             C 329 136, 314 146, 286 164
             C 246 190, 174 224, 122 234
             C 98 239, 91 236, 88 242 Z"
          fill="url(#aoertech-orbit-front)"
        />

        {/* Soft radiant star glow at upper-right orbit apex */}
        <circle
          cx="329"
          cy="144"
          r={22 * starPulse}
          fill="url(#aoertech-star-glow)"
        />
        {/* Crisp 4-point star flare at upper-right tip */}
        <g transform={`translate(329, 144) scale(${starPulse})`}>
          <path
            d="M 0 -19 Q 2.2 -2.2 19 0 Q 2.2 2.2 0 19 Q -2.2 2.2 -19 0 Q -2.2 -2.2 0 -19 Z"
            fill="#FFF8EB"
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * AOERTECH Profile Picture (1080x1080)
 * 100% Faithful to the official AOER master brand artwork (Chevron-A + Orbit + Crown Star)
 * Centered on a rich midnight cosmos canvas with official ΛOERTECH wordmark.
 */
export const AOERTECHProfilePicture: React.FC<{
  size?: number;
}> = ({ size = 1080 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 50% 45%, #101826 0%, #090E17 55%, #05080E 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* 1. Subtle Background Starlight & Celestial Nebula */}
      <div
        style={{
          position: "absolute",
          width: size * 0.9,
          height: size * 0.9,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(240, 174, 100, 0.12) 0%, rgba(14, 21, 32, 0) 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Background Star field */}
      <svg
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        viewBox="0 0 1080 1080"
      >
        <circle cx="210" cy="180" r="1.8" fill="#FFF7E6" opacity="0.6" />
        <circle cx="890" cy="240" r="2.2" fill="#FFF7E6" opacity="0.75" />
        <circle cx="160" cy="780" r="1.5" fill="#FFF7E6" opacity="0.4" />
        <circle cx="920" cy="820" r="1.6" fill="#FFF7E6" opacity="0.5" />
        <circle cx="340" cy="890" r="2.0" fill="#FFF7E6" opacity="0.45" />
        <circle cx="780" cy="150" r="1.5" fill="#FFF7E6" opacity="0.6" />
      </svg>

      {/* 2. Official AOER Master Emblem */}
      <div style={{ marginTop: -20, transform: "scale(1.28)" }}>
        <AOERMasterEmblem width={460} height={340} starPulse={1.0} showHalo={true} />
      </div>

      {/* 3. Official ΛOERTECH Wordmark */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 48,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: 16,
            paddingLeft: 16,
          }}
        >
          {/* Custom crossbar-less Λ */}
          <svg
            width="34"
            height="38"
            viewBox="0 0 28 32"
            fill="none"
            style={{ marginBottom: 2 }}
          >
            <path
              d="M 14 2 L 26 30 L 21.5 30 L 14 11.5 L 6.5 30 L 2 30 Z"
              fill="#FFFFFF"
            />
          </svg>
          <span>OERTECH</span>
        </div>

        {/* Golden Tapered Divider with Diamond Star */}
        <svg
          width="380"
          height="24"
          viewBox="0 0 340 24"
          fill="none"
          style={{ marginTop: 14, marginBottom: 12 }}
        >
          <defs>
            <linearGradient id="tech-rule-l" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#F0AE64" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="tech-rule-r" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F0AE64" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="20" y1="12" x2="152" y2="12" stroke="url(#tech-rule-l)" strokeWidth="1.5" />
          <line x1="188" y1="12" x2="320" y2="12" stroke="url(#tech-rule-r)" strokeWidth="1.5" />
          <path
            d="M 170 2 Q 171.6 10.4 180 12 Q 171.6 13.6 170 22 Q 168.4 13.6 160 12 Q 168.4 10.4 170 2 Z"
            fill="#FFF7E6"
          />
        </svg>

        {/* Tagline: HOW THINGS TRULY WORK. */}
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 8,
            color: "#F0AE64",
            textTransform: "uppercase",
            paddingLeft: 8,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          HOW THINGS TRULY WORK.
        </div>
      </div>
    </div>
  );
};

/**
 * Reusable AOERTECH Official Outro Lockup
 * Featuring the official AOER master emblem, animated smoothly for outro sequences.
 */
export const AOERTECHMinimalLockup: React.FC<{
  frame?: number;
  scale?: number;
  tagline?: string;
}> = ({
  frame = 0,
  scale = 1.0,
  tagline = "HOW THINGS TRULY WORK.",
}) => {
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const opacity = interpolate(frame, [0, 20], [0, 1], clamp);
  const markLift = interpolate(frame, [0, 30], [15, 0], clamp);
  const textOpacity = interpolate(frame, [15, 40], [0, 1], clamp);
  const starPulse = 0.88 + 0.12 * Math.sin(frame * 0.12);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ transform: `translate3d(0, ${markLift}px, 0)` }}>
        <AOERMasterEmblem width={440} height={320} starPulse={starPulse} />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: -20,
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 42,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: 14,
            paddingLeft: 14,
          }}
        >
          <svg
            width="30"
            height="34"
            viewBox="0 0 28 32"
            fill="none"
            style={{ marginBottom: 2 }}
          >
            <path
              d="M 14 2 L 26 30 L 21.5 30 L 14 11.5 L 6.5 30 L 2 30 Z"
              fill="#FFFFFF"
            />
          </svg>
          <span>OERTECH</span>
        </div>

        <svg
          width="360"
          height="24"
          viewBox="0 0 340 24"
          fill="none"
          style={{ marginTop: 12, marginBottom: 10 }}
        >
          <line x1="20" y1="12" x2="152" y2="12" stroke="rgba(240, 174, 100, 0.6)" strokeWidth="1.4" />
          <line x1="188" y1="12" x2="320" y2="12" stroke="rgba(240, 174, 100, 0.6)" strokeWidth="1.4" />
          <path
            d="M 170 2 Q 171.6 10.4 180 12 Q 171.6 13.6 170 22 Q 168.4 13.6 160 12 Q 168.4 10.4 170 2 Z"
            fill="#FFF7E6"
          />
        </svg>

        <span
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#F0AE64",
            letterSpacing: 8,
            paddingLeft: 8,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {tagline}
        </span>
      </div>
    </div>
  );
};
