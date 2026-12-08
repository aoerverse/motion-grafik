import React from "react";
import { AbsoluteFill } from "remotion";
import { AOER_V3_PALETTE, AVGoldMonogram } from "./AOERCharacters2D";

export type AOERTimeOfDay = "day" | "sunset" | "night";

/**
 * Animated Cloud Shape matching Sheet 2 Scene Elements
 */
export const AVCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  tint?: string;
}> = ({ x, y, scale = 1, opacity = 0.92, tint = "#FFFFFF" }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M -68 18 C -82 18 -90 8 -86 -4 C -82 -16 -68 -18 -58 -14 C -52 -32 -30 -40 -12 -30 C 4 -44 34 -38 42 -16 C 58 -18 72 -8 70 8 C 68 18 58 20 46 20 Z"
      fill={tint}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
  </g>
);

/**
 * Outlined Tree + Shrub from Sheet 1 & Sheet 2 Scene Elements
 */
export const AVTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Trunk */}
    <path
      d="M -7 0 L -5 -82 L 5 -82 L 8 0 Z"
      fill="#6C5344"
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
    />
    <path
      d="M -2 -58 L -20 -82 M 2 -52 L 18 -74"
      stroke="#6C5344"
      strokeWidth={4.5}
      strokeLinecap="round"
    />
    {/* Canopy */}
    <circle
      cx={-22}
      cy={-96}
      r={30}
      fill={AOER_V3_PALETTE.foliageDark}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
    />
    <circle
      cx={22}
      cy={-94}
      r={28}
      fill={AOER_V3_PALETTE.foliageDark}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
    />
    <circle
      cx={0}
      cy={-122}
      r={36}
      fill={AOER_V3_PALETTE.foliageMid}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
    />
    <ellipse
      cx={-8}
      cy={-130}
      rx={16}
      ry={12}
      fill={AOER_V3_PALETTE.foliageLight}
      opacity={0.75}
    />
  </g>
);

/**
 * Full-screen Sky + City Skyline Backdrop (Day / Sunset / Night)
 * Directly matches the 3 skyline variations on Reference Sheet 2.
 */
