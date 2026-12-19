import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

const INK = "#22242C";

export type ChibiMood = "happy" | "shy" | "neutral" | "sad" | "crying" | "wave";

// ============================================================================
// FILM GRAIN + WARM BLOOM OVERLAY (AUTHENTIC 7.mp4 TEXTURE)
// ============================================================================
export const FilmGrainOverlay: React.FC<{ frame: number; warm?: boolean }> = ({
  frame,
  warm = false,
}) => {
  const seed = (frame % 12) + 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ opacity: 0.14 }}>
        <filter id={`chibi-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={2}
            seed={seed * 17}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter={`url(#chibi-grain-${seed})`} />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: warm
            ? "radial-gradient(circle at 50% 35%, rgba(255,235,195,0.14), rgba(16,18,28,0.22) 85%)"
            : "radial-gradient(circle at 50% 40%, rgba(160,190,235,0.06), rgba(8,12,22,0.34) 85%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// YELLOW UMBRELLA SYMBOLIC PROP (OPEN OR FOLDED)
// ============================================================================
export const YellowUmbrella: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  folded?: boolean;
}> = ({ x, y, scale = 1, rotate = 0, folded = false }) => {
  if (folded) {
    return (
      <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
        {/* Handle */}
        <path
          d="M 0 58 L 0 92 Q 0 108 -14 108 Q -24 108 -24 96"
          fill="none"
          stroke="#6A452C"
          strokeWidth={8}
          strokeLinecap="round"
        />
        {/* Folded yellow canopy */}
        <path
          d="M -16 58 L -6 -68 L 6 -68 L 16 58 Z"
          fill="#F4C542"
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <line x1={0} y1={-68} x2={0} y2={58} stroke="#D49B1A" strokeWidth={3} />
        {/* Strap */}
        <rect x={-14} y={6} width={28} height={11} rx={4} fill="#D97F3E" stroke={INK} strokeWidth={3.5} />
        {/* Tip */}
        <line x1={0} y1={-68} x2={0} y2={-84} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Pole & J-handle */}
      <path
        d="M 0 -92 L 0 132 Q 0 154 -18 154 Q -32 154 -32 138"
        fill="none"
        stroke="#5E3C24"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <line x1={0} y1={-112} x2={0} y2={-90} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {/* Yellow dome */}
      <path
        d="M -165 0 C -160 -112, 160 -112, 165 0 Q 110 -22 55 0 Q 0 -22 -55 0 Q -110 -22 -165 0 Z"
        fill="#F4C542"
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Highlight & ribs */}
      <path
        d="M -55 0 C -45 -72, -10 -94, 0 -96 C 10 -94, 45 -72, 55 0"
        fill="none"
        stroke="#D49B1A"
        strokeWidth={4}
      />
      <path
        d="M -112 -46 C -80 -82, -26 -88, 12 -82"
        fill="none"
        stroke="#FFF4CC"
        strokeWidth={7}
        strokeLinecap="round"
        opacity={0.65}
      />
    </g>
  );
};

