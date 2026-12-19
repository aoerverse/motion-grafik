import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { AOER_V3_PALETTE } from "./AOERCharacters2D";
import { GraceeV3, IanV3, RandyV3 } from "./AOERDramaV3";

// ============================================================================
// 1. PURE-V3 ENVIRONMENTS FOR ACTS 8 & 10
// ============================================================================

/** Act 8 Montase 1 — Bright Gym with Mirror Wall & Dumbbell Rack */
export const AVGymRoomV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#D9DFE6" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1380} fill="#DCE2E8" />
      <rect x={0} y={1380} width={1080} height={540} fill="#464E59" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      {/* Gym Mirror Wall */}
      <rect x={70} y={280} width={540} height={820} rx={8} fill="#B8CADE" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <polygon points="70,380 340,280 460,280 70,480" fill="rgba(255,255,255,0.22)" />
      {/* Tall Window on Right */}
      <rect x={670} y={260} width={340} height={740} rx={6} fill="#A7CEE8" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <line x1={840} y1={260} x2={840} y2={1000} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <line x1={670} y1={630} x2={1010} y2={630} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <polygon points="670,260 1010,260 580,1380 180,1380" fill="rgba(255, 245, 210, 0.18)" />
      {/* Dumbbell Rack */}
      <rect x={95} y={1140} width={480} height={240} rx={8} fill="#2F3640" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      {[155, 245, 335, 425, 515].map((dx) => (
        <g key={dx} transform={`translate(${dx}, 1190)`}>
          <rect x={-22} y={-8} width={12} height={28} rx={3} fill="#181C24" />
          <rect x={10} y={-8} width={12} height={28} rx={3} fill="#181C24" />
          <rect x={-10} y={2} width={20} height={8} fill="#8C99AA" />
        </g>
      ))}
      {/* Subtle floating gym light */}
      <circle cx={540} cy={140} r={45 + Math.sin(frame * 0.04) * 3} fill="rgba(255, 240, 190, 0.25)" />
    </svg>
  </AbsoluteFill>
);

/** Act 8 Montase 2 — Corporate Office Waiting Lobby */
export const AVOfficeWaitingV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E5E7EB" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1380} fill="#E6E9EE" />
      <rect x={0} y={1380} width={1080} height={540} fill="#B8BFC9" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      {/* Glass Corporate Partition & City Skyline */}
      <rect x={80} y={250} width={920} height={740} rx={8} fill="#BDD3E6" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <rect x={140} y={520} width={140} height={470} fill="#9AB3C9" />
      <rect x={320} y={400} width={170} height={590} fill="#8CA6BE" />
      <rect x={540} y={480} width={150} height={510} fill="#9AB3C9" />
      <rect x={740} y={360} width={190} height={630} fill="#849FB8" />
      <line x1={540} y1={250} x2={540} y2={990} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      {/* Waiting Bench */}
      <rect x={190} y={1260} width={700} height={120} rx={12} fill="#465466" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <circle cx={880} cy={190} r={34 + Math.sin(frame * 0.04) * 2} fill="rgba(255,255,255,0.35)" />
    </svg>
  </AbsoluteFill>
);