export const AOERSkyBackdrop: React.FC<{
  timeOfDay?: AOERTimeOfDay;
  frame?: number;
  horizonY?: number;
  showCity?: boolean;
}> = React.memo(
  ({ timeOfDay = "day", frame = 0, horizonY = 1040, showCity = true }) => {
    const isNight = timeOfDay === "night";
    const isSunset = timeOfDay === "sunset";

    const skyGrad = isNight
      ? `linear-gradient(180deg, ${AOER_V3_PALETTE.skyNightTop} 0%, ${AOER_V3_PALETTE.skyNightMid} 52%, ${AOER_V3_PALETTE.skyNightLow} 100%)`
      : isSunset
        ? `linear-gradient(180deg, ${AOER_V3_PALETTE.skySunsetTop} 0%, ${AOER_V3_PALETTE.skySunsetMid} 54%, ${AOER_V3_PALETTE.skySunsetLow} 100%)`
        : `linear-gradient(180deg, ${AOER_V3_PALETTE.skyDayTop} 0%, ${AOER_V3_PALETTE.skyDayMid} 55%, ${AOER_V3_PALETTE.skyDayLow} 100%)`;

    const buildings = [
      { x: 20, w: 92, h: 310 },
      { x: 120, w: 110, h: 420 },
      { x: 242, w: 86, h: 270 },
      { x: 340, w: 126, h: 470 },
      { x: 478, w: 96, h: 330 },
      { x: 586, w: 118, h: 440 },
      { x: 716, w: 94, h: 295 },
      { x: 822, w: 122, h: 455 },
      { x: 956, w: 108, h: 350 },
    ];

    const cloudOffset1 = ((frame * 0.35) % 1350) - 180;
    const cloudOffset2 = ((frame * 0.22 + 540) % 1350) - 180;

    return (
      <AbsoluteFill style={{ background: skyGrad, overflow: "hidden" }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Sun / Moon */}
          {isNight && (
            <g>
              <circle cx={840} cy={285} r={54} fill="#FBF4DC" opacity={0.94} />
              <circle cx={840} cy={285} r={96} fill="#FBF4DC" opacity={0.12} />
              {[
                { x: 165, y: 180 },
                { x: 310, y: 120 },
                { x: 515, y: 215 },
                { x: 675, y: 145 },
                { x: 945, y: 205 },
                { x: 230, y: 360 },
                { x: 610, y: 310 },
              ].map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  r={2.5 + (idx % 2)}
                  fill="#FFF7DC"
                  opacity={0.45 + 0.4 * Math.sin(frame * 0.06 + idx)}
                />
              ))}
            </g>
          )}

          {isSunset && (
            <g>
              <circle cx={540} cy={horizonY - 120} r={140} fill="#FCE3B4" opacity={0.35} />
              <circle cx={540} cy={horizonY - 120} r={85} fill="#FFF2D6" opacity={0.75} />
            </g>
          )}

          {/* Drifting Clouds for Day / Sunset */}
          {!isNight && (
            <g>
              <AVCloud
                x={cloudOffset1}
                y={220}
                scale={1.35}
                tint={isSunset ? "#F6DFC6" : "#FFFFFF"}
              />
              <AVCloud
                x={cloudOffset2}
                y={355}
                scale={1.05}
                tint={isSunset ? "#F3CFB4" : "#F7FBFF"}
              />
            </g>
          )}

          {/* City Skyline Silhouette Layer */}
          {showCity && (
            <g>
              {buildings.map((b, i) => {
                const topY = horizonY - b.h;
                const fillColor = isNight
                  ? i % 2 === 0
                    ? "#1B253A"
                    : "#24314B"
                  : isSunset
                    ? i % 2 === 0
                      ? "#4F5773"
                      : "#636C8A"
                    : i % 2 === 0
                      ? "#89A0B8"
                      : "#A0B5CB";
                return (
                  <g key={i}>
                    <rect
                      x={b.x}
                      y={topY}
                      width={b.w}
                      height={b.h + 10}
                      fill={fillColor}
                      stroke={isNight ? "#121826" : AOER_V3_PALETTE.slateDark}
                      strokeWidth={2}
                    />
                    {/* Lit/reflective building windows */}
                    {[0, 1, 2, 3, 4, 5].map((row) =>
                      [0, 1, 2].map((col) => {
                        const lit = isNight && (i + row * 2 + col) % 3 === 0;
                        return (
                          <rect
                            key={`${row}-${col}`}
                            x={b.x + 14 + col * 24}
                            y={topY + 26 + row * 38}
                            width={14}
                            height={22}
                            rx={1.5}
                            fill={
                              lit
                                ? "#F4CF7B"
                                : isNight
                                  ? "rgba(255,255,255,0.06)"
                                  : "rgba(255,255,255,0.28)"
                            }
                          />
                        );
                      })
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Ground Plane below horizon */}
          <rect
            x={0}
            y={horizonY}
            width={1080}
            height={1920 - horizonY}
            fill={
              isNight
                ? "#1B2332"
                : isSunset
                  ? "#4B5063"
                  : "#556478"
            }
          />
          <line
            x1={0}
            y1={horizonY}
            x2={1080}
            y2={horizonY}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={3}
          />
        </svg>
      </AbsoluteFill>
    );
  }
);

/**
 * AVStudioBuilding — Modern glass office tower with gold AV emblem (Sheet 1 Bottom-Left).
 * Anchor (x, y) is bottom center ground contact.
 */
export const AVStudioBuilding: React.FC<{
  x: number;
  y: number;
  scale?: number;
  timeOfDay?: AOERTimeOfDay;
}> = ({ x, y, scale = 1, timeOfDay = "day" }) => {
  const glassColor =
    timeOfDay === "night"
      ? "#283952"
      : timeOfDay === "sunset"
        ? "#6F839E"
        : "#6B8BAE";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Main Concrete + Glass Wing */}
      <rect
        x={-220}
        y={-360}
        width={440}
        height={360}
        rx={4}
        fill="#CBD4DF"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={3}
      />
      {/* Right Receding Glass Section */}
      <rect
        x={-195}
        y={-330}
        width={255}
        height={300}
        fill={glassColor}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.5}
      />
      {/* Glass Mullions */}
      {[1, 2, 3].map((col) => (
        <line
          key={`vc-${col}`}
          x1={-195 + col * 64}
          y1={-330}
          x2={-195 + col * 64}
          y2={-30}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2}
        />
      ))}
      {[1, 2, 3].map((row) => (
        <line
          key={`hr-${row}`}
          x1={-195}
          y1={-330 + row * 75}
          x2={60}
          y2={-330 + row * 75}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2}
        />
      ))}
      {/* Right Dark Branding Panel with Gold AV Monogram */}
      <rect
        x={76}
        y={-340}
        width={124}
        height={340}
        fill={AOER_V3_PALETTE.charcoal}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.8}
      />
      <AVGoldMonogram x={138} y={-230} scale={2.3} strokeWidth={2.8} />
      {/* Ground Entrance Canopy */}
      <rect
        x={-85}
        y={-58}
        width={130}
        height={58}
        fill="#394657"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
      />
      <rect
        x={-105}
        y={-68}
        width={170}
        height={12}
        rx={2}
        fill={AOER_V3_PALETTE.slateMid}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.2}
      />
      {/* Flanking Trees */}
      <AVTree x={-255} y={0} scale={0.95} />
      <AVTree x={252} y={0} scale={0.85} />
    </g>
  );
};

