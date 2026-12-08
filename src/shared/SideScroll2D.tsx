import React from "react";
import { interpolate } from "remotion";
import { DRAMA_FONTS } from "./DarkDrama2D";

/**
 * =============================================================================
 * SIDE-SCROLLING & ELEVATED REVEAL 2D ENGINE (AOERVERSE ORIGINAL)
 * =============================================================================
 * Matte-paper Dusty Powder-Blue / Slate-Blue parallax world with lantern
 * traveler, detour cliff trail, hidden broken bridge reveal, and wide camera.
 */

export function getDetourGroundY(worldX: number): number {
  // Flat timber trail to detour gate (0..1240) -> Uphill winding cliff path (1240..2980) -> High overlook plateau (2980..4200)
  if (worldX <= 1240) return 1340;
  if (worldX <= 2150) {
    return interpolate(worldX, [1240, 2150], [1340, 1010], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (worldX <= 2980) {
    return interpolate(worldX, [2150, 2980], [1010, 690], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return 690;
}

export function getDetourSlopeDeg(worldX: number): number {
  const dx = 18;
  const dy = getDetourGroundY(worldX + dx) - getDetourGroundY(worldX - dx);
  return (Math.atan2(dy, dx * 2) * 180) / Math.PI;
}

/**
 * Full-anatomy AOERVERSE Traveler with flowing Terracotta scarf & warm lantern.
 * Feet rest cleanly at local (0, 0).
 */
export const LanternTravelerFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  walkPhase?: number;
  walking?: boolean;
  tiredLean?: number; // 0..1 when frustrated or climbing steep slope
  holdingLantern?: boolean;
  lookBack?: boolean;
  facingLeft?: boolean;
  showFrustration?: boolean;
  opacity?: number;
}> = React.memo(
  ({
    x,
    y,
    scale = 1,
    walkPhase = 0,
    walking = true,
    tiredLean = 0,
    holdingLantern = true,
    lookBack = false,
    facingLeft = false,
    showFrustration = false,
    opacity = 1,
  }) => {
    if (opacity <= 0.005) return null;

    const swing = walking ? Math.sin(walkPhase) : 0;
    const bob = walking ? Math.abs(Math.sin(walkPhase)) * 5 : 0;
    const frontLegDeg = swing * 22;
    const backLegDeg = -swing * 22;
    const backArmDeg = swing * 16;
    const torsoLean = tiredLean * 8 + (walking ? 3 : 0);
    const scarfFlutter = Math.sin(walkPhase * 1.4) * (walking ? 9 : 3);

    const coatColor = "#1C2430";
    const pantsColor = "#141A24";
    const scarfColor = "#D97F3E";
    const skinColor = "#E6D2BE";

    return (
      <g
        transform={`translate(${x}, ${y - bob}) scale(${facingLeft ? -scale : scale}, ${scale})`}
        opacity={opacity}
      >
        {/* Ground shadow */}
        <ellipse
          cx={0}
          cy={bob + 4}
          rx={44}
          ry={10}
          fill="rgba(10, 16, 26, 0.42)"
        />

        {/* Back Leg */}
        <g transform={`translate(-4, -148) rotate(${backLegDeg})`}>
          <rect
            x={-11}
            y={0}
            width={20}
            height={144}
            rx={9}
            fill="#10151E"
            stroke="#0A0E14"
            strokeWidth={3}
          />
          <ellipse cx={3} cy={146} rx={16} ry={7} fill="#2A3444" />
        </g>

        {/* Flowing Terracotta Scarf Tail behind neck */}
        <path
          d={`M -10 -255 Q ${-54} ${-245 + scarfFlutter} ${-82} ${-225 - scarfFlutter * 0.6} L ${-74} ${-208 - scarfFlutter * 0.6} Q ${-44} ${-226 + scarfFlutter} -6 -238 Z`}
          fill={scarfColor}
          stroke="#14181E"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Back Arm */}
        <g transform={`translate(-8, -242) rotate(${backArmDeg})`}>
          <path
            d="M 0 0 L -14 56 L -6 102"
            fill="none"
            stroke="#161C26"
            strokeWidth={15}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={-6} cy={104} r={6.5} fill={skinColor} />
        </g>

        {/* Front Leg */}
        <g transform={`translate(4, -148) rotate(${frontLegDeg})`}>
          <rect
            x={-10}
            y={0}
            width={21}
            height={144}
            rx={9}
            fill={pantsColor}
            stroke="#0A0E14"
            strokeWidth={3}
          />
          <ellipse cx={5} cy={146} rx={17} ry={7.5} fill="#364254" />
        </g>

        {/* Torso + Scarf Collar + Head */}
        <g transform={`translate(0, -145) rotate(${torsoLean})`}>
          {/* Coat Torso */}
          <path
            d="M -27 -112 C -29 -120, 29 -120, 27 -112 L 24 8 L -24 8 Z"
            fill={coatColor}
            stroke="#0A0E14"
            strokeWidth={3.5}
          />

          {/* Scarf Collar */}
          <ellipse
            cx={0}
            cy={-114}
            rx={26}
            ry={11}
            fill={scarfColor}
            stroke="#14181E"
            strokeWidth={2.5}
          />

          {/* Head (Natural silhouette with subtle warm profile) */}
          <g transform={`translate(${lookBack ? -3 : 3}, -154) rotate(${tiredLean * 7})`}>
            <circle
              cx={0}
              cy={0}
              r={33}
              fill={skinColor}
              stroke="#14181E"
              strokeWidth={3.5}
            />
            <path
              d="M -32 -8 C -28 -39, 30 -39, 32 -8 C 16 -18, -10 -16, -32 -8 Z"
              fill="#14181E"
            />
          </g>

          {/* Front Arm holding Warm Amber Lantern */}
          {holdingLantern ? (
            <g>
              <path
                d="M 10 -100 L 34 -58 L 54 -64"
                fill="none"
                stroke={coatColor}
                strokeWidth={15}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={54} cy={-64} r={6.5} fill={skinColor} />
              {/* Lantern Handle & Frame */}
              <line x1={56} y1={-64} x2={56} y2={-46} stroke="#94A3B8" strokeWidth={2.5} />
              <circle cx={56} cy={-26} r={34} fill="rgba(245, 190, 124, 0.22)" />
              <rect
                x={44}
                y={-46}
                width={24}
                height={34}
                rx={6}
                fill="#1E293B"
                stroke="#F5BE7C"
                strokeWidth={2.5}
              />
              <circle cx={56} cy={-29} r={7} fill="#FCE6BD" />
            </g>
          ) : (
            <g transform={`translate(8, -98) rotate(${-swing * 16})`}>
              <path
                d="M 0 0 L 10 54 L 6 98"
                fill="none"
                stroke={coatColor}
                strokeWidth={15}
                strokeLinecap="round"
              />
              <circle cx={6} cy={100} r={6.5} fill={skinColor} />
            </g>
          )}
        </g>

        {/* Subtle Frustration Accent Marks (not cartoon bubble) */}
        {showFrustration && (
          <g transform="translate(8, -350)" stroke="#D97F3E" strokeWidth={3.5} strokeLinecap="round">
            <line x1={-12} y1={0} x2={-18} y2={-16} />
            <line x1={0} y1={-4} x2={0} y2={-22} />
            <line x1={12} y1={0} x2={18} y2={-16} />
          </g>
        )}
      </g>
    );
  }
);

LanternTravelerFigure.displayName = "LanternTravelerFigure";

/**
 * Dusty Powder-Blue -> Warm Amber Dawn Matte-Paper Sky & Distant Ridges
 */
export const DetourSkyBackdrop: React.FC<{
  frame: number;
  dawnProgress: number; // 0 = misty powder-blue, 1 = clear amber dawn
}> = React.memo(({ frame, dawnProgress }) => {
  const sunOpacity = interpolate(dawnProgress, [0.25, 0.8], [0, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sunY = interpolate(dawnProgress, [0.25, 1], [1050, 690], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g>
      <defs>
        <linearGradient id="detourMistSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F6980" />
          <stop offset="55%" stopColor="#7793AA" />
          <stop offset="100%" stopColor="#A6BFCE" />
        </linearGradient>
        <linearGradient id="detourWarmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5D778F" />
          <stop offset="58%" stopColor="#9DB2C2" />
          <stop offset="100%" stopColor="#E6C39A" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1080} height={1920} fill="url(#detourMistSky)" />
      <rect
        x={0}
        y={0}
        width={1080}
        height={1920}
        fill="url(#detourWarmSky)"
        opacity={dawnProgress}
      />

      {/* Rising Soft Amber Dawn Sun */}
      {sunOpacity > 0.01 && (
        <g opacity={sunOpacity}>
          <circle cx={720} cy={sunY} r={160} fill="rgba(245, 190, 124, 0.24)" />
          <circle cx={720} cy={sunY} r={74} fill="#F9DFB6" />
        </g>
      )}

      {/* Minimalist Flat Mist Bars (AOERVERSE signature) */}
      <g opacity={0.28} fill="#F7F2E8">
        <rect
          x={(220 - frame * 0.28 + 1400) % 1400 - 240}
          y={460}
          width={290}
          height={10}
          rx={5}
        />
        <rect
          x={(780 - frame * 0.22 + 1400) % 1400 - 240}
          y={610}
          width={230}
          height={8}
          rx={4}
        />
      </g>
    </g>
  );
});

DetourSkyBackdrop.displayName = "DetourSkyBackdrop";

/**
 * Matte-Paper Mountain World:
 * - Timber Trail -> Wooden Detour Gate -> Steep Winding Cliff Path -> Overlook Peak
 * - Hidden below in valley fog: Straight Bridge broken right over deep abyss!
 */
export const DetourMountainWorld: React.FC<{
  worldX: number;
  cameraYOffset: number;
  frame: number;
  mistClearProgress: number; // 0 = thick valley mist hiding abyss, 1 = mist parts revealing broken bridge
}> = React.memo(({ worldX, cameraYOffset, frame, mistClearProgress }) => {
  const screenXs: number[] = [];
  for (let sx = -750; sx <= 1950; sx += 45) {
    screenXs.push(sx);
  }

  // Main upper climbing cliff terrain ribbon (leaves valley chasm below y=1335 unobstructed!)
  const cliffPts = screenXs
    .map((sx) => `${sx},${getDetourGroundY(worldX + sx - 420)}`)
    .join(" ");
  const cliffUnderPts = [...screenXs]
    .reverse()
    .map((sx) => {
      const wx = worldX + sx - 420;
      const gy = getDetourGroundY(wx);
      const bottomY = wx <= 1240 ? 2850 : wx >= 2980 ? 2850 : gy + 105;
      return `${sx},${bottomY}`;
    })
    .join(" ");
  const cliffFillPts = `${cliffPts} ${cliffUnderPts}`;

  const farOffset = -(worldX * 0.16);
  const midOffset = -(worldX * 0.36);
  const fgOffset = -(worldX - 420);

  // Fog hovering over lower broken bridge fades gently as traveler climbs high
  const valleyFogOpacity = interpolate(mistClearProgress, [0, 0.72], [0.85, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic warm amber highlight on broken bridge edge during the reveal
  const abyssHighlight = interpolate(mistClearProgress, [0.25, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(0, ${cameraYOffset})`}>
      {/* Far Matte-Paper Slate Mountain Ridges (extends deep below valley floor) */}
      <g transform={`translate(${farOffset}, 0)`}>
        <path
          d="M -600 1650 L 180 1050 L 660 1280 L 1220 900 L 1780 1240 L 2350 860 L 3200 1650 L 3200 2850 L -600 2850 Z"
          fill="#526C83"
          opacity={0.62}
        />
        <path
          d="M -500 1700 L 420 1180 L 950 1350 L 1540 1040 L 2100 1310 L 2650 1010 L 3300 1700 L 3300 2850 L -500 2850 Z"
          fill="#3E546C"
          opacity={0.78}
        />
      </g>

      {/* Mid Layer Cypress / Mountain Silhouettes */}
      <g transform={`translate(${midOffset}, 0)`}>
        {[180, 560, 940, 1480, 1960, 2420].map((tx, idx) => (
          <g key={idx} transform={`translate(${tx}, 1340)`} opacity={0.42}>
            <polygon points="0,-240 -36,0 36,0" fill="#2A3C4E" />
          </g>
        ))}
      </g>

      {/* World-Anchored Lower Broken Straight Bridge & Deep Abyss */}
      <g transform={`translate(${fgOffset}, 0)`}>
        {/* Deep Abyss Chasm & Sloped Mountain Sides (1240..3050, extends past bottom viewport) */}
        <path
          d="M 1240 1340 L 1480 1560 L 1640 2850 L 2450 2850 L 2650 1540 L 3050 1420 L 3050 2850 L 1240 2850 Z"
          fill="#111A26"
        />
        {/* Natural Diagonal Cliff Slope under left bank (softens seam at x=1240) */}
        <polygon points="1240,1340 1540,2850 1240,2850" fill="#1C2837" />

        {/* Straight Timber/Stone Bridge leading over valley — SNAPS BROKEN at x = 1760! */}
        <g>
          {/* Left intact span extending from x=1240 to broken gap x=1760 */}
          <rect x={1240} y={1336} width={520} height={22} fill="#526C83" />
          <line x1={1240} y1={1336} x2={1760} y2={1336} stroke="#F7F2E8" strokeWidth={3} opacity={0.78} />
          <path
            d="M 1756 1336 L 1780 1346 L 1762 1358 L 1748 1358 Z"
            fill="#526C83"
          />
          {[1320, 1445, 1570, 1695].map((px, i) => (
            <rect key={i} x={px} y={1294} width={9} height={44} fill="#36485A" />
          ))}
          <line x1={1240} y1={1300} x2={1750} y2={1300} stroke="#CBD5E1" strokeWidth={4} opacity={0.75} />

          {/* Hanging broken planks at snap point (x=1760..1815) */}
          <line
            x1={1760}
            y1={1348}
            x2={1806}
            y2={1412}
            stroke="#D97F3E"
            strokeWidth={7}
            strokeLinecap="round"
          />

          {/* Distant collapsed right bridge end across the abyss (x: 2100..2650) */}
          <rect x={2100} y={1358} width={540} height={22} fill="#334659" opacity={0.88} />
          <line x1={2100} y1={1358} x2={2640} y2={1358} stroke="#94AFC3" strokeWidth={2.5} opacity={0.65} />
          <line x1={2108} y1={1324} x2={2635} y2={1324} stroke="#637D94" strokeWidth={4} opacity={0.7} />

          {/* Terracotta Warning Pulse on Broken Bridge Gap when Revealed */}
          {abyssHighlight > 0.02 && (
            <g transform="translate(1772, 1348)" opacity={abyssHighlight}>
              <circle
                cx={0}
                cy={0}
                r={46 + ((frame * 1.4) % 48)}
                fill="none"
                stroke="#F5BE7C"
                strokeWidth={3}
                opacity={1 - (((frame * 1.4) % 48) / 48)}
              />
              <circle cx={0} cy={0} r={11} fill="#D97F3E" stroke="#F7F2E8" strokeWidth={2.5} />
            </g>
          )}
        </g>

        {/* Valley Mist Band covering the straight bridge from below */}
        <g opacity={valleyFogOpacity}>
          <ellipse cx={1760} cy={1325} rx={440} ry={82} fill="#9DB4C5" />
          <ellipse cx={2080} cy={1360} rx={390} ry={68} fill="#88A1B5" />
        </g>
      </g>

      {/* Main Upper Cliff / Winding Detour Ledge (elevated stone ridge over valley) */}
      <polygon points={cliffFillPts} fill="#233242" opacity={0.98} />
      <polyline
        points={cliffPts}
        fill="none"
        stroke="#D97F3E"
        strokeWidth={5}
        opacity={0.75}
      />

      {/* Foreground World Props along Upper Detour Path */}
      <g transform={`translate(${fgOffset}, 0)`}>
        {/* Sleek Mountain Ridge Pillars under elevated climbing detour (keeps bridge gap clear) */}
        {[1520, 2260, 2760].map((px, idx) => {
          const py = getDetourGroundY(px);
          return (
            <rect
              key={idx}
              x={px - 11}
              y={py + 96}
              width={22}
              height={2900 - py}
              fill="#192534"
              opacity={0.78}
            />
          );
        })}

        {/* Detour Wooden Gate & Arrow Sign at x=1245 (clear of traveler at x=1085) */}
        <g transform="translate(1245, 1340)">
          {/* Timber Posts + Crossbar blocking straight bridge entrance */}
          <rect x={45} y={-95} width={12} height={95} fill="#4B3B30" />
          <rect x={145} y={-95} width={12} height={95} fill="#4B3B30" />
          <rect
            x={32}
            y={-78}
            width={138}
            height={22}
            rx={4}
            fill="#C86D44"
            stroke="#14181E"
            strokeWidth={3}
          />
          {/* Upward Detour Signpost */}
          <rect x={-5} y={-205} width={10} height={205} fill="#36485A" />
          <rect
            x={-76}
            y={-262}
            width={152}
            height={66}
            rx={12}
            fill="#1D2A38"
            stroke="#F5BE7C"
            strokeWidth={3}
          />
          {/* Diagonal Up-Right Arrow */}
          <path
            d="M -38 -216 L 12 -242"
            stroke="#F5BE7C"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <polygon points="4,-252 24,-248 14,-228" fill="#F5BE7C" />
          <text
            x={-22}
            y={-211}
            fill="#F7F2E8"
            fontFamily={DRAMA_FONTS.sans}
            fontSize={13}
            fontWeight={800}
            letterSpacing={1.2}
          >
            MEMUTAR
          </text>
        </g>

        {/* Stone Trail Milestones along Steep Climb */}
        {[1580, 1980, 2420, 2860, 3280].map((mx, i) => {
          const my = getDetourGroundY(mx);
          return (
            <g key={i} transform={`translate(${mx}, ${my})`}>
              <rect x={-8} y={-34} width={16} height={36} rx={4} fill="#4B5E73" />
              <circle cx={0} cy={-38} r={4} fill="#F5BE7C" opacity={0.8} />
            </g>
          );
        })}
      </g>
    </g>
  );
});

DetourMountainWorld.displayName = "DetourMountainWorld";

/**
 * Rolling Matte-Paper Ground Contour for EP040 (Hindsight Memory Lane)
 */
export function getHindsightGroundY(worldX: number): number {
  const gentleWave = Math.sin(worldX * 0.0022) * 24;
  if (worldX <= 2050) return 1340 + gentleWave;
  if (worldX <= 2600) {
    const base = interpolate(worldX, [2050, 2600], [1340, 1265], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return base + gentleWave * 0.5;
  }
  return 1265;
}

export function getHindsightSlopeDeg(worldX: number): number {
  const dx = 18;
  const dy = getHindsightGroundY(worldX + dx) - getHindsightGroundY(worldX - dx);
  return (Math.atan2(dy, dx * 2) * 180) / Math.PI;
}

/**
 * Hindsight Memory Lane World:
 * 1) x=760: Seated Conversation Table (animated chatting during VO-01, glows in hindsight)
 * 2) x=1140: Evening Home Cottage (walked past during "jalan pulang sore", glows in hindsight)
 * 3) x=1580: Future Target Horizon Arch (strided toward during "mata ke depan")
 * 4) x=2020: Empty Table & Friends Diverging in Opposite Directions ("meja gak seramai dulu")
 */
export const HindsightMemoryWorld: React.FC<{
  worldX: number;
  frame: number;
  hindsightGlow: number; // 0 = overlooked muted past, 1 = warmly lit golden memories
  showSeatedTraveler?: boolean; // true during "duduk sederhana, ngobrol sampai larut"
  chatActivity?: number; // 0..1 active gesturing/steam/conversation arcs
  friendsDivergeProgress?: number; // 0..1 two friends walking separate ways
  presentWarmth?: number; // 0..1 warm amber halo at traveler's present spot
  travelerX?: number;
}> = React.memo(
  ({
    worldX,
    frame,
    hindsightGlow,
    showSeatedTraveler = false,
    chatActivity = 0,
    friendsDivergeProgress = 0,
    presentWarmth = 0,
    travelerX = 2360,
  }) => {
    const screenXs: number[] = [];
    for (let sx = -1200; sx <= 2300; sx += 50) {
      screenXs.push(sx);
    }

    const groundPts = screenXs
      .map((sx) => `${sx},${getHindsightGroundY(worldX + sx - 540)}`)
      .join(" ");
    const groundFillPts = `${groundPts} 2300,2850 -1200,2850`;

    const farOffset = -(worldX * 0.16);
    const fgOffset = -(worldX - 540);

    const memoryPulse = 0.92 + 0.08 * Math.sin(frame * 0.08);
    const litFill = hindsightGlow > 0.1 ? "#F5BE7C" : "#6D859B";
    const litStroke = hindsightGlow > 0.1 ? "#D97F3E" : "#3E546C";
    const handWave = Math.sin(frame * 0.24) * 14 * chatActivity;
    const headBob = Math.sin(frame * 0.18) * 3 * chatActivity;
    const steamRise = (frame * 0.8) % 28;

    return (
      <g>
        {/* Far Matte-Paper Horizon Hills */}
        <g transform={`translate(${farOffset}, 0)`}>
          <path
            d="M -700 1650 L 120 1120 L 760 1300 L 1420 1060 L 2100 1280 L 2850 1040 L 3500 1650 L 3500 2850 L -700 2850 Z"
            fill="#526C83"
            opacity={0.55}
          />
          <path
            d="M -600 1700 L 380 1240 L 1060 1390 L 1780 1180 L 2540 1360 L 3280 1190 L 3650 1700 L 3650 2850 L -600 2850 Z"
            fill="#3E546C"
            opacity={0.72}
          />
        </g>

        {/* Main Ground Plane */}
        <polygon points={groundFillPts} fill="#233242" />
        <polyline
          points={groundPts}
          fill="none"
          stroke={hindsightGlow > 0.35 ? "#D97F3E" : "#526C83"}
          strokeWidth={4.5}
        />

        {/* World-Anchored Storytelling Scenes */}
        <g transform={`translate(${fgOffset}, 0)`}>
          {/* 1. COZY CONVERSATION TABLE (wx = 760) — Seated hangout & animated chat */}
          <g transform={`translate(760, ${getHindsightGroundY(760)})`}>
            {(hindsightGlow > 0.05 || chatActivity > 0.05) && (
              <circle
                cx={0}
                cy={-95}
                r={148 * memoryPulse}
                fill="rgba(245, 190, 124, 0.22)"
                opacity={Math.max(hindsightGlow, chatActivity * 0.75)}
              />
            )}

            {/* Hanging Warm Patio Bulb above Table */}
            <line x1={0} y1={-250} x2={0} y2={-215} stroke="#36485A" strokeWidth={3} />
            <circle
              cx={0}
              cy={-210}
              r={10}
              fill={chatActivity > 0.1 || hindsightGlow > 0.1 ? "#F5BE7C" : "#6D859B"}
            />

            {/* Wooden Table + 2 Coffee Mugs + Rising Steam */}
            <rect x={-52} y={-62} width={104} height={12} rx={4} fill="#5C4433" stroke="#14181E" strokeWidth={2.5} />
            <rect x={-6} y={-50} width={12} height={50} fill="#3B2C20" />
            <rect x={-28} y={-78} width={14} height={16} rx={3} fill="#F3EDE2" stroke="#14181E" strokeWidth={2} />
            <rect x={14} y={-78} width={14} height={16} rx={3} fill="#F3EDE2" stroke="#14181E" strokeWidth={2} />
            {(chatActivity > 0.1 || hindsightGlow > 0.2) && (
              <g opacity={(1 - steamRise / 28) * 0.7} stroke="#F5BE7C" strokeWidth={2.5} fill="none" strokeLinecap="round">
                <path d={`M -21 ${-84 - steamRise} Q -16 ${-92 - steamRise} -22 ${-100 - steamRise}`} />
                <path d={`M 21 ${-84 - steamRise} Q 26 ${-92 - steamRise} 20 ${-100 - steamRise}`} />
              </g>
            )}

            {/* Left Chair & Seated Protagonist (visible ONLY during Beat 2 sitting/chatting) */}
            <rect x={-110} y={-48} width={44} height={10} rx={3} fill="#36485A" />
            <rect x={-106} y={-38} width={8} height={38} fill="#192432" />
            {showSeatedTraveler && (
              <g transform="translate(-88, -48)">
                {/* Bent Legs */}
                <path d="M 4 0 L 28 2 L 32 45" fill="none" stroke="#141A24" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
                {/* Coat Torso */}
                <path d="M -20 -82 L 20 -82 L 16 0 L -16 0 Z" fill="#1C2430" stroke="#0A0E14" strokeWidth={3} />
                {/* Terracotta Scarf Collar + Tail */}
                <ellipse cx={0} cy={-84} rx={21} ry={9} fill="#D97F3E" stroke="#14181E" strokeWidth={2} />
                <path d="M -10 -80 Q -36 -66 -46 -46 L -38 -40 Q -25 -58 -6 -70 Z" fill="#D97F3E" />
                {/* Animated Gesturing Arm talking across table */}
                <path
                  d={`M 12 -74 L 38 -52 L 54 ${-68 - handWave}`}
                  fill="none"
                  stroke="#1C2430"
                  strokeWidth={13}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={54} cy={-68 - handWave} r={6} fill="#E6D2BE" />
                {/* Nodding Head */}
                <g transform={`translate(3, ${-116 + headBob})`}>
                  <circle cx={0} cy={0} r={27} fill="#E6D2BE" stroke="#14181E" strokeWidth={3} />
                  <path d="M -26 -6 C -22 -32, 24 -32, 26 -6 C 12 -14, -8 -12, -26 -6 Z" fill="#14181E" />
                </g>
              </g>
            )}

            {/* Right Bench & Two Chatting Friends */}
            <rect x={58} y={-48} width={96} height={10} rx={3} fill="#36485A" />
            <rect x={64} y={-38} width={8} height={38} fill="#192432" />
            <rect x={140} y={-38} width={8} height={38} fill="#192432" />
            {[78, 134].map((fx, i) => (
              <g key={i} transform={`translate(${fx}, -48)`}>
                <path
                  d="M -17 -76 L 17 -76 L 14 0 L -14 0 Z"
                  fill={chatActivity > 0.1 || hindsightGlow > 0.2 ? "#2D3F54" : "#1B2533"}
                  stroke={chatActivity > 0.1 || hindsightGlow > 0.2 ? "#7BC6D4" : "#3E546C"}
                  strokeWidth={2}
                />
                {i === 0 && chatActivity > 0.1 && (
                  <path
                    d={`M -12 -68 L -34 -50 L -46 ${-64 + handWave * 0.7}`}
                    fill="none"
                    stroke="#2D3F54"
                    strokeWidth={11}
                    strokeLinecap="round"
                  />
                )}
                <circle
                  cx={0}
                  cy={-104 - (i === 0 ? headBob * 0.8 : -headBob * 0.6)}
                  r={22}
                  fill={chatActivity > 0.1 || hindsightGlow > 0.2 ? "#E6D2BE" : "#7A8E9E"}
                />
              </g>
            ))}

            {/* Animated Conversation Ripples / Laugh Arcs */}
            {(chatActivity > 0.1 || hindsightGlow > 0.15) && (
              <g opacity={Math.max(chatActivity, hindsightGlow)} fill="#F5BE7C">
                <circle cx={-12} cy={-166 - Math.abs(headBob) * 1.5} r={5} />
                <circle cx={6} cy={-180 - Math.abs(headBob) * 2} r={6.5} />
                <circle cx={24} cy={-168 - Math.abs(headBob)} r={4.5} />
              </g>
            )}
          </g>

          {/* 2. EVENING HOME COTTAGE (wx = 1160) — Walked past during "jalan pulang sore" */}
          <g transform={`translate(1160, ${getHindsightGroundY(1160)})`}>
            {hindsightGlow > 0.05 && (
              <circle
                cx={0}
                cy={-85}
                r={138 * memoryPulse}
                fill="rgba(245, 190, 124, 0.22)"
                opacity={hindsightGlow}
              />
            )}
            <rect x={-72} y={-115} width={144} height={115} fill="#1B2736" stroke="#14181E" strokeWidth={3} />
            <polygon points="-88,-115 0,-182 88,-115" fill="#16202D" stroke="#14181E" strokeWidth={3} />
            <rect x={-44} y={-84} width={34} height={36} rx={4} fill={litFill} opacity={0.42 + hindsightGlow * 0.58} />
            <rect x={10} y={-84} width={34} height={36} rx={4} fill={litFill} opacity={0.42 + hindsightGlow * 0.58} />
            <rect x={-14} y={-42} width={28} height={42} fill="#111924" />
          </g>

          {/* 3. FUTURE TARGET GATE (wx = 1580) — Tall archway traveler walks cleanly under */}
          <g transform={`translate(1580, ${getHindsightGroundY(1580)})`}>
            {hindsightGlow > 0.05 && (
              <circle cx={0} cy={-210} r={120 * memoryPulse} fill="rgba(245, 190, 124, 0.16)" opacity={hindsightGlow} />
            )}
            <rect x={-76} y={-425} width={10} height={425} fill="#36485A" />
            <rect x={66} y={-425} width={10} height={425} fill="#36485A" />
            <rect x={-90} y={-442} width={180} height={28} rx={7} fill="#1D2A38" stroke="#7BC6D4" strokeWidth={2.5} />
            <text
              x={0}
              y={-424}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={13}
              fontWeight={800}
              letterSpacing={2}
            >
              MASA DEPAN
            </text>
          </g>

          {/* 4. EMPTY TABLE & FRIENDS WALKING SEPARATE WAYS (wx = 2000) */}
          <g transform={`translate(2000, ${getHindsightGroundY(2000)})`}>
            {hindsightGlow > 0.05 && (
              <circle cx={0} cy={-85} r={126 * memoryPulse} fill="rgba(245, 190, 124, 0.2)" opacity={hindsightGlow} />
            )}
            {/* Lonely half-empty table with 1 mug */}
            <rect x={-48} y={-58} width={96} height={11} rx={3} fill="#3E4E60" />
            <rect x={-6} y={-47} width={10} height={47} fill="#192432" />
            <rect x={-22} y={-72} width={12} height={14} rx={2} fill={litFill} opacity={0.7} />
            {/* Empty chairs on both sides */}
            <rect x={-96} y={-44} width={34} height={9} rx={2} fill="#2A394A" />
            <rect x={62} y={-44} width={34} height={9} rx={2} fill="#2A394A" />

            {/* Two muted friends walking away along background paths ("sibuk jalan masing-masing") */}
            {friendsDivergeProgress > 0.01 && (
              <>
                <g
                  transform={`translate(${-125 - friendsDivergeProgress * 165}, -26) scale(-0.68, 0.68)`}
                  opacity={0.78 - friendsDivergeProgress * 0.45}
                >
                  <path d="M -16 -125 L 16 -125 L 12 -52 L -12 -52 Z" fill={litStroke} />
                  <rect x={-12} y={-54} width={10} height={54} rx={4} fill="#141C27" />
                  <rect x={2} y={-54} width={10} height={54} rx={4} fill="#141C27" />
                  <circle cx={0} cy={-150} r={22} fill="#7A8E9E" />
                </g>
                <g
                  transform={`translate(${125 + friendsDivergeProgress * 165}, -26) scale(0.68, 0.68)`}
                  opacity={0.78 - friendsDivergeProgress * 0.45}
                >
                  <path d="M -16 -125 L 16 -125 L 12 -52 L -12 -52 Z" fill={litStroke} />
                  <rect x={-12} y={-54} width={10} height={54} rx={4} fill="#141C27" />
                  <rect x={2} y={-54} width={10} height={54} rx={4} fill="#141C27" />
                  <circle cx={0} cy={-150} r={22} fill="#7A8E9E" />
                </g>
              </>
            )}
          </g>

          {/* 5. Present Moment Warm Glow Halo at Traveler's Spot ("rasakan hangatnya") */}
          {presentWarmth > 0.02 && (
            <circle
              cx={travelerX}
              cy={getHindsightGroundY(travelerX) - 165}
              r={185 * memoryPulse}
              fill="rgba(245, 190, 124, 0.24)"
              opacity={presentWarmth}
            />
          )}
        </g>
      </g>
    );
  }
);

HindsightMemoryWorld.displayName = "HindsightMemoryWorld";

/**
 * Ground contour for EP041 (Emotional Home): flat -> slight calm rise to safe clearing
 */
export function getEmotionalHomeGroundY(worldX: number): number {
  if (worldX <= 1850) return 1340;
  if (worldX <= 2320) {
    return interpolate(worldX, [1850, 2320], [1340, 1290], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return 1290;
}

export function getEmotionalHomeSlopeDeg(worldX: number): number {
  const dx = 18;
  const dy =
    getEmotionalHomeGroundY(worldX + dx) - getEmotionalHomeGroundY(worldX - dx);
  return (Math.atan2(dy, dx * 2) * 180) / Math.PI;
}

/**
 * Text-synced Matte-Paper World for EP041 ("Pulang sebagai Perasaan Aman"):
 * 1) x=640: Closed Door House ("berdiri di depan pintu, tetap terasa asing")
 * 2) x=1140: Blueprint Wireframe House + Map Pin ("ALAMAT")
 * 3) x=1620: Watchful House Wall ("menyembunyikan lelah, takut salah bicara")
 * 4) x=2260: Warm Amber Clearing Bench + Listening Companion ("ruang aman jadi diri sendiri")
 */
export const EmotionalHomeWorld: React.FC<{
  worldX: number;
  frame: number;
  safetyGlow: number; // 0 = guarded cold slate, 1 = warm safe amber dusk
  showSeatedSafety?: boolean; // traveler sits calmly beside companion at x=2260
  guardRingOpacity?: number; // subtle tension aura around traveler in Acts 2-3
  travelerX?: number;
}> = React.memo(
  ({
    worldX,
    frame,
    safetyGlow,
    showSeatedSafety = false,
    guardRingOpacity = 0,
    travelerX = 540,
  }) => {
    const screenXs: number[] = [];
    for (let sx = -900; sx <= 2100; sx += 50) {
      screenXs.push(sx);
    }

    const groundPts = screenXs
      .map((sx) => `${sx},${getEmotionalHomeGroundY(worldX + sx - 540)}`)
      .join(" ");
    const groundFillPts = `${groundPts} 2100,2850 -900,2850`;

    const farOffset = -(worldX * 0.16);
    const fgOffset = -(worldX - 540);
    const pulse = 0.93 + 0.07 * Math.sin(frame * 0.09);

    return (
      <g>
        {/* Far Matte-Paper Ridges */}
        <g transform={`translate(${farOffset}, 0)`}>
          <path
            d="M -600 1650 L 160 1120 L 740 1290 L 1380 1050 L 2060 1260 L 2780 1040 L 3400 1650 L 3400 2850 L -600 2850 Z"
            fill="#526C83"
            opacity={0.55}
          />
          <path
            d="M -500 1700 L 400 1240 L 1040 1390 L 1740 1180 L 2460 1360 L 3200 1180 L 3500 1700 L 3500 2850 L -500 2850 Z"
            fill="#3E546C"
            opacity={0.72}
          />
        </g>

        {/* Ground Contour */}
        <polygon points={groundFillPts} fill="#233242" />
        <polyline
          points={groundPts}
          fill="none"
          stroke={safetyGlow > 0.35 ? "#D97F3E" : "#526C83"}
          strokeWidth={4.5}
        />

        <g transform={`translate(${fgOffset}, 0)`}>
          {/* 1. CLOSED FRONT DOOR HOUSE (wx = 660) — Cold & Distant Inside */}
          <g transform={`translate(660, ${getEmotionalHomeGroundY(660)})`}>
            <rect x={-95} y={-255} width={220} height={255} fill="#182230" stroke="#101720" strokeWidth={3.5} />
            <polygon points="-115,-255 15,-340 145,-255" fill="#131B26" stroke="#101720" strokeWidth={3.5} />
            {/* Closed Front Door on Left Edge Facing Traveler */}
            <rect x={-72} y={-165} width={64} height={165} rx={4} fill="#2A394C" stroke="#101720" strokeWidth={3} />
            <circle cx={-18} cy={-82} r={4.5} fill="#7BC6D4" />
            {/* Cool Alien Slate Windows */}
            <rect x={24} y={-195} width={54} height={54} rx={4} fill="#465C72" opacity={0.65} />
            <line x1={51} y1={-195} x2={51} y2={-141} stroke="#182230" strokeWidth={3} />
            <line x1={24} y1={-168} x2={78} y2={-168} stroke="#182230" strokeWidth={3} />
          </g>

          {/* 2. BLUEPRINT ADDRESS PIN HOUSE (wx = 1160) — "Bangunan vs Tempat Pulang" */}
          <g transform={`translate(1160, ${getEmotionalHomeGroundY(1160)})`}>
            <rect
              x={-84}
              y={-185}
              width={168}
              height={185}
              fill="rgba(123, 198, 212, 0.05)"
              stroke="#7BC6D4"
              strokeWidth={3}
              strokeDasharray="10 8"
            />
            <polygon
              points="-102,-185 0,-255 102,-185"
              fill="none"
              stroke="#7BC6D4"
              strokeWidth={3}
              strokeDasharray="10 8"
            />
            {/* Map Pin Marker Inside Blueprint */}
            <circle cx={0} cy={-110} r={22} fill="none" stroke="#7BC6D4" strokeWidth={3} />
            <circle cx={0} cy={-110} r={7} fill="#7BC6D4" />
            <text
              x={0}
              y={-42}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={16}
              fontWeight={800}
              letterSpacing={2.5}
            >
              ALAMAT
            </text>
          </g>

          {/* 3. WATCHFUL WALL / TENSE MASK WINDOWS (wx = 1640) — "Takut salah bicara / terus berjaga" */}
          <g transform={`translate(1640, ${getEmotionalHomeGroundY(1640)})`}>
            <rect x={-135} y={-230} width={270} height={230} fill="#16202D" stroke="#0E141C" strokeWidth={3} />
            {[-75, 0, 75].map((wx, idx) => (
              <g key={idx} transform={`translate(${wx}, -145)`}>
                <rect x={-22} y={-32} width={44} height={64} rx={4} fill="#2E4054" stroke="#526C83" strokeWidth={2.5} />
                <circle cx={0} cy={0} r={6} fill="#D97F3E" opacity={0.7} />
              </g>
            ))}
            {/* Subtle tension waves overhead */}
            <path
              d="M -65 -262 L -42 -278 L -20 -262 L 2 -278 L 24 -262 L 46 -278 L 68 -262"
              fill="none"
              stroke="#D97F3E"
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.72}
            />
          </g>

          {/* 4. WARM SAFE HEARTH BENCH & LISTENING COMPANION (wx = 2240) — "Ruang aman jadi diri sendiri" */}
          <g transform={`translate(2240, ${getEmotionalHomeGroundY(2240)})`}>
            {/* Expansive Golden Safety Halo */}
            {safetyGlow > 0.05 && (
              <circle
                cx={0}
                cy={-110}
                r={210 * pulse}
                fill="rgba(245, 190, 124, 0.24)"
                opacity={safetyGlow}
              />
            )}

            {/* Warm Streetlamp beside bench */}
            <rect x={-145} y={-285} width={9} height={285} fill="#1E2836" />
            <path d="M -140 -285 Q -105 -312 -72 -288" fill="none" stroke="#1E2836" strokeWidth={8} strokeLinecap="round" />
            <circle cx={-72} cy={-280} r={12} fill={safetyGlow > 0.2 ? "#FCE6BD" : "#6D859B"} />

            {/* Cozy Park Bench */}
            <rect x={-112} y={-56} width={224} height={13} rx={4} fill="#46596E" stroke="#14181E" strokeWidth={2.5} />
            <rect x={-102} y={-105} width={204} height={28} rx={5} fill="#36485A" stroke="#14181E" strokeWidth={2.5} />
            <rect x={-96} y={-44} width={11} height={44} fill="#192432" />
            <rect x={85} y={-44} width={11} height={44} fill="#192432" />

            {/* Calm Companion Seated on Right Half of Bench */}
            <g transform="translate(54, -56)">
              <path d="M -4 0 L -24 2 L -26 48" fill="none" stroke="#182230" strokeWidth={15} strokeLinecap="round" />
              <path d="M -20 -82 L 20 -82 L 16 0 L -16 0 Z" fill="#3B5166" stroke="#14181E" strokeWidth={3} />
              <circle cx={0} cy={-114} r={26} fill="#E6D2BE" stroke="#14181E" strokeWidth={3} />
              <path d="M -25 -118 C -21 -144, 23 -144, 25 -118 C 10 -126, -10 -124, -25 -118 Z" fill="#14181E" />
            </g>

            {/* Seated Protagonist on Left Half when arrived ("ruang aman") */}
            {showSeatedSafety && (
              <g transform="translate(-44, -56)">
                <path d="M 4 0 L 22 2 L 24 48" fill="none" stroke="#141A24" strokeWidth={15} strokeLinecap="round" />
                <path d="M -20 -84 L 20 -84 L 16 0 L -16 0 Z" fill="#1C2430" stroke="#0A0E14" strokeWidth={3} />
                <ellipse cx={0} cy={-86} rx={21} ry={9} fill="#D97F3E" stroke="#14181E" strokeWidth={2} />
                <circle cx={2} cy={-118} r={27} fill="#E6D2BE" stroke="#14181E" strokeWidth={3} />
                <path d="M -24 -124 C -20 -150, 26 -150, 28 -124 C 12 -132, -8 -130, -24 -124 Z" fill="#14181E" />
                {/* Glowing warm lantern resting beside feet */}
                <rect x={-64} y={24} width={22} height={30} rx={5} fill="#1E293B" stroke="#F5BE7C" strokeWidth={2.5} />
                <circle cx={-53} cy={39} r={6} fill="#FCE6BD" />
              </g>
            )}
          </g>

          {/* Subtle Tension / Guard Ring around Traveler while Walking Outside */}
          {guardRingOpacity > 0.02 && !showSeatedSafety && (
            <circle
              cx={travelerX}
              cy={getEmotionalHomeGroundY(travelerX) - 165}
              r={122}
              fill="none"
              stroke="#7BC6D4"
              strokeWidth={2.5}
              strokeDasharray="14 10"
              opacity={guardRingOpacity}
            />
          )}
        </g>
      </g>
    );
  }
);

EmotionalHomeWorld.displayName = "EmotionalHomeWorld";
