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
  AVBedroomNight,
  AVLivingSofaRoom,
  AVPropItem,
  AVStreetScene,
  AVWorkspaceRoom,
  AOERTimeOfDay,
} from "../shared/AOEREnvironments2D";

export interface AOERVERSE045Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const DRAMA_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
};

const cl = (val: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, val));

/**
 * Polaroid Memory Card showing Both Characters Happy Together
 */
const PolaroidMemoryCard: React.FC<{
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  opacity?: number;
  caption?: string;
  frame: number;
}> = ({ x, y, rotate = -3, scale = 1, opacity = 1, caption = "Waktu itu", frame }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    {/* Polaroid Outer Frame */}
    <rect
      x={-155}
      y={-185}
      width={310}
      height={370}
      rx={14}
      fill="#F7F2E7"
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={3.2}
    />
    {/* Warm Memory Sky Photo Box */}
    <rect
      x={-132}
      y={-162}
      width={264}
      height={264}
      rx={8}
      fill="#5F7594"
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
    />
    {/* Sunset Horizon */}
    <rect x={-132} y={-20} width={264} height={122} rx={6} fill="#C69D82" opacity={0.65} />
    <circle cx={70} cy={-95} r={26} fill="#F5DCA8" opacity={0.85} />
    {/* Smiling Couple Inside Photo (spaced cleanly so arms never cover faces) */}
    <AOERCharacter character="male" pose="peace" expression="happy" x={-62} y={96} scale={1.06} frame={frame} showShadow={false} />
    <AOERCharacter character="female" pose="peace" expression="happy" facing="left" x={62} y={96} scale={1.06} frame={frame} showShadow={false} />
    {/* Handwritten-style Caption */}
    <text
      x={0}
      y={145}
      textAnchor="middle"
      fontSize={22}
      fontWeight={700}
      fill={AOER_V3_PALETTE.ink}
      fontFamily={DRAMA_FONTS.sans}
    >
      {caption}
    </text>
  </g>
);

/**
 * Shared Warm Cafe / Dining Table Stage for Scene 03 & Scene 05
 */