/**
 * AVHouse2Story — Cozy 2-story home with balcony, fenced yard, and trees (Sheet 1 & 2).
 */
export const AVHouse2Story: React.FC<{
  x: number;
  y: number;
  scale?: number;
  timeOfDay?: AOERTimeOfDay;
}> = ({ x, y, scale = 1, timeOfDay = "day" }) => {
  const windowFill = timeOfDay === "night" ? "#F4CF7B" : "#7EA3C7";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Concrete Yard Wall */}
      <rect
        x={-220}
        y={-54}
        width={440}
        height={54}
        fill="#D6D2CA"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
      />
      {/* House Main Wall */}
      <rect
        x={-155}
        y={-275}
        width={310}
        height={275}
        fill="#EAE4D9"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={3}
      />
      {/* Pitched Roof */}
      <polygon
        points="-185,-270 0,-365 185,-270"
        fill="#6A615B"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* Mid Eave */}
      <rect
        x={-168}
        y={-146}
        width={336}
        height={16}
        fill="#7E756F"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.5}
      />
      {/* Balcony on Left Upper Floor */}
      <rect
        x={-135}
        y={-186}
        width={122}
        height={40}
        fill="none"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.8}
      />
      {[-110, -85, -60, -35].map((bx) => (
        <line
          key={bx}
          x1={bx}
          y1={-186}
          x2={bx}
          y2={-146}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2.2}
        />
      ))}
      {/* Windows */}
      <rect x={-115} y={-246} width={78} height={60} fill={windowFill} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
      <rect x={44} y={-246} width={74} height={60} fill={windowFill} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
      <rect x={-115} y={-112} width={86} height={64} fill={windowFill} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
      {/* Front Door */}
      <rect x={48} y={-112} width={64} height={112} fill="#7A5A46" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
      <circle cx={98} cy={-56} r={4} fill={AOER_V3_PALETTE.goldBright} />
      {/* Yard Gate */}
      <rect x={40} y={-58} width={82} height={58} fill="#464E59" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
      {/* Trees */}
      <AVTree x={-215} y={0} scale={1.05} />
      <AVTree x={210} y={0} scale={0.92} />
    </g>
  );
};