// ============================================================================
// ORIGINAL CHIBI SMA CHARACTER 1: RAKA (BOY — WHITE SHIRT + OPEN CHARCOAL OUTER + GREY PANTS)
// ============================================================================
export const ChibiRaka: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: ChibiMood;
  frame: number;
  holdUmbrella?: boolean;
  hugUmbrella?: boolean;
  seated?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  frame,
  holdUmbrella = false,
  hugUmbrella = false,
  seated = false,
}) => {
  const breathe = Math.sin(frame * 0.08) * 2.5;
  const blink = frame % 115 >= 111 && mood !== "crying";
  const tearShift = (frame * 3.5) % 26;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Soft ground shadow */}
      <ellipse cx={0} cy={138} rx={52} ry={11} fill="rgba(12,16,24,0.28)" />

      {/* Backpack straps visible behind */}
      <rect x={-48} y={24} width={96} height={74} rx={18} fill="#364254" stroke={INK} strokeWidth={5} />

      {/* Legs & Shoes */}
      {seated ? (
        <g>
          <rect x={-32} y={88} width={26} height={44} rx={8} fill="#5C6675" stroke={INK} strokeWidth={5} />
          <rect x={6} y={88} width={26} height={44} rx={8} fill="#5C6675" stroke={INK} strokeWidth={5} />
          <ellipse cx={-20} cy={134} rx={20} ry={10} fill="#2A2F3A" stroke={INK} strokeWidth={4.5} />
          <ellipse cx={20} cy={134} rx={20} ry={10} fill="#2A2F3A" stroke={INK} strokeWidth={4.5} />
        </g>
      ) : (
        <g>
          <rect x={-30} y={86} width={24} height={46} rx={7} fill="#5C6675" stroke={INK} strokeWidth={5} />
          <rect x={6} y={86} width={24} height={46} rx={7} fill="#5C6675" stroke={INK} strokeWidth={5} />
          <ellipse cx={-18} cy={134} rx={18} ry={9} fill="#2A2F3A" stroke={INK} strokeWidth={4.5} />
          <ellipse cx={18} cy={134} rx={18} ry={9} fill="#2A2F3A" stroke={INK} strokeWidth={4.5} />
        </g>
      )}

      {/* Torso: White SMA shirt + grey tie + open dark slate cardigan/outer */}
      <path
        d="M -42 20 Q -44 14 -30 14 L 30 14 Q 44 14 42 20 L 46 92 Q 0 98 -46 92 Z"
        fill="#FAF8F3"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Grey SMA Tie */}
      <polygon points="0,22 -7,42 0,72 7,42" fill="#6D7A8C" stroke={INK} strokeWidth={3.5} />
      {/* Open Outer Jacket lapels */}
      <path
        d="M -43 18 L -15 16 L -15 93 L -46 92 Z"
        fill="#394659"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M 43 18 L 15 16 L 15 93 L 46 92 Z"
        fill="#394659"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />

      {/* Arms */}
      {hugUmbrella ? (
        <g>
          <path d="M -42 28 Q -60 58 -16 68" fill="none" stroke="#394659" strokeWidth={20} strokeLinecap="round" />
          <path d="M -42 28 Q -60 58 -16 68" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M 42 28 Q 60 58 16 68" fill="none" stroke="#394659" strokeWidth={20} strokeLinecap="round" />
          <path d="M 42 28 Q 60 58 16 68" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <YellowUmbrella x={0} y={48} scale={0.76} rotate={-4} folded />
          <circle cx={-16} cy={66} r={11} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
          <circle cx={16} cy={66} r={11} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
        </g>
      ) : holdUmbrella ? (
        <g>
          <path d="M -42 26 L -54 78" stroke="#394659" strokeWidth={18} strokeLinecap="round" />
          <circle cx={-54} cy={80} r={10} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
          <path d="M 40 28 L 58 58" stroke="#394659" strokeWidth={18} strokeLinecap="round" />
          <circle cx={60} cy={60} r={10} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d="M -43 26 L -54 78" stroke="#394659" strokeWidth={18} strokeLinecap="round" />
          <circle cx={-54} cy={80} r={10} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
          <path d="M 43 26 L 54 78" stroke="#394659" strokeWidth={18} strokeLinecap="round" />
          <circle cx={54} cy={80} r={10} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
        </g>
      )}

      {/* Chibi Head */}
      <circle cx={0} cy={-38} r={62} fill="#FDE6CE" stroke={INK} strokeWidth={5.5} />
      {/* Ears */}
      <circle cx={-60} cy={-34} r={11} fill="#FDE6CE" stroke={INK} strokeWidth={4.5} />
      <circle cx={60} cy={-34} r={11} fill="#FDE6CE" stroke={INK} strokeWidth={4.5} />

      {/* Messy Schoolboy Hair (dark charcoal-black with ahoge) */}
      <path
        d="M -64 -42 C -68 -108, 68 -108, 64 -42 L 56 -56 L 40 -42 L 24 -58 L 8 -40 L -10 -60 L -28 -42 L -46 -56 Z"
        fill="#242731"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Cute ahoge strand */}
      <path d="M 6 -98 Q 22 -118 32 -100" fill="none" stroke="#242731" strokeWidth={6} strokeLinecap="round" />
      {/* Subtle rim highlight */}
      <path
        d="M -42 -78 Q 0 -92 38 -78"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.35}
      />

      {/* Blush */}
      <ellipse cx={-34} cy={-20} rx={12} ry={6} fill="#F29E9E" opacity={mood === "shy" || mood === "crying" ? 0.72 : 0.4} />
      <ellipse cx={34} cy={-20} rx={12} ry={6} fill="#F29E9E" opacity={mood === "shy" || mood === "crying" ? 0.72 : 0.4} />

      {/* Eyes */}
      {mood === "crying" ? (
        <g>
          {/* Closed crying eyes + flowing tears */}
          <path d="M -32 -32 Q -22 -24 -12 -32" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M 12 -32 Q 22 -24 32 -32" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path
            d={`M -25 -26 Q -28 -8 -24 ${8 + tearShift * 0.25}`}
            fill="none"
            stroke="#9BD8F8"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.9}
          />
          <path
            d={`M 25 -26 Q 28 -8 24 ${8 + tearShift * 0.25}`}
            fill="none"
            stroke="#9BD8F8"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.9}
          />
        </g>
      ) : blink ? (
        <g>
          <line x1={-32} y1={-32} x2={-12} y2={-32} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={12} y1={-32} x2={32} y2={-32} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx={-22} cy={-32} r={9.5} fill={INK} />
          <circle cx={22} cy={-32} r={9.5} fill={INK} />
          <circle cx={-25} cy={-36} r={3.5} fill="#FFFFFF" />
          <circle cx={19} cy={-36} r={3.5} fill="#FFFFFF" />
          {mood === "sad" && (
            <>
              <circle cx={-19} cy={-26} r={3} fill="#A6DCFA" />
              <circle cx={25} cy={-26} r={3} fill="#A6DCFA" />
            </>
          )}
        </g>
      )}

      {/* Mouth */}
      {mood === "happy" || mood === "shy" || mood === "wave" ? (
        <path d="M -10 -12 Q 0 -3 10 -12" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : mood === "sad" || mood === "crying" ? (
        <path d="M -10 -7 Q 0 -16 10 -7" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : (
        <line x1={-9} y1={-11} x2={9} y2={-11} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
    </g>
  );
};

// ============================================================================
// ORIGINAL CHIBI SMA CHARACTER 2: NARA (GIRL — LONG HAIR + MAROON RIBBON + CREAM KNIT VEST + GREY PLEATED SKIRT)
// ============================================================================
export const ChibiNara: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: ChibiMood;
  frame: number;
  holdPaper?: boolean;
  seated?: boolean;
  bustOnly?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  frame,
  holdPaper = false,
  seated = false,
  bustOnly = false,
}) => {
  const breathe = Math.sin(frame * 0.08 + 1.2) * 2.5;
  const blink = (frame + 42) % 120 >= 116 && mood !== "crying";
  const waveAngle = mood === "wave" ? Math.sin(frame * 0.25) * 18 : 0;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {!bustOnly && <ellipse cx={0} cy={138} rx={48} ry={10} fill="rgba(12,16,24,0.26)" />}

      {/* Back long hair (dark chestnut-black) */}
      <path
        d="M -66 -44 C -74 8, -72 56, -56 84 L 56 84 C 72 56, 74 8, 66 -44 Z"
        fill="#352520"
        stroke={INK}
        strokeWidth={5.5}
        strokeLinejoin="round"
      />

      {!bustOnly && (
        <>
          {/* Legs & Shoes (white socks + dark loafers) */}
          <rect x={-26} y={90} width={18} height={42} rx={6} fill="#FDE6CE" stroke={INK} strokeWidth={4.5} />
          <rect x={8} y={90} width={18} height={42} rx={6} fill="#FDE6CE" stroke={INK} strokeWidth={4.5} />
          <rect x={-26} y={110} width={18} height={22} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <rect x={8} y={110} width={18} height={22} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <ellipse cx={-17} cy={134} rx={16} ry={8.5} fill="#4D2E28" stroke={INK} strokeWidth={4.5} />
          <ellipse cx={17} cy={134} rx={16} ry={8.5} fill="#4D2E28" stroke={INK} strokeWidth={4.5} />

          {/* Grey Pleated Skirt */}
          <path
            d={seated ? "M -42 66 L 42 66 L 54 106 L -54 106 Z" : "M -38 66 L 38 66 L 48 106 L -48 106 Z"}
            fill="#6C7584"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <line x1={-16} y1={68} x2={-22} y2={105} stroke="#4C5463" strokeWidth={3.5} />
          <line x1={0} y1={68} x2={0} y2={105} stroke="#4C5463" strokeWidth={3.5} />
          <line x1={16} y1={68} x2={22} y2={105} stroke="#4C5463" strokeWidth={3.5} />

          {/* White SMA Shirt + Cream Knit Vest */}
          <path
            d="M -38 20 Q -40 14 -26 14 L 26 14 Q 40 14 38 20 L 40 70 L -40 70 Z"
            fill="#EFE4CE"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* White V-collar & Maroon Ribbon */}
          <polygon points="-16,14 0,34 16,14" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <polygon points="0,30 -12,24 -12,38" fill="#B64952" stroke={INK} strokeWidth={3} />
          <polygon points="0,30 12,24 12,38" fill="#B64952" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={31} r={4.5} fill="#D15D67" stroke={INK} strokeWidth={2.5} />

          {/* Arms */}
          {holdPaper ? (
            <g>
              <path d="M -38 28 Q -52 54 -14 62" fill="none" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
              <path d="M 38 28 Q 52 54 14 62" fill="none" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
              <rect x={-26} y={42} width={52} height={36} rx={4} fill="#F9F3E3" stroke={INK} strokeWidth={4} />
              <line x1={-16} y1={54} x2={16} y2={54} stroke="#8D8272" strokeWidth={3} />
              <line x1={-16} y1={64} x2={10} y2={64} stroke="#8D8272" strokeWidth={3} />
              <circle cx={-20} cy={60} r={9} fill="#FDE6CE" stroke={INK} strokeWidth={3.5} />
              <circle cx={20} cy={60} r={9} fill="#FDE6CE" stroke={INK} strokeWidth={3.5} />
            </g>
          ) : (
            <g>
              <path d="M -38 26 L -48 72" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
              <circle cx={-48} cy={74} r={9.5} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
              <g transform={`translate(38, 28) rotate(${mood === "wave" ? -125 + waveAngle : 12})`}>
                <line x1={0} y1={0} x2={0} y2={44} stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
                <circle cx={0} cy={46} r={9.5} fill="#FDE6CE" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          )}
        </>
      )}

      {/* Chibi Head */}
      <circle cx={0} cy={-38} r={60} fill="#FDE6CE" stroke={INK} strokeWidth={5.5} />

      {/* Front Bangs */}
      <path
        d="M -62 -44 C -62 -106, 62 -106, 62 -44 C 46 -64, 24 -66, 12 -46 C 0 -64, -18 -66, -34 -48 C -46 -62, -56 -56, -62 -44 Z"
        fill="#352520"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {/* Cute Maroon Hair Ribbon on right side */}
      <g transform="translate(36, -78) rotate(22)">
        <polygon points="0,0 -14,-8 -14,8" fill="#B64952" stroke={INK} strokeWidth={3.5} />
        <polygon points="0,0 14,-8 14,8" fill="#B64952" stroke={INK} strokeWidth={3.5} />
        <circle cx={0} cy={0} r={5} fill="#E06D77" stroke={INK} strokeWidth={3} />
      </g>
      {/* Hair shine */}
      <path d="M -36 -76 Q -8 -88 20 -78" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" opacity={0.35} />

      {/* Blush */}
      <ellipse cx={-32} cy={-20} rx={12} ry={6} fill="#F39A9A" opacity={0.58} />
      <ellipse cx={32} cy={-20} rx={12} ry={6} fill="#F39A9A" opacity={0.58} />

      {/* Eyes */}
      {blink ? (
        <g>
          <path d="M -30 -32 Q -22 -26 -14 -32" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M 14 -32 Q 22 -26 30 -32" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx={-22} cy={-32} r={9.5} fill={INK} />
          <circle cx={22} cy={-32} r={9.5} fill={INK} />
          <circle cx={-25} cy={-36} r={3.5} fill="#FFFFFF" />
          <circle cx={19} cy={-36} r={3.5} fill="#FFFFFF" />
          {(mood === "sad" || mood === "crying") && (
            <>
              <circle cx={-18} cy={-26} r={3.5} fill="#9BD8F8" />
              <circle cx={26} cy={-26} r={3.5} fill="#9BD8F8" />
            </>
          )}
        </g>
      )}

      {/* Mouth */}
      {mood === "happy" || mood === "wave" ? (
        <path d="M -10 -12 Q 0 -2 10 -12" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : mood === "sad" || mood === "crying" ? (
        <path d="M -10 -7 Q 0 -16 10 -7" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : (
        <line x1={-8} y1={-11} x2={8} y2={-11} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
    </g>
  );
};

// ============================================================================
// UI OVERLAYS: TIME PILL, SPEECH BUBBLE, THOUGHT BUBBLE, FOLDED LETTER
// ============================================================================
export const TimePill: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(30, 24, 34, 0.56)",
          border: "1.5px solid rgba(255,255,255,0.2)",
          color: "#FFF9F0",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontStyle: "italic",
          fontSize: 38,
          padding: "14px 36px",
          borderRadius: 24,
          boxShadow: "0 8px 28px rgba(0,0,0,0.22)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const ChibiBubble: React.FC<{
  text: string;
  x: number;
  y: number;
  tailDir?: "left" | "right" | "center";
  thought?: boolean;
  opacity: number;
}> = ({ text, x, y, tailDir = "center", thought = false, opacity }) => {
  if (opacity <= 0.01) return null;
  const pop = interpolate(opacity, [0, 1], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -100%) scale(${pop})`,
        opacity,
        maxWidth: 740,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: tailDir === "left" ? "flex-start" : tailDir === "right" ? "flex-end" : "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 253, 248, 0.96)",
          border: "3.5px solid #D9C4B4",
          borderRadius: thought ? 42 : 28,
          padding: "22px 34px",
          fontFamily: "'Segoe UI', 'Inter', sans-serif",
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.32,
          color: "#3A3132",
          textAlign: "center",
          boxShadow: "0 12px 34px rgba(0,0,0,0.24)",
          whiteSpace: "pre-line",
        }}
      >
        {text}
      </div>
      {thought ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 8, gap: 7 }}>
          <div style={{ width: 22, height: 22, borderRadius: 99, backgroundColor: "#FFFDF8", border: "3px solid #D9C4B4" }} />
          <div style={{ width: 13, height: 13, borderRadius: 99, backgroundColor: "#FFFDF8", border: "2.5px solid #D9C4B4" }} />
        </div>
      ) : (
        <svg width="42" height="32" viewBox="0 0 42 32" style={{ marginTop: -3, marginLeft: 36, marginRight: 36 }}>
          <polygon
            points={tailDir === "left" ? "10,0 28,0 6,30" : tailDir === "right" ? "14,0 32,0 36,30" : "12,0 30,0 21,30"}
            fill="#FFFDF8"
            stroke="#D9C4B4"
            strokeWidth="3.5"
          />
          <line x1="8" y1="0" x2="34" y2="0" stroke="#FFFDF8" strokeWidth="6" />
        </svg>
      )}
    </div>
  );
};

export const FoldedNoteCard: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.01) return null;
  const sc = interpolate(progress, [0, 1], [0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: progress,
        transform: `scale(${sc}) rotate(-1.5deg)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 820,
          backgroundColor: "#F5EDD8",
          padding: "64px 58px",
          borderRadius: 8,
          boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
          position: "relative",
          border: "1px solid rgba(120,100,74,0.25)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.16) 50%, transparent 50.4%), linear-gradient(0deg, transparent 49.6%, rgba(120,100,74,0.16) 50%, transparent 50.4%)",
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            fontSize: 42,
            lineHeight: 1.62,
            color: "#2C251F",
          }}
        >
          <div>Ka,</div>
          <div style={{ marginTop: 14 }}>kalau suatu hari hujan turun lagi</div>
          <div>dan aku nggak ada di sebelahmu,</div>
          <div style={{ marginTop: 14 }}>tetap buka payungnya, ya.</div>
          <div>Jangan ikut basah sendirian.</div>
          <div style={{ textAlign: "right", marginTop: 28, color: "#8B7D6B", fontSize: 38 }}>— Nara</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// RAIN LAYER HELPER