/** Act 8 Montase 3a — Modern Office Workspace with Background Coworkers */
export const AVOfficeWorkV3: React.FC<{ frame: number; night?: boolean }> = ({
  frame,
  night = false,
}) => (
  <AbsoluteFill style={{ backgroundColor: night ? "#1C2536" : "#E5DFD5" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1380} fill={night ? "#1E283B" : "#EAE4DA"} />
      <rect x={0} y={1380} width={1080} height={540} fill={night ? "#141B29" : "#9E8268"} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      {/* Office Window */}
      <rect x={120} y={240} width={840} height={560} rx={8} fill={night ? "#233654" : "#A9CCE6"} stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <line x1={540} y1={240} x2={540} y2={800} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      {night &&
        [180, 260, 340, 420, 620, 700, 780, 860].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={610 + (i % 3) * 45}
            r={6}
            fill="#FFE29A"
            opacity={0.55 + Math.sin(frame * 0.05 + i) * 0.25}
          />
        ))}

      {/* Background Office Row — 2 Additional Coworkers at Computers */}
      {[
        { cx: 215, hair: "#3A2C24", shirt: "#4A627A", bob: Math.sin(frame * 0.09) * 2 },
        { cx: 865, hair: "#222630", shirt: "#6D5466", bob: Math.sin(frame * 0.09 + 1.4) * 2 },
      ].map((cw, idx) => (
        <g key={idx} transform={`translate(${cw.cx}, 1090)`}>
          {/* Coworker Head & Torso */}
          <g transform={`translate(0, ${cw.bob})`}>
            <rect x={-34} y={-20} width={68} height={95} rx={14} fill={cw.shirt} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
            <circle cx={0} cy={-56} r={34} fill="#F5DFCE" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
            <path d="M -36 -58 C -36 -94 36 -94 36 -58 C 20 -68 -20 -68 -36 -58 Z" fill={cw.hair} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
            <circle cx={-11} cy={-52} r={3.5} fill={AOER_V3_PALETTE.ink} />
            <circle cx={11} cy={-52} r={3.5} fill={AOER_V3_PALETTE.ink} />
          </g>
          {/* Coworker Desk & Glowing Monitor */}
          <rect x={-110} y={45} width={220} height={24} rx={4} fill="#7B614C" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={-52} y={-10} width={104} height={58} rx={6} fill="#2B3547" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={-44} y={-2} width={88} height={42} rx={3} fill="#93C4ED" opacity={0.78} />
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

/** Act 8 — Bright Olympic Swimming Pool with Lane Ropes & Animated Ripples */
export const AVSwimmingPoolV3: React.FC<{ frame: number }> = ({ frame }) => {
  const waveShift = (frame * 5) % 240;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2C8CC9" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* Poolside Deck & Sunlit Glass Wall at Top */}
        <rect x={0} y={0} width={1080} height={660} fill="#E4EDF4" />
        <rect x={70} y={140} width={940} height={360} rx={8} fill="#A7D4F2" stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
        <rect x={0} y={660} width={1080} height={110} fill="#D9D4C9" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

        {/* Deep Vibrant Swimming Pool Water */}
        <rect x={0} y={770} width={1080} height={1150} fill="#2D96D6" />
        <rect x={0} y={1180} width={1080} height={740} fill="#227EB8" opacity={0.65} />

        {/* Animated Pool Lane Ropes */}
        {[960, 1380, 1660].map((ly) => (
          <g key={ly}>
            <line x1={0} y1={ly} x2={1080} y2={ly} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="34 24" opacity={0.8} />
            <line x1={0} y1={ly} x2={1080} y2={ly} stroke="#E06458" strokeWidth={8} strokeDasharray="12 46" strokeDashoffset={22} opacity={0.85} />
          </g>
        ))}

        {/* Shimmering Water Ripples */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M ${-120 + ((i * 220 - waveShift + 1320) % 1320)} ${860 + i * 145} Q ${-60 + ((i * 220 - waveShift + 1320) % 1320)} ${846 + i * 145} ${((i * 220 - waveShift + 1320) % 1320)} ${860 + i * 145}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.42)"
            strokeWidth={4}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Reusable Sleek Aerodynamic Sport Car SVG (Showroom & Sunset Parking) */
const SportCarVector: React.FC<{ frame: number; headlights?: boolean }> = ({
  frame,
  headlights = false,
}) => (
  <g>
    <ellipse cx={0} cy={46} rx={228} ry={19} fill="rgba(12,16,24,0.34)" />
    {/* Rear GT Sport Spoiler */}
    <path d="M -216 -14 L -185 -14 L -175 -42 L -222 -42 Z" fill="#181C24" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
    {/* Low Aggressive Aerodynamic Sport Coupe Body */}
    <path
      d="M -215 16 L -198 -16 L -110 -58 L 58 -58 L 152 -20 L 222 -2 L 226 36 L -215 36 Z"
      fill="#1E2738"
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    {/* Metallic Gold Racing Accent Stripe */}
    <path d="M -185 8 L 195 14" fill="none" stroke="#D4A857" strokeWidth={4} opacity={0.85} />
    {/* Sleek Tinted Coupe Windshield */}
    <path d="M -98 -48 L 48 -48 L 122 -18 L -145 -18 Z" fill="#8AB8D9" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
    {/* Sharp LED Headlight + Red Taillight */}
    <polygon points="188,-4 222,2 218,12 184,8" fill="#FFF7C8" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
    {headlights && (
      <polygon points="222,2 410,-22 410,44 220,14" fill="rgba(255, 245, 195, 0.24)" />
    )}
    <rect x={-215} y={-2} width={22} height={11} rx={3} fill="#E64B4B" />
    {/* Sport Alloy Wheels with Red Brake Calipers */}
    {[-130, 134].map((wx) => (
      <g key={wx} transform={`translate(${wx}, 36)`}>
        <circle cx={0} cy={0} r={34} fill="#12161E" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
        <circle cx={0} cy={0} r={19} fill="#9BA8BA" />
        <circle cx={6} cy={0} r={6} fill="#D94B4B" />
        <circle cx={Math.cos(frame * 0.3) * 10} cy={Math.sin(frame * 0.3) * 10} r={2.8} fill="#FFFFFF" opacity={0.7} />
      </g>
    ))}
  </g>
);

/** Act 8 Montase 3b — Sport Car Showroom / Keys Handover */
export const AVShowroomCarV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E4E8EE" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1340} fill="#E7ECF2" />
      <rect x={0} y={1340} width={1080} height={580} fill="#9BA4B2" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      {[240, 540, 840].map((lx, i) => (
        <g key={lx}>
          <rect x={lx - 90} y={120} width={180} height={18} rx={9} fill="#FFFFFF" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <polygon
            points={`${lx - 70},138 ${lx + 70},138 ${lx + 150},1340 ${lx - 150},1340`}
            fill="rgba(255, 250, 230, 0.16)"
            opacity={0.85 + Math.sin(frame * 0.04 + i) * 0.1}
          />
        </g>
      ))}
      <g transform="translate(650, 1285) scale(1.88)">
        <SportCarVector frame={frame} />
      </g>
    </svg>
  </AbsoluteFill>
);

/** Act 8 Montase 4 — Inside Ian's Car on a Rainy Night */
export const AVRainyCarInteriorV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#0F1624" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Night Rainy City Backdrop through Windshield */}
      <rect x={0} y={0} width={1080} height={1240} fill="#142034" />
      {/* Blurred City Streetlamp Bokeh outside Windshield */}
      {[
        { cx: 180, cy: 480, r: 52, c: "#F2C572" },
        { cx: 380, cy: 560, r: 38, c: "#E07A5F" },
        { cx: 690, cy: 520, r: 56, c: "#F2C572" },
        { cx: 880, cy: 460, r: 42, c: "#9CC5EB" },
        { cx: 520, cy: 640, r: 34, c: "#FFFFFF" },
      ].map((b, i) => (
        <circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r={b.r}
          fill={b.c}
          opacity={0.22 + Math.sin(frame * 0.04 + i) * 0.06}
        />
      ))}

      {/* Raindrops & Streaks on Windshield */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const rx = 60 + (i * 92) % 980;
        const ry = 120 + ((frame * 12 + i * 87) % 1020);
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx - 8}
            y2={ry + 34}
            stroke="rgba(195, 224, 250, 0.42)"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        );
      })}

      {/* Car Roof Pillar & Rearview Mirror */}
      <path d="M 0 0 L 1080 0 L 1080 160 L 0 160 Z" fill="#0D121C" />
      <rect x={430} y={150} width={220} height={58} rx={14} fill="#1E2736" stroke="#3B485E" strokeWidth={3} />

      {/* Car Dashboard & Steering Wheel Silhouette at Bottom */}
      <path d="M 0 1240 Q 540 1160 1080 1240 L 1080 1920 L 0 1920 Z" fill="#121824" stroke="#2D384B" strokeWidth={4} />
      <circle cx={340} cy={1490} r={195} fill="none" stroke="#273142" strokeWidth={24} />
      <circle cx={340} cy={1490} r={46} fill="#1E2636" stroke="#39465C" strokeWidth={4} />
      <line x1={165} y1={1490} x2={515} y2={1490} stroke="#273142" strokeWidth={18} />
      <line x1={340} y1={1490} x2={340} y2={1675} stroke="#273142" strokeWidth={18} />
    </svg>
  </AbsoluteFill>
);