/**
 * AVStreetElements — Sidewalk railings, streetlamp, and foliage (Sheet 1 & 2).
 */
export const AVStreetScene: React.FC<{
  y: number;
  timeOfDay?: AOERTimeOfDay;
}> = ({ y, timeOfDay = "day" }) => {
  const lampLit = timeOfDay === "night" || timeOfDay === "sunset";
  return (
    <g transform={`translate(0, ${y})`}>
      {/* Curb & Roadway */}
      <rect x={0} y={0} width={1080} height={44} fill="#8D95A2" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
      {/* Street Fence */}
      <line x1={0} y1={-46} x2={1080} y2={-46} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      {[80, 200, 320, 440, 560, 680, 800, 920, 1020].map((px) => (
        <rect
          key={px}
          x={px}
          y={-52}
          width={8}
          height={52}
          fill={AOER_V3_PALETTE.slateDark}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={1.8}
        />
      ))}
      {/* Streetlamp */}
      <g transform="translate(880, 0)">
        <rect x={-5} y={-340} width={10} height={340} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
        <path d="M 0 -340 Q 0 -375 -45 -375" fill="none" stroke={AOER_V3_PALETTE.charcoal} strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={-48} cy={-370} rx={16} ry={7} fill={lampLit ? "#FFE399" : "#D4DBE6"} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
        {lampLit && (
          <polygon points="-64,-365 -32,-365 25,0 -120,0" fill="rgba(255, 226, 138, 0.16)" />
        )}
      </g>
      <AVTree x={145} y={0} scale={1.1} />
    </g>
  );
};

/**
 * AVWorkspaceRoom — Modern office/studio interior with wide skyline window,
 * wooden desk, monitor, ergonomic chair, bookshelf & AV wall emblem (Sheets 1 & 2).
 */