const WarmCafeBoothStage: React.FC<{
  timeOfDay: AOERTimeOfDay;
  frame: number;
  showFemale: boolean;
  maleExp?: React.ComponentProps<typeof AOERCharacter>["expression"];
  femaleExp?: React.ComponentProps<typeof AOERCharacter>["expression"];
}> = ({ timeOfDay, frame, showFemale, maleExp = "happy", femaleExp = "happy" }) => {
  const isNight = timeOfDay === "night";
  return (
    <AbsoluteFill style={{ backgroundColor: isNight ? "#181F2D" : "#3A302A" }}>
      <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={790} showCity frame={frame} />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Windowed Cafe Wall */}
          <path
            d="M 0 0 H 1080 V 1420 H 0 Z M 80 180 H 1000 V 920 H 80 Z"
            fill={isNight ? "#1E2535" : "#443831"}
            fillRule="evenodd"
          />
          <rect x={80} y={180} width={920} height={740} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
          <line x1={540} y1={180} x2={540} y2={920} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
          {/* Hanging Warm Pendant Lamps */}
          {[320, 760].map((lx) => (
            <g key={`lamp-${lx}`}>
              <line x1={lx} y1={0} x2={lx} y2={160} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
              <polygon points={`${lx - 26},160 ${lx + 26},160 ${lx + 40},200 ${lx - 40},200`} fill="#F4CF87" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            </g>
          ))}
          <rect x={0} y={1420} width={1080} height={500} fill={isNight ? "#141822" : "#2D2520"} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

          {/* Wooden Chairs */}
          <g transform="translate(285, 1420)">
            <rect x={-48} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-48} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          </g>
          <g transform="translate(795, 1420)">
            <rect x={30} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-44} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          </g>

          {/* Characters Seated */}
          <AOERCharacter character="male" pose="sit_block" expression={maleExp} x={325} y={1420} scale={1.65} frame={frame} />
          {showFemale && (
            <AOERCharacter
              character="female"
              pose="sit_block"
              expression={femaleExp}
              facing="left"
              x={755}
              y={1420}
              scale={1.65}
              frame={frame}
            />
          )}

          {/* Table + Two Warm Meals / Drinks */}
          <g transform="translate(540, 1420)">
            <rect x={-175} y={-148} width={350} height={22} rx={6} fill="#785B49" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
            <rect x={-16} y={-126} width={32} height={118} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-90} y={-12} width={180} height={12} rx={4} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            {/* Plates / Meals + Coffee */}
            <ellipse cx={-75} cy={-152} rx={36} ry={10} fill="#F5EFE4" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <AVPropItem kind="cafe_cup" x={-118} y={-172} scale={0.74} />
            {showFemale && (
              <>
                <ellipse cx={75} cy={-152} rx={36} ry={10} fill="#F5EFE4" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
                <AVPropItem kind="iced_coffee" x={118} y={-174} scale={0.74} />
              </>
            )}
          </g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const AOERVERSE045: React.FC<AOERVERSE045Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // EXACT TIMELINE (30 FPS, Total 4920 frames = 164.00s / ~2m 44s)
  // =========================================================================
  // S1: 0 - 845     (vo-01: 16..645, vo-02: 660..761, vo-03: 773..829)
  // S2: 838 - 1970  (vo-04: 860..1438, vo-05: 1453..1534, vo-06: 1552..1947)
  // S3: 1962 - 2795 (vo-07: 1985..2030, vo-08: 2042..2107, vo-09: 2125..2774)
  // S4: 2788 - 3580 (vo-10: 2810..3377, vo-11: 3395..3486, vo-12: 3500..3557)
  // S5: 3572 - 4195 (vo-13: 3598..4092, vo-14: 4112..4168)
  // S6: 4188 - 4920 (vo-15: 4215..4854, walk & fade out: 4854..4920)

  const s1Op = interpolate(frame, [0, 16, 832, 848], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s2Op = interpolate(frame, [832, 848, 1958, 1974], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3Op = interpolate(frame, [1958, 1974, 2782, 2798], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s4Op = interpolate(frame, [2782, 2798, 3566, 3582], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5Op = interpolate(frame, [3566, 3582, 4182, 4198], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6Op = interpolate(frame, [4182, 4198, 4920], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S1 animations: walking playfully together -> stopping to face each other on dialogue
  const s1IsDialogue = frame >= 645;
  const s1WalkDist = cl(frame / 635);
  const s1StreetScroll = -s1WalkDist * 420;

  // S2 montage stages:
  // 2A (838..1160): Quiet room -> starts talking openly
  // 2B (1160..1550): Walking / taking Polaroid photo together
  // 2C (1550..1970): Cozy sunset bench / street laughing comfortably
  const s2Stage = frame < 1160 ? "opening_up" : frame < 1550 ? "photo_walk" : "comfortable";
  const s2PhotoSnap = interpolate(frame, [1300, 1320, 1520, 1545], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s2FlashAlpha = frame >= 1300 && frame <= 1312 ? interpolate(frame, [1300, 1304, 1312], [0, 0.55, 0]) : 0;

  // S3 slices:
  // 3A (1962..2310): Eating together at cafe
  // 3B (2310..2525): Laughing at funny phone video together on sofa
  // 3C (2525..2795): Late-night phone call until falling asleep
  const s3Stage = frame < 2310 ? "eating" : frame < 2525 ? "phone_laugh" : "sleep_call";

  // S4 distance:
  // 4A (2788..3155): Workspace / shorter texts UI
  // 4B (3155..3580): Sitting alone on sofa at night holding phone with old photo
  const s4Stage = frame < 3155 ? "short_texts" : "looking_back";

  // S5 walking past places + happy couple passing in upper right sidewalk lane (no head collision)
  const s5WalkX = interpolate(frame, [3575, 4195], [220, 440], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5CoupleX = interpolate(frame, [3690, 4150], [960, 580], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5GhostSmileOp = interpolate(frame, [4080, 4112, 4165, 4192], [0, 0.55, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S6 Opening old photo -> small grateful smile -> lock phone -> walk onward -> dark fade
  const s6SubStage =
    frame < 4520 ? "view_photo" : frame < 4615 ? "lock_smile" : "walk_on";
  const s6WalkProg = cl((frame - 4615) / 280);
  const s6HeroX = interpolate(s6WalkProg, [0, 1], [500, 730]);
  const s6StreetScroll = -s6WalkProg * 280;
  const finalDarkFade = interpolate(frame, [4765, 4905], [0, 0.98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const watermarkOpacity =
    interpolate(frame, [15, 45], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    (1 - finalDarkFade);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1119", overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 01 — DUA ORANG YANG SEDERHANA (0 - 848)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s1Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <g transform={`translate(${s1StreetScroll}, 0)`}>
                <AVStreetScene y={1420} timeOfDay="sunset" />
                <g transform="translate(1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="sunset" />
                </g>
              </g>

              {!s1IsDialogue ? (
                <>
                  {/* Walking side by side happily */}
                  <AOERCharacter
                    character="male"
                    pose="walk"
                    view="side"
                    facing="right"
                    expression="happy"
                    x={415}
                    y={1420}
                    scale={1.68}
                    frame={frame}
                  />
                  <AOERCharacter
                    character="female"
                    pose="walk"
                    view="side"
                    facing="right"
                    expression="happy"
                    femaleOutfit="skirt"
                    x={590}
                    y={1420}
                    scale={1.68}
                    frame={frame + 6}
                  />
                </>
              ) : (
                <>
                  {/* Stop & look warmly at each other for Scene 01 Dialogue */}
                  <AOERCharacter
                    character="male"
                    pose="stand"
                    expression="happy"
                    x={415}
                    y={1420}
                    scale={1.72}
                    frame={frame}
                  />
                  <AOERCharacter
                    character="female"
                    pose="wave"
                    expression="happy"
                    facing="left"
                    femaleOutfit="skirt"
                    x={665}
                    y={1420}
                    scale={1.72}
                    frame={frame}
                  />
                </>
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02 — VERSI DIRI YANG BERBEDA (832 - 1974)
      ===================================================================== */}
      {s2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s2Op }}>
          {s2Stage === "opening_up" && (
            <>
              <AVLivingSofaRoom timeOfDay="day" floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AOERCharacter
                    character="male"
                    pose="sit_block"
                    expression={frame > 960 ? "happy" : "neutral"}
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
                    x={635}
                    y={1352}
                    scale={1.58}
                    frame={frame}
                  />
                  {/* Conversational warmth sparkle when he opens up */}
                  {frame > 980 && (
                    <g transform="translate(540, 960)" opacity={cl((frame - 980) / 30)}>
                      <rect x={-135} y={-36} width={270} height={64} rx={32} fill="#182032" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2.5} />
                      <circle cx={-36} cy={-4} r={6} fill={AOER_V3_PALETTE.goldBright} />
                      <circle cx={0} cy={-4} r={6} fill={AOER_V3_PALETTE.goldBright} />
                      <circle cx={36} cy={-4} r={6} fill={AOER_V3_PALETTE.goldBright} />
                    </g>
                  )}
                </svg>
              </AbsoluteFill>
            </>
          )}

          {s2Stage === "photo_walk" && (
            <>
              <AOERSkyBackdrop timeOfDay="day" horizonY={1320} showCity frame={frame} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <AVStreetScene y={1420} timeOfDay="day" />
                  <AOERCharacter character="male" pose="peace" expression="happy" x={450} y={1420} scale={1.7} frame={frame} />
                  <AOERCharacter character="female" pose="camera" expression="happy" facing="left" x={635} y={1420} scale={1.7} frame={frame} />
                  {s2PhotoSnap > 0.01 && (
                    <PolaroidMemoryCard
                      x={540}
                      y={610}
                      rotate={-3}
                      scale={1.06}
                      opacity={s2PhotoSnap}
                      caption="Hari itu ketawa terus"
                      frame={frame}
                    />
                  )}
                  {s2FlashAlpha > 0.01 && (
                    <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={s2FlashAlpha} />
                  )}
                </svg>
              </AbsoluteFill>
            </>
          )}

          {s2Stage === "comfortable" && (
            <>
              <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <rect x={0} y={1420} width={1080} height={500} fill="#2A303E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <AVStreetScene y={1420} timeOfDay="sunset" />
                  <AOERCharacter character="male" pose="wave" expression="happy" x={435} y={1420} scale={1.74} frame={frame} />
                  <AOERCharacter character="female" pose="idle" expression="happy" facing="left" femaleOutfit="pants" x={650} y={1420} scale={1.74} frame={frame} />
                </svg>
              </AbsoluteFill>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 03 — HAL-HAL KECIL YANG DIRINDUKAN (1958 - 2798)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s3Op }}>
          {s3Stage === "eating" && (
            <WarmCafeBoothStage timeOfDay="sunset" frame={frame} showFemale maleExp="happy" femaleExp="happy" />
          )}

          {s3Stage === "phone_laugh" && (
            <>
              <AVLivingSofaRoom timeOfDay="sunset" floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AOERCharacter character="male" pose="sit_block" expression="happy" x={455} y={1352} scale={1.58} frame={frame} />
                  <AOERCharacter character="female" pose="sit_block" expression="happy" facing="left" x={625} y={1352} scale={1.58} frame={frame} />
                  {/* Glowing Shared Phone Screen */}
                  <g transform="translate(540, 1185)">
                    <rect x={-18} y={-26} width={36} height={52} rx={7} fill="#141B29" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2.2} />
                    <rect x={-13} y={-20} width={26} height={40} rx={4} fill="#F5CF86" opacity={0.82} />
                  </g>
                </svg>
              </AbsoluteFill>
            </>
          )}

          {s3Stage === "sleep_call" && (
            <>
              <AVBedroomNight floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  {/* Male Sitting Sleepily on Bed During Late-Night Phone Call */}
                  <AOERCharacter
                    character="male"
                    pose="sit_block"
                    expression="smile"
                    x={560}
                    y={1318}
                    scale={1.62}
                    frame={frame}
                  />
                  {/* Soft Night Call Duration Card */}
                  <g transform="translate(745, 790)">
                    <rect x={-145} y={-78} width={290} height={156} rx={22} fill="rgba(20, 26, 39, 0.92)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.6} />
                    <circle cx={0} cy={-26} r={18} fill="#365947" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2} />
                    <text x={0} y={18} textAnchor="middle" fontSize={22} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                      02:14:08
                    </text>
                    <text x={0} y={48} textAnchor="middle" fontSize={14} fontWeight={600} letterSpacing={1.5} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                      TERHUBUNG
                    </text>
                  </g>
                </svg>
              </AbsoluteFill>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04 — KETIKA SEMUANYA BERUBAH (2782 - 3582)
      ===================================================================== */}
      {s4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s4Op }}>
          {s4Stage === "short_texts" ? (
            <>
              <AVWorkspaceRoom timeOfDay="night" floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AOERCharacter character="male" pose="sit_block" expression="sad" x={520} y={1375} scale={1.65} frame={frame} />
                  {/* Short, Distant Chat Bubbles Card */}
                  <g transform="translate(540, 620)">
                    <rect x={-180} y={-170} width={360} height={340} rx={26} fill="#141923" stroke={AOER_V3_PALETTE.slateDark} strokeWidth={2.8} />
                    {/* Older Long Bubble vs Short Cold Replies */}
                    <rect x={-146} y={-130} width={240} height={58} rx={16} fill="#2B374D" />
                    <rect x={-126} y={-110} width={190} height={8} rx={4} fill={AOER_V3_PALETTE.slateLight} opacity={0.65} />
                    <rect x={-126} y={-94} width={140} height={8} rx={4} fill={AOER_V3_PALETTE.slateLight} opacity={0.45} />

                    <rect x={44} y={-44} width={104} height={48} rx={16} fill="#252D3F" />
                    <text x={96} y={-14} textAnchor="middle" fontSize={18} fontWeight={600} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                      Iya, sibuk.
                    </text>

                    <rect x={-146} y={24} width={160} height={48} rx={16} fill="#2B374D" />
                    <text x={-66} y={54} textAnchor="middle" fontSize={18} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                      Nanti kabarin ya
                    </text>

                    <rect x={68} y={92} width={80} height={46} rx={16} fill="#252D3F" />
                    <text x={108} y={121} textAnchor="middle" fontSize={18} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                      Ok.
                    </text>
                  </g>
                </svg>
              </AbsoluteFill>
            </>
          ) : (
            <>
              <AVLivingSofaRoom timeOfDay="night" floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AOERCharacter character="male" pose="sit_block" expression="sad" x={540} y={1352} scale={1.68} frame={frame} />
                  {/* Looking at Old Polaroid Inside Phone */}
                  <g transform="translate(540, 620)">
                    <rect x={-175} y={-210} width={350} height={420} rx={30} fill="#141923" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.8} />
                    <PolaroidMemoryCard x={0} y={0} rotate={0} scale={0.86} caption="Pertama kali bareng" frame={frame} />
                  </g>
                </svg>
              </AbsoluteFill>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 05 — MERINDUKAN VERSI DIRI SENDIRI (3566 - 4198)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s5Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <AVStreetScene y={1420} timeOfDay="sunset" />

              {/* Happy Passing Couple Laughing Together in Far Sidewalk Lane */}
              {s5CoupleX > -180 && s5CoupleX < 1180 && (
                <g opacity={0.82}>
                  <AOERCharacter character="cheerful" pose="walk" view="side" facing="left" expression="happy" x={s5CoupleX} y={1394} scale={1.34} frame={frame} />
                  <AOERCharacter character="female" pose="walk" view="side" facing="left" expression="happy" x={s5CoupleX + 110} y={1394} scale={1.34} frame={frame + 6} />
                </g>
              )}

              {/* Subtle Soft Faded Memory Silhouette of His Happier Self */}
              {s5GhostSmileOp > 0.01 && (
                <g opacity={s5GhostSmileOp}>
                  <AOERCharacter character="male" pose="wave" expression="happy" x={s5WalkX - 150} y={1445} scale={1.55} frame={frame} showShadow={false} />
                </g>
              )}

              {/* Hero Walking Alone Looking Ahead (Foreground Lane) */}
              <AOERCharacter
                character="male"
                pose="walk"
                view="side"
                facing="right"
                expression="sad"
                x={s5WalkX}
                y={1448}
                scale={1.74}
                frame={frame}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 06 — PENUTUP: SENYUM KECIL, KUNCI HP, LANJUT JALAN (4182 - 4920)
      ===================================================================== */}
      {s6Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s6Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(${s6StreetScroll}, 0)`}>
                {[180, 620, 1060, 1500].map((lx) => (
                  <g key={`s6-lamp-${lx}`} transform={`translate(${lx}, 1420)`}>
                    <path
                      d="M -6 0 L -6 -370 Q -6 -405 32 -405 L 54 -405"
                      fill="none"
                      stroke={AOER_V3_PALETTE.ink}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <ellipse cx={50} cy={-400} rx={20} ry={8} fill="#F5CF86" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <polygon points="32,-394 68,-394 125,0 -25,0" fill="rgba(245, 207, 134, 0.14)" />
                  </g>
                ))}
                <line x1={-200} y1={1345} x2={2200} y2={1345} stroke="#283145" strokeWidth={5} />
                {[0, 160, 320, 480, 640, 800, 960, 1120, 1280, 1440, 1600, 1760].map((px) => (
                  <rect key={`s6-post-${px}`} x={px} y={1345} width={8} height={75} fill="#232B3D" />
                ))}
              </g>
              <rect x={0} y={1420} width={1080} height={500} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

              {s6SubStage === "view_photo" && (
                <>
                  <AOERCharacter character="male" pose="phone" expression="smile" x={500} y={1420} scale={1.74} frame={frame} />
                  <PolaroidMemoryCard
                    x={540}
                    y={605}
                    rotate={-2}
                    scale={0.98}
                    caption="Terima kasih"
                    frame={frame}
                  />
                </>
              )}

              {s6SubStage === "lock_smile" && (
                <>
                  <AOERCharacter
                    character="male"
                    pose="stand"
                    view="side"
                    facing="right"
                    expression="smile"
                    unlitPhone
                    x={500}
                    y={1420}
                    scale={1.74}
                    frame={frame}
                  />
                  {/* Screen Locking Visual Indicator */}
                  <g transform="translate(540, 605)" opacity={interpolate(frame, [4520, 4560, 4615], [1, 0.65, 0])}>
                    <rect x={-140} y={-190} width={280} height={380} rx={28} fill="#0D1119" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
                    <circle cx={0} cy={0} r={22} fill="none" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2.5} />
                    <text x={0} y={54} textAnchor="middle" fontSize={14} fontWeight={700} letterSpacing={2} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                      LAYAR TERKUNCI
                    </text>
                  </g>
                </>
              )}

              {s6SubStage === "walk_on" && (
                <AOERCharacter
                  character="male"
                  pose="walk"
                  view="side"
                  facing="right"
                  expression="smile"
                  unlitPhone
                  x={s6HeroX}
                  y={1420}
                  scale={1.74}
                  frame={frame}
                />
              )}

              {/* Smooth Final Fade to Dark (END) */}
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
          AUDIO MIX — 15 Dual-Voice Clips (Zero Overlap) + Clean SFX
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.04} />
      )}

      <Sequence from={838} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={1300} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={1964} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={2790} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={3574} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={4190} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={4520} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.14} />
      </Sequence>

      {/* VOICEOVERS */}
      <Sequence from={16} durationInFrames={630}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-01-s1-male-nar.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={660} durationInFrames={102}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-02-s1-female.wav")} volume={0.92} />
      </Sequence>
      <Sequence from={773} durationInFrames={58}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-03-s1-male-dlg.wav")} volume={0.92} />
      </Sequence>

      <Sequence from={860} durationInFrames={580}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-04-s2-male-nar-a.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1453} durationInFrames={82}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-05-s2-female.wav")} volume={0.92} />
      </Sequence>
      <Sequence from={1552} durationInFrames={396}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-06-s2-male-nar-b.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={1985} durationInFrames={46}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-07-s3-female.wav")} volume={0.92} />
      </Sequence>
      <Sequence from={2042} durationInFrames={66}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-08-s3-male-dlg.wav")} volume={0.92} />
      </Sequence>
      <Sequence from={2125} durationInFrames={650}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-09-s3-male-nar.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={2810} durationInFrames={568}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-10-s4-male-nar.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={3395} durationInFrames={92}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-11-s4-female.wav")} volume={0.90} />
      </Sequence>
      <Sequence from={3500} durationInFrames={58}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-12-s4-male-dlg.wav")} volume={0.90} />
      </Sequence>

      <Sequence from={3598} durationInFrames={496}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-13-s5-male-nar.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={4112} durationInFrames={58}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-14-s5-female.wav")} volume={0.86} />
      </Sequence>

      <Sequence from={4215} durationInFrames={640}>
        <Audio src={staticFile("assets/aoerverse045/audio/vo-15-s6-male-end.wav")} volume={0.96} />
      </Sequence>
    </AbsoluteFill>
  );
};
