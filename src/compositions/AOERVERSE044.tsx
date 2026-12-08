import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AOER_V3_PALETTE,
  AOERCharacter,
  AVGoldMonogram,
} from "../shared/AOERCharacters2D";
import {
  AOERSkyBackdrop,
  AVLivingSofaRoom,
  AVPropItem,
  AVStreetScene,
  AVTree,
  AVWorkspaceRoom,
  AOERTimeOfDay,
} from "../shared/AOEREnvironments2D";

export interface AOERVERSE044Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const DRAMA_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
  serif: '"Playfair Display", Georgia, serif',
};

const cl = (val: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, val));
const easeInOut = (t: number) => {
  const x = cl(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};

/**
 * Custom Pure-SVG Movie Poster Card: "3726 MDPL"
 */
const Poster3726Card: React.FC<{
  x: number;
  y: number;
  scale?: number;
  status: "COMING SOON" | "JADWAL TAYANG" | "SEDANG TAYANG";
  opacity?: number;
}> = ({ x, y, scale = 1, status, opacity = 1 }) => {
  const isNow = status === "SEDANG TAYANG";
  const isSoon = status === "JADWAL TAYANG";
  const badgeBg = isNow ? "#8E2E35" : isSoon ? "#584828" : "#242C3D";
  const badgeStroke = isNow ? "#E67E85" : AOER_V3_PALETTE.goldBright;
  const badgeTextColor = isNow ? "#FFF2F3" : AOER_V3_PALETTE.goldBright;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Phone / Poster Frame */}
      <rect
        x={-136}
        y={-210}
        width={272}
        height={420}
        rx={26}
        fill="#131823"
        stroke={AOER_V3_PALETTE.gold}
        strokeWidth={3.2}
      />
      {/* Poster Artwork Canvas */}
      <defs>
        <linearGradient id="mdplSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B4F73" />
          <stop offset="58%" stopColor="#7A7F9B" />
          <stop offset="100%" stopColor="#D1A683" />
        </linearGradient>
      </defs>
      <rect
        x={-114}
        y={-186}
        width={228}
        height={328}
        rx={16}
        fill="url(#mdplSky)"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.4}
      />
      {/* Warm Sun / Peak Glow (positioned cleanly below MDPL text) */}
      <circle cx={52} cy={-34} r={24} fill="#F3D6A3" opacity={0.82} />
      {/* Distant Ridge */}
      <path
        d="M -114 48 L -58 -24 L 4 14 L 58 -42 L 114 34 L 114 142 L -114 142 Z"
        fill="#39445C"
      />
      {/* Foreground Volcano Peak */}
      <path
        d="M -114 78 L -28 -68 L 12 -46 L 62 -16 L 114 82 L 114 142 L -114 142 Z"
        fill="#1D2434"
      />
      {/* Mist Bands */}
      <ellipse cx={-20} cy={38} rx={92} ry={16} fill="#DCE3EE" opacity={0.22} />
      <ellipse cx={26} cy={70} rx={84} ry={14} fill="#DCE3EE" opacity={0.18} />
      {/* Tiny Hiker Silhouette at Peak */}
      <circle cx={-28} cy={-76} r={4} fill="#12161F" />
      <rect x={-30} y={-72} width={4} height={9} rx={1.5} fill="#12161F" />
      {/* Poster Typography */}
      <text
        x={0}
        y={-124}
        textAnchor="middle"
        fontSize={38}
        fontWeight={800}
        letterSpacing={2}
        fill="#FBF7EE"
        fontFamily={DRAMA_FONTS.sans}
      >
        3726
      </text>
      <text
        x={0}
        y={-96}
        textAnchor="middle"
        fontSize={16}
        fontWeight={700}
        letterSpacing={6}
        fill={AOER_V3_PALETTE.goldBright}
        fontFamily={DRAMA_FONTS.sans}
      >
        MDPL
      </text>
      {/* Status Pill at Bottom of Poster */}
      <rect
        x={-96}
        y={152}
        width={192}
        height={38}
        rx={12}
        fill={badgeBg}
        stroke={badgeStroke}
        strokeWidth={1.8}
      />
      <text
        x={0}
        y={176}
        textAnchor="middle"
        fontSize={14}
        fontWeight={800}
        letterSpacing={1.4}
        fill={badgeTextColor}
        fontFamily={DRAMA_FONTS.sans}
      >
        {status}
      </text>
    </g>
  );
};

/**
 * Custom Pure-SVG Cinema Auditorium Backdrop (Multiple Seat Rows + Screen Reflection)
 */
