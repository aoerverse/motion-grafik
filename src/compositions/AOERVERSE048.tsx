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
  AVSpeechBubble,
  AVStreetScene,
} from "../shared/AOEREnvironments2D";
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";

export interface AOERVERSE048Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const EP048_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
};

const cl = (val: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, val));

const bubbleWin = (frame: number, start: number, end: number) => {
  const op = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(frame, [start, start + 10], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { op, sc };
};

export const AOERVERSE048: React.FC<AOERVERSE048Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // BEAT WINDOWS (Total: 2790 frames = 93.00s @ 30 FPS)
  // =========================================================================
  const b1Op = interpolate(frame, [0, 18, 342, 366], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b2Op = interpolate(frame, [346, 368, 622, 646], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b3Op = interpolate(frame, [626, 648, 1232, 1256], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b4Op = interpolate(frame, [1236, 1258, 1852, 1876], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b5Op = interpolate(frame, [1856, 1878, 2302, 2326], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b6Op = interpolate(frame, [2306, 2328, 2675, 2700], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Beat 1: Outbound (slow drag) vs Return (swift arrival)
  const b1TopWalkX = interpolate(frame, [0, 355], [240, 565], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b1BotArrived = frame >= 245;
  const b1BotWalkX = interpolate(frame, [20, 245], [770, 395], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b1TopClockAngle = frame * 1.4; // slow dragging tick
  const b1BotClockAngle = frame * 3.8; // brisk smooth rotation

  // Beat 2: "Hafal Rute?" strike-through synced to vo-02 pause @ 5.70s -> f=536
  const b2Zoom = interpolate(frame, [360, 620], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b2StrikeProg = cl((frame - 534) / 20);

  // Beat 3: Return Trip Study (Bicycle route A->B vs unknown route B'->A, -17%)
  const b3WalkX = interpolate(frame, [640, 1245], [820, 270], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b3OutDotProg = cl((frame - 730) / 145);
  const b3RetDotProg = cl((frame - 900) / 160);
  const b3BadgeOp = cl((frame - 1070) / 22);

  // Beat 4: Expectation Violation (Phase 1 <= 1543 vs Phase 2 > 1543)
  const b4IsReturnPhase = frame >= 1543;
  const b4PhaseMix = cl((frame - 1543) / 28);
  const b4ActualStretch = interpolate(frame, [1280, 1510], [42, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b4ReturnExpectStretch = interpolate(frame, [1550, 1690], [45, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b4NightVeil = interpolate(frame, [1520, 1820], [0, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Beat 5: Video Study & Fading Clock
  const b5VideoWalkerX = ((frame - 1875) * 1.35) % 210;
  const b5ClockOp = interpolate(frame, [1880, 2060, 2230], [0.9, 0.9, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b5Zoom = interpolate(frame, [1875, 2300], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Beat 6: Peaceful Walk Home + Dolly-Out -> Powder-Blue Outro
  const b6WalkX = interpolate(frame, [2315, 2675], [810, 445], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b6DollyOut = interpolate(frame, [2325, 2680], [1.0, 0.86], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const outroOp = interpolate(frame, [2668, 2698, 2775, 2790], [0, 1, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const outroProg = cl((frame - 2672) / 62);

  const watermarkOpacity =
    frame >= 2665
      ? 0
      : interpolate(frame, [18, 42], [0, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E14", overflow: "hidden" }}>
      {/* =====================================================================
          BEAT 1 — EVERYDAY HOOK: PERGI TERASA LAMA VS PULANG CEPAT (0 - 366)
      ===================================================================== */}
      {b1Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b1Op }}>
          {/* Top Panel: Outbound Daytime Drag */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="day" horizonY={1320} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <rect x={0} y={1420} width={1080} height={150} fill="#465264" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AVStreetScene y={1420} timeOfDay="day" />
                <AOERCharacter
                  character="male"
                  pose="walk"
                  view="side"
                  facing="right"
                  expression="tired"
                  backpack
                  x={b1TopWalkX}
                  y={1446}
                  scale={1.58}
                  frame={Math.floor(frame * 0.7)}
                />
                {/* Status Card: Pergi */}
                <g transform="translate(805, 860)">
                  <rect x={-105} y={-52} width={210} height={104} rx={18} fill="rgba(20, 26, 36, 0.90)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} />
                  <circle cx={-56} cy={0} r={22} fill="none" stroke={AOER_V3_PALETTE.cream} strokeWidth={2.4} />
                  <line
                    x1={-56}
                    y1={0}
                    x2={-56 + Math.cos(((b1TopClockAngle - 90) * Math.PI) / 180) * 14}
                    y2={Math.sin(((b1TopClockAngle - 90) * Math.PI) / 180) * 14}
                    stroke={AOER_V3_PALETTE.goldBright}
                    strokeWidth={2.8}
                    strokeLinecap="round"
                  />
                  <text x={22} y={-4} textAnchor="middle" fontSize={19} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>
                    Pergi
                  </text>
                  <text x={22} y={22} textAnchor="middle" fontSize={14} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={EP048_FONTS.sans}>
                    Terasa lama
                  </text>
                </g>
              </svg>
            </AbsoluteFill>
          </div>

          {/* Bottom Panel: Return Sunset Swift Arrival Home */}
          <div style={{ position: "absolute", top: 964, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <rect x={0} y={1420} width={1080} height={150} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AVStreetScene y={1420} timeOfDay="sunset" />
                <AVHouse2Story x={205} y={1420} scale={0.78} timeOfDay="sunset" />
                <AOERCharacter
                  character="male"
                  pose={b1BotArrived ? "idle" : "walk"}
                  view={b1BotArrived ? "front" : "side"}
                  facing="left"
                  expression={b1BotArrived ? "surprised" : "smile"}
                  backpack
                  x={b1BotWalkX}
                  y={1446}
                  scale={1.58}
                  frame={frame}
                />
                {frame >= 248 && frame <= 355 && (
                  <AVSpeechBubble
                    x={555}
                    y={1040}
                    width={255}
                    height={76}
                    text="Lho, udah nyampe?"
                    fontSize={21}
                    tail="left"
                    opacity={bubbleWin(frame, 248, 355).op}
                    scale={bubbleWin(frame, 248, 355).sc}
                  />
                )}
                {/* Status Card: Pulang */}
                <g transform="translate(805, 860)">
                  <rect x={-105} y={-52} width={210} height={104} rx={18} fill="rgba(20, 26, 36, 0.90)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} />
                  <circle cx={-56} cy={0} r={22} fill="none" stroke={AOER_V3_PALETTE.cream} strokeWidth={2.4} />
                  <line
                    x1={-56}
                    y1={0}
                    x2={-56 + Math.cos(((b1BotClockAngle - 90) * Math.PI) / 180) * 14}
                    y2={Math.sin(((b1BotClockAngle - 90) * Math.PI) / 180) * 14}
                    stroke={AOER_V3_PALETTE.goldBright}
                    strokeWidth={2.8}
                    strokeLinecap="round"
                  />
                  <text x={22} y={-4} textAnchor="middle" fontSize={19} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>
                    Pulang
                  </text>
                  <text x={22} y={22} textAnchor="middle" fontSize={14} fontWeight={600} fill={AOER_V3_PALETTE.goldBright} fontFamily={EP048_FONTS.sans}>
                    Tahu-tahu sampai
                  </text>
                </g>
              </svg>
            </AbsoluteFill>
          </div>

          {/* Center Gold Split Bar + Equal Distance Pill */}
          <div style={{ position: "absolute", top: 956, left: 0, width: 1080, height: 8, backgroundColor: AOER_V3_PALETTE.gold }} />
          <div
            style={{
              position: "absolute",
              top: 936,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "#141822",
              border: `2.5px solid ${AOER_V3_PALETTE.gold}`,
              borderRadius: 999,
              padding: "8px 26px",
            }}
          >
            <span style={{ fontFamily: EP048_FONTS.sans, fontSize: 18, fontWeight: 700, color: AOER_V3_PALETTE.cream, letterSpacing: 0.6 }}>
              A ↔ B · Jarak Sama Persis
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 2 — COMMON GUESS DEBUNKED ("Hafal Rute?") (346 - 646)
      ===================================================================== */}
      {b2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b2Op }}>
          <AOERSkyBackdrop timeOfDay="day" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(540, 1420) scale(${b2Zoom}) translate(-540, -1420)`}>
                <rect x={0} y={1420} width={1080} height={500} fill="#465264" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AVStreetScene y={1420} timeOfDay="day" />
                <AOERCharacter
                  character="male"
                  pose="think"
                  view="front"
                  expression="confused"
                  thought="tangle"
                  backpack
                  x={540}
                  y={1448}
                  scale={1.72}
                  frame={frame}
                />
              </g>

              {/* Compact Thought Card Above Character */}
              <g transform="translate(540, 580)">
                <rect x={-210} y={-95} width={420} height={190} rx={26} fill="rgba(20, 26, 36, 0.94)" stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />
                {/* Simple Straight Route A -- B */}
                <circle cx={-120} cy={-24} r={10} fill={AOER_V3_PALETTE.goldBright} />
                <line x1={-104} y1={-24} x2={104} y2={-24} stroke={AOER_V3_PALETTE.slateLight} strokeWidth={4} strokeDasharray="8 8" />
                <circle cx={120} cy={-24} r={10} fill={AOER_V3_PALETTE.goldBright} />
                <text x={0} y={38} textAnchor="middle" fontSize={28} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>
                  Sudah Hafal Rute?
                </text>
                {/* Animated Terracotta-Amber Strike-Through X at 5.70s */}
                {b2StrikeProg > 0.01 && (
                  <g opacity={0.88}>
                    <line
                      x1={-155}
                      y1={-55}
                      x2={interpolate(b2StrikeProg, [0, 0.55], [-155, 155], { extrapolateRight: "clamp" })}
                      y2={interpolate(b2StrikeProg, [0, 0.55], [-55, 65], { extrapolateRight: "clamp" })}
                      stroke="#D97F3E"
                      strokeWidth={6.5}
                      strokeLinecap="round"
                    />
                    {b2StrikeProg > 0.5 && (
                      <line
                        x1={155}
                        y1={-55}
                        x2={interpolate(b2StrikeProg, [0.5, 1], [155, -155], { extrapolateLeft: "clamp" })}
                        y2={interpolate(b2StrikeProg, [0.5, 1], [-55, 65], { extrapolateLeft: "clamp" })}
                        stroke="#D97F3E"
                        strokeWidth={6.5}
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                )}
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 3 — RETURN TRIP EFFECT EXPERIMENT (626 - 1256)
      ===================================================================== */}
      {b3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b3Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <AVStreetScene y={1420} timeOfDay="sunset" />
              <AOERCharacter
                character="male"
                pose="walk"
                view="side"
                facing="left"
                expression="neutral"
                backpack
                x={b3WalkX}
                y={1448}
                scale={1.66}
                frame={frame}
              />

              {/* Warm 2D Route Experiment Card */}
              <g transform="translate(540, 560)">
                <rect x={-320} y={-200} width={640} height={400} rx={28} fill="rgba(19, 24, 34, 0.94)" stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />
                <text x={0} y={-146} textAnchor="middle" fontSize={18} fontWeight={700} letterSpacing={2.5} fill={AOER_V3_PALETTE.goldBright} fontFamily={EP048_FONTS.sans}>
                  RETURN TRIP EFFECT · VAN DE VEN ET AL. (2011)
                </text>

                {/* Outbound Path A -> B (Upper Curve) */}
                <path d="M -210 10 Q 0 -105 210 10" fill="none" stroke={AOER_V3_PALETTE.slateMid} strokeWidth={5} />
                <text x={0} y={-76} textAnchor="middle" fontSize={17} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={EP048_FONTS.sans}>
                  Pergi: Rute A → B
                </text>

                {/* Alternative Return Path B' -> A (Lower Curve, Equal Length, New Road) */}
                <path d="M 210 10 Q 0 125 -210 10" fill="none" stroke={AOER_V3_PALETTE.gold} strokeWidth={5.5} strokeDasharray="10 8" />
                <text x={0} y={102} textAnchor="middle" fontSize={17} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>
                  Pulang: Rute Baru B&apos; → A (Jarak Sama)
                </text>

                {/* Waypoints */}
                <circle cx={-210} cy={10} r={16} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.goldBright} strokeWidth={3} />
                <text x={-210} y={16} textAnchor="middle" fontSize={16} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>A</text>
                <circle cx={210} cy={10} r={16} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.goldBright} strokeWidth={3} />
                <text x={210} y={16} textAnchor="middle" fontSize={16} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>B</text>

                {/* Animated Outbound Dot */}
                {b3OutDotProg > 0 && b3OutDotProg < 1 && (
                  <circle
                    cx={interpolate(b3OutDotProg, [0, 1], [-210, 210])}
                    cy={10 - Math.sin(b3OutDotProg * Math.PI) * 58}
                    r={10}
                    fill="#E5E9F0"
                  />
                )}

                {/* Animated Return Dot */}
                {b3RetDotProg > 0 && (
                  <circle
                    cx={interpolate(b3RetDotProg, [0, 1], [210, -210])}
                    cy={10 + Math.sin(b3RetDotProg * Math.PI) * 58}
                    r={11}
                    fill={AOER_V3_PALETTE.goldBright}
                  />
                )}

                {/* Result Badge (-17%) */}
                {b3BadgeOp > 0.01 && (
                  <g opacity={b3BadgeOp} transform="translate(0, 154)">
                    <rect x={-185} y={-24} width={370} height={46} rx={23} fill="rgba(212, 168, 87, 0.18)" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2} />
                    <text x={0} y={5} textAnchor="middle" fontSize={19} fontWeight={800} fill={AOER_V3_PALETTE.goldBright} fontFamily={EP048_FONTS.sans}>
                      Terasa ~17% lebih cepat
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 4 — EXPECTATION RECALIBRATION MECHANISM (1236 - 1876)
      ===================================================================== */}
      {b4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b4Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Subtle dusk veil as evening settles */}
              <rect x={0} y={0} width={1080} height={1920} fill="#0F1624" opacity={b4NightVeil} />
              <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <AVStreetScene y={1420} timeOfDay={b4IsReturnPhase ? "night" : "sunset"} />

              {!b4IsReturnPhase ? (
                <>
                  <AOERCharacter
                    character="male"
                    pose="phone"
                    view="front"
                    expression="tired"
                    backpack
                    x={435}
                    y={1448}
                    scale={1.68}
                    frame={frame}
                  />
                  {frame >= 1405 && frame <= 1535 && (
                    <AVSpeechBubble
                      x={675}
                      y={950}
                      width={265}
                      height={78}
                      text="Kok belum nyampe?"
                      fontSize={21}
                      tail="left"
                      opacity={bubbleWin(frame, 1405, 1535).op}
                      scale={bubbleWin(frame, 1405, 1535).sc}
                    />
                  )}
                </>
              ) : (
                <AOERCharacter
                  character="male"
                  pose="idle"
                  view="front"
                  expression="smile"
                  backpack
                  x={585}
                  y={1448}
                  scale={1.68}
                  frame={frame}
                />
              )}

              {/* Expectation vs Reality Bar Comparison Card */}
              <g transform="translate(540, 535)">
                <rect x={-325} y={-205} width={650} height={410} rx={28} fill="rgba(18, 23, 33, 0.94)" stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />

                {/* Left Side: Pergi (Short Expectation vs Long Reality) */}
                <g transform="translate(-155, 0)" opacity={interpolate(b4PhaseMix, [0, 1], [1, 0.48])}>
                  <text x={0} y={-148} textAnchor="middle" fontSize={20} fontWeight={800} fill={AOER_V3_PALETTE.cream} fontFamily={EP048_FONTS.sans}>
                    SAAT PERGI
                  </text>
                  {/* Expectation Bar (Short) */}
                  <rect x={-90} y={40} width={72} height={95} rx={10} fill={AOER_V3_PALETTE.slateMid} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  <text x={-54} y={160} textAnchor="middle" fontSize={14} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={EP048_FONTS.sans}>
                    Harapan
                  </text>
                  {/* Actual Bar (Stretches tall) */}
                  <rect
                    x={18}
                    y={135 - b4ActualStretch * 2.25}
                    width={72}
                    height={b4ActualStretch * 2.25}
                    rx={10}
                    fill="#D97F3E"
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.5}
                  />
                  <text x={54} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill="#F8C98E" fontFamily={EP048_FONTS.sans}>
                    Terasa Lama
                  </text>
                </g>

                <line x1={0} y1={-165} x2={0} y2={165} stroke="rgba(152, 165, 184, 0.25)" strokeWidth={2} />

                {/* Right Side: Pulang (Adjusted Tall Expectation vs Normal Time) */}
                <g transform="translate(155, 0)" opacity={interpolate(b4PhaseMix, [0, 1], [0.48, 1])}>
                  <text x={0} y={-148} textAnchor="middle" fontSize={20} fontWeight={800} fill={AOER_V3_PALETTE.goldBright} fontFamily={EP048_FONTS.sans}>
                    SAAT PULANG
                  </text>
                  {/* Adjusted Expectation Bar (Tall) */}
                  <rect
                    x={-90}
                    y={135 - b4ReturnExpectStretch * 2.25}
                    width={72}
                    height={b4ReturnExpectStretch * 2.25}
                    rx={10}
                    fill={AOER_V3_PALETTE.slateDark}
                    stroke={AOER_V3_PALETTE.slateLight}
                    strokeWidth={2}
                  />
                  <text x={-54} y={160} textAnchor="middle" fontSize={14} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={EP048_FONTS.sans}>
                    Ekspektasi
                  </text>
                  {/* Normal Time Bar (Feels shorter relative to expectation) */}
                  <rect x={18} y={-4} width={72} height={139} rx={10} fill={AOER_V3_PALETTE.gold} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  <text x={54} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill={AOER_V3_PALETTE.goldBright} fontFamily={EP048_FONTS.sans}>
                    Terasa Singkat
                  </text>
                </g>
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 5 — VIDEO EXPERIMENT & LETTING GO OF THE CLOCK (1856 - 2326)
      ===================================================================== */}
      {b5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b5Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(540, 1420) scale(${b5Zoom}) translate(-540, -1420)`}>
                <rect x={0} y={1420} width={1080} height={500} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AVStreetScene y={1420} timeOfDay="night" />

                {/* Urban Park Bench (Aligned to sit_block top @ -108px) */}
                <g transform="translate(365, 1420)">
                  <rect x={-142} y={-196} width={284} height={74} rx={8} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                  <line x1={-136} y1={-159} x2={136} y2={-159} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} opacity={0.45} />
                  <rect x={-148} y={-108} width={296} height={108} rx={6} fill={AOER_V3_PALETTE.slateMid} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                  <line x1={-144} y1={-92} x2={144} y2={-92} stroke="rgba(255,255,255,0.22)" strokeWidth={3} />
                </g>

                <AOERCharacter
                  character="male"
                  pose="sit_block"
                  view="front"
                  facing="right"
                  expression="neutral"
                  unlitPhone
                  x={365}
                  y={1420}
                  scale={1.68}
                  frame={frame}
                />

                {/* Mini Video Study Frame */}
                <g transform="translate(690, 690)">
                  <rect x={-165} y={-115} width={330} height={230} rx={22} fill="rgba(18, 23, 33, 0.94)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.6} />
                  <rect x={-135} y={-78} width={270} height={134} rx={12} fill="#1D283B" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  {/* Tiny animated walker silhouette inside video frame */}
                  <line x1={-105} y1={28} x2={105} y2={28} stroke={AOER_V3_PALETTE.slateMid} strokeWidth={3} />
                  <g transform={`translate(${-105 + b5VideoWalkerX}, 28)`}>
                    <circle cx={0} cy={-38} r={9} fill={AOER_V3_PALETTE.cream} />
                    <rect x={-6} y={-28} width={12} height={22} rx={4} fill={AOER_V3_PALETTE.goldBright} />
                  </g>
                  <polygon points="-14,-18 14,-2 -14,14" fill="rgba(245, 239, 228, 0.25)" />
                  <text x={0} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill={AOER_V3_PALETTE.slateLight} fontFamily={EP048_FONTS.sans}>
                    Studi Video · Efek Tetap Terjadi
                  </text>
                </g>

                {/* Fading Clock Icon */}
                <g transform="translate(705, 445)" opacity={b5ClockOp}>
                  <circle cx={0} cy={0} r={44} fill="rgba(20, 26, 36, 0.85)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.8} />
                  <line x1={0} y1={0} x2={0} y2={-24} stroke={AOER_V3_PALETTE.cream} strokeWidth={3.2} strokeLinecap="round" />
                  <line x1={0} y1={0} x2={18} y2={8} stroke={AOER_V3_PALETTE.goldBright} strokeWidth={3} strokeLinecap="round" />
                </g>
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BEAT 6 — PEACEFUL WALK HOME & OFFICIAL OUTRO (2306 - 2790)
      ===================================================================== */}
      {b6Op > 0.001 && (
        <AbsoluteFill style={{ opacity: b6Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(540, 1420) scale(${b6DollyOut}) translate(-540, -1420)`}>
                <rect x={-540} y={1420} width={2160} height={850} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <g transform="translate(-1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>
                <AVStreetScene y={1420} timeOfDay="night" />
                <g transform="translate(1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>

                {/* Warm Lit Home Waiting on Left */}
                <AVHouse2Story x={215} y={1420} scale={0.94} timeOfDay="night" />

                <AOERCharacter
                  character="male"
                  pose="walk"
                  view="side"
                  facing="left"
                  expression="smile"
                  backpack
                  x={b6WalkX}
                  y={1446}
                  scale={1.64}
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
            bottom: frame < 366 ? 36 : 128,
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
              fontFamily: EP048_FONTS.sans,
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
          AUDIO MIX — 6 Charon VO Clips (Zero Overlap) + Optional Music
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")} volume={0.13} />
      )}

      <Sequence from={18} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={352} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={632} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={1242} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={1862} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={2668} durationInFrames={65}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.13} />
      </Sequence>

      {/* VOICEOVERS */}
      <Sequence from={25} durationInFrames={303}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-01-beat1-hook.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={365} durationInFrames={248}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-02-beat2-guess.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={645} durationInFrames={577}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-03-beat3-study.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1255} durationInFrames={586}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-04-beat4-expectation.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1875} durationInFrames={416}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-05-beat5-video.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={2325} durationInFrames={300}>
        <Audio src={staticFile("assets/aoerverse048/audio/vo-06-beat6-closing.wav")} volume={0.96} />
      </Sequence>
    </AbsoluteFill>
  );
};
