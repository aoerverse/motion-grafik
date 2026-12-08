import React from "react";
import { interpolate } from "remotion";
import { DRAMA_FONTS, DRAMA_PALETTE } from "./DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE KINETIC RELATIONSHIP & BREAKUP SCENES (PURE SVG)
 * =============================================================================
 * Text-synced, motion-rich 2D storytelling scenes for post-breakup narratives:
 * - LivingRoomSofaBreakup (Act 1: tense sigh -> partner stands & walks out)
 * - MemoryFilterContrast (Act 2: cold fight shards shatter -> warm laughing vignette)
 * - DinnerTableMemoryScene (Act 3: mid-bite spoon freeze -> music notes -> amber ghost)
 * - SunsetWindowPeaceScene (Act 4: walks to window -> curtain sway -> golden sunbeam)
 */

const FEMALE_COAT = "#C86D44"; // Burnt Terracotta sweater
const FEMALE_PANTS = "#263244";
const SKIN_LIGHT = "#EAD6C1";
const HAIR_DARK = "#171C24";
const EX_SHIRT = "#3B5166"; // Slate-Blue ex-partner
const EX_PANTS = "#1B2330";

/**
 * Helper: Seated Female Protagonist with animated head tilt & arm motion
 */
const SeatedFemaleProtagonist: React.FC<{
  x: number;
  y: number;
  headTiltDeg?: number;
  handToFace?: number; // 0 = hands on lap, 1 = hand resting softly on cheek/forehead
  leanRight?: number; // 0..1 leaning subtly toward empty space
}> = React.memo(({ x, y, headTiltDeg = 0, handToFace = 0, leanRight = 0 }) => {
  const armElbowX = interpolate(handToFace, [0, 1], [-42, -52]);
  const armElbowY = interpolate(handToFace, [0, 1], [-85, -138]);
  const handX = interpolate(handToFace, [0, 1], [-12, -26]);
  const handY = interpolate(handToFace, [0, 1], [-38, -178]);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Legs */}
      <rect x={-22} y={-28} width={16} height={88} rx={8} fill={FEMALE_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
      <rect x={6} y={-28} width={16} height={88} rx={8} fill={FEMALE_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
      <ellipse cx={-14} cy={62} rx={14} ry={6.5} fill="#D6CEC2" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
      <ellipse cx={14} cy={62} rx={14} ry={6.5} fill="#D6CEC2" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />

      <g transform={`rotate(${leanRight * 7}, 0, -30)`}>
        {/* Sweater Torso */}
        <path
          d="M -34 -148 L 34 -148 L 26 -28 L -26 -28 Z"
          fill={FEMALE_COAT}
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={4}
        />
        {/* Left animated arm (lap <-> face) */}
        <path
          d={`M -32 -136 L ${armElbowX} ${armElbowY} L ${handX} ${handY}`}
          fill="none"
          stroke={FEMALE_COAT}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M -32 -136 L ${armElbowX} ${armElbowY} L ${handX} ${handY}`}
          fill="none"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={handX} cy={handY} r={6.5} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />

        {/* Right arm resting on lap */}
        <path
          d="M 32 -136 L 48 -84 L 16 -38"
          fill="none"
          stroke={FEMALE_COAT}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 32 -136 L 48 -84 L 16 -38"
          fill="none"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={16} cy={-38} r={6.5} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />

        {/* Head + Ponytail */}
        <g transform={`translate(0, -195) rotate(${headTiltDeg})`}>
          <circle cx={0} cy={0} r={36} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
          <path
            d="M -34 -10 C -28 -42, 30 -42, 34 -10 C 14 -20, -12 -18, -34 -10 Z"
            fill={HAIR_DARK}
            stroke={DRAMA_PALETTE.outline}
            strokeWidth={2.5}
          />
          <path
            d="M -31 -8 Q -58 6 -46 38 Q -32 32 -26 14"
            fill={HAIR_DARK}
            stroke={DRAMA_PALETTE.outline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
});

SeatedFemaleProtagonist.displayName = "SeatedFemaleProtagonist";

/**
 * ACT 1: Living Room Sofa — Exhaustion Together -> Partner Stands & Walks Out
 */
export const LivingRoomSofaBreakup: React.FC<{
  frame: number;
  tenseSigh: number; // 0..1 exhaustion before breakup
  leaveProgress: number; // 0 = seated together, 0.35 = standing up, 1 = walked out right
  lookAtEmptySeat: number; // 0..1 female turns toward empty spot
}> = React.memo(({ frame, tenseSigh, leaveProgress, lookAtEmptySeat }) => {
  const lampSwayDeg = Math.sin(frame * 0.045) * 3.5;
  const exWalkPhase = leaveProgress * 18;
  const exStandOffset = interpolate(leaveProgress, [0, 0.28, 1], [0, -70, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exWalkX = interpolate(leaveProgress, [0.22, 1], [0, 470], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exOpacity = interpolate(leaveProgress, [0.75, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exWalking = leaveProgress > 0.24 && leaveProgress < 0.99;
  const doorSliverOpacity = interpolate(leaveProgress, [0.3, 0.65, 0.96], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g>
      {/* Subtle Swaying Overhead Pendant Lamp */}
      <g transform={`translate(540, 560) rotate(${lampSwayDeg})`}>
        <line x1={0} y1={-560} x2={0} y2={60} stroke="#232E3F" strokeWidth={4} />
        <polygon points="-46,100 46,100 22,60 -22,60" fill="#2A374B" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <circle cx={0} cy={104} r={14} fill="#F5BE7C" />
        <polygon
          points="-40,104 40,104 310,820 -310,820"
          fill="rgba(245, 190, 124, 0.09)"
        />
      </g>

      {/* Distant Doorway Sliver on Right when Partner Walks Out */}
      {doorSliverOpacity > 0.01 && (
        <g transform="translate(965, 1345)" opacity={doorSliverOpacity}>
          <rect x={-5} y={-360} width={85} height={360} fill="rgba(245, 190, 124, 0.16)" />
          <rect x={0} y={-360} width={8} height={360} fill="#46596E" />
        </g>
      )}

      {/* Minimalist Sofa centered at (540, 1240) */}
      <g transform="translate(540, 1240)">
        <ellipse cx={0} cy={135} rx={360} ry={26} fill="rgba(0,0,0,0.45)" />
        <rect x={-310} y={-90} width={620} height={185} rx={26} fill="#253345" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
        <rect x={-338} y={-35} width={64} height={155} rx={20} fill="#314257" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
        <rect x={274} y={-35} width={64} height={155} rx={20} fill="#314257" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
        {/* Left Seat Cushion */}
        <rect x={-275} y={35} width={270} height={78} rx={14} fill="#34465C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        {/* Right Seat Cushion (slightly brightened halo when left empty) */}
        <rect
          x={5}
          y={35}
          width={270}
          height={78}
          rx={14}
          fill={leaveProgress > 0.5 ? "#384B63" : "#34465C"}
          stroke={leaveProgress > 0.65 ? "rgba(245, 190, 124, 0.45)" : DRAMA_PALETTE.outline}
          strokeWidth={3}
        />
      </g>

      {/* Female Protagonist Seated on Left Side */}
      <SeatedFemaleProtagonist
        x={420}
        y={1285}
        headTiltDeg={tenseSigh * -8 + lookAtEmptySeat * 12}
        handToFace={Math.max(tenseSigh * 0.85, lookAtEmptySeat * 0.75)}
        leanRight={lookAtEmptySeat * 0.8}
      />

      {/* Male Ex-Partner: Initially Seated Tense -> Stands Up & Walks Away Right */}
      {exOpacity > 0.01 && (
        <g
          transform={`translate(${660 + exWalkX}, ${1285 + exStandOffset})`}
          opacity={exOpacity}
        >
          {/* Legs (bend when sitting -> straight walking strides when standing) */}
          {leaveProgress < 0.24 ? (
            <>
              <rect x={-22} y={-28} width={16} height={88} rx={8} fill={EX_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
              <rect x={6} y={-28} width={16} height={88} rx={8} fill={EX_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
              <ellipse cx={-14} cy={62} rx={14} ry={6.5} fill="#8D99AE" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
              <ellipse cx={14} cy={62} rx={14} ry={6.5} fill="#8D99AE" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
            </>
          ) : (
            <>
              <g transform={`translate(-4, -22) rotate(${exWalking ? Math.sin(exWalkPhase) * 22 : 0})`}>
                <rect x={-10} y={0} width={18} height={146} rx={8} fill={EX_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
                <ellipse cx={4} cy={148} rx={15} ry={7} fill="#8D99AE" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
              </g>
              <g transform={`translate(6, -22) rotate(${exWalking ? -Math.sin(exWalkPhase) * 22 : 0})`}>
                <rect x={-9} y={0} width={18} height={146} rx={8} fill="#141C27" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
                <ellipse cx={4} cy={148} rx={15} ry={7} fill="#6E7B91" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
              </g>
            </>
          )}

          {/* Torso */}
          <path d="M -34 -148 L 34 -148 L 24 -26 L -24 -26 Z" fill={EX_SHIRT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
          {/* Arms */}
          <path
            d={`M -32 -136 L -48 -84 L -18 -40`}
            fill="none"
            stroke={EX_SHIRT}
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M -32 -136 L -48 -84 L -18 -40`}
            fill="none"
            stroke={DRAMA_PALETTE.outline}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M 32 -136 L 52 ${-82 + Math.sin(exWalkPhase) * (exWalking ? 12 : 0)} L 24 -42`}
            fill="none"
            stroke={EX_SHIRT}
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M 32 -136 L 52 ${-82 + Math.sin(exWalkPhase) * (exWalking ? 12 : 0)} L 24 -42`}
            fill="none"
            stroke={DRAMA_PALETTE.outline}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Head */}
          <g transform={`translate(0, -195) rotate(${tenseSigh * 9})`}>
            <circle cx={0} cy={0} r={36} fill="#DFC9B4" stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
            <path
              d="M -34 -10 C -28 -42, 30 -42, 34 -10 C 16 -20, -12 -18, -34 -10 Z"
              fill={HAIR_DARK}
              stroke={DRAMA_PALETTE.outline}
              strokeWidth={2.5}
            />
          </g>
        </g>
      )}
    </g>
  );
});