/** Act 10 — Golden Sunset Cafe Parking Lot with Driving-Away Car */
export const AVSunsetParkingV3: React.FC<{ frame: number; carX: number }> = ({
  frame,
  carX,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#E8A87C" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Warm Sunset Gradient Bands */}
      <rect x={0} y={0} width={1080} height={520} fill="#5C6B8A" />
      <rect x={0} y={420} width={1080} height={420} fill="#C97B63" opacity={0.82} />
      <rect x={0} y={760} width={1080} height={480} fill="#E9B87A" opacity={0.85} />
      {/* Glowing Setting Sun */}
      <circle cx={840} cy={880} r={115} fill="#FFF1C2" opacity={0.92} />
      <circle cx={840} cy={880} r={210} fill="rgba(255, 241, 194, 0.24)" />

      {/* Distant Cafe Building Silhouette on Left */}
      <rect x={0} y={780} width={380} height={480} fill="#363C4A" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <rect x={45} y={880} width={260} height={240} rx={6} fill="#F4C77B" opacity={0.78} stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />

      {/* Parking Lot Asphalt & Golden Horizon Reflection */}
      <rect x={0} y={1240} width={1080} height={680} fill="#3A3F4D" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <line x1={0} y1={1480} x2={1080} y2={1480} stroke="#D4A857" strokeWidth={5} strokeDasharray="48 34" opacity={0.65} />

      {/* Marsel's Big Sleek Sport Car driving smoothly into the sunset */}
      <g transform={`translate(${carX}, 1390) scale(1.82)`}>
        <SportCarVector frame={frame} headlights />
      </g>
    </svg>
  </AbsoluteFill>
);

/** Foreground Cafe Cup with Bold "AMERICANO 4 SHOT" Label & Rising Steam */
export const V3Americano4ShotCup: React.FC<{ frame: number }> = ({ frame }) => (
  <g transform="translate(540, 1345)">
    {/* Rising Steam Wisps */}
    {[-16, 0, 16].map((sx, idx) => (
      <path
        key={sx}
        d={`M ${sx} -86 Q ${sx + Math.sin(frame * 0.08 + idx) * 8} -112 ${sx} -136`}
        fill="none"
        stroke="rgba(255, 255, 255, 0.55)"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    ))}
    {/* Tall Cafe Cup */}
    <path d="M -52 -74 L 52 -74 L 40 36 L -40 36 Z" fill="#FAF6EE" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-58} y={-88} width={116} height={16} rx={6} fill="#2A3240" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
    {/* Dark Coffee Sleeve with Clear Label */}
    <rect x={-48} y={-44} width={96} height={54} rx={4} fill="#252D3B" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
    <text x={0} y={-20} textAnchor="middle" fill="#FAF7F0" fontSize={14} fontWeight={800} fontFamily="sans-serif">
      AMERICANO
    </text>
    <text x={0} y={-2} textAnchor="middle" fill="#D4A857" fontSize={15} fontWeight={900} fontFamily="sans-serif">
      4 SHOT
    </text>
  </g>
);