export const AVWorkspaceRoom: React.FC<{
  timeOfDay?: AOERTimeOfDay;
  floorY?: number;
}> = ({ timeOfDay = "day", floorY = 1280 }) => {
  const isNight = timeOfDay === "night";
  const wallColor = isNight ? "#2B3345" : "#CFD5DE";
  const floorColor = isNight ? "#232833" : "#7F8794";

  return (
    <AbsoluteFill>
      <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={780} showCity />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* Framing Interior Walls around Huge Window */}
        <path
          d={`M 0 0 H 1080 V ${floorY} H 0 Z M 85 180 H 995 V 820 H 85 Z`}
          fill={wallColor}
          fillRule="evenodd"
        />
        {/* Window Frame & Mullions */}
        <rect
          x={85}
          y={180}
          width={910}
          height={640}
          fill="none"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={6}
        />
        <line x1={388} y1={180} x2={388} y2={820} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
        <line x1={692} y1={180} x2={692} y2={820} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />

        {/* Wall Shelf + Gold AV Plaque on Left Wall */}
        <rect x={95} y={870} width={185} height={115} rx={6} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <AVGoldMonogram x={187} y={928} scale={1.4} strokeWidth={2.8} />

        {/* Floor */}
        <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill={floorColor} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

        {/* Potted Plants */}
        <g transform={`translate(145, ${floorY})`}>
          <path d="M -28 -68 L 28 -68 L 20 0 L -20 0 Z" fill="#C48F65" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <ellipse cx={-18} cy={-95} rx={16} ry={34} transform="rotate(-24 -18 -95)" fill={AOER_V3_PALETTE.foliageMid} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          <ellipse cx={16} cy={-92} rx={15} ry={32} transform="rotate(24 16 -92)" fill={AOER_V3_PALETTE.foliageDark} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          <ellipse cx={0} cy={-110} rx={15} ry={40} fill={AOER_V3_PALETTE.foliageLight} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
        </g>

        {/* Studio Desk + Dual Monitor + Ergonomic Chair */}
        <g transform={`translate(580, ${floorY})`}>
          {/* Desk */}
          <rect x={-230} y={-140} width={460} height={18} rx={3} fill="#7B5E4A" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
          <rect x={-210} y={-122} width={18} height={122} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          <rect x={110} y={-122} width={100} height={122} fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          {/* Monitor */}
          <rect x={-110} y={-268} width={220} height={112} rx={6} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={-100} y={-258} width={200} height={92} rx={3} fill={isNight ? "#334D6B" : "#9BBBE0"} />
          <rect x={-14} y={-156} width={28} height={16} fill={AOER_V3_PALETTE.slateMid} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
          {/* Office Chair in front */}
          <rect x={-48} y={-210} width={96} height={108} rx={18} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
          <rect x={-52} y={-95} width={104} height={22} rx={8} fill={AOER_V3_PALETTE.inkSoft} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <line x1={0} y1={-73} x2={0} y2={-16} stroke={AOER_V3_PALETTE.ink} strokeWidth={8} />
          <line x1={-46} y1={-12} x2={46} y2={-12} stroke={AOER_V3_PALETTE.ink} strokeWidth={7} strokeLinecap="round" />
        </g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * AVBedroomNight — Moody night bedroom with slatted venetian blinds,
 * bed, nightstand lamp, and AV wall art (Sheet 2 Indoor & Room).
 */
export const AVBedroomNight: React.FC<{ floorY?: number }> = ({
  floorY = 1280,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#1D2433" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Bedroom Walls */}
      <rect x={0} y={0} width={1080} height={floorY} fill="#252E40" />
      <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill="#181D29" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Moonlight Window with Venetian Blinds */}
      <rect x={560} y={240} width={380} height={470} rx={6} fill="#394E70" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((slat) => (
        <rect
          key={slat}
          x={570}
          y={258 + slat * 44}
          width={360}
          height={18}
          fill="#222A3A"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={1.6}
        />
      ))}
      {/* Moonlight beam across room */}
      <polygon points="560,710 940,710 720,1280 280,1280" fill="rgba(180, 210, 245, 0.08)" />

      {/* Framed AV Poster */}
      <rect x={140} y={420} width={220} height={270} rx={6} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />
      <AVGoldMonogram x={250} y={555} scale={2.1} strokeWidth={2.8} />

      {/* Bed */}
      <g transform={`translate(560, ${floorY})`}>
        <rect x={-350} y={-230} width={34} height={230} rx={4} fill="#363E4F" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
        <rect x={-320} y={-110} width={630} height={110} rx={10} fill="#3B4559" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
        {/* Mattress & Cozy Blankets */}
        <rect x={-312} y={-155} width={614} height={70} rx={14} fill={AOER_V3_PALETTE.cream} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
        <rect x={-120} y={-155} width={422} height={85} rx={14} fill="#505C73" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
        {/* Pillow */}
        <rect x={-292} y={-194} width={130} height={48} rx={16} fill="#FBF8F1" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
      </g>

      {/* Nightstand + Warm Bedside Lamp */}
      <g transform={`translate(130, ${floorY})`}>
        <rect x={-55} y={-130} width={110} height={130} rx={4} fill="#3E3632" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
        <circle cx={0} cy={-210} r={85} fill="rgba(245, 200, 120, 0.16)" />
        <polygon points="-28,-190 28,-190 18,-236 -18,-236" fill="#F5CF86" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
        <rect x={-5} y={-190} width={10} height={60} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
      </g>
    </svg>
  </AbsoluteFill>
);

/**
 * AVLivingSofaRoom — Comfortable living room with slate sofa, coffee table,
 * potted plant & wide window (Sheet 2 Sofa Prop).
 */
