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
  AVHouse2Story,
  AVLivingSofaRoom,
  AVStreetScene,
} from "../shared/AOEREnvironments2D";
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";

export interface AOERVERSE049Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const EP049_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
};

const cl = (val: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, val));

export const AOERVERSE049: React.FC<AOERVERSE049Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // BEAT WINDOWS (Total: 1725 frames = 57.50s @ 30 FPS, <= 58s standard)
  // =========================================================================
  const b1Op = interpolate(frame, [0, 16, 402, 426], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b2Op = interpolate(frame, [406, 428, 722, 746], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b3Op = interpolate(frame, [726, 748, 1188, 1212], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b4Op = interpolate(frame, [1192, 1214, 1598, 1628], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1: Walking forward into life from a sturdy warm home (155px clear separation)
  const b1MaleX = interpolate(frame, [10, 415], [580, 850], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b1FemaleX = interpolate(frame, [10, 415], [425, 695], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b1MemoryOp = interpolate(frame, [190, 220, 395, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2: Busy growing up while home waits in settling dusk (155px separation)
  const b2MaleX = interpolate(frame, [415, 735], [315, 665], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b2FemaleX = interpolate(frame, [415, 735], [160, 510], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b2ClockAngle = (frame - 410) * 5.2;
  const b2HomeWaitMix = cl((frame - 590) / 36);

  // Beat 3: Living room realization — slow footsteps, silver hair, "Nak, kapan pulang?"
  const b3IsMsgPhase = frame >= 1020;
  const b3DetailOp = interpolate(frame, [748, 772, 1005, 1025], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b3StepProg = cl((frame - 845) / 30);
  const b3SilverProg = cl((frame - 925) / 28);
  const b3MsgCardOp = interpolate(frame, [1060, 1086, 1185, 1205], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b3MsgCardScale = interpolate(frame, [1060, 1088], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 4: Walking home to warm-lit house + gentle dolly-out -> official outro
  const b4Arrived = frame >= 1505;
  const b4MaleX = interpolate(frame, [1200, 1505], [255, 455], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b4FemaleX = interpolate(frame, [1200, 1505], [100, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b4DollyOut = interpolate(frame, [1320, 1615], [1.0, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroOp = interpolate(frame, [1595, 1626, 1715, 1725], [0, 1, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroProg = cl((frame - 1598) / 58);

  const watermarkOpacity =
    frame >= 1590
      ? 0
      : interpolate(frame, [10, 32], [0, 0.42], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill style={{ backgroundColor: AOER_V3_PALETTE.ink, overflow: "hidden" }}>
      {/* =====================================================================
          BEAT 1 — CHILDHOOD PERMANENCE (0 - 426)
      ===================================================================== */}
      {b1Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b1Op }}>
          <AOERSkyBackdrop timeOfDay="day" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect
                x={0}
                y={1420}
                width={1080}
                height={500}
                fill="#465264"
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={3}
              />
              <AVStreetScene y={1420} timeOfDay="day" />
              <AVHouse2Story x={245} y={1420} scale={0.95} timeOfDay="day" />

              <AOERCharacter
                character="female"
                pose="walk"
                view="side"
                facing="right"
                expression="smile"
                femaleOutfit="pants"
                slingBag
                x={b1FemaleX}
                y={1442}
                scale={1.54}
                frame={frame}
              />
              <AOERCharacter
                character="male"
                pose="walk"
                view="side"
                facing="right"
                expression="smile"
                backpack
                x={b1MaleX}
                y={1448}
                scale={1.62}
                frame={frame}
              />

              {/* Warm Memory Anchor Card */}
              <g transform="translate(650, 480)" opacity={b1MemoryOp}>
                <rect
                  x={-230}
                  y={-125}
                  width={460}
                  height={250}
                  rx={26}
                  fill="rgba(19, 25, 36, 0.92)"
                  stroke={AOER_V3_PALETTE.gold}
                  strokeWidth={2.8}
                />
                {/* Minimal House Roof + Warm Two Figures Anchor */}
                <polygon
                  points="-72,-28 0,-74 72,-28"
                  fill="none"
                  stroke={AOER_V3_PALETTE.goldBright}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                <rect
                  x={-54}
                  y={-28}
                  width={108}
                  height={64}
                  rx={6}
                  fill="rgba(212, 168, 87, 0.14)"
                  stroke={AOER_V3_PALETTE.cream}
                  strokeWidth={2.5}
                />
                <circle cx={-16} cy={-4} r={9} fill={AOER_V3_PALETTE.cream} />
                <path d="M -30 28 C -30 12 -2 12 -2 28" fill={AOER_V3_PALETTE.cream} />
                <circle cx={16} cy={-2} r={8.5} fill={AOER_V3_PALETTE.goldBright} />
                <path d="M 3 28 C 3 14 29 14 29 28" fill={AOER_V3_PALETTE.goldBright} />

                <text
                  x={0}
                  y={82}
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={700}
                  fill={AOER_V3_PALETTE.cream}
                  fontFamily={EP049_FONTS.sans}
                >
                  Terasa Akan Selalu Sama
                </text>
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 2 — BUSY GROWING UP WHILE HOME WAITS (406 - 746)
      ===================================================================== */}
      {b2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b2Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect
                x={0}
                y={1420}
                width={1080}
                height={500}
                fill="#252A36"
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={3}
              />
              <AVStreetScene y={1420} timeOfDay="sunset" />

              <AOERCharacter
                character="female"
                pose="walk"
                view="side"
                facing="right"
                expression="neutral"
                femaleOutfit="pants"
                slingBag
                x={b2FemaleX}
                y={1442}
                scale={1.54}
                frame={frame}
              />
              <AOERCharacter
                character="male"
                pose="walk"
                view="side"
                facing="right"
                expression="neutral"
                backpack
                x={b2MaleX}
                y={1448}
                scale={1.62}
                frame={frame}
              />

              {/* Split Perception Card: Time Outside vs Waiting at Home */}
              <g transform="translate(540, 495)">
                <rect
                  x={-320}
                  y={-175}
                  width={640}
                  height={350}
                  rx={28}
                  fill="rgba(18, 23, 33, 0.94)"
                  stroke={AOER_V3_PALETTE.gold}
                  strokeWidth={3}
                />

                {/* Left: Fast Pace Outside */}
                <g transform="translate(-155, 0)">
                  <text
                    x={0}
                    y={-115}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={AOER_V3_PALETTE.goldBright}
                    fontFamily={EP049_FONTS.sans}
                  >
                    DI LUAR SANA
                  </text>
                  <circle
                    cx={0}
                    cy={-15}
                    r={52}
                    fill="rgba(212, 168, 87, 0.1)"
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={3}
                  />
                  <line
                    x1={0}
                    y1={-15}
                    x2={Math.cos((b2ClockAngle * Math.PI) / 180) * 32}
                    y2={-15 + Math.sin((b2ClockAngle * Math.PI) / 180) * 32}
                    stroke={AOER_V3_PALETTE.cream}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                  <line
                    x1={0}
                    y1={-15}
                    x2={Math.cos(((b2ClockAngle * 0.25) * Math.PI) / 180) * 22}
                    y2={-15 + Math.sin(((b2ClockAngle * 0.25) * Math.PI) / 180) * 22}
                    stroke={AOER_V3_PALETTE.goldBright}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                  <text
                    x={0}
                    y={92}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight={600}
                    fill={AOER_V3_PALETTE.cream}
                    fontFamily={EP049_FONTS.sans}
                  >
                    Sibuk Mengejar Waktu
                  </text>
                </g>

                <line
                  x1={0}
                  y1={-135}
                  x2={0}
                  y2={135}
                  stroke="rgba(152, 165, 184, 0.28)"
                  strokeWidth={2}
                />

                {/* Right: Quietly Waiting at Home */}
                <g transform="translate(155, 0)" opacity={interpolate(b2HomeWaitMix, [0, 1], [0.55, 0.95])}>
                  <text
                    x={0}
                    y={-115}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight={800}
                    letterSpacing={1.5}
                    fill={AOER_V3_PALETTE.slateLight}
                    fontFamily={EP049_FONTS.sans}
                  >
                    DI RUMAH
                  </text>
                  <polygon
                    points="-62,-15 0,-60 62,-15"
                    fill="#4A5565"
                    stroke={AOER_V3_PALETTE.cream}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                  />
                  <rect
                    x={-48}
                    y={-15}
                    width={96}
                    height={56}
                    rx={4}
                    fill="#2D3648"
                    stroke={AOER_V3_PALETTE.cream}
                    strokeWidth={2.5}
                  />
                  <rect
                    x={-26}
                    y={2}
                    width={22}
                    height={22}
                    rx={3}
                    fill={interpolate(b2HomeWaitMix, [0, 1], [0.4, 1]) > 0.7 ? "#F4CF7B" : "#7EA3C7"}
                  />
                  <rect
                    x={8}
                    y={8}
                    width={22}
                    height={33}
                    rx={2}
                    fill="#6A4E3B"
                  />
                  <text
                    x={0}
                    y={92}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight={600}
                    fill={AOER_V3_PALETTE.slateLight}
                    fontFamily={EP049_FONTS.sans}
                  >
                    Menunggu Tanpa Suara
                  </text>
                </g>
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 3 — THE QUIET REALIZATION IN LIVING ROOM (726 - 1212)
      ===================================================================== */}
      {b3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b3Op }}>
          <AVLivingSofaRoom timeOfDay="night" floorY={1420} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Subtle Living Room Rug */}
              <ellipse
                cx={540}
                cy={1470}
                rx={310}
                ry={26}
                fill="rgba(16, 20, 30, 0.55)"
              />

              <AOERCharacter
                character="female"
                pose="sit_floor"
                view="front"
                expression="sad"
                femaleOutfit="pants"
                x={415}
                y={1445}
                scale={1.55}
                frame={frame}
              />
              <AOERCharacter
                character="male"
                pose="phone"
                view="front"
                expression={b3IsMsgPhase ? "sad" : "tired"}
                x={675}
                y={1445}
                scale={1.62}
                frame={frame}
              />

              {/* Phase A: Small Moments — Slower Steps & Silver Hair */}
              {b3DetailOp > 0.01 && (
                <g transform="translate(540, 485)" opacity={b3DetailOp}>
                  <rect
                    x={-310}
                    y={-145}
                    width={620}
                    height={290}
                    rx={26}
                    fill="rgba(18, 23, 33, 0.94)"
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={2.8}
                  />
                  {/* Left Clue: Slower Steps */}
                  <g transform="translate(-145, 0)" opacity={b3StepProg}>
                    <line
                      x1={-85}
                      y1={12}
                      x2={85}
                      y2={12}
                      stroke={AOER_V3_PALETTE.slateMid}
                      strokeWidth={3}
                      strokeDasharray="6 8"
                    />
                    <circle cx={-60} cy={-6} r={10} fill={AOER_V3_PALETTE.gold} opacity={0.45} />
                    <circle cx={-18} cy={-6} r={10} fill={AOER_V3_PALETTE.gold} opacity={0.7} />
                    <circle cx={24} cy={-6} r={10} fill={AOER_V3_PALETTE.goldBright} />
                    <text
                      x={0}
                      y={68}
                      textAnchor="middle"
                      fontSize={19}
                      fontWeight={700}
                      fill={AOER_V3_PALETTE.cream}
                      fontFamily={EP049_FONTS.sans}
                    >
                      Langkah Lebih Pelan
                    </text>
                  </g>

                  <line
                    x1={0}
                    y1={-105}
                    x2={0}
                    y2={105}
                    stroke="rgba(152, 165, 184, 0.25)"
                    strokeWidth={2}
                  />

                  {/* Right Clue: Silver Hair Strands */}
                  <g transform="translate(145, 0)" opacity={b3SilverProg}>
                    <path
                      d="M -38 26 C -38 -2 38 -2 38 26"
                      fill={AOER_V3_PALETTE.slateDark}
                      stroke={AOER_V3_PALETTE.cream}
                      strokeWidth={2.2}
                    />
                    <circle
                      cx={0}
                      cy={-28}
                      r={28}
                      fill={AOER_V3_PALETTE.charcoal}
                      stroke={AOER_V3_PALETTE.cream}
                      strokeWidth={2.4}
                    />
                    <path
                      d="M -18 -40 Q 0 -52 18 -40"
                      fill="none"
                      stroke="#E5E9F0"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <path
                      d="M -14 -29 Q 4 -39 16 -29"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <text
                      x={0}
                      y={68}
                      textAnchor="middle"
                      fontSize={19}
                      fontWeight={700}
                      fill={AOER_V3_PALETTE.cream}
                      fontFamily={EP049_FONTS.sans}
                    >
                      Rambut Mulai Memutih
                    </text>
                  </g>
                </g>
              )}

              {/* Phase B: Late-Night Phone Message Card — "Nak, kapan pulang?" */}
              {b3MsgCardOp > 0.01 && (
                <g
                  transform={`translate(540, 485) scale(${b3MsgCardScale})`}
                  opacity={b3MsgCardOp}
                >
                  <rect
                    x={-285}
                    y={-95}
                    width={570}
                    height={190}
                    rx={26}
                    fill="rgba(17, 22, 32, 0.96)"
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={3}
                  />
                  {/* Notification Dot */}
                  <circle cx={-225} cy={-34} r={10} fill={AOER_V3_PALETTE.goldBright} />
                  <text
                    x={-202}
                    y={-27}
                    fontSize={18}
                    fontWeight={700}
                    letterSpacing={1}
                    fill={AOER_V3_PALETTE.goldBright}
                    fontFamily={EP049_FONTS.sans}
                  >
                    IBU · PESAN BARU
                  </text>
                  <text
                    x={0}
                    y={38}
                    textAnchor="middle"
                    fontSize={34}
                    fontWeight={800}
                    fill={AOER_V3_PALETTE.cream}
                    fontFamily={EP049_FONTS.sans}
                  >
                    &ldquo;Nak, kapan pulang?&rdquo;
                  </text>
                </g>
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 4 — WALKING HOME TO WARM LIT HOUSE & OFFICIAL OUTRO (1192 - 1725)
      ===================================================================== */}
      {b4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b4Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(540, 1420) scale(${b4DollyOut}) translate(-540, -1420)`}>
                <rect
                  x={-540}
                  y={1420}
                  width={2160}
                  height={850}
                  fill="#141925"
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={3}
                />
                <g transform="translate(-1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>
                <AVStreetScene y={1420} timeOfDay="night" />
                <g transform="translate(1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>

                {/* Warm Lit Home Waiting on Right (Clear of streetlight @ 815) */}
                <AVHouse2Story x={645} y={1420} scale={0.9} timeOfDay="night" />

                <AOERCharacter
                  character="female"
                  pose={b4Arrived ? "idle" : "walk"}
                  view={b4Arrived ? "front" : "side"}
                  facing="right"
                  expression="sad"
                  femaleOutfit="pants"
                  slingBag
                  x={b4FemaleX}
                  y={1442}
                  scale={1.54}
                  frame={frame}
                />
                <AOERCharacter
                  character="male"
                  pose={b4Arrived ? "idle" : "walk"}
                  view={b4Arrived ? "front" : "side"}
                  facing="right"
                  expression="sad"
                  backpack
                  x={b4MaleX}
                  y={1448}
                  scale={1.62}
                  frame={frame}
                />
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Official AOERVERSE Outro Lockup on Light Dusty Powder-Blue -> Cream */}
      {outroOp > 0.005 && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #C7D3DF 0%, #E1E7ED 55%, #F2ECE2 100%)",
            opacity: outroOp,
          }}
        >
          <AOERVERSEMinimalLockup opacity={outroOp} progress={outroProg} frame={frame} />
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
              fontFamily: EP049_FONTS.sans,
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
            inset: "180px 160px 420px 80px",
            border: "2px dashed rgba(212, 168, 87, 0.35)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* =====================================================================
          AUDIO MIX — 8 Dual-Voice Clips (Charon + Sulafat, Zero Overlap)
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")} volume={0.13} />
      )}

      <Sequence from={12} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.11} />
      </Sequence>
      <Sequence from={412} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.11} />
      </Sequence>
      <Sequence from={732} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.11} />
      </Sequence>
      <Sequence from={1198} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.11} />
      </Sequence>
      <Sequence from={1595} durationInFrames={65}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.12} />
      </Sequence>

      {/* DUAL VOICEOVERS (Charon Male + Sulafat Female) */}
      <Sequence from={18} durationInFrames={165}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-01-s1-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={193} durationInFrames={214}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-02-s1-female.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={422} durationInFrames={131}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-03-s2-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={562} durationInFrames={173}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-04-s2-female.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={748} durationInFrames={263}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-05-s3-female.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1020} durationInFrames={169}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-06-s3-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1212} durationInFrames={142}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-07-s4-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1358} durationInFrames={194}>
        <Audio src={staticFile("assets/aoerverse049/audio/vo-08-s4-female.wav")} volume={0.96} />
      </Sequence>
    </AbsoluteFill>
  );
};
