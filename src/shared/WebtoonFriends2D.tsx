import React from "react";
import { Easing, interpolate } from "remotion";

const INK = "#231F20";
const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

// ============================================================================
// WEBTOON FRIEND 1: BAGAS (WARM BROWN HAIR, SAGE HOODIE, GLASSES, CHEERFUL)
// ============================================================================
export const WebtoonBagas: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mouthOpen?: number;
  lookX?: number;
  frame: number;
}> = ({ x, y, scale = 1, mouthOpen = 0, lookX = 4, frame }) => {
  const breathe = Math.sin(frame * 0.075 + 0.7) * 2.2;
  const blink = (frame + 24) % 130 >= 126;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      <ellipse cx={0} cy={222} rx={64} ry={12} fill="rgba(16,18,28,0.22)" />
      {/* Trousers & Sneakers */}
      <path d="M -38 45 L -42 185 L -8 185 L -3 62 Z" fill="#464E5C" stroke={INK} strokeWidth={3.5} />
      <path d="M 38 45 L 42 185 L 8 185 L 3 62 Z" fill="#464E5C" stroke={INK} strokeWidth={3.5} />
      <ellipse cx={-26} cy={196} rx={22} ry={11} fill="#ECE9E1" stroke={INK} strokeWidth={3.2} />
      <ellipse cx={26} cy={196} rx={22} ry={11} fill="#ECE9E1" stroke={INK} strokeWidth={3.2} />

      {/* Sage-Green Oversized Hoodie */}
      <path
        d="M -56 -100 Q 0 -114 56 -100 L 54 58 Q 0 66 -54 58 Z"
        fill="#6D8C78"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* Hoodie drawstrings & pocket */}
      <line x1={-12} y1={-92} x2={-12} y2={-42} stroke="#FAF7F0" strokeWidth={4} strokeLinecap="round" />
      <line x1={12} y1={-92} x2={12} y2={-42} stroke="#FAF7F0" strokeWidth={4} strokeLinecap="round" />
      <path d="M -32 8 L 32 8 L 36 42 L -36 42 Z" fill="#5E7B68" stroke={INK} strokeWidth={2.5} />

      {/* Arms */}
      <path d="M -54 -94 Q -70 -26 -54 40" fill="none" stroke="#6D8C78" strokeWidth={24} strokeLinecap="round" />
      <path d="M -54 -94 Q -70 -26 -54 40" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M 54 -94 Q 70 -26 54 40" fill="none" stroke="#6D8C78" strokeWidth={24} strokeLinecap="round" />
      <path d="M 54 -94 Q 70 -26 54 40" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />

      {/* Head */}
      <g transform="translate(0, -104)">
        <rect x={-13} y={-22} width={26} height={28} rx={7} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={-39} cy={-56} rx={7} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={39} cy={-56} rx={7} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path
          d="M -44 -64 C -50 -122, 50 -122, 44 -64 L 42 -42 L -42 -42 Z"
          fill="#5B3F2E"
          stroke={INK}
          strokeWidth={3.5}
        />
        <path
          d="M -37 -74 C -37 -106, 37 -106, 37 -74 L 35 -50 C 30 -28, 12 -14, 0 -12 C -12 -14, -30 -28, -35 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Round Glasses */}
        <circle cx={-17} cy={-56} r={12.5} fill="rgba(255,255,255,0.2)" stroke="#383432" strokeWidth={2.8} />
        <circle cx={17} cy={-56} r={12.5} fill="rgba(255,255,255,0.2)" stroke="#383432" strokeWidth={2.8} />
        <line x1={-4.5} y1={-56} x2={4.5} y2={-56} stroke="#383432" strokeWidth={2.8} />
        {/* Eyes */}
        {blink ? (
          <g>
            <path d="M -24 -56 Q -17 -52 -10 -56" fill="none" stroke={INK} strokeWidth={3} />
            <path d="M 10 -56 Q 17 -52 24 -56" fill="none" stroke={INK} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <circle cx={-17 + lookX * 0.4} cy={-56} r={5} fill="#2C2019" />
            <circle cx={17 + lookX * 0.4} cy={-56} r={5} fill="#2C2019" />
            <circle cx={-19 + lookX * 0.4} cy={-58} r={1.8} fill="#FFFFFF" />
            <circle cx={15 + lookX * 0.4} cy={-58} r={1.8} fill="#FFFFFF" />
          </g>
        )}
        {/* Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-28} rx={5.5 + m * 3.5} ry={2.5 + m * 5} fill="#9A4E4E" stroke={INK} strokeWidth={2.2} />
        ) : (
          <path d="M -10 -29 Q 0 -20 10 -29" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        )}
        {/* Fluffy brown hair */}
        <path
          d="M -44 -64 C -48 -116, 48 -116, 44 -64 L 34 -74 L 22 -60 L 8 -78 L -8 -58 L -22 -76 L -36 -60 Z"
          fill="#5B3F2E"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