// ============================================================================
// 2. 100% PURE-V3 IN-WORLD MOBILE UI POPUPS (IG STORY, CHAT, EMAIL, GALLERY)
// ============================================================================

/** Babak 3 & 4 — 100% Pure-V3 Vector Instagram Story of Gracee & Randy at the Mall */
export const V3InstagramStoryPopup: React.FC<{
  frame: number;
  opacity: number;
  zoom?: number;
  caption?: string;
  timeAgo?: string;
}> = ({ frame, opacity, zoom = 1, caption = "Weekend stroll ✨", timeAgo = "12m" }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        top: 170,
        opacity,
        backgroundColor: "#141822",
        borderRadius: 28,
        border: "3px solid #D4A857",
        overflow: "hidden",
        boxShadow: "0 20px 55px rgba(0, 0, 0, 0.55)",
      }}
    >
      {/* IG Story Top Progress Bar + Header */}
      <div style={{ padding: "14px 20px 10px" }}>
        <div style={{ height: 4, backgroundColor: "rgba(255,255,255,0.22)", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ width: "68%", height: "100%", backgroundColor: "#FFFFFF" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              backgroundColor: "#D4A857",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "sans-serif",
              fontWeight: 800,
              fontSize: 18,
              color: "#181C24",
            }}
          >
            G
          </div>
          <div style={{ fontFamily: "sans-serif", fontSize: 22, fontWeight: 700, color: "#FAF7F0" }}>
            gracee.ay <span style={{ fontWeight: 400, opacity: 0.65, marginLeft: 8 }}>{timeAgo}</span>
          </div>
        </div>
      </div>

      {/* Pure-V3 Vector Mall Photo of Gracee & Randy Laughing Together */}
      <div style={{ height: 520, overflow: "hidden", position: "relative" }}>
        <svg
          viewBox="0 0 800 520"
          width="100%"
          height="100%"
          style={{ transform: `scale(${zoom})`, transformOrigin: "50% 55%" }}
        >
          {/* Warm Mall Interior Backdrop */}
          <rect x={0} y={0} width={800} height={380} fill="#F1E6D6" />
          <rect x={0} y={380} width={800} height={140} fill="#C8B9A6" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          {/* Mall Shopfront Windows */}
          <rect x={40} y={70} width={220} height={260} rx={8} fill="#B8D4E8" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          <rect x={290} y={70} width={220} height={260} rx={8} fill="#F5D7B2" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          <rect x={540} y={70} width={220} height={260} rx={8} fill="#B8D4E8" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          {/* Gracee & Randy smiling happily side-by-side */}
          <GraceeV3 x={300} y={455} scale={1.38} facing="right" view="front" pose="boba" expression="laugh" frame={frame} />
          <RandyV3 x={495} y={455} scale={1.42} facing="left" view="front" pose="idle" varsity frame={frame} />
        </svg>
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 24,
            padding: "8px 16px",
            borderRadius: 12,
            backgroundColor: "rgba(18, 24, 36, 0.72)",
            color: "#FFFFFF",
            fontFamily: "sans-serif",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

