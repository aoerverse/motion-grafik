import React from "react";

const INK = "#191B24";

// ============================================================================
// 1. SCOOTER PROP — STYLIZED MOTOR MATIC (MOGOK / RIDING / NYETEP)
// ============================================================================

export const MotorMaticSide: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bodyColor?: string;
  mogok?: boolean;
  headlight?: boolean;
  wheelAngle?: number;
  wobbleY?: number;
  frame: number;
  flipX?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  bodyColor = "#2E4C78",
  mogok = false,
  headlight = false,
  wheelAngle = 0,
  wobbleY = 0,
  frame,
  flipX = false,
}) => {
  const hazardOn = mogok && Math.floor(frame / 14) % 2 === 0;
  const puffA = (frame * 1.4) % 60;
  const puffB = ((frame + 28) * 1.4) % 60;

  return (
    <g
      transform={`translate(${x}, ${y + wobbleY}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Ground shadow */}
      <ellipse cx="0" cy="72" rx="140" ry="16" fill="rgba(6, 10, 20, 0.45)" />

      {/* Bright Headlight Cone if active */}
      {headlight && (
        <path
          d="M 118 -70 L 490 -145 L 490 55 Z"
          fill="#FFF3B8"
          opacity="0.22"
        />
      )}

      {/* Rear & Front Tires */}
      {[-88, 92].map((wx, idx) => (
        <g key={idx} transform={`translate(${wx}, 34) rotate(${wheelAngle})`}>
          <circle cx="0" cy="0" r="36" fill="#1C2029" stroke={INK} strokeWidth="4" />
          <circle cx="0" cy="0" r="22" fill="#4B5568" stroke={INK} strokeWidth="2.5" />
          <line x1="-18" y1="0" x2="18" y2="0" stroke="#9AA6BC" strokeWidth="3.5" />
          <line x1="0" y1="-18" x2="0" y2="18" stroke="#9AA6BC" strokeWidth="3.5" />
          <circle cx="0" cy="0" r="7" fill="#D4DCEB" />
        </g>
      ))}

      {/* Exhaust Pipe */}
      <path
        d="M -112 22 L -32 30 L -32 42 L -116 36 Z"
        fill="#394152"
        stroke={INK}
        strokeWidth="3"
      />

      {/* Engine Sputter Smoke when Mogok */}
      {mogok && (
        <g>
          <circle
            cx={-124 - puffA * 0.8}
            cy={16 - puffA * 1.1}
            r={8 + puffA * 0.22}
            fill="#B7C2D6"
            opacity={Math.max(0, 0.48 - puffA / 85)}
          />
          <circle
            cx={-118 - puffB * 0.7}
            cy={14 - puffB * 1.0}
            r={7 + puffB * 0.2}
            fill="#9BA8BF"
            opacity={Math.max(0, 0.4 - puffB / 85)}
          />
        </g>
      )}

      {/* Lower Floorboard & Frame */}
      <path
        d="M -112 -22 L -96 22 L 86 22 L 106 -38 L 70 -44 L 46 8 L -34 8 L -50 -24 Z"
        fill="#242936"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Main Painted Scooter Body */}
      <path
        d="M -118 -34 Q -62 -54 -14 -36 L -22 -8 L -112 -10 Z"
        fill={bodyColor}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Front Fairing Shield */}
      <path
        d="M 58 -108 L 96 -102 L 116 -26 L 78 -8 L 54 -60 Z"
        fill={bodyColor}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Seat */}
      <path
        d="M -108 -36 Q -62 -58 -14 -42 L -18 -26 L -108 -24 Z"
        fill="#23252E"
        stroke={INK}
        strokeWidth="3"
      />

      {/* Handlebar Stem, Mirror & Headlight */}
      <path
        d="M 60 -106 L 76 -144 L 102 -136 L 94 -102 Z"
        fill={bodyColor}
        stroke={INK}
        strokeWidth="3.5"
      />
      {/* Handle grip & mirror */}
      <line x1="66" y1="-132" x2="46" y2="-130" stroke="#181C24" strokeWidth="9" strokeLinecap="round" />
      <line x1="74" y1="-142" x2="62" y2="-168" stroke="#8C97AB" strokeWidth="3.5" />
      <ellipse cx="58" cy="-170" rx="14" ry="8" fill="#B6D2F2" stroke={INK} strokeWidth="2.8" />

      {/* Front Headlight Lens */}
      <ellipse
        cx="112"
        cy="-72"
        rx="10"
        ry="15"
        fill={headlight ? "#FFF6C7" : "#6F7B91"}
        stroke={INK}
        strokeWidth="2.8"
      />

      {/* Rear Taillight & Blinking Hazard Indicator */}
      <rect
        x="-122"
        y="-32"
        width="12"
        height="16"
        rx="4"
        fill={hazardOn ? "#FF9F1C" : "#C93B3B"}
        stroke={INK}
        strokeWidth="2.2"
      />
      {hazardOn && (
        <g>
          <circle cx="-118" cy="-24" r="24" fill="#FF9F1C" opacity="0.34" />
          <circle cx="106" cy="-54" r="18" fill="#FF9F1C" opacity="0.34" />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// 2. NIGHT STREET (SCENE 1 & SCENE 2 — MOTOR MOGOK PINGGIR JALAN)
// ============================================================================

export const BgNightStreetMogok: React.FC<{
  frame: number;
  incomingBeam?: number;
}> = ({ frame, incomingBeam = 0 }) => {
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="nightRoadSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080D1A" />
          <stop offset="60%" stopColor="#121C33" />
          <stop offset="100%" stopColor="#1C2947" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#nightRoadSky)" />

      {/* Quiet Midnight Stars */}
      {[
        [135, 165],
        [290, 230],
        [490, 145],
        [720, 190],
        [895, 140],
        [635, 290],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={sx}
          cy={sy}
          r={2}
          fill="#EBF2FF"
          opacity={0.45 + 0.45 * Math.abs(Math.sin(frame * 0.04 + i))}
        />
      ))}

      {/* Distant Dark Neighborhood / Closed Shop Houses */}
      <path
        d="M 0 1220 L 0 1040 L 160 1040 L 160 1110 L 340 1110 L 340 1020 L 540 1020 L 540 1090 L 760 1090 L 760 1030 L 940 1030 L 940 1105 L 1080 1105 L 1080 1260 Z"
        fill="#0F1627"
      />
      {/* A couple faint dark windows + Pos Ronda silhouette */}
      <rect x="385" y="1065" width="28" height="36" fill="#2A3A58" opacity="0.45" />
      <rect x="815" y="1068" width="32" height="36" fill="#FFE099" opacity="0.16" />

      {/* Roadside Guardrail & Bushes */}
      <path
        d="M 0 1260 Q 120 1190 250 1245 Q 390 1185 520 1250 Q 670 1195 820 1245 Q 960 1190 1080 1245 L 1080 1375 L 0 1375 Z"
        fill="#141E2E"
      />

      {/* Tall Lonely Streetlamp Left */}
      <rect x="125" y="420" width="14" height="960" fill="#1D2638" />
      <path d="M 132 426 Q 210 385 275 422" fill="none" stroke="#1D2638" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="275" cy="430" rx="28" ry="10" fill="#FFE3A8" />
      <path d="M 255 438 L 45 1420 L 510 1420 Z" fill="#FFD584" opacity="0.09" />

      {/* Sidewalk Curb & Asphalt Street */}
      <rect x="0" y="1355" width="1080" height="28" fill="#2B354A" />
      <rect x="0" y="1383" width="1080" height="537" fill="#181F2E" />
      {/* Dashed road center line */}
      {[40, 230, 420, 610, 800, 990].map((lx) => (
        <rect key={lx} x={lx} y="1640" width="110" height="12" rx="4" fill="#D5DCE8" opacity="0.32" />
      ))}

      {/* Incoming motorcycle headlight glare from right edge */}
      {incomingBeam > 0.02 && (
        <g opacity={incomingBeam}>
          <path d="M 1080 1290 L 340 1120 L 340 1560 L 1080 1430 Z" fill="#FFF2B2" opacity="0.22" />
          <circle cx="1055" cy="1355" r="56" fill="#FFF6C9" opacity="0.5" />
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// 3. MOVING NIGHT ROAD — KOMEDI NYETEP MOTOR TENGAH MALAM (SCENE 3)
// ============================================================================

export const BgNightRoadMoving: React.FC<{ frame: number }> = ({ frame }) => {
  const speed = 18;
  const stripeOffset = (frame * speed) % 240;
  const poleOffset = (frame * 12) % 620;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="movingSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070B17" />
          <stop offset="100%" stopColor="#17233D" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#movingSky)" />

      {/* Passing dark trees / houses */}
      {[0, 1, 2, 3].map((i) => {
        const px = 1180 - ((poleOffset + i * 310) % 1240);
        return (
          <g key={i} transform={`translate(${px}, 1210)`} opacity="0.78">
            <rect x="-10" y="-120" width="20" height="140" fill="#182236" />
            <circle cx="0" cy="-145" r="54" fill="#11192A" />
          </g>
        );
      })}

      {/* Passing Streetlights (scrolling right-to-left) */}
      {[0, 1].map((i) => {
        const lx = 1160 - ((poleOffset + i * 620) % 1240);
        return (
          <g key={i}>
            <rect x={lx} y="540" width="14" height="840" fill="#202B42" />
            <path d={`M ${lx + 7} 546 Q ${lx - 55} 510 ${lx - 105} 542`} fill="none" stroke="#202B42" strokeWidth="10" />
            <ellipse cx={lx - 105} cy="550" rx="22" ry="8" fill="#FFE6A8" />
            <path d={`M ${lx - 115} 556 L ${lx - 260} 1420 L ${lx + 55} 1420 Z`} fill="#FFD47D" opacity="0.09" />
          </g>
        );
      })}

      {/* Road & Scrolling Lane Lines */}
      <rect x="0" y="1350" width="1080" height="24" fill="#2B3750" />
      <rect x="0" y="1374" width="1080" height="546" fill="#151C2B" />

      {[-1, 0, 1, 2, 3, 4, 5].map((i) => {
        const sx = i * 240 - stripeOffset;
        return (
          <rect
            key={i}
            x={sx}
            y="1635"
            width="130"
            height="14"
            rx="5"
            fill="#E3E9F5"
            opacity="0.45"
          />
        );
      })}

      {/* Subtle anime speed lines across upper road */}
      {[0, 1, 2, 3, 4].map((i) => {
        const lx = 1120 - ((frame * 26 + i * 240) % 1300);
        const ly = 960 + i * 85;
        return (
          <line
            key={i}
            x1={lx}
            y1={ly}
            x2={lx + 150}
            y2={ly}
            stroke="#9AC6F5"
            strokeWidth="2.5"
            opacity="0.18"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// 4. POM BENSIN 24 JAM MALAM (SCENE 4 — MOMEN HANGAT SAHABAT SEJATI)
// ============================================================================

export const BgPomBensinNight: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="spbuSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1426" />
          <stop offset="100%" stopColor="#1D2A45" />
        </linearGradient>
        <radialGradient id="spbuWarmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFF0C2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#spbuSky)" />

      {/* Warm overhead glow from station canopy */}
      <circle cx="540" cy="1050" r="460" fill="url(#spbuWarmGlow)" />

      {/* Gas Station Canopy Roof */}
      <rect x="65" y="760" width="950" height="82" rx="10" fill="#232D42" stroke={INK} strokeWidth="4" />
      <rect x="65" y="760" width="950" height="24" rx="6" fill="#D94E41" />
      <rect x="65" y="784" width="950" height="10" fill="#F4A236" />

      {/* 24 JAM Neon Badge on Canopy */}
      <rect x="445" y="798" width="190" height="36" rx="8" fill="#141B2B" stroke="#FFE29A" strokeWidth="2.5" />
      <text
        x="540"
        y="822"
        textAnchor="middle"
        fill="#FFE29A"
        fontSize="20"
        fontWeight="800"
        fontFamily="sans-serif"
        letterSpacing="3"
      >
        POM 24 JAM
      </text>

      {/* Support Pillars */}
      <rect x="145" y="842" width="38" height="538" fill="#2E3B56" stroke={INK} strokeWidth="3" />
      <rect x="897" y="842" width="38" height="538" fill="#2E3B56" stroke={INK} strokeWidth="3" />

      {/* Cozy 24-Hour Storefront Backdrop in Center-Right */}
      <rect x="240" y="965" width="600" height="415" fill="#1B2336" stroke={INK} strokeWidth="3.5" />
      <rect x="275" y="1015" width="335" height="215" rx="8" fill="#FFE6B5" opacity="0.24" stroke="#4D5F82" strokeWidth="3" />
      {/* Store snack shelves inside glow */}
      <line x1="295" y1="1085" x2="590" y2="1085" stroke="#53688E" strokeWidth="6" />
      <line x1="295" y1="1150" x2="590" y2="1150" stroke="#53688E" strokeWidth="6" />

      {/* Fuel Pump Dispenser on Left */}
      <g transform="translate(215, 1135)">
        <rect x="0" y="0" width="96" height="235" rx="10" fill="#D94E41" stroke={INK} strokeWidth="3.5" />
        <rect x="14" y="20" width="68" height="56" rx="5" fill="#EAF4FF" stroke={INK} strokeWidth="2.4" />
        <rect x="22" y="30" width="52" height="16" rx="3" fill="#263B52" />
        <rect x="14" y="95" width="68" height="115" rx="5" fill="#F2F4F8" />
        {/* Nozzle hose */}
        <path d="M 96 65 Q 118 110 96 155" fill="none" stroke="#181C24" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Station Concrete Forecourt Floor */}
      <rect x="0" y="1380" width="1080" height="540" fill="#232B3D" />
      <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#4A5878" strokeWidth="5" />

      {/* Two Scooters Parked Side by Side on the Right */}
      <MotorMaticSide x={835} y={1450} scale={0.72} bodyColor="#2E4C78" frame={frame} flipX />
      <MotorMaticSide x={920} y={1470} scale={0.72} bodyColor="#8C3B32" frame={frame} flipX />
    </svg>
  );
};

// ============================================================================
// 5. GROUP CHAT POPUP ("Grup Tongkrongan — Read by 5" — Scene 1 Comedy)
// ============================================================================

export const GroupChatReadPopup: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.02) return null;
  const sc = 0.9 + 0.1 * progress;
  return (
    <div
      style={{
        position: "absolute",
        left: 515,
        top: 830,
        width: 475,
        backgroundColor: "#141D2E",
        border: "2.5px solid #394D70",
        borderRadius: 18,
        padding: "16px 20px",
        boxShadow: "0 16px 38px rgba(0,0,0,0.5)",
        opacity: progress,
        transform: `scale(${sc})`,
        fontFamily: "sans-serif",
        color: "#F0F4FA",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, color: "#8DA6CC", marginBottom: 8 }}>
        <span style={{ fontWeight: 700 }}>Grup Tongkrongan (12)</span>
        <span style={{ color: "#FF6B6B", fontWeight: 700 }}>🔋 7%</span>
      </div>
      <div
        style={{
          backgroundColor: "#244A3E",
          padding: "10px 14px",
          borderRadius: 12,
          fontSize: 19,
          lineHeight: 1.35,
          marginBottom: 8,
        }}
      >
        Guys motor gue mogok di Jl. Melati nih, ada yg masih melek? 😭
        <div style={{ fontSize: 13, color: "#9FE3C8", textAlign: "right", marginTop: 4 }}>
          23:55 ✓✓ Dibaca oleh 5
        </div>
      </div>
      <div
        style={{
          backgroundColor: "#1E293E",
          padding: "8px 12px",
          borderRadius: 10,
          fontSize: 17,
          color: "#C4D1E6",
        }}
      >
        <span style={{ color: "#FFD166", fontWeight: 700 }}>Bagas:</span> Shareloc ka. Otw.
      </div>
    </div>
  );
};

// ============================================================================
// 6. NYETEP RIDER DUO (SCENE 3 — BAGAS NYETEP MOTOR RAKA PAKAI SANDAL JEPIT!)
// ============================================================================

export const NyetepRidersDuo: React.FC<{
  frame: number;
  rakaMouth?: number;
  bagasMouth?: number;
}> = ({ frame, rakaMouth = 0, bagasMouth = 0 }) => {
  const wheelSpin = (frame * 24) % 360;
  const bounceA = Math.sin(frame * 0.45) * 3.2;
  const bounceB = Math.sin(frame * 0.45 + 0.9) * 2.8;
  const rakaTilt = Math.sin(frame * 0.32) * 3.0;
  const rm = Math.max(0, Math.min(1, rakaMouth));
  const bm = Math.max(0, Math.min(1, bagasMouth));

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {/* Faint headlight beam from Bagas behind Raka (drawn first so it sits behind Raka cleanly) */}
      <path d="M 465 1410 L 840 1320 L 840 1555 Z" fill="#FFF3B8" opacity="0.16" />

      {/* BAGAS (Back-Left, pushing Raka's rear footrest with his RIGHT FOOT in a Sandal Jepit!) */}
      <g transform={`translate(345, ${1505 + bounceB})`}>
        <g transform="translate(-18, -104)">
          {/* Left standing leg on floorboard */}
          <path d="M -8 40 L 24 66 L 22 108 L 2 108 L 4 72 L -20 56 Z" fill="#2D323E" stroke={INK} strokeWidth="3.4" />
          {/* Right extended NYETEP leg pushing Raka's bike rear footrest! */}
          <path d="M 6 38 L 146 48 L 228 46 L 226 62 L 136 66 L 4 58 Z" fill="#2D323E" stroke={INK} strokeWidth="3.4" />
          {/* Iconic Blue Sandal Jepit on extended foot! */}
          <path d="M 222 44 L 260 47 L 260 59 L 222 57 Z" fill="#3FA7D6" stroke={INK} strokeWidth="2.8" />
          <path d="M 234 45 Q 244 38 252 47" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

          {/* Red Flannel Torso */}
          <path d="M -28 -54 L 18 -54 L 22 44 L -26 44 Z" fill="#8C3B32" stroke={INK} strokeWidth="3.5" />
          <path d="M 0 -54 L 18 -54 L 18 44 L 0 44 Z" fill="#252830" stroke={INK} strokeWidth="2.4" />
          {/* Arm on handlebar */}
          <path d="M 4 -42 Q 48 -32 82 -24" fill="none" stroke="#8C3B32" strokeWidth="20" strokeLinecap="round" />
          <path d="M 4 -42 Q 48 -32 82 -24" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="84" cy="-23" r="9" fill="#F2C8A5" stroke={INK} strokeWidth="2.8" />

          {/* Neck + Manhwa 3/4 Side Profile Head with Knit Beanie */}
          <rect x="-12" y="-66" width="20" height="20" rx="6" fill="#F2C8A5" stroke={INK} strokeWidth="2.8" />
          <g transform="translate(0, -94)">
            <path
              d="M -28 -18 C -28 -36, 26 -36, 28 -12 L 32 -2 L 36 4 L 30 7 L 29 22 C 26 32, 12 36, -6 34 C -24 32, -30 14, -28 -18 Z"
              fill="#F2C8A5"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <ellipse cx="-14" cy="4" rx="5.5" ry="9" fill="#F2C8A5" stroke={INK} strokeWidth="2.6" />
            {/* Knit Beanie */}
            <path d="M -32 -12 C -34 -48, 30 -48, 30 -12 Z" fill="#2E3440" stroke={INK} strokeWidth="3.4" />
            <rect x="-34" y="-18" width="66" height="12" rx="5" fill="#3E4656" stroke={INK} strokeWidth="2.8" />
            {/* Sleek Almond Eye */}
            <ellipse cx="14" cy="-3" rx="7" ry="4.8" fill="#FFFFFF" />
            <circle cx="16" cy="-3" r="3.6" fill="#241E1C" />
            <circle cx="15" cy="-4.5" r="1.4" fill="#FFFFFF" />
            <path d="M 6 -6 Q 15 -11 22 -5" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 4 -14 Q 14 -12 24 -15" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            {bm > 0.08 ? (
              <ellipse cx="18" cy="17" rx={4.5 + bm * 3.5} ry={2.5 + bm * 4.5} fill="#8C3D3D" stroke={INK} strokeWidth="2.2" />
            ) : (
              <path d="M 10 17 L 24 16" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            )}
          </g>
        </g>
        <MotorMaticSide x={0} y={0} scale={1.15} bodyColor="#8C3B32" wheelAngle={wheelSpin} frame={frame} />
      </g>

      {/* RAKA (Front-Right, slightly wobbling on dead blue scooter) */}
      <g transform={`translate(715, ${1475 + bounceA}) rotate(${rakaTilt * 0.45})`}>
        <g transform="translate(-20, -102)">
          {/* Leg resting on floorboard */}
          <path d="M 10 38 L 48 64 L 46 112 L 24 112 L 22 72 L -14 54 Z" fill="#1F2A3C" stroke={INK} strokeWidth="3.4" />
          {/* Red sneaker */}
          <path d="M 22 108 L 54 108 L 62 122 Q 40 128 20 120 Z" fill="#D94E41" stroke={INK} strokeWidth="3" />
          {/* Navy/cream windbreaker torso */}
          <path d="M -26 -54 L 18 -54 L 22 44 L -24 44 Z" fill="#233D63" stroke={INK} strokeWidth="3.5" />
          <rect x="-12" y="-12" width="28" height="50" rx="4" fill="#F5EFE2" stroke={INK} strokeWidth="2.4" />
          {/* Arm reaching forward to handlebar */}
          <path d="M 4 -42 Q 48 -32 82 -24" fill="none" stroke="#233D63" strokeWidth="20" strokeLinecap="round" />
          <path d="M 4 -42 Q 48 -32 82 -24" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="84" cy="-23" r="9" fill="#F4CCAA" stroke={INK} strokeWidth="2.8" />

          {/* Neck + Manhwa 3/4 Side Profile Head */}
          <rect x="-12" y="-66" width="20" height="20" rx="6" fill="#F4CCAA" stroke={INK} strokeWidth="2.8" />
          <g transform="translate(0, -94)">
            <path
              d="M -28 -18 C -28 -36, 26 -36, 28 -12 L 32 -2 L 36 4 L 30 7 L 29 22 C 26 32, 12 36, -6 34 C -24 32, -30 14, -28 -18 Z"
              fill="#F4CCAA"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <ellipse cx="-14" cy="4" rx="5.5" ry="9" fill="#F4CCAA" stroke={INK} strokeWidth="2.6" />
            {/* Two-block espresso brown hair */}
            <path
              d="M -34 -10 C -36 -46, 24 -48, 32 -16 L 18 -26 L 6 -14 L -6 -26 L -18 -12 L -26 6 L -34 2 Z"
              fill="#3B2B24"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Sleek Panicked Almond Eye */}
            <ellipse cx="14" cy="-3" rx="7.5" ry="5.4" fill="#FFFFFF" />
            <circle cx="16" cy="-3" r="3.8" fill="#3B2921" />
            <circle cx="15" cy="-4.5" r="1.4" fill="#FFFFFF" />
            <path d="M 6 -6 Q 15 -11 23 -5" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 4 -15 Q 14 -20 23 -15" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            {rm > 0.08 ? (
              <ellipse cx="18" cy="17" rx={4.5 + rm * 3.5} ry={2.5 + rm * 4.8} fill="#8C4848" stroke={INK} strokeWidth="2.2" />
            ) : (
              <path d="M 10 18 Q 17 12 24 18" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            )}
            {/* Comedy Sweat Drop */}
            <path d="M -22 -12 Q -27 0 -22 4 Q -17 0 -22 -12 Z" fill="#7EC8FF" />
          </g>
        </g>
        <MotorMaticSide x={0} y={0} scale={1.15} bodyColor="#2E4C78" wheelAngle={wheelSpin} frame={frame} />
      </g>
    </svg>
  );
};