export const AVLivingSofaRoom: React.FC<{
  timeOfDay?: AOERTimeOfDay;
  floorY?: number;
}> = ({ timeOfDay = "sunset", floorY = 1260 }) => (
  <AbsoluteFill>
    <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={790} showCity />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <path
        d={`M 0 0 H 1080 V ${floorY} H 0 Z M 180 220 H 900 V 760 H 180 Z`}
        fill={timeOfDay === "night" ? "#262E3E" : "#D9D2C7"}
        fillRule="evenodd"
      />
      <rect x={180} y={220} width={720} height={540} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={6} />
      <line x1={540} y1={220} x2={540} y2={760} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill={timeOfDay === "night" ? "#1E2430" : "#6F685F"} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Center Dark-Slate Sofa */}
      <g transform={`translate(540, ${floorY})`}>
        <rect x={-260} y={-185} width={520} height={140} rx={24} fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <rect x={-285} y={-130} width={60} height={105} rx={16} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
        <rect x={225} y={-130} width={60} height={105} rx={16} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
        <rect x={-225} y={-95} width={220} height={58} rx={10} fill="#465266" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
        <rect x={5} y={-95} width={220} height={58} rx={10} fill="#465266" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
        {/* Legs */}
        <rect x={-245} y={-26} width={18} height={26} fill={AOER_V3_PALETTE.ink} />
        <rect x={227} y={-26} width={18} height={26} fill={AOER_V3_PALETTE.ink} />
      </g>
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

export type AVPropKind =
  | "laptop"
  | "phone"
  | "headphones"
  | "backpack"
  | "coffee"
  | "notebook"
  | "tote_bag"
  | "iced_coffee"
  | "cafe_cup"
  | "sling_bag";

/**
 * Standalone Vector Props matching Sheet 1 & Sheet 2 ("Props / Items").
 */
export const AVPropItem: React.FC<{
  kind: AVPropKind;
  x?: number;
  y?: number;
  scale?: number;
}> = ({ kind, x = 0, y = 0, scale = 1 }) => {
  const renderShape = () => {
    switch (kind) {
      case "laptop":
        return (
          <g>
            <polygon points="-42,0 38,0 52,-54 -28,-54" fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <AVGoldMonogram x={10} y={-27} scale={0.9} strokeWidth={2.5} />
            <polygon points="-56,14 34,14 40,2 -44,2" fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          </g>
        );
      case "phone":
        return (
          <g>
            <rect x={-20} y={-38} width={40} height={76} rx={8} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-15} y={-30} width={30} height={56} rx={4} fill="#8CAFD4" />
            <AVGoldMonogram x={0} y={-2} scale={0.62} strokeWidth={2.2} />
          </g>
        );
      case "headphones":
        return (
          <g>
            <path d="M -32 6 C -32 -42, 32 -42, 32 6" fill="none" stroke={AOER_V3_PALETTE.charcoal} strokeWidth={11} strokeLinecap="round" />
            <ellipse cx={-34} cy={12} rx={13} ry={22} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} />
            <ellipse cx={34} cy={12} rx={13} ry={22} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} />
          </g>
        );
      case "backpack":
        return (
          <g>
            <rect x={-32} y={-40} width={64} height={78} rx={18} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            <rect x={-24} y={6} width={48} height={24} rx={8} fill={AOER_V3_PALETTE.inkSoft} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <AVGoldMonogram x={0} y={-14} scale={0.85} strokeWidth={2.5} />
          </g>
        );
      case "coffee":
        return (
          <g>
            <path d="M -22 -24 L 22 -24 L 16 32 L -16 32 Z" fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-25} y={-33} width={50} height={11} rx={3} fill={AOER_V3_PALETTE.cream} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <AVGoldMonogram x={0} y={4} scale={0.75} strokeWidth={2.4} />
          </g>
        );
      case "tote_bag":
        return (
          <g>
            <path d="M -16 -24 C -16 -52, 16 -52, 16 -24" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M -16 -24 C -16 -52, 16 -52, 16 -24" fill="none" stroke={AOER_V3_PALETTE.oatCream} strokeWidth={3} strokeLinecap="round" />
            <path d="M -28 -24 L 28 -24 L 32 34 C 32 38 28 40 24 40 L -24 40 C -28 40 -32 38 -32 34 Z" fill={AOER_V3_PALETTE.oatCream} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} strokeLinejoin="round" />
          </g>
        );
      case "iced_coffee":
        return (
          <g>
            <path d="M 4 -24 L 10 -46" stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M -20 -18 L 20 -18 L 14 34 L -14 34 Z" fill="#D4C2AF" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
            <path d="M -19 -16 C -8 -20 6 -12 19 -16 L 14 34 L -14 34 Z" fill="#A68265" opacity={0.85} />
            <path d="M -22 -18 C -22 -30 22 -30 22 -18 Z" fill="rgba(235, 244, 252, 0.85)" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          </g>
        );
      case "cafe_cup":
        return (
          <g>
            <path d="M -22 -24 L 22 -24 L 16 32 L -16 32 Z" fill={AOER_V3_PALETTE.oatCream} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
            <path d="M -20 -6 L 20 -6 L 18 16 L -18 16 Z" fill="#7D5E4C" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
            <rect x={-25} y={-33} width={50} height={11} rx={3} fill={AOER_V3_PALETTE.white} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          </g>
        );
      case "sling_bag":
        return (
          <g>
            <path d="M -22 -22 C -32 -44, 32 -44, 22 -22" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} strokeLinecap="round" />
            <rect x={-28} y={-20} width={56} height={46} rx={10} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <path d="M -28 -6 L 0 4 L 28 -6" fill="none" stroke={AOER_V3_PALETTE.slateMid} strokeWidth={2.2} />
          </g>
        );
      default:
        return (
          <g>
            <rect x={-26} y={-36} width={52} height={72} rx={5} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <line x1={-16} y1={-36} x2={-16} y2={36} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.2} />
            <AVGoldMonogram x={5} y={0} scale={0.8} strokeWidth={2.4} />
          </g>
        );
    }
  };

  return <g transform={`translate(${x}, ${y}) scale(${scale})`}>{renderShape()}</g>;
};