const AVCinemaAuditoriumStage: React.FC<{
  frame: number;
  screenPulse: number;
  emptySeatGlow: number;
  coupleWhisperPhase: number;
  coupleLaughPhase: number;
  maleLookAtCouple: number;
}> = ({
  frame,
  screenPulse,
  emptySeatGlow,
  coupleWhisperPhase,
  coupleLaughPhase,
  maleLookAtCouple,
}) => {
  const screenGlowOpacity = 0.14 + screenPulse * 0.1;
  const frontCoupleHeadTilt = coupleWhisperPhase * 6;
  const sideCoupleBounce = Math.abs(Math.sin(frame * 0.28)) * coupleLaughPhase * 4;
  const heroHeadTilt = maleLookAtCouple * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="projectorCone" cx="0.5" cy="0.12" r="0.72">
            <stop offset="0%" stopColor={`rgba(148, 184, 238, ${screenGlowOpacity + 0.12})`} />
            <stop offset="55%" stopColor={`rgba(90, 125, 180, ${screenGlowOpacity * 0.45})`} />
            <stop offset="100%" stopColor="rgba(11, 14, 22, 0)" />
          </radialGradient>
          <linearGradient id="cinemaFloorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141926" />
            <stop offset="100%" stopColor="#090C12" />
          </linearGradient>
        </defs>

        {/* Auditorium Walls & Projection Light Beam from Overhead */}
        <rect x={0} y={0} width={1080} height={1920} fill="#0D111B" />
        <polygon
          points="220,0 860,0 1080,1450 0,1450"
          fill="url(#projectorCone)"
        />
        {/* Subtle top screen frame hint (ambient reflection) */}
        <rect
          x={140}
          y={110}
          width={800}
          height={220}
          rx={10}
          fill="#1B263B"
          stroke="#2A3A57"
          strokeWidth={3}
          opacity={0.75}
        />
        {/* Tiny blurred mountain silhouette playing on screen */}
        <path
          d="M 140 315 L 330 195 L 460 250 L 645 160 L 820 265 L 940 315 Z"
          fill="#2A3D5F"
          opacity={0.7 + screenPulse * 0.25}
        />
        <text
          x={540}
          y={215}
          textAnchor="middle"
          fontSize={22}
          fontWeight={700}
          letterSpacing={6}
          fill="rgba(220, 232, 248, 0.36)"
          fontFamily={DRAMA_FONTS.sans}
        >
          3726 MDPL
        </text>

        {/* Back Row Silhouettes (Dark ambient seats) */}
        <g transform="translate(0, 810)" opacity={0.55}>
          {[90, 270, 450, 630, 810, 990].map((sx) => (
            <rect
              key={`back-${sx}`}
              x={sx - 72}
              y={-150}
              width={144}
              height={170}
              rx={18}
              fill="#191D2B"
              stroke="#0B0D14"
              strokeWidth={3}
            />
          ))}
        </g>

        {/* Side / Front Couple 1 (Laughing & whispering on left upper row) */}
        <g transform="translate(230, 955)" opacity={0.88}>
          <rect x={-166} y={-195} width={144} height={210} rx={18} fill="#252030" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={22} y={-195} width={144} height={210} rx={18} fill="#252030" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <g transform={`translate(-94, 12) rotate(${frontCoupleHeadTilt})`}>
            <AOERCharacter
              character="cheerful"
              pose="sit_block"
              expression={coupleLaughPhase > 0.35 ? "happy" : "smile"}
              x={0}
              y={0}
              scale={1.32}
              frame={frame}
            />
          </g>
          <g transform={`translate(94, ${12 - sideCoupleBounce}) rotate(${-frontCoupleHeadTilt})`}>
            <AOERCharacter
              character="female"
              pose="sit_block"
              expression={coupleLaughPhase > 0.35 ? "happy" : "smile"}
              facing="left"
              x={0}
              y={0}
              scale={1.32}
              frame={frame}
            />
          </g>
          {/* Subtle quiet laugh arcs (no spoken text) */}
          {coupleLaughPhase > 0.4 && (
            <g stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2.5} fill="none" opacity={coupleLaughPhase * 0.85}>
              <path d="M -25 -225 Q -12 -242 2 -225" />
              <path d="M 10 -238 Q 22 -252 34 -238" />
            </g>
          )}
        </g>

        {/* Front Couple 2 (Whispering on right upper row) */}
        <g transform="translate(845, 955)" opacity={0.88}>
          <rect x={-166} y={-195} width={144} height={210} rx={18} fill="#252030" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={22} y={-195} width={144} height={210} rx={18} fill="#252030" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <g transform={`translate(-94, 12) rotate(${coupleWhisperPhase * 5})`}>
            <AOERCharacter
              character="quiet"
              pose="sit_block"
              expression="smile"
              x={0}
              y={0}
              scale={1.32}
              frame={frame}
            />
          </g>
          <g transform={`translate(94, 12) rotate(${-coupleWhisperPhase * 5})`}>
            <AOERCharacter
              character="female"
              pose="sit_block"
              expression={coupleWhisperPhase > 0.35 ? "happy" : "smile"}
              facing="left"
              femaleOutfit="pants"
              x={0}
              y={0}
              scale={1.32}
              frame={frame}
            />
          </g>
        </g>

        {/* Stepped Floor Band */}
        <rect x={0} y={1080} width={1080} height={840} fill="url(#cinemaFloorGrad)" />
        {/* Warm Floor Strip Lights along aisle */}
        <rect x={68} y={1100} width={12} height={490} rx={6} fill={AOER_V3_PALETTE.gold} opacity={0.22} />
        <rect x={1000} y={1100} width={12} height={490} rx={6} fill={AOER_V3_PALETTE.gold} opacity={0.22} />

        {/* HERO ROW — Seat C-07 (Male) & Seat C-08 (EMPTY) */}
        <g transform="translate(540, 1465)">
          {/* Far Left Empty Seat C-06 */}
          <g opacity={0.62}>
            <rect x={-445} y={-230} width={175} height={265} rx={22} fill="#231F2C" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            <rect x={-430} y={-18} width={145} height={58} rx={12} fill="#2D2738" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          </g>

          {/* HERO SEAT C-07 (Occupied by Male) */}
          <rect x={-230} y={-230} width={196} height={265} rx={22} fill="#382530" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
          <rect x={-212} y={-18} width={160} height={58} rx={12} fill="#462F3C" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />

          {/* EMPTY SEAT C-08 (The Chair That Was Meant For Her) */}
          <g>
            {emptySeatGlow > 0.05 && (
              <ellipse
                cx={132}
                cy={-80}
                rx={125}
                ry={155}
                fill={`rgba(212, 168, 87, ${emptySeatGlow * 0.14})`}
              />
            )}
            <rect
              x={34}
              y={-230}
              width={196}
              height={265}
              rx={22}
              fill="#31212B"
              stroke={emptySeatGlow > 0.2 ? AOER_V3_PALETTE.gold : AOER_V3_PALETTE.ink}
              strokeWidth={emptySeatGlow > 0.2 ? 3.4 : 4}
            />
            <rect x={52} y={-18} width={160} height={58} rx={12} fill="#3F2B37" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            {/* Seat Label Tag C-08 */}
            <text
              x={132}
              y={-185}
              textAnchor="middle"
              fontSize={16}
              fontWeight={700}
              fill="rgba(212, 168, 87, 0.45)"
              fontFamily={DRAMA_FONTS.sans}
            >
              C-08
            </text>
          </g>

          {/* Far Right Empty Seat C-09 */}
          <g opacity={0.62}>
            <rect x={270} y={-230} width={175} height={265} rx={22} fill="#231F2C" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            <rect x={285} y={-18} width={145} height={58} rx={12} fill="#2D2738" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          </g>

          {/* Male Sitting Alone in C-07 */}
          <g transform={`translate(-132, 32) rotate(${heroHeadTilt * 0.35})`}>
            <AOERCharacter
              character="male"
              pose="sit_block"
              expression="sad"
              x={0}
              y={0}
              scale={1.82}
              frame={frame}
            />
            {/* Soft cool cinema screen light tint over face */}
            <ellipse
              cx={0}
              cy={-165}
              rx={52}
              ry={44}
              fill={`rgba(148, 190, 245, ${0.1 + screenPulse * 0.08})`}
            />
          </g>

          {/* Armrests between seats */}
          {[-248, -12, 224].map((ax) => (
            <rect
              key={`arm-${ax}`}
              x={ax}
              y={-64}
              width={24}
              height={78}
              rx={7}
              fill="#1E2330"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.8}
            />
          ))}

          {/* Small Soda Cup sitting alone in C-07 cupholder */}
          <g transform="translate(-240, -96)">
            <polygon points="-10,32 10,32 14,-8 -14,-8" fill="#8C333B" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
            <rect x={-16} y={-14} width={32} height={8} rx={3} fill={AOER_V3_PALETTE.cream} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
            <line x1={3} y1={-14} x2={9} y2={-32} stroke={AOER_V3_PALETTE.goldBright} strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>

        {/* Subtle Dark Cinema Vignette */}
        <rect
          x={0}
          y={0}
          width={1080}
          height={1920}
          fill="none"
          stroke="rgba(6, 8, 14, 0.72)"
          strokeWidth={44}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Custom Pure-SVG Cinema Lobby Exterior (Night)
 */