/** Babak 3 — IG DM Live Typing & Deleting Animation */
export const V3TypingDeleteChatPopup: React.FC<{
  localFrame: number;
  opacity: number;
}> = ({ localFrame, opacity }) => {
  if (opacity <= 0.01) return null;
  const fullMsg = "Besok jadi berangkat bareng?";
  // 0..42: typing forward; 42..68: pause; 68..105: deleting backward
  const typedLen =
    localFrame < 42
      ? Math.round(interpolate(localFrame, [0, 42], [0, fullMsg.length], { extrapolateRight: "clamp" }))
      : localFrame < 68
        ? fullMsg.length
        : Math.round(interpolate(localFrame, [68, 105], [fullMsg.length, 0], { extrapolateRight: "clamp" }));
  const shownText = fullMsg.slice(0, typedLen);
  const showCursor = Math.floor(localFrame / 10) % 2 === 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        right: 100,
        top: 230,
        opacity,
        backgroundColor: "#141B26",
        borderRadius: 24,
        border: "2.5px solid rgba(145, 180, 220, 0.38)",
        padding: 24,
        boxShadow: "0 18px 48px rgba(0, 0, 0, 0.52)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, color: "#FAF7F0", borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: 12 }}>
        Gracee ✨ <span style={{ fontSize: 18, fontWeight: 400, color: "#8FA4BE", marginLeft: 8 }}>Instagram Direct</span>
      </div>
      {/* Unanswered previous message from Ian */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 22 }}>
        <div style={{ backgroundColor: "#265C4B", color: "#FAF7F0", padding: "14px 20px", borderRadius: "18px 18px 4px 18px", fontSize: 22 }}>
          Udah nyampe rumah, Grace?
          <div style={{ fontSize: 15, opacity: 0.65, textAlign: "right", marginTop: 4 }}>Terkirim • Belum dibalas</div>
        </div>
      </div>
      {/* Input Box with Live Typing -> Deleting */}
      <div
        style={{
          marginTop: 28,
          backgroundColor: "#1E2838",
          borderRadius: 26,
          padding: "16px 22px",
          border: "1.5px solid rgba(255,255,255,0.18)",
          fontSize: 24,
          color: shownText ? "#FFFFFF" : "#6D7F96",
          minHeight: 34,
        }}
      >
        {shownText || "Tulis pesan..."}
        {showCursor && <span style={{ color: "#D4A857", marginLeft: 2 }}>|</span>}
      </div>
    </div>
  );
};