// ============================================================================
export const ChibiRainLayer: React.FC<{ frame: number; heavy?: boolean }> = ({
  frame,
  heavy = false,
}) => {
  const count = heavy ? 68 : 34;
  return (
    <g opacity={heavy ? 0.58 : 0.35}>
      {Array.from({ length: count }).map((_, i) => {
        const seedX = ((i * 397 + (i % 7) * 83) % 1240) - 40;
        const speed = heavy ? 32 + (i % 6) * 5 : 20 + (i % 5) * 4;
        const y = ((frame * speed + i * 313 + (i % 5) * 97) % 2160) - 140;
        const x = seedX - y * 0.14;
        const len = heavy ? 44 + (i % 4) * 14 : 26 + (i % 3) * 10;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - len * 0.14}
            y2={y + len}
            stroke="#DCEBFF"
            strokeWidth={heavy ? 3 : 2}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

// ============================================================================
// 5 ATMOSPHERIC 2D BACKGROUNDS (PURE SVG)
// ============================================================================
export const BgBusStopRain: React.FC<{ frame: number; mood: "sunset" | "storm" | "starry" }> = ({
  frame,
  mood,
}) => {
  const sky =
    mood === "sunset"
      ? ["#8C4A6B", "#E88B6D", "#FCE29F"]
      : mood === "storm"
        ? ["#13222A", "#233A42", "#2D474D"]
        : ["#0B1224", "#162442", "#1D2F52"];
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="52%" stopColor={sky[1]} />
          <stop offset="100%" stopColor={sky[2]} />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill={`url(#sky-${mood})`} />
      {mood === "sunset" && <circle cx={260} cy={620} r={145} fill="#FFF7D6" opacity={0.62} />}
      {mood === "starry" && (
        <g>
          <circle cx={780} cy={260} r={58} fill="#F5F1E3" opacity={0.9} />
          {Array.from({ length: 34 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 197) % 1040 + 20}
              cy={(i * 131) % 720 + 40}
              r={i % 3 === 0 ? 3.5 : 2}
              fill="#FFFDF5"
              opacity={0.45 + Math.sin(frame * 0.08 + i) * 0.35}
            />
          ))}
        </g>
      )}
      {/* Distant silhouette trees / hills */}
      <path
        d="M 0 1240 Q 240 1120 520 1210 T 1080 1180 L 1080 1920 L 0 1920 Z"
        fill={mood === "sunset" ? "#6C4A56" : "#15252E"}
        opacity={0.75}
      />
      {/* Wet Asphalt Road */}
      <rect x={0} y={1360} width={1080} height={560} fill={mood === "sunset" ? "#3B313D" : "#17202A"} />
      {/* Bus Stop Shelter */}
      <rect x={140} y={880} width={800} height={28} rx={6} fill="#364252" stroke={INK} strokeWidth={5} />
      <rect x={190} y={908} width={18} height={470} fill="#2B3442" stroke={INK} strokeWidth={4} />
      <rect x={872} y={908} width={18} height={470} fill="#2B3442" stroke={INK} strokeWidth={4} />
      {/* Glass panel */}
      <rect x={212} y={928} width={656} height={310} fill="rgba(220,238,255,0.14)" stroke={INK} strokeWidth={4} />
      {/* Wooden Bench */}
      <rect x={250} y={1288} width={580} height={24} rx={5} fill="#8C5F42" stroke={INK} strokeWidth={5} />
      <rect x={288} y={1312} width={16} height={66} fill="#5C3D2A" stroke={INK} strokeWidth={4} />
      <rect x={776} y={1312} width={16} height={66} fill="#5C3D2A" stroke={INK} strokeWidth={4} />
      {/* Halte Sign */}
      <rect x={845} y={950} width={120} height={64} rx={10} fill="#233042" stroke={INK} strokeWidth={4} />
      <text x={905} y={992} textAnchor="middle" fill="#F4C542" fontSize={26} fontWeight={800} fontFamily="sans-serif">
        HALTE
      </text>
      {mood !== "starry" && <ChibiRainLayer frame={frame} heavy={mood === "storm"} />}
    </svg>
  );
};

export const BgClassroomMorning: React.FC<{ frame: number }> = ({ frame }) => {
  const dustShift = Math.sin(frame * 0.04) * 14;
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <rect width="1080" height="1920" fill="#F2E4CE" />
      {/* Big sunny school windows */}
      <rect x={80} y={240} width={520} height={620} rx={8} fill="#BCE2FA" stroke="#7A5B44" strokeWidth={12} />
      <line x1={340} y1={240} x2={340} y2={860} stroke="#7A5B44" strokeWidth={10} />
      <line x1={80} y1={550} x2={600} y2={550} stroke="#7A5B44" strokeWidth={10} />
      {/* Sunbeams */}
      <polygon points="80,240 600,240 980,1460 240,1460" fill="#FFF8DC" opacity={0.28} />
      {/* Chalkboard on right */}
      <rect x={680} y={280} width={340} height={460} rx={8} fill="#2D4A3E" stroke="#7A5B44" strokeWidth={12} />
      <line x1={720} y1={360} x2={920} y2={360} stroke="#F5EFE4" strokeWidth={5} opacity={0.5} />
      <line x1={720} y1={415} x2={870} y2={415} stroke="#F5EFE4" strokeWidth={5} opacity={0.4} />
      {/* Wooden floor */}
      <rect x={0} y={1340} width={1080} height={580} fill="#B88963" stroke={INK} strokeWidth={5} />
      {/* Two school desks */}
      <rect x={210} y={1295} width={660} height={30} rx={6} fill="#A3724C" stroke={INK} strokeWidth={5} />
      <rect x={240} y={1325} width={16} height={150} fill="#5C4434" stroke={INK} strokeWidth={4} />
      <rect x={824} y={1325} width={16} height={150} fill="#5C4434" stroke={INK} strokeWidth={4} />
      {/* Floating sunlight motes */}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle
          key={i}
          cx={180 + ((i * 89) % 720) + dustShift}
          cy={320 + ((i * 113) % 860)}
          r={4 + (i % 3)}
          fill="#FFFDF0"
          opacity={0.45}
        />
      ))}
    </svg>
  );
};