// ============================================================================
// WEBTOON FRIEND 2: SINTA (SHORT BOB HAIR, LAVENDER CARDIGAN, WARM SMILE)
// ============================================================================
export const WebtoonSinta: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lookX?: number;
  frame: number;
}> = ({ x, y, scale = 1, lookX = -4, frame }) => {
  const breathe = Math.sin(frame * 0.07 + 2.1) * 2.1;
  const blink = (frame + 62) % 122 >= 118;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      <ellipse cx={0} cy={220} rx={56} ry={11} fill="rgba(16,18,28,0.2)" />
      {/* Back short bob hair */}
      <path d="M -46 -158 C -56 -115, -54 -72, -40 -58 L 40 -58 C 54 -72, 56 -115, 46 -158 Z" fill="#2E262E" stroke={INK} strokeWidth={3.4} />
      {/* Skirt & Legs */}
      <path d="M -26 84 L -24 190 L -8 190 L -6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
      <path d="M 26 84 L 24 190 L 8 190 L 6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
      <ellipse cx={-16} cy={196} rx={16} ry={8.5} fill="#44384A" stroke={INK} strokeWidth={3} />
      <ellipse cx={16} cy={196} rx={16} ry={8.5} fill="#44384A" stroke={INK} strokeWidth={3} />
      <path d="M -38 24 L 38 24 L 50 102 Q 0 108 -50 102 Z" fill="#4E586B" stroke={INK} strokeWidth={3.5} />
      {/* Soft Lavender Cardigan + White Inner Tee */}
      <path d="M -40 -94 L 40 -94 L 42 30 Q 0 36 -42 30 Z" fill="#A99BC4" stroke={INK} strokeWidth={3.5} />
      <rect x={-14} y={-94} width={28} height={122} fill="#FAF8F4" stroke={INK} strokeWidth={2.8} />
      {/* Arms */}
      <path d="M -40 -86 Q -56 -22 -44 38" fill="none" stroke="#A99BC4" strokeWidth={20} strokeLinecap="round" />
      <path d="M -40 -86 Q -56 -22 -44 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M 40 -86 Q 56 -22 44 38" fill="none" stroke="#A99BC4" strokeWidth={20} strokeLinecap="round" />
      <path d="M 40 -86 Q 56 -22 44 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      {/* Head */}
      <g transform="translate(0, -96)">
        <rect x={-11} y={-22} width={22} height={26} rx={6} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path
          d="M -35 -74 C -35 -106, 35 -106, 35 -74 L 33 -50 C 28 -28, 12 -14, 0 -13 C -12 -14, -28 -28, -33 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
        />
        <ellipse cx={-20} cy={-44} rx={9} ry={4.5} fill="#F59FA4" opacity={0.45} />
        <ellipse cx={20} cy={-44} rx={9} ry={4.5} fill="#F59FA4" opacity={0.45} />
        {blink ? (
          <g>
            <path d="M -25 -56 Q -17 -52 -9 -56" fill="none" stroke={INK} strokeWidth={3} />
            <path d="M 9 -56 Q 17 -52 25 -56" fill="none" stroke={INK} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <circle cx={-17 + lookX * 0.4} cy={-56} r={6} fill="#362624" />
            <circle cx={17 + lookX * 0.4} cy={-56} r={6} fill="#362624" />
            <circle cx={-19 + lookX * 0.4} cy={-59} r={2.2} fill="#FFFFFF" />
            <circle cx={15 + lookX * 0.4} cy={-59} r={2.2} fill="#FFFFFF" />
          </g>
        )}
        <path d="M -8 -28 Q 0 -21 8 -28" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        {/* Bob Bangs */}
        <path
          d="M -42 -64 C -44 -114, 44 -114, 42 -64 L 30 -72 L 16 -58 L 0 -74 L -16 -58 L -32 -72 Z"
          fill="#2E262E"
          stroke={INK}
          strokeWidth={3.4}
        />
        <circle cx={0} cy={-41} r={1.2} fill={SKIN_SHADE} />
      </g>
    </g>
  );
};