/** Babak 4 — WhatsApp Waiting for Reply (22:15 -> 23:07) */
export const V3WaitingWhatsAppPopup: React.FC<{
  clockText: string;
  sentYet: boolean;
  opacity: number;
}> = ({ clockText, sentYet, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        right: 100,
        top: 220,
        opacity,
        backgroundColor: "#131C26",
        borderRadius: 24,
        border: "2.5px solid rgba(145, 180, 220, 0.35)",
        padding: 24,
        boxShadow: "0 18px 48px rgba(0,0,0,0.55)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: 12 }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: "#FAF7F0" }}>Gracee ✨</div>
        <div style={{ fontFamily: "monospace", fontSize: 24, fontWeight: 700, color: "#9EC5EC" }}>{clockText}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 18 }}>
        <div style={{ alignSelf: "flex-start", backgroundColor: "#222E3C", color: "#E6ECF5", padding: "12px 18px", borderRadius: 16, fontSize: 21 }}>
          Hahaha besok traktir es teh ya!
        </div>
        <div style={{ alignSelf: "flex-end", backgroundColor: "#1F5747", color: "#FAF7F0", padding: "12px 18px", borderRadius: 16, fontSize: 21 }}>
          Siap bos 😄
        </div>
        {sentYet && (
          <div style={{ alignSelf: "flex-end", backgroundColor: "#1F5747", color: "#FAF7F0", padding: "14px 20px", borderRadius: 16, fontSize: 23, marginTop: 8 }}>
            Lagi ngapain?
            <div style={{ fontSize: 15, opacity: 0.7, textAlign: "right", marginTop: 4 }}>22:15 ✓✓</div>
          </div>
        )}
      </div>
    </div>
  );
};

/** Babak 8 Montase 2 — Email Rejection -> Job Accepted Call Card */
export const V3CareerStatusPopup: React.FC<{
  mode: "rejected" | "accepted";
  opacity: number;
}> = ({ mode, opacity }) => {
  if (opacity <= 0.01) return null;
  const isAccepted = mode === "accepted";
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 210,
        opacity,
        backgroundColor: isAccepted ? "#163529" : "#222733",
        borderRadius: 24,
        border: `3px solid ${isAccepted ? "#52C48A" : "#C96A6A"}`,
        padding: "24px 28px",
        boxShadow: "0 18px 46px rgba(0,0,0,0.45)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 2, color: isAccepted ? "#7CE0AA" : "#E69595", textTransform: "uppercase" }}>
        {isAccepted ? "Panggilan Masuk • HRD" : "Kotak Masuk • Lamaran Kerja"}
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: "#FAF7F0", marginTop: 10 }}>
        {isAccepted ? "Selamat! Anda Diterima Bekerja" : "Mohon Maaf, Belum Dapat Melanjutkan"}
      </div>
      <div style={{ fontSize: 22, color: "#CFD8E6", marginTop: 8, lineHeight: 1.4 }}>
        {isAccepted
          ? "Kami menantikan kontribusi Anda mulai hari Senin."
          : "Terima kasih telah melamar. Tetap semangat untuk kesempatan berikutnya."}
      </div>
    </div>
  );
};

/** Babak 7 & 8 Montase 4 — 100% Pure-V3 Vector School Photo in Mobile Gallery */
export const V3VectorGalleryPopup: React.FC<{
  frame: number;
  opacity: number;
}> = ({ frame, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        right: 130,
        top: 220,
        opacity,
        backgroundColor: "#141A24",
        borderRadius: 24,
        border: "3px solid #D4A857",
        overflow: "hidden",
        boxShadow: "0 20px 52px rgba(0,0,0,0.58)",
      }}
    >
      <div
        style={{
          padding: "14px 22px",
          display: "flex",
          justifyContent: "space-between",
          color: "#FAF7F0",
          fontFamily: "sans-serif",
          fontSize: 20,
          fontWeight: 600,
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <span>← Galeri</span>
        <span style={{ color: "#D4A857" }}>Masa SMA • Kenangan</span>
      </div>
      <svg viewBox="0 0 800 500" width="100%" height="460">
        <rect x={0} y={0} width={800} height={380} fill="#E5DAC9" />
        <rect x={0} y={380} width={800} height={120} fill="#B88E5E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <rect x={440} y={60} width={300} height={260} rx={6} fill="#A5CBEB" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
        <polygon points="440,60 740,60 400,500 120,500" fill="rgba(255, 240, 190, 0.22)" />
        <IanV3 x={295} y={445} scale={1.45} facing="right" view="front" pose="idle" expression="happy" scrawnyAcne frame={frame} />
        <GraceeV3 x={495} y={445} scale={1.42} facing="left" view="front" pose="wave" expression="laugh" frame={frame} />
      </svg>
    </div>
  );
};