/**
 * Animated Speech / Thought / Shock Bubble (Misc & UI Assets from Sheet 1 & 2)
 */
export const AVSpeechBubble: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  text?: string;
  lines?: string[];
  fontSize?: number;
  tail?: "left" | "right";
  scale?: number;
  opacity?: number;
}> = ({
  x,
  y,
  width = 220,
  height = 74,
  text = "...",
  lines,
  fontSize = 23,
  tail = "left",
  scale = 1,
  opacity = 1,
}) => {
  const hw = width / 2;
  const hh = height / 2;
  const tailX = tail === "left" ? -hw + 42 : hw - 42;
  const tailTipX = tail === "left" ? tailX - 16 : tailX + 16;
  const renderedLines = lines && lines.length > 0 ? lines : [text];
  const lineGap = fontSize * 1.24;
  const firstLineY = -((renderedLines.length - 1) * lineGap) / 2 + fontSize * 0.34;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={-hw}
        y={-hh}
        width={width}
        height={height}
        rx={22}
        fill={AOER_V3_PALETTE.white}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.8}
      />
      <polygon
        points={`${tailX - 10},${hh - 2} ${tailX + 10},${hh - 2} ${tailTipX},${hh + 18}`}
        fill={AOER_V3_PALETTE.white}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <line
        x1={tailX - 8}
        y1={hh - 2}
        x2={tailX + 8}
        y2={hh - 2}
        stroke={AOER_V3_PALETTE.white}
        strokeWidth={4}
      />
      {renderedLines.map((line, idx) => (
        <text
          key={`bline-${idx}`}
          x={0}
          y={firstLineY + idx * lineGap}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={700}
          fill={AOER_V3_PALETTE.ink}
          fontFamily='"Plus Jakarta Sans", "Inter", system-ui, sans-serif'
        >
          {line}
        </text>
      ))}
    </g>
  );
};