// ============================================================================
// SILHOUETTE PASSERBY FOR CROWDED EVENING STREET / BUS STOP CONTRAST
// ============================================================================
export const CrowdPasserby: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  frame: number;
}> = ({ x, y, scale = 1, color = "#24303F", frame }) => {
  const bob = Math.abs(Math.sin(frame * 0.22)) * 6;
  return (
    <g transform={`translate(${x}, ${y - bob}) scale(${scale})`} opacity={0.55}>
      <circle cx={0} cy={-130} r={26} fill={color} />
      <path d="M -32 -98 Q 0 -106 32 -98 L 36 28 L -36 28 Z" fill={color} />
      <rect x={-26} y={24} width={18} height={115} rx={8} fill={color} />
      <rect x={8} y={24} width={18} height={115} rx={8} fill={color} />
    </g>
  );
};

// ============================================================================
// PHONE CALL POPUP ("Ibu · Panggilan Berlangsung")
// ============================================================================
export const IbuPhoneCallPopup: React.FC<{
  opacity: number;
  ended?: boolean;
  frame: number;
}> = ({ opacity, ended = false, frame }) => {
  if (opacity <= 0.01) return null;
  const pulse = 1 + Math.sin(frame * 0.16) * 0.08;
  return (
    <div
      style={{
        position: "absolute",
        top: 155,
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
          width: 470,
          backgroundColor: "rgba(20, 26, 38, 0.94)",
          border: "2.5px solid rgba(244, 197, 66, 0.45)",
          borderRadius: 34,
          padding: "26px 34px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            width: 74,
            height: 74,
            borderRadius: 99,
            backgroundColor: ended ? "#5A3A3E" : "#3E7A5B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: ended ? "scale(1)" : `scale(${pulse})`,
            fontSize: 34,
            color: "#FFFDF8",
            fontFamily: "sans-serif",
            fontWeight: 800,
          }}
        >
          {ended ? "✕" : "☎"}
        </div>
        <div>
          <div style={{ color: "#FFFDF8", fontSize: 34, fontWeight: 800, fontFamily: "'Segoe UI', sans-serif" }}>
            Ibu
          </div>
          <div style={{ color: ended ? "#D98A8A" : "#9EE0B5", fontSize: 24, fontWeight: 600, fontFamily: "'Segoe UI', sans-serif", marginTop: 4 }}>
            {ended ? "Panggilan berakhir" : "Panggilan berlangsung · 00:42"}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// FOLDED HANDWRITTEN NOTE FROM IBU (ENDING)
// ============================================================================
export const IbuNoteCard: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.01) return null;
  const sc = interpolate(progress, [0, 1], [0.84, 1], {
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
        transform: `scale(${sc}) rotate(-1.2deg)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 820,
          backgroundColor: "#F5EDD8",
          padding: "62px 56px",
          borderRadius: 8,
          boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
          border: "1px solid rgba(120,100,74,0.25)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.16) 50%, transparent 50.4%), linear-gradient(0deg, transparent 49.6%, rgba(120,100,74,0.16) 50%, transparent 50.4%)",
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            fontSize: 41,
            lineHeight: 1.6,
            color: "#2C251F",
          }}
        >
          <div>Nak,</div>
          <div style={{ marginTop: 14 }}>kamu nggak harus selalu kelihatan kuat.</div>
          <div>Kalau hari ini terlalu berat,</div>
          <div>berhenti sebentar nggak apa-apa.</div>
          <div style={{ marginTop: 14 }}>Pulanglah kapan pun kamu capek.</div>
          <div style={{ textAlign: "right", marginTop: 26, color: "#8B7D6B", fontSize: 38 }}>— Ibu</div>
        </div>
      </div>
    </div>
  );
};