export const BgTrainStation: React.FC<{ frame: number; trainOffset: number }> = ({
  frame,
  trainOffset,
}) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <rect width="1080" height="1920" fill="#2A3A4F" />
    {/* Station Roof */}
    <rect x={0} y={0} width={1080} height={240} fill="#18202B" />
    {/* Platform Sign */}
    <rect x={315} y={295} width={450} height={138} rx={18} fill="#141820" stroke="#364254" strokeWidth={4} />
    <text x={540} y={355} textAnchor="middle" fill="#F4C542" fontSize={36} fontWeight={800} fontFamily="sans-serif">
      PERON 2 · 07:15
    </text>
    <text x={540} y={404} textAnchor="middle" fill="#EAEFF5" fontSize={30} fontWeight={600} fontFamily="sans-serif">
      KEBERANGKATAN
    </text>
    {/* Train Carriage (KAI-inspired white + blue/orange stripes) */}
    <g transform={`translate(${trainOffset}, 0)`}>
      <rect x={-140} y={760} width={1360} height={470} rx={26} fill="#F5F7FA" stroke={INK} strokeWidth={6} />
      <rect x={-140} y={1080} width={1360} height={24} fill="#315C99" />
      <rect x={-140} y={1108} width={1360} height={14} fill="#E07543" />
      {/* Door */}
      <rect x={210} y={845} width={150} height={365} rx={12} fill="#66707D" stroke={INK} strokeWidth={5} />
      {/* Windows */}
      {[10, 420, 645, 870].map((wx) => (
        <rect key={wx} x={wx} y={850} width={175} height={195} rx={16} fill="#D5E4F0" stroke={INK} strokeWidth={5} />
      ))}
      {/* Nara looking sad from window 3 (x=645..820) */}
      <g clipPath="url(#train-win-clip)">
        <defs>
          <clipPath id="train-win-clip">
            <rect x={648} y={853} width={169} height={189} rx={14} />
          </clipPath>
        </defs>
        <ChibiNara x={732} y={1015} scale={1.12} mood="sad" frame={frame} bustOnly />
      </g>
      {/* Wheels */}
      {[60, 290, 560, 790, 1020].map((cx) => (
        <circle key={cx} cx={cx} cy={1245} r={42} fill="#464E59" stroke={INK} strokeWidth={5} />
      ))}
    </g>
    {/* Pillars */}
    <rect x={95} y={240} width={28} height={1060} fill="#2D3542" stroke={INK} strokeWidth={4} />
    <rect x={957} y={240} width={28} height={1060} fill="#2D3542" stroke={INK} strokeWidth={4} />
    {/* Platform Floor + Yellow Safety Line */}
    <rect x={0} y={1285} width={1080} height={635} fill="#505866" />
    <rect x={0} y={1285} width={1080} height={22} fill="#F4C542" stroke={INK} strokeWidth={3} />
  </svg>
);