const AVCinemaExterior: React.FC<{ floorY?: number; timeOfDay?: AOERTimeOfDay; frame?: number }> = ({
  floorY = 1420,
  timeOfDay = "night",
  frame = 0,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#0D1119" }}>
    <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={floorY - 120} showCity frame={frame} />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* Ground Sidewalk */}
        <rect x={0} y={floorY - 26} width={1080} height={26} fill="#6E788A" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
        <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill="#1E2432" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

        {/* Cinema Building Facade */}
        <g transform={`translate(540, ${floorY - 26})`}>
          <rect x={-390} y={-560} width={780} height={560} rx={8} fill="#192030" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
          {/* Warm Gold Marquee Canopy */}
          <rect x={-415} y={-595} width={830} height={106} rx={10} fill="#131823" stroke={AOER_V3_PALETTE.gold} strokeWidth={3.8} />
          <text
            x={0}
            y={-530}
            textAnchor="middle"
            fontSize={38}
            fontWeight={800}
            letterSpacing={10}
            fill={AOER_V3_PALETTE.goldBright}
            fontFamily={DRAMA_FONTS.sans}
          >
            AV CINEMA
          </text>
          {/* Marquee Bulb Dots */}
          {[-360, -300, -240, -180, 180, 240, 300, 360].map((bx) => (
            <circle key={`bulb-${bx}`} cx={bx} cy={-542} r={5.5} fill={AOER_V3_PALETTE.goldBright} opacity={0.85} />
          ))}

          {/* Glass Entrance Doors */}
          <rect x={-165} y={-350} width={330} height={350} rx={6} fill="#2A3952" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          <line x1={0} y1={-350} x2={0} y2={0} stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          {/* Warm Interior Lobby Glow */}
          <rect x={-152} y={-338} width={142} height={328} fill="rgba(240, 200, 130, 0.16)" />
          <rect x={10} y={-338} width={142} height={328} fill="rgba(240, 200, 130, 0.16)" />

          {/* Framed Left & Right Now Showing Poster Cases */}
          <rect x={-335} y={-370} width={125} height={195} rx={6} fill="#121722" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
          <text x={-272.5} y={-285} textAnchor="middle" fontSize={20} fontWeight={800} fill="#FBF7EE" fontFamily={DRAMA_FONTS.sans}>
            3726
          </text>
          <text x={-272.5} y={-262} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={3} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
            MDPL
          </text>

          <rect x={210} y={-370} width={125} height={195} rx={6} fill="#121722" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
          <text x={272.5} y={-285} textAnchor="middle" fontSize={20} fontWeight={800} fill="#FBF7EE" fontFamily={DRAMA_FONTS.sans}>
            3726
          </text>
          <text x={272.5} y={-262} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={3} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
            MDPL
          </text>
        </g>
        <AVTree x={92} y={floorY - 26} scale={1.08} />
        <AVTree x={988} y={floorY - 26} scale={1.08} />
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

export const AOERVERSE044: React.FC<AOERVERSE044Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // EXACT SCENE TIMELINE (30 FPS, Total 4785 frames = 159.50s / ~2m 39s)
  // =========================================================================
  // S1: 0 - 938    (vo-01: 18..919)
  // S2: 928 - 1705 (vo-02: 950..1682)
  // S3: 1695 - 2310 (vo-03: 1715..2096, vo-04 inner: 2116..2199, ticket/walk: 2199..2310)
  // S4: 2300 - 3265 (vo-05: 2310..3195, vo-06 inner "When ya?": 3219..3233)
  // S5: 3255 - 3916 (vo-07: 3265..3838, vo-08 inner "When ya...": 3858..3884)
  // S6: 3906 - 4785 (vo-09: 3916..4412, pause+walk: 4412..4450, vo-10: 4450..4717)

  const s1Op = interpolate(frame, [0, 16, 922, 940], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s2Op = interpolate(frame, [922, 940, 1690, 1708], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3Op = interpolate(frame, [1690, 1708, 2295, 2312], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s4Op = interpolate(frame, [2295, 2312, 3252, 3268], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5Op = interpolate(frame, [3252, 3268, 3902, 3918], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6Op = interpolate(frame, [3902, 3918, 4785], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S1 daydream inset (10.90s = f345 .. f700)
  const s1DaydreamOp = interpolate(frame, [340, 365, 680, 710], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1PosterPop = easeInOut((frame - 125) / 24);
  const s1Zoom = interpolate(frame, [0, 938], [1, 1.045], { extrapolateRight: "clamp" });

  // S2 Calendar & Distance progression
  const calIdx = Math.min(4, Math.floor(interpolate(frame, [950, 1280], [0, 4.99], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const months = ["MEI", "JUN", "JUL", "AGT", "SEP"];
  const s2Stage = frame < 1300 ? "work" : "apart";

  // S3 Now Showing + Ticket Purchase + Walking Alone to Cinema
  const s3SubStage =
    frame < 2195 ? "poster_stop" : frame < 2258 ? "buy_ticket" : "walk_cinema";
  const s3WalkX = interpolate(frame, [2255, 2310], [260, 520], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3Push = interpolate(frame, [2110, 2195], [1, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S4 Cinema Animations (screen shimmer, couples whispering/laughing, hero looking)
  const screenPulse = (Math.sin(frame * 0.08) + 1) * 0.5;
  const coupleWhisper = interpolate(frame, [2745, 2770, 2900, 2925], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const coupleLaugh = interpolate(frame, [2685, 2705, 2865, 2890], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heroGlance = interpolate(frame, [2715, 2738, 2910, 2935], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const emptySeatGlow = interpolate(frame, [3150, 3215, 3260], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s4Zoom = interpolate(frame, [2310, 3260], [1, 1.075], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S5 Cinema Exit -> Couples Passing By -> Hero Stops & Leaves Alone
  const s5CoupleLeftX = interpolate(frame, [3268, 3550], [320, -140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5CoupleRightX = interpolate(frame, [3320, 3660], [640, 1220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5HeroWalkProg = cl((frame - 3655) / 245);
  const s5HeroX = interpolate(s5HeroWalkProg, [0, 1], [540, 820]);
  const s5IsWalking = frame >= 3655;

  // S6 Walking Home Night -> Brief Pause -> Walk On -> Fade to Dark
  const walkPhase1 = cl((frame - 3915) / 497);
  const walkPhase2 = cl((frame - 4450) / 260);
  const heroWalkingS6 = (frame >= 3915 && frame < 4412) || (frame >= 4450 && frame < 4735);
  const heroPausedS6 = frame >= 4412 && frame < 4450;
  // Scroll streetlamps right-to-left seamlessly as hero walks rightward
  const streetScrollX = -(walkPhase1 * 560 + walkPhase2 * 300);
  const finalDarkFade = interpolate(frame, [4580, 4745], [0, 0.98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const watermarkOpacity =
    interpolate(frame, [15, 45], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    (1 - finalDarkFade);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E16", overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 01 — SEBUAH RENCANA (0 - 940)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s1Op,
            transform: `scale(${s1Zoom})`,
            transformOrigin: "50% 58%",
          }}
        >
          <AVLivingSofaRoom timeOfDay="sunset" floorY={1420} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {/* Male & Female sitting side-by-side on Living Room Sofa */}
            <AOERCharacter
              character="male"
              pose="sit_block"
              expression="smile"
              x={445}
              y={1352}
              scale={1.58}
              frame={frame}
            />
            <AOERCharacter
              character="female"
              pose="sit_block"
              expression="happy"
              facing="left"
              femaleOutfit="pants"
              x={635}
              y={1352}
              scale={1.58}
              frame={frame}
            />
            {/* Small Phone held between them showing poster hint */}
            <g transform="translate(540, 1185)">
              <rect x={-16} y={-24} width={32} height={48} rx={6} fill="#182032" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2} />
              <rect x={-12} y={-19} width={24} height={38} rx={3} fill="#465E86" />
            </g>

            {/* Enlarged Floating Poster Card: 3726 MDPL (COMING SOON) */}
            {s1PosterPop > 0.02 && s1DaydreamOp < 0.7 && (
              <Poster3726Card
                x={540}
                y={640 - (1 - s1PosterPop) * 35}
                scale={0.96 + s1PosterPop * 0.06}
                status="COMING SOON"
                opacity={(1 - s1DaydreamOp) * s1PosterPop}
              />
            )}

            {/* Daydream Thought Cloud: Sitting together in Cinema / Walking Home */}
            {s1DaydreamOp > 0.01 && (
              <g transform="translate(540, 560)" opacity={s1DaydreamOp}>
                <rect
                  x={-280}
                  y={-185}
                  width={560}
                  height={350}
                  rx={36}
                  fill="#192132"
                  stroke={AOER_V3_PALETTE.goldBright}
                  strokeWidth={3.2}
                />
                {/* Soft Cinema Chairs in Dream */}
                <rect x={-175} y={-50} width={155} height={180} rx={18} fill="#382530" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                <rect x={20} y={-50} width={155} height={180} rx={18} fill="#382530" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                {frame < 560 ? (
                  <>
                    <AOERCharacter character="male" pose="sit_block" expression="happy" x={-96} y={132} scale={1.15} frame={frame} />
                    <AOERCharacter character="female" pose="sit_block" expression="happy" facing="left" x={96} y={132} scale={1.15} frame={frame} />
                  </>
                ) : (
                  <>
                    <AOERCharacter character="male" pose="walk" view="side" expression="happy" x={-64} y={136} scale={1.12} frame={frame} />
                    <AOERCharacter character="female" pose="walk" view="side" expression="happy" x={68} y={136} scale={1.12} frame={frame} />
                  </>
                )}
                {/* Soft Memory Glow Line */}
                <text
                  x={0}
                  y={-136}
                  textAnchor="middle"
                  fontSize={16}
                  fontWeight={700}
                  letterSpacing={3}
                  fill={AOER_V3_PALETTE.goldBright}
                  fontFamily={DRAMA_FONTS.sans}
                >
                  BAYANGAN WAKTU ITU
                </text>
              </g>
            )}
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02 — WAKTU TERUS BERJALAN (922 - 1708)
      ===================================================================== */}
      {s2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s2Op }}>
          {s2Stage === "work" ? (
            <AVWorkspaceRoom timeOfDay="day" floorY={1420} />
          ) : (
            <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          )}

          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {s2Stage === "work" ? (
                <>
                  <AOERCharacter
                    character="male"
                    pose="sit_block"
                    expression="neutral"
                    x={520}
                    y={1375}
                    scale={1.65}
                    frame={frame}
                  />
                  <AVPropItem kind="laptop" x={610} y={1185} scale={1.08} />
                  {/* Calendar Flip Card + Updated Movie Poster */}
                  <g transform="translate(270, 560)">
                    <rect x={-105} y={-110} width={210} height={220} rx={20} fill="#161C29" stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />
                    <rect x={-105} y={-110} width={210} height={54} rx={18} fill={AOER_V3_PALETTE.gold} />
                    <text x={0} y={-74} textAnchor="middle" fontSize={22} fontWeight={800} fill={AOER_V3_PALETTE.ink} fontFamily={DRAMA_FONTS.sans}>
                      2026
                    </text>
                    <text x={0} y={42} textAnchor="middle" fontSize={54} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                      {months[calIdx]}
                    </text>
                  </g>
                  <Poster3726Card x={765} y={590} scale={0.78} status="JADWAL TAYANG" />
                </>
              ) : (
                <>
                  <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <AVStreetScene y={1420} timeOfDay="sunset" />
                  {/* Characters Drifting Apart */}
                  <AOERCharacter
                    character="male"
                    pose="walk"
                    view="side"
                    facing="left"
                    expression="sad"
                    x={interpolate(frame, [1300, 1700], [450, 260], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    y={1420}
                    scale={1.68}
                    frame={frame}
                  />
                  <AOERCharacter
                    character="female"
                    pose="walk"
                    view="side"
                    facing="right"
                    expression="neutral"
                    x={interpolate(frame, [1300, 1700], [630, 820], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                    y={1420}
                    scale={1.68}
                    frame={frame}
                  />
                  {/* Distant Social Story / Update Glow */}
                  <g transform="translate(540, 620)" opacity={0.94}>
                    <rect x={-185} y={-105} width={370} height={210} rx={22} fill="rgba(22, 28, 41, 0.92)" stroke={AOER_V3_PALETTE.slateDark} strokeWidth={2.5} />
                    <circle cx={-115} cy={-25} r={34} fill="#2A3447" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.2} />
                    <rect x={-62} y={-44} width={190} height={14} rx={7} fill="#3A4760" />
                    <rect x={-62} y={-16} width={140} height={12} rx={6} fill="#2E394E" />
                    <text x={0} y={64} textAnchor="middle" fontSize={17} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                      Hanya tahu kabar dari kejauhan
                    </text>
                  </g>
                </>
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 03 — FILMNYA SUDAH TAYANG + BELI 1 TIKET (1690 - 2312)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s3Op,
            transform: `scale(${s3Push})`,
            transformOrigin: "50% 62%",
          }}
        >
          {s3SubStage === "walk_cinema" ? (
            <AVCinemaExterior floorY={1420} timeOfDay="night" frame={frame} />
          ) : (
            <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          )}

          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {s3SubStage !== "walk_cinema" && (
                <>
                  <rect x={0} y={1420} width={1080} height={500} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <AVStreetScene y={1420} timeOfDay="night" />
                </>
              )}
            {s3SubStage === "poster_stop" && (
              <>
                <AOERCharacter
                  character="male"
                  pose="phone"
                  expression={frame >= 2110 ? "sad" : "thinking"}
                  x={540}
                  y={1420}
                  scale={1.74}
                  frame={frame}
                />
                <Poster3726Card x={540} y={620} scale={1.08} status="SEDANG TAYANG" />
              </>
            )}

            {s3SubStage === "buy_ticket" && (
              <>
                <AOERCharacter
                  character="male"
                  pose="phone"
                  expression="sad"
                  x={540}
                  y={1420}
                  scale={1.72}
                  frame={frame}
                />
                {/* Ticket Seat Picker Card: 1 Seat Selected (C-07), C-08 Empty */}
                <g transform="translate(540, 635)">
                  <rect x={-215} y={-230} width={430} height={460} rx={28} fill="#141923" stroke={AOER_V3_PALETTE.gold} strokeWidth={3.2} />
                  <text x={0} y={-172} textAnchor="middle" fontSize={21} fontWeight={800} letterSpacing={2} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                    3726 MDPL · 21:00
                  </text>
                  <rect x={-130} y={-138} width={260} height={6} rx={3} fill="#364663" />
                  <text x={0} y={-114} textAnchor="middle" fontSize={12} letterSpacing={3} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                    LAYAR BIOSKOP
                  </text>
                  {/* Seat Matrix Rows B & C */}
                  {[-120, -60, 0, 60, 120].map((sx, idx) => (
                    <React.Fragment key={`seat-col-${sx}`}>
                      <rect x={sx - 20} y={-80} width={40} height={36} rx={7} fill="#2A3346" />
                      <rect
                        x={sx - 20}
                        y={-22}
                        width={40}
                        height={36}
                        rx={7}
                        fill={idx === 2 ? AOER_V3_PALETTE.goldBright : "#2A3346"}
                        stroke={idx === 2 ? "#FFF4D6" : "none"}
                        strokeWidth={2}
                      />
                    </React.Fragment>
                  ))}
                  <text x={0} y={56} textAnchor="middle" fontSize={18} fontWeight={700} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                    1 TIKET · KURSI C-07
                  </text>
                  <rect
                    x={-135}
                    y={92}
                    width={270}
                    height={56}
                    rx={14}
                    fill={frame > 2230 ? "#386648" : AOER_V3_PALETTE.gold}
                  />
                  <text
                    x={0}
                    y={127}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight={800}
                    fill={frame > 2230 ? "#F5FFF8" : AOER_V3_PALETTE.ink}
                    fontFamily={DRAMA_FONTS.sans}
                  >
                    {frame > 2230 ? "TIKET TERBELI ✓" : "PESAN 1 KURSI"}
                  </text>
                </g>
              </>
            )}

            {s3SubStage === "walk_cinema" && (
              <AOERCharacter
                character="male"
                pose="walk"
                view="side"
                facing="right"
                expression="sad"
                x={s3WalkX}
                y={1420}
                scale={1.7}
                frame={frame}
              />
            )}
          </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04 — DUDUK SENDIRIAN DI BIOSKOP (2295 - 3268)
      ===================================================================== */}
      {s4Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s4Op,
            transform: `scale(${s4Zoom})`,
            transformOrigin: "44% 68%",
          }}
        >
          <AVCinemaAuditoriumStage
            frame={frame}
            screenPulse={screenPulse}
            emptySeatGlow={emptySeatGlow}
            coupleWhisperPhase={coupleWhisper}
            coupleLaughPhase={coupleLaugh}
            maleLookAtCouple={heroGlance}
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 05 — KELUAR BIOSKOP, PASANGAN LAIN & SENDIRIAN (3252 - 3918)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s5Op }}>
          <AVCinemaExterior floorY={1420} timeOfDay="night" frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Passing Couple A (walking happily to the left, wide 130px shoulder spacing) */}
              {s5CoupleLeftX > -150 && (
                <g opacity={0.9}>
                  <AOERCharacter character="cheerful" pose="walk" view="side" facing="left" expression="happy" x={s5CoupleLeftX} y={1420} scale={1.55} frame={frame} />
                  <AOERCharacter character="female" pose="walk" view="side" facing="left" expression="happy" x={s5CoupleLeftX + 130} y={1420} scale={1.55} frame={frame + 6} />
                </g>
              )}
              {/* Passing Couple B (walking happily to the right, boy + girl) */}
              {s5CoupleRightX < 1220 && (
                <g opacity={0.9}>
                  <AOERCharacter character="quiet" pose="walk" view="side" facing="right" expression="smile" x={s5CoupleRightX} y={1420} scale={1.55} frame={frame + 4} />
                  <AOERCharacter character="female" pose="walk" view="side" facing="right" expression="happy" femaleOutfit="pants" x={s5CoupleRightX + 130} y={1420} scale={1.55} frame={frame + 10} />
                </g>
              )}

              {/* Hero stands briefly outside theater, then continues walking alone */}
              <AOERCharacter
                character="male"
                pose={s5IsWalking ? "walk" : "stand"}
                view="side"
                facing="right"
                expression="sad"
                x={s5HeroX}
                y={1425}
                scale={1.74}
                frame={frame}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 06 — PULANG MALAM SEPI (3902 - 4785)
      ===================================================================== */}
      {s6Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s6Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Parallax Night Streetlamps & Fence */}
              <g transform={`translate(${streetScrollX}, 0)`}>
                {[180, 620, 1060, 1500, 1940].map((lx) => (
                  <g key={`lamp-${lx}`} transform={`translate(${lx}, 1420)`}>
                    <path
                      d="M -6 0 L -6 -370 Q -6 -405 32 -405 L 54 -405"
                      fill="none"
                      stroke={AOER_V3_PALETTE.ink}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <ellipse cx={50} cy={-400} rx={20} ry={8} fill="#F5CF86" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <polygon points="32,-394 68,-394 125,0 -25,0" fill="rgba(245, 207, 134, 0.12)" />
                  </g>
                ))}
                {/* Quiet roadside railings */}
                <line x1={-200} y1={1345} x2={2400} y2={1345} stroke="#283145" strokeWidth={5} />
                {[0, 160, 320, 480, 640, 800, 960, 1120, 1280, 1440, 1600, 1760, 1920].map((px) => (
                  <rect key={`post-${px}`} x={px} y={1345} width={8} height={75} fill="#232B3D" />
                ))}
              </g>

              {/* Dark Sidewalk Ground */}
              <rect x={0} y={1420} width={1080} height={500} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

              {/* Hero Walking Alone, Unlit Phone in Hand */}
              <AOERCharacter
                character="male"
                pose={heroWalkingS6 ? "walk" : "stand"}
                view="side"
                facing="right"
                expression="sad"
                unlitPhone
                x={heroPausedS6 ? 490 : interpolate(walkPhase2, [0, 1], [490, 610])}
                y={1420}
                scale={1.76}
                frame={heroWalkingS6 ? frame : 0}
              />

            {/* Gradual Final Fade to Darkness (END) */}
            {finalDarkFade > 0.005 && (
              <rect x={0} y={0} width={1080} height={1920} fill="#06080D" opacity={finalDarkFade} />
            )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Brand Watermark */}
      {watermarkOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 128,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            opacity: watermarkOpacity,
            pointerEvents: "none",
          }}
        >
          <svg width="24" height="16" viewBox="-15 -10 30 20">
            <AVGoldMonogram x={0} y={0} scale={0.78} strokeWidth={2.5} />
          </svg>
          <span
            style={{
              fontFamily: DRAMA_FONTS.sans,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 4.5,
              color: AOER_V3_PALETTE.cream,
            }}
          >
            AOERVERSE
          </span>
        </div>
      )}

      {/* Safe Zone Guide (Debug Only) */}
      {showSafeZoneGuide && (
        <div
          style={{
            position: "absolute",
            inset: "120px 60px 260px 60px",
            border: "2px dashed rgba(212, 168, 87, 0.35)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* =====================================================================
          AUDIO MIX — Dual Voice (Narrator + Inner Voice) & Soft SFX
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.04} />
      )}

      {/* Subtle Cinematic Transitions & Ambient Beats */}
      <Sequence from={926} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={1710} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={2228} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={2302} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={3255} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={3908} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.13} />
      </Sequence>

      {/* VOICE 1 — NARRATOR & VOICE 2 — INNER VOICE (Zero Overlap) */}
      <Sequence from={18} durationInFrames={902}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-01-s1-narrator.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={950} durationInFrames={734}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-02-s2-narrator.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1715} durationInFrames={384}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-03-s3-narrator.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={2116} durationInFrames={86}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-04-s3-inner.wav")} volume={0.82} />
      </Sequence>
      <Sequence from={2310} durationInFrames={886}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-05-s4-narrator.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={3219} durationInFrames={24}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-06-s4-inner.wav")} volume={0.78} />
      </Sequence>
      <Sequence from={3265} durationInFrames={575}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-07-s5-narrator.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={3858} durationInFrames={36}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-08-s5-inner.wav")} volume={0.72} />
      </Sequence>
      <Sequence from={3916} durationInFrames={498}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-09-s6-narrator-a.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={4450} durationInFrames={270}>
        <Audio src={staticFile("assets/aoerverse044/audio/vo-10-s6-narrator-end.wav")} volume={0.94} />
      </Sequence>
    </AbsoluteFill>
  );
};