LivingRoomSofaBreakup.displayName = "LivingRoomSofaBreakup";

/**
 * ACT 2: Rosy Retrospection Filter — Cold Fight Shards Shatter & Fade,
 *        Golden Warm Memory Medallion Expands with Animated Laughing Couple & Dust Motes
 */
export const MemoryFilterContrast: React.FC<{
  frame: number;
  shatterProgress: number; // 0 = cold shards present, 1 = scattered & vanished
  warmReveal: number; // 0..1 golden laughing memory expands & glows
}> = React.memo(({ frame, shatterProgress, warmReveal }) => {
  const coldOpacity = interpolate(shatterProgress, [0, 0.75], [0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const laughBob = Math.sin(frame * 0.25) * 4;
  const cupClink = Math.sin(frame * 0.16) * 5;

  const dustMotes = Array.from({ length: 14 }, (_, i) => ({
    x: 200 + ((i * 117) % 680),
    y: 1120 - ((frame * (1.8 + (i % 3) * 0.6) + i * 75) % 440),
    r: 2.5 + (i % 3) * 1.4,
    op: 0.35 + (i % 4) * 0.15,
  }));

  const coldShards = [
    { dx: -40, dy: -30, rot: -15, pts: "-36,-22 14,-34 26,18 -20,30" },
    { dx: 35, dy: -45, rot: 22, pts: "-24,-30 32,-12 18,28 -28,14" },
    { dx: -15, dy: 42, rot: 35, pts: "-30,-16 24,-24 34,20 -14,26" },
    { dx: 48, dy: 28, rot: -28, pts: "-20,-28 28,-18 22,26 -24,18" },
  ];

  return (
    <g>
      {/* Empty Sofa Below with Lone Protagonist Looking Up */}
      <g transform="translate(540, 1280) scale(0.92)">
        <ellipse cx={0} cy={135} rx={340} ry={24} fill="rgba(0,0,0,0.4)" />
        <rect x={-310} y={-90} width={620} height={185} rx={26} fill="#253345" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
        <rect x={-275} y={35} width={270} height={78} rx={14} fill="#34465C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <rect x={5} y={35} width={270} height={78} rx={14} fill="#34465C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
      </g>
      <SeatedFemaleProtagonist x={430} y={1320} headTiltDeg={-12} handToFace={0.35} />

      {/* RIGHT: Cold Exhaustion/Fight Shards Spinning Apart & Fading */}
      {coldOpacity > 0.01 && (
        <g transform="translate(790, 910)" opacity={coldOpacity}>
          <circle cx={0} cy={0} r={105} fill="rgba(75, 94, 115, 0.14)" />
          {coldShards.map((s, idx) => (
            <g
              key={idx}
              transform={`translate(${s.dx * (1 + shatterProgress * 2.2)}, ${s.dy * (1 + shatterProgress * 1.8) - shatterProgress * 70}) rotate(${s.rot + shatterProgress * (idx % 2 === 0 ? 75 : -75)})`}
            >
              <polygon
                points={s.pts}
                fill="#334155"
                stroke="#94A3B8"
                strokeWidth={2.5}
              />
            </g>
          ))}
          <text
            x={0}
            y={128}
            textAnchor="middle"
            fill="#94A3B8"
            fontFamily={DRAMA_FONTS.sans}
            fontSize={16}
            fontWeight={700}
            letterSpacing={1.8}
          >
            LELAH & KONFLIK
          </text>
        </g>
      )}

      {/* LEFT -> CENTER: Warm Golden Memory Vignette Expanding with Animated Laughing Couple */}
      {warmReveal > 0.01 && (
        <g
          transform={`translate(${interpolate(warmReveal, [0, 1], [320, 480])}, 850) scale(${interpolate(warmReveal, [0, 1], [0.65, 1.18])})`}
          opacity={warmReveal}
        >
          <circle cx={0} cy={0} r={155} fill="rgba(245, 190, 124, 0.18)" />
          <circle cx={0} cy={0} r={126} fill="#1C2736" stroke="#F5BE7C" strokeWidth={4} />

          {/* Animated Couple Silhouettes Laughing & Clinking Warm Cups */}
          <g transform="translate(-44, 28)">
            <path d="M -22 -42 L 22 -42 L 18 32 L -18 32 Z" fill={FEMALE_COAT} />
            <circle cx={2} cy={-66} r={22} fill={SKIN_LIGHT} transform={`translate(0, ${laughBob})`} />
            <path d="M -18 -72 C -14 -92, 20 -92, 22 -72 Z" fill={HAIR_DARK} transform={`translate(0, ${laughBob})`} />
            {/* Clinking Arm & Cup */}
            <path d={`M 16 -32 L 38 ${-42 - cupClink}`} stroke={FEMALE_COAT} strokeWidth={11} strokeLinecap="round" />
            <rect x={34} y={-55 - cupClink} width={11} height={14} rx={2} fill="#F3EDE2" />
          </g>

          <g transform="translate(44, 28)">
            <path d="M -22 -44 L 22 -44 L 18 32 L -18 32 Z" fill={EX_SHIRT} />
            <circle cx={-2} cy={-68} r={22} fill="#DFC9B4" transform={`translate(0, ${-laughBob * 0.8})`} />
            <path d="M -20 -74 C -16 -94, 18 -94, 20 -74 Z" fill={HAIR_DARK} transform={`translate(0, ${-laughBob * 0.8})`} />
            <path d={`M -16 -32 L -36 ${-42 - cupClink}`} stroke={EX_SHIRT} strokeWidth={11} strokeLinecap="round" />
            <rect x={-45} y={-55 - cupClink} width={11} height={14} rx={2} fill="#F3EDE2" />
          </g>

          {/* Golden Sparkles Around Laughing Figures */}
          <circle cx={0} cy={-94} r={5} fill="#FCE6BD" />
          <circle cx={-75} cy={-55} r={3.5} fill="#F5BE7C" />
          <circle cx={75} cy={-55} r={3.5} fill="#F5BE7C" />
        </g>
      )}

      {/* Rising Golden Dust Motes */}
      {warmReveal > 0.15 && (
        <g opacity={warmReveal}>
          {dustMotes.map((m, idx) => (
            <circle key={idx} cx={m.x} cy={m.y} r={m.r} fill="#F5BE7C" opacity={m.op} />
          ))}
        </g>
      )}
    </g>
  );
});

MemoryFilterContrast.displayName = "MemoryFilterContrast";

/**
 * ACT 3: Eating Dinner Alone -> Drifting Music Notes -> Mid-Bite Pause ->
 *        Amber Ex Ghost Materializes & Nods Across the Table
 */
export const DinnerTableMemoryScene: React.FC<{
  frame: number;
  biteLift: number; // 0 = hand on table, 1 = spoon lifted mid-bite frozen
  musicNotesProgress: number; // 0..1 drifting notes across room
  amberGhostOpacity: number; // 0..1 shimmering ex across table
}> = React.memo(({ frame, biteLift, musicNotesProgress, amberGhostOpacity }) => {
  const steamRise = (frame * 0.9) % 34;
  const ghostNod = Math.sin(frame * 0.11) * 4;
  const ghostPulse = 0.93 + 0.07 * Math.sin(frame * 0.1);

  const spoonElbowX = interpolate(biteLift, [0, 1], [42, 46]);
  const spoonElbowY = interpolate(biteLift, [0, 1], [-88, -110]);
  const spoonHandX = interpolate(biteLift, [0, 1], [72, 44]);
  const spoonHandY = interpolate(biteLift, [0, 1], [-68, -162]);

  return (
    <g>
      {/* Dining Pendant Warm Glow */}
      <line x1={540} y1={480} x2={540} y2={690} stroke="#232E3F" strokeWidth={4} />
      <polygon points="490,730 590,730 564,690 516,690" fill="#2A374B" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
      <circle cx={540} cy={736} r={14} fill="#F5BE7C" />
      <polygon points="495,736 585,736 880,1410 200,1410" fill="rgba(245, 190, 124, 0.09)" />

      {/* Floor Shadow */}
      <ellipse cx={540} cy={1380} rx={360} ry={26} fill="rgba(0,0,0,0.45)" />

      {/* Right Empty Chair */}
      <g transform="translate(725, 1270)">
        <rect x={-46} y={-105} width={14} height={105} rx={4} fill="#2A3748" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} transform="translate(44, 0)" />
        <rect x={-48} y={0} width={96} height={14} rx={5} fill="#36465C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <rect x={-38} y={14} width={11} height={95} fill="#1A222E" />
        <rect x={28} y={14} width={11} height={95} fill="#1A222E" />
      </g>

      {/* Left Chair */}
      <g transform="translate(355, 1270)">
        <rect x={-46} y={-105} width={14} height={105} rx={4} fill="#2A3748" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} transform="translate(-14, 0)" />
        <rect x={-48} y={0} width={96} height={14} rx={5} fill="#36465C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <rect x={-38} y={14} width={11} height={95} fill="#1A222E" />
        <rect x={28} y={14} width={11} height={95} fill="#1A222E" />
      </g>

      {/* Dining Table */}
      <g transform="translate(540, 1185)">
        <rect x={-165} y={0} width={330} height={20} rx={7} fill="#4D392C" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
        <rect x={-14} y={20} width={28} height={175} fill="#33251C" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <ellipse cx={0} cy={195} rx={85} ry={12} fill="#2A1E17" />

        {/* Left Steaming Plate & Drink */}
        <ellipse cx={-74} cy={-6} rx={42} ry={8} fill="#F3EDE2" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
        <ellipse cx={-74} cy={-10} rx={26} ry={6} fill="#D97F3E" />
        <rect x={-26} y={-32} width={18} height={32} rx={3} fill="#7BC6D4" stroke={DRAMA_PALETTE.outline} strokeWidth={2} />

        {/* Rising Warm Food Steam */}
        <g opacity={(1 - steamRise / 34) * 0.72} stroke="#F5BE7C" strokeWidth={2.5} fill="none" strokeLinecap="round">
          <path d={`M -84 ${-22 - steamRise} Q -76 ${-32 - steamRise} -84 ${-42 - steamRise}`} />
          <path d={`M -64 ${-24 - steamRise} Q -56 ${-34 - steamRise} -64 ${-44 - steamRise}`} />
        </g>

        {/* Right Unused Glass & Plate */}
        <ellipse cx={74} cy={-6} rx={38} ry={7} fill="rgba(243, 237, 226, 0.28)" stroke="#64748B" strokeWidth={2} />
        <rect x={16} y={-24} width={16} height={24} rx={3} fill="rgba(123, 198, 212, 0.25)" />
      </g>

      {/* Female Protagonist Eating (arm freezes mid-bite as notes drift in) */}
      <g transform="translate(365, 1275)">
        <path d="M 8 0 L 42 4 L 46 86" fill="none" stroke={FEMALE_PANTS} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 8 0 L 42 4 L 46 86" fill="none" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={50} cy={88} rx={15} ry={6.5} fill="#D6CEC2" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />

        <path d="M -30 -122 L 28 -122 L 22 0 L -22 0 Z" fill={FEMALE_COAT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
        {/* Animated Eating Arm + Spoon */}
        <path
          d={`M 16 -108 L ${spoonElbowX} ${spoonElbowY} L ${spoonHandX} ${spoonHandY}`}
          fill="none"
          stroke={FEMALE_COAT}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 16 -108 L ${spoonElbowX} ${spoonElbowY} L ${spoonHandX} ${spoonHandY}`}
          fill="none"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={spoonHandX} cy={spoonHandY} r={6.5} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
        {/* Tiny Spoon */}
        <line x1={spoonHandX} y1={spoonHandY} x2={spoonHandX + 16} y2={spoonHandY - 10} stroke="#CBD5E1" strokeWidth={3.5} strokeLinecap="round" />

        {/* Head Looking Across at Opposite Chair */}
        <g transform="translate(4, -168)">
          <circle cx={0} cy={0} r={35} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
          <path d="M -33 -10 C -28 -40, 30 -40, 33 -10 C 12 -18, -10 -16, -33 -10 Z" fill={HAIR_DARK} />
          <path d="M -30 -6 Q -55 10 -44 40 Q -30 34 -24 14" fill={HAIR_DARK} stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        </g>
      </g>

      {/* Luminous Golden Ghost Silhouette of Ex Sitting Across the Table */}
      {amberGhostOpacity > 0.01 && (
        <g transform="translate(715, 1275)" opacity={amberGhostOpacity}>
          <ellipse cx={0} cy={-95} rx={115 * ghostPulse} ry={145 * ghostPulse} fill="rgba(245, 190, 124, 0.16)" />
          <path d="M -8 0 L -42 4 L -46 86" fill="none" stroke="rgba(245, 190, 124, 0.5)" strokeWidth={16} strokeLinecap="round" />
          <path
            d="M -28 -122 L 28 -122 L 22 0 L -22 0 Z"
            fill="rgba(245, 190, 124, 0.25)"
            stroke="#F5BE7C"
            strokeWidth={3}
          />
          {/* Chin resting warmly on elbow */}
          <path
            d="M -18 -108 L -54 -88 L -18 -148"
            fill="none"
            stroke="#F5BE7C"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g transform={`translate(-4, ${-168 + ghostNod})`}>
            <circle cx={0} cy={0} r={34} fill="rgba(245, 190, 124, 0.3)" stroke="#F5BE7C" strokeWidth={3} />
            {/* Warm Gentle Smile */}
            <path d="M -18 8 Q -10 15 -2 8" fill="none" stroke="#FCE6BD" strokeWidth={2.5} strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* Drifting Musical Notes ("pas lagu lama terputar") */}
      {musicNotesProgress > 0.01 && (
        <g opacity={interpolate(musicNotesProgress, [0, 0.2, 0.85, 1], [0, 0.9, 0.9, 0.35])}>
          {[
            { x: 860 - musicNotesProgress * 220, y: 840 + Math.sin(frame * 0.08) * 18, ch: "♪" },
            { x: 930 - musicNotesProgress * 260, y: 920 + Math.cos(frame * 0.07) * 16, ch: "♫" },
            { x: 780 - musicNotesProgress * 190, y: 785 + Math.sin(frame * 0.09 + 1) * 15, ch: "♪" },
          ].map((n, i) => (
            <text
              key={i}
              x={n.x}
              y={n.y}
              fill="#F5BE7C"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={38}
              fontWeight={800}
            >
              {n.ch}
            </text>
          ))}
        </g>
      )}
    </g>
  );
});

DinnerTableMemoryScene.displayName = "DinnerTableMemoryScene";

/**
 * ACT 4: Walking Calmly to Tall Sunset Window -> Parting Curtains -> Warm Amber Rays
 */
export const SunsetWindowPeaceScene: React.FC<{
  frame: number;
  walkProgress: number; // 0..1 walks from left to window on right
  curtainOpen: number; // 0..1 curtain sways open letting amber rays stream in
  exhaleRelax: number; // 0..1 shoulders relax softly in warm dusk
}> = React.memo(({ frame, walkProgress, curtainOpen, exhaleRelax }) => {
  const charX = interpolate(walkProgress, [0, 1], [350, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = walkProgress > 0.02 && walkProgress < 0.98;
  const swing = isWalking ? Math.sin(frame * 0.22) * 20 : 0;
  const curtainWave = Math.sin(frame * 0.06) * 10;
  const dustMotes = Array.from({ length: 12 }, (_, i) => ({
    x: 420 + ((i * 89) % 440),
    y: 860 + ((frame * 1.3 + i * 55) % 410),
    r: 2.5 + (i % 3),
  }));

  return (
    <g>
      {/* Tall Sunset Window at x=730 */}
      <g transform="translate(730, 1020)">
        {/* Window Dusk Sky Gradient */}
        <defs>
          <linearGradient id="windowSunsetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#637D94" />
            <stop offset="55%" stopColor="#C88D60" />
            <stop offset="100%" stopColor="#FCE6BD" />
          </linearGradient>
        </defs>
        <rect x={-130} y={-240} width={260} height={420} rx={12} fill="url(#windowSunsetGrad)" stroke="#1E293B" strokeWidth={8} />
        {/* Warm Setting Sun Outside Window */}
        <circle cx={40} cy={20} r={54} fill="#FFF3D6" opacity={0.9} />
        {/* Window Panes */}
        <line x1={0} y1={-240} x2={0} y2={180} stroke="#1E293B" strokeWidth={6} />
        <line x1={-130} y1={-30} x2={130} y2={-30} stroke="#1E293B" strokeWidth={6} />

        {/* Gently Swaying Sheer Curtains */}
        <path
          d={`M -135 -245 L ${-45 - curtainOpen * 58} -245 Q ${-52 - curtainOpen * 58 + curtainWave} -30 ${-36 - curtainOpen * 62 + curtainWave} 185 L -135 185 Z`}
          fill="rgba(243, 237, 226, 0.34)"
          stroke="rgba(243, 237, 226, 0.55)"
          strokeWidth={2}
        />
        <path
          d={`M 135 -245 L ${55 + curtainOpen * 52} -245 Q ${62 + curtainOpen * 52 + curtainWave * 0.8} -30 ${46 + curtainOpen * 54 + curtainWave * 0.8} 185 L 135 185 Z`}
          fill="rgba(243, 237, 226, 0.28)"
        />
      </g>

      {/* Warm Amber Sunbeam Streaming into Room */}
      <polygon
        points={`605,785 855,785 520,1410 180,1410`}
        fill="rgba(245, 190, 124, 0.2)"
        opacity={0.45 + curtainOpen * 0.55}
      />

      {/* Dancing Dust Motes inside Sunbeam */}
      {dustMotes.map((m, idx) => (
        <circle key={idx} cx={m.x} cy={m.y} r={m.r} fill="#FCE6BD" opacity={0.45 + curtainOpen * 0.35} />
      ))}

      {/* Standing & Walking Female Protagonist */}
      <g transform={`translate(${charX}, ${1355 + exhaleRelax * 4})`}>
        <ellipse cx={0} cy={6} rx={48} ry={11} fill="rgba(0,0,0,0.42)" />

        {/* Walking/Standing Legs */}
        <g transform={`translate(-10, -155) rotate(${swing})`}>
          <rect x={-9} y={0} width={18} height={155} rx={8} fill={FEMALE_PANTS} stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
          <ellipse cx={2} cy={156} rx={15} ry={6.5} fill="#D6CEC2" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
        </g>
        <g transform={`translate(10, -155) rotate(${-swing})`}>
          <rect x={-9} y={0} width={18} height={155} rx={8} fill="#1C2636" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
          <ellipse cx={2} cy={156} rx={15} ry={6.5} fill="#B8B0A4" stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />
        </g>

        {/* Torso */}
        <path d="M -34 -270 L 34 -270 L 24 -152 L -24 -152 Z" fill={FEMALE_COAT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />

        {/* Right Hand Lifted Gently Toward Window Light */}
        <path
          d={`M 32 -258 L ${58 + curtainOpen * 12} ${-220 - curtainOpen * 18} L ${76 + curtainOpen * 18} ${-244 - curtainOpen * 24}`}
          fill="none"
          stroke={FEMALE_COAT}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 32 -258 L ${58 + curtainOpen * 12} ${-220 - curtainOpen * 18} L ${76 + curtainOpen * 18} ${-244 - curtainOpen * 24}`}
          fill="none"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={76 + curtainOpen * 18} cy={-244 - curtainOpen * 24} r={6.5} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={2.5} />

        {/* Left Arm Relaxed */}
        <path d="M -32 -258 L -48 -200 L -36 -152" fill="none" stroke={FEMALE_COAT} strokeWidth={14} strokeLinecap="round" />
        <path d="M -32 -258 L -48 -200 L -36 -152" fill="none" stroke={DRAMA_PALETTE.outline} strokeWidth={3.2} strokeLinecap="round" />

        {/* Head + Ponytail */}
        <g transform={`translate(4, ${-318 + exhaleRelax * 3})`}>
          <circle cx={0} cy={0} r={36} fill={SKIN_LIGHT} stroke={DRAMA_PALETTE.outline} strokeWidth={4} />
          <path d="M -34 -10 C -28 -42, 30 -42, 34 -10 C 14 -20, -12 -18, -34 -10 Z" fill={HAIR_DARK} />
          <path d="M -31 -8 Q -58 6 -46 38 Q -32 32 -26 14" fill={HAIR_DARK} stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
});

SunsetWindowPeaceScene.displayName = "SunsetWindowPeaceScene";