export const BgBedroomRain: React.FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <rect width="1080" height="1920" fill="#1C273A" />
    {/* Rainy Night Window */}
    <rect x={85} y={140} width={450} height={620} fill="#0F172A" stroke="#2D384C" strokeWidth={10} />
    {/* Distant city lights */}
    <rect x={115} y={560} width={120} height={200} fill="#1E2C47" />
    <rect x={265} y={490} width={145} height={270} fill="#1A263E" />
    {[
      [140, 600], [185, 640], [295, 530], [345, 580], [310, 660],
    ].map(([lx, ly], i) => (
      <rect key={i} x={lx} y={ly} width={18} height={24} fill="#F7DC88" opacity={0.75} />
    ))}
    {/* Window rain streaks */}
    <g opacity={0.45}>
      {Array.from({ length: 16 }).map((_, i) => (
        <line
          key={i}
          x1={105 + (i * 29) % 410}
          y1={150 + ((frame * 14 + i * 73) % 580)}
          x2={101 + (i * 29) % 410}
          y2={182 + ((frame * 14 + i * 73) % 580)}
          stroke="#C8E1FF"
          strokeWidth={3}
        />
      ))}
    </g>
    {/* Curtains */}
    <rect x={55} y={130} width={68} height={660} fill="#5C4E78" stroke={INK} strokeWidth={4} />
    <rect x={495} y={130} width={68} height={660} fill="#5C4E78" stroke={INK} strokeWidth={4} />
    {/* Framed photo of sunset bus stop on right wall */}
    <rect x={715} y={240} width={250} height={310} rx={6} fill="#E89A68" stroke={INK} strokeWidth={6} />
    <circle cx={840} cy={355} r={54} fill="#FFF7D6" />
    <rect x={715} y={425} width={250} height={125} fill="#5E4663" stroke={INK} strokeWidth={4} />
    <YellowUmbrella x={840} y={445} scale={0.34} />
    {/* Bed */}
    <rect x={0} y={1185} width={780} height={240} rx={24} fill="#465E8A" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1185} width={780} height={65} rx={16} fill="#F4F6FA" stroke={INK} strokeWidth={5} />
    <rect x={40} y={1125} width={230} height={70} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    {/* Nightstand + Warm Lamp + Folded Yellow Umbrella leaning */}
    <rect x={820} y={1205} width={260} height={340} fill="#7A553B" stroke={INK} strokeWidth={6} />
    <circle cx={960} cy={1060} r={145} fill="#FFE9A8" opacity={0.18} />
    <polygon points="920,1010 1000,1010 1025,1120 895,1120" fill="#FFF3C2" stroke={INK} strokeWidth={5} />
    <rect x={950} y={1120} width={20} height={85} fill="#363D4A" stroke={INK} strokeWidth={4} />
    {/* Folded Yellow Umbrella leaning against nightstand */}
    <YellowUmbrella x={845} y={1125} scale={0.95} rotate={-14} folded />
  </svg>
);
