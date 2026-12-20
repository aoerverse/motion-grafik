import React from "react";

const INK = "#1C1E26";
const SKIN = "#F4CCAA";
const SKIN_SHADE = "#D9A984";

// ============================================================================
// 1. RAKA INTERVIEW RIG — WHITE SHIRT + DARK SLACKS + BROWN APPLICATION FOLDER
// Exact Manhwa coordinate system (waist y=0, head y=-104, shoes y=+225)
// ============================================================================

export const WebtoonRakaInterview: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "warm" | "sad" | "neutral";
  lookX?: number;
  mouthOpen?: number;
  holdingPhone?: boolean;
  withFolder?: boolean;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "neutral",
  lookX = 0,
  mouthOpen = 0,
  holdingPhone = false,
  withFolder = true,
  frame,
}) => {
  const breathe = Math.sin(frame * 0.07) * 2.2;
  const blink = frame % 122 >= 118;
  const m = Math.max(0, Math.min(1, mouthOpen));
  const headTilt = mood === "sad" ? 3 : Math.sin(frame * 0.03) * 1.2;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      <ellipse cx={0} cy={225} rx={68} ry={13} fill="rgba(16, 22, 34, 0.28)" />

      {/* Dark Formal Trousers & Dress Shoes */}
      <path d="M -38 42 L -40 200 L -8 200 L -2 64 Z" fill="#1E2430" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -42 198 L -8 198 L -4 216 Q -28 224 -54 214 Z" fill="#2B211E" stroke={INK} strokeWidth={3.4} />
      <path d="M 38 42 L 40 200 L 8 200 L 2 64 Z" fill="#1E2430" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 8 198 L 42 198 L 54 214 Q 28 224 4 216 Z" fill="#2B211E" stroke={INK} strokeWidth={3.4} />

      {/* Belt */}
      <rect x={-40} y={38} width={80} height={10} rx={3} fill="#2A201D" stroke={INK} strokeWidth={2.4} />
      <rect x={-7} y={38} width={14} height={10} rx={2} fill="#D4A857" />

      {/* Crisp White Button-Up Shirt */}
      <path d="M -46 -104 L 46 -104 L 42 42 Q 0 50 -42 42 Z" fill="#F6F8FC" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Shirt collar & placket */}
      <path d="M -18 -104 L 0 -82 L 18 -104" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={0} y1={-82} x2={0} y2={38} stroke="#CBD5E6" strokeWidth={2.6} />

      {/* Left Arm (carrying brown job application folder if withFolder) */}
      <path d="M -48 -96 Q -66 -26 -50 42" fill="none" stroke="#F6F8FC" strokeWidth={22} strokeLinecap="round" />
      <path d="M -48 -96 Q -66 -26 -50 42" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={-50} cy={48} r={10} fill={SKIN} stroke={INK} strokeWidth={3} />
      {withFolder && (
        <g transform="translate(-58, 36) rotate(8)">
          <rect x={-16} y={-28} width={44} height={60} rx={4} fill="#B87E4B" stroke={INK} strokeWidth={3} />
          <rect x={-8} y={-18} width={28} height={8} rx={2} fill="#FFF7E8" />
        </g>
      )}

      {/* Right Arm (hanging or holding phone to ear/face) */}
      {!holdingPhone ? (
        <>
          <path d="M 48 -96 Q 66 -26 52 44" fill="none" stroke="#F6F8FC" strokeWidth={22} strokeLinecap="round" />
          <path d="M 48 -96 Q 66 -26 52 44" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={52} cy={52} r={10} fill={SKIN} stroke={INK} strokeWidth={3} />
        </>
      ) : (
        <g>
          <path d="M 48 -96 Q 88 -66 50 -144" fill="none" stroke="#F6F8FC" strokeWidth={21} strokeLinecap="round" />
          <path d="M 48 -96 Q 88 -66 50 -144" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          <rect x={40} y={-172} width={16} height={36} rx={4} fill="#181F2B" stroke="#7BA6DE" strokeWidth={2.4} />
          <circle cx={46} cy={-144} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        </g>
      )}

      {/* Neck & Head */}
      <g transform={`translate(0, -104) rotate(${headTilt})`}>
        <rect x={-13} y={-24} width={26} height={30} rx={8} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -13 -16 Q 0 -6 13 -16 L 13 -24 L -13 -24 Z" fill={SKIN_SHADE} opacity={0.7} />

        <ellipse cx={-39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <ellipse cx={39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />

        <path d="M -42 -66 C -48 -124, 48 -124, 42 -66 L 38 -48 L -38 -48 Z" fill="#3B2B24" stroke={INK} strokeWidth={3.4} />

        <path
          d="M -37 -74 C -37 -108, 37 -108, 37 -74 L 35 -50 C 31 -28, 14 -14, 0 -12 C -14 -14, -31 -28, -35 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        <path d={mood === "sad" ? "M -28 -68 Q -18 -72 -10 -75" : "M -29 -73 Q -19 -76 -9 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d={mood === "sad" ? "M 28 -68 Q 18 -72 10 -75" : "M 9 -73 Q 19 -76 29 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

        {blink ? (
          <g>
            <path d="M -27 -57 Q -18 -54 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -54 27 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-57} r={5.5} fill="#3B2921" />
            <circle cx={-20 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M -28 -59 Q -18 -66 -8 -58" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-57} r={5.5} fill="#3B2921" />
            <circle cx={16 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M 8 -58 Q 18 -66 28 -59" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        )}

        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke={SKIN_SHADE} strokeWidth={2.2} strokeLinecap="round" />

        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.5 + m * 3.5} ry={2.5 + m * 5.2} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -10 -29 Q 0 -20 10 -29" fill="none" stroke={INK} strokeWidth={2.9} strokeLinecap="round" />
        ) : mood === "sad" ? (
          <path d="M -8 -24 Q 0 -30 8 -24" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        <path
          d="M -42 -66 C -48 -118, -6 -130, 38 -112 C 50 -96, 46 -72, 40 -64 L 30 -82 L 16 -72 L 4 -96 L -12 -74 L -26 -88 L -36 -70 Z"
          fill="#3B2B24"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path d="M -22 -102 Q 2 -112 24 -98" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" opacity={0.25} />
      </g>
    </g>
  );
};

// ============================================================================
// 2. SUNNY AFTERNOON OFFICE BUILDING STEPS (SCENE 1 & SCENE 2)
// ============================================================================

export const BgGedungKantorTerik: React.FC<{ frame: number }> = ({ frame }) => {
  const heatWave = Math.sin(frame * 0.08) * 6;
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="terikSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F96D6" />
          <stop offset="55%" stopColor="#9ED0F5" />
          <stop offset="100%" stopColor="#FCE7B8" />
        </linearGradient>
        <radialGradient id="harshSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFCE0" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#FFE18C" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFE18C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#terikSky)" />

      {/* Harsh Midday Sun */}
      <circle cx="860" cy="240" r="260" fill="url(#harshSunGlow)" />
      <circle cx="860" cy="240" r="58" fill="#FFFDF0" />

      {/* Distant City Buildings */}
      <rect x="35" y="790" width="190" height="580" fill="#829AB5" stroke="#5E7794" strokeWidth="3" />
      <rect x="855" y="740" width="195" height="630" fill="#7D94B0" stroke="#5E7794" strokeWidth="3" />

      {/* Main Glass Office Tower in Center */}
      <rect x="195" y="640" width="690" height="750" rx="8" fill="#B6C6D9" stroke={INK} strokeWidth="4" />
      {/* Glass window grid */}
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row}>
          {[0, 1, 2, 3].map((col) => (
            <rect
              key={col}
              x={235 + col * 158}
              y={685 + row * 102}
              width="126"
              height="76"
              rx="4"
              fill="#6E94B8"
              stroke="#4C6D8E"
              strokeWidth="2.5"
            />
          ))}
        </g>
      ))}

      {/* Office Entrance Canopy & Glass Doors */}
      <rect x="345" y="1205" width="390" height="28" rx="6" fill="#3B4961" stroke={INK} strokeWidth="3.5" />
      <rect x="395" y="1233" width="290" height="145" fill="#7BA5CC" stroke={INK} strokeWidth="3.5" />
      <line x1="540" y1="1233" x2="540" y2="1378" stroke={INK} strokeWidth="4" />

      {/* Concrete Office Steps & Sidewalk */}
      <rect x="295" y="1378" width="490" height="24" fill="#D5DCE6" stroke={INK} strokeWidth="3" />
      <rect x="255" y="1402" width="570" height="26" fill="#C4CDD9" stroke={INK} strokeWidth="3" />
      <rect x="0" y="1428" width="1080" height="492" fill="#AEB8C7" />
      <line x1="0" y1="1428" x2="1080" y2="1428" stroke="#7A8699" strokeWidth="4" />

      {/* Subtle heat shimmer line */}
      <path
        d={`M 140 ${1460 + heatWave * 0.2} Q 540 ${1452 - heatWave * 0.2} 940 ${1460 + heatWave * 0.2}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        opacity="0.22"
      />
    </svg>
  );
};

// ============================================================================
// 3. REJECTION EMAIL POPUP (#17) & INCOMING CALL FROM IBU
// ============================================================================

export const RejectionEmailPopup: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.02) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 525,
        top: 840,
        width: 470,
        backgroundColor: "#FFFFFF",
        border: "2.5px solid #D94E41",
        borderRadius: 18,
        padding: "16px 20px",
        boxShadow: "0 16px 38px rgba(0,0,0,0.3)",
        opacity: progress,
        transform: `scale(${0.92 + 0.08 * progress})`,
        fontFamily: "sans-serif",
        color: "#1E2430",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, color: "#D94E41", fontWeight: 800, marginBottom: 6 }}>
        <span>📩 HR Recruitment Update</span>
        <span>#17</span>
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
        Status Lamaran: Belum Lolos
      </div>
      <div style={{ fontSize: 15, color: "#525E70", lineHeight: 1.4 }}>
        &ldquo;Terima kasih telah melamar. Mohon maaf, saat ini kualifikasi Anda belum sesuai kebutuhan kami...&rdquo;
      </div>
    </div>
  );
};

export const IbuCallBanner: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.02) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 550,
        top: 830,
        width: 410,
        backgroundColor: "#142138",
        border: "2.5px solid #48C78E",
        borderRadius: 20,
        padding: "14px 20px",
        boxShadow: "0 16px 38px rgba(0,0,0,0.4)",
        opacity: progress,
        transform: `scale(${0.92 + 0.08 * progress})`,
        fontFamily: "sans-serif",
        color: "#F4F8FF",
        pointerEvents: "none",
      }}
    >
      <div style={{ fontSize: 14, color: "#6AE3AB", fontWeight: 700, letterSpacing: 1 }}>
        📞 PANGGILAN SUARA • TERHUBUNG
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
        Ibu ❤️
      </div>
    </div>
  );
};
