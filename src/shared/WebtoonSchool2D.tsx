import React from "react";
import {
  WebtoonArm,
  WebtoonBowl,
  WebtoonCup,
  WebtoonLeg,
  WebtoonPhone,
  WebtoonSpoon,
  walkBody,
  walkLeg,
  walkOmegaFor,
} from "./WebtoonProps2D";
import { WebtoonNaraWalkSide, WebtoonRakaWalkSide } from "./WebtoonWalkSide2D";

const INK = "#231F20";
const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

export type WebtoonMood = "warm" | "shy" | "neutral" | "sad" | "crying" | "wave";

// ============================================================================
// WEBTOON PROPORTIONED SMA CHARACTER 1: RAKA (MATCHES OPSI 1 WEBTOON SHEET)
// ============================================================================
export type WebtoonRakaPose =
  | "idle"
  | "sit"
  | "holdUmbrella"
  | "hugUmbrella"
  | "walk"
  | "walkSide"
  | "talk"
  | "eat"
  | "drink"
  | "phone"
  | "sitTalk"
  | "point"
  | "shrug"
  | "think"
  | "laugh"
  | "wave";

export const WebtoonRaka: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: WebtoonMood;
  pose?: WebtoonRakaPose;
  mouthOpen?: number;
  lookX?: number;
  /** Mirror horizontally so he can walk/look toward the left. */
  flip?: boolean;
  /** Arm-length multiplier for neutral/talk poses. 1 = current rig. */
  armScale?: number;
  hair?: "default" | "mullet" | "centerPart" | "wine";
  outfit?: "school" | "hoodie" | "hoodieUp" | "casual" | "wineHoodie";
  /** Color variants for wineHoodie outfit. */
  hoodieColor?: string;
  hoodieDark?: string;
  turtleneckColor?: string;
  /** cold = half-lidded badboy (default), warm = open eyes, soft brows, smile, blush */
  expression?: "cold" | "warm";
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "warm",
  pose = "idle",
  mouthOpen = 0,
  lookX = 0,
  flip = false,
  armScale = 1,
  hair = "default",
  outfit = "school",
  hoodieColor = "#232228",
  hoodieDark = "#17171B",
  turtleneckColor = "#5A5566",
  expression = "cold",
  frame,
}) => {
  if (pose === "walkSide") {
    return <WebtoonRakaWalkSide x={x} y={y} scale={scale} flip={flip} mouthOpen={mouthOpen} frame={frame} />;
  }
  const isWalk = pose === "walk";
  const walkAmp = 46;
  const walkPhase = frame * walkOmegaFor(walkAmp);
  const wb = walkBody(walkPhase);
  const breathe = isWalk ? 0 : Math.sin(frame * 0.05) * 1.2;
  const blink = frame % 125 >= 121 && mood !== "crying";
  const m = Math.max(0, Math.min(1, mouthOpen));
  const tearDrop = (frame * 3.8) % 28;
  const baseTilt = isWalk
    ? Math.sin(walkPhase) * 1.3
    : mood === "sad" || mood === "crying"
      ? 4
      : Math.sin(frame * 0.03) * 1.4;
  const headTilt =
    pose === "phone"
      ? 7
      : pose === "laugh"
        ? -6 + Math.sin(frame * 0.14) * 0.8
        : pose === "think"
          ? 5
          : pose === "shrug"
            ? Math.sin(frame * 0.04) * 1.2
            : baseTilt;
  const headDrop = pose === "phone" ? 9 : pose === "laugh" ? -4 : 0;
  // Eat loop: spoon scoops at the bowl, rises to the mouth, then chews.
  const eatT = (frame % 90) / 90;
  const spoonUp = eatT < 0.35 ? eatT / 0.35 : eatT < 0.55 ? 1 : Math.max(0, 1 - (eatT - 0.55) / 0.3);
  const spoonEase = spoonUp * spoonUp * (3 - 2 * spoonUp);
  const chew = eatT >= 0.4 && eatT < 0.85 ? Math.abs(Math.sin(frame * 0.3)) : 0;
  // Drink loop: cup rises, tilts at the mouth, comes back down.
  const drinkT = (frame % 90) / 90;
  const cupUp =
    drinkT < 0.3 ? drinkT / 0.3 : drinkT < 0.62 ? 1 : Math.max(0, 1 - (drinkT - 0.62) / 0.3);
  const cupEase = cupUp * cupUp * (3 - 2 * cupUp);
  // Talk gesture: right hand opens/closes in front of the chest, never swaying.
  const talkEnv = Math.pow(Math.max(0, Math.sin(frame * 0.028 + 0)), 2);
  const talkA = Math.sin(frame * 0.05 + 0) * talkEnv;
  const talkB = Math.sin(frame * 0.05 + 0 + 2.1) * talkEnv;
  const tieSway = isWalk ? Math.sin(walkPhase - 0.7) * 7 : 0;
  const sleeve = outfit === "wineHoodie" ? hoodieColor : outfit === "hoodie" || outfit === "hoodieUp" ? "#4A5D7E" : outfit === "casual" ? "#8A5A44" : "#3F434D";
  const pants = outfit === "wineHoodie" ? "#2E2E33" : "#7D8490";

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Soft Ground Shadow (shrinks/lightens as the body rises) */}
      <ellipse
        cx={0}
        cy={225}
        rx={isWalk ? 68 + wb.bob * 1.1 : 68}
        ry={13}
        fill="rgba(16, 18, 28, 0.25)"
        opacity={isWalk ? 1 + wb.bob * 0.03 : 1}
      />

      {/* LEGS & SNEAKERS (Tall slender Manhwa proportions) */}
      {isWalk ? (
        <g>
          {([0, 1] as const).map((i) => {
            const leg = walkLeg(walkPhase + i * Math.PI);
            const stride = leg.stride * walkAmp;
            const hipX = i === 0 ? -20 : 20;
            const footX = hipX + stride;
            const footY = 202 - leg.lift * 32;
            return (
              <g key={i}>
                <WebtoonLeg
                  hip={[hipX + wb.swayX * 0.6, 48 + wb.bob]}
                  knee={[
                    hipX + stride * 0.52 + leg.kneeBend * 26,
                    126 + wb.bob * 0.5 - leg.kneeBend * 22 - leg.lift * 9,
                  ]}
                  ankle={[footX, footY]}
                  color={i === 0 ? "#6A707C" : "#7D8490"}
                  width={27}
                />
                <g transform={`translate(${footX}, ${footY}) rotate(${leg.footAngle})`}>
                  <path d="M -16 0 L 18 0 L 26 13 Q 4 20 -22 13 Z" fill={i === 0 ? "#22262E" : "#2A2E37"} stroke={INK} strokeWidth={3.2} />
                  <path d="M -22 11 Q 2 18 26 11 L 26 18 Q 2 24 -22 18 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.4} />
                </g>
              </g>
            );
          })}
        </g>
      ) : pose === "sit" || pose === "sitTalk" ? (
        <g>
          <path d="M -38 45 L -44 168 L -8 168 L -4 62 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          <path d="M 38 45 L 44 168 L 8 168 L 4 62 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          {/* Canvas Sneakers */}
          <path d="M -46 168 L -8 168 L -4 186 Q -26 194 -52 186 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M -52 184 Q -26 192 -4 184 L -4 192 Q -26 198 -52 192 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
          <path d="M 8 168 L 46 168 L 52 186 Q 26 194 4 186 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M 4 184 Q 26 192 52 184 L 52 192 Q 26 198 4 192 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
        </g>
      ) : (
        <g>
          <path d="M -38 42 L -40 202 L -8 202 L -2 65 Z" fill={pants} stroke={INK} strokeWidth={3.5} />
          <path d="M 38 42 L 40 202 L 8 202 L 2 65 Z" fill={pants} stroke={INK} strokeWidth={3.5} />
          {/* Subtle trouser crease shadow */}
          <line x1={-22} y1={75} x2={-24} y2={196} stroke="#636A75" strokeWidth={2.5} opacity={0.6} />
          <line x1={22} y1={75} x2={24} y2={196} stroke="#636A75" strokeWidth={2.5} opacity={0.6} />
          {/* Black/White Canvas Sneakers */}
          <path d="M -42 200 L -8 200 L -4 218 Q -28 225 -52 216 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M -52 214 Q -28 222 -4 214 L -4 222 Q -28 229 -52 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
          <path d="M 8 200 L 42 200 L 52 216 Q 28 225 4 218 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M 4 214 Q 28 222 52 214 L 52 222 Q 28 229 4 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
        </g>
      )}

      {/* Upper body carries the walk bob/sway; planted feet stay grounded. */}
      <g
        transform={
          isWalk
            ? `translate(${wb.swayX}, ${wb.bob}) rotate(${wb.tilt} 0 50)`
            : undefined
        }
      >
      {/* Mullet long back layer, behind torso */}
      {hair === "mullet" && outfit !== "hoodieUp" && (
        <path d="M -44 -196 C -52 -130, -54 -60, -58 6 L -44 -16 L -40 22 L -28 -8 L -20 18 L -8 -10 L 0 16 L 8 -10 L 20 18 L 28 -8 L 40 22 L 44 -16 L 58 6 C 54 -60, 52 -130, 44 -196 Q 0 -222 -44 -196 Z" fill="#26252B" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      )}
      {/* TORSO */}
      {outfit === "school" ? (
        <g>
        {/* White shirt base */}
        <path
          d="M -44 -106 L 44 -106 L 46 56 Q 0 64 -46 56 Z"
          fill="#FAF9F5"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Shirt collar */}
        <polygon points="-24,-108 -6,-82 -26,-78" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <polygon points="24,-108 6,-82 26,-78" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        {/* Loose Grey Tie */}
        <polygon points="-8,-88 8,-88 5,-74 -5,-74" fill="#7C8391" stroke={INK} strokeWidth={2.8} />
        <polygon points={`-5,-74 5,-74 ${11 + tieSway},18 ${tieSway},32 ${-11 + tieSway},18`} fill="#8B93A1" stroke={INK} strokeWidth={2.8} />

        {/* Open Dark Charcoal Cardigan Left & Right panels */}
        <path
          d="M -56 -102 Q -40 -112 -22 -106 L -18 58 L -52 54 Q -58 0 -56 -102 Z"
          fill="#3F434D"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <path
          d="M 56 -102 Q 40 -112 22 -106 L 18 58 L 52 54 Q 58 0 56 -102 Z"
          fill="#3F434D"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Cardigan pockets & buttons */}
        <rect x={-48} y={14} width={22} height={24} rx={3} fill="#363A43" stroke={INK} strokeWidth={2.2} />
        <rect x={26} y={14} width={22} height={24} rx={3} fill="#363A43" stroke={INK} strokeWidth={2.2} />
        {[-52, -24, 4, 32].map((by) => (
          <circle key={by} cx={-24} cy={by} r={3.5} fill="#252830" />
        ))}

        </g>
      ) : outfit === "wineHoodie" ? (
        <g>
          {/* Dark zip hoodie over grey turtleneck (Wine reference) */}
          <path d="M -40 -104 Q 0 -128 40 -104 L 34 -82 Q 0 -96 -34 -82 Z" fill={hoodieDark} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M -52 -104 Q 0 -116 52 -104 L 50 52 Q 0 62 -50 52 Z" fill={hoodieColor} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M -20 -108 L 20 -108 L 16 -78 Q 0 -70 -16 -78 Z" fill={turtleneckColor} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M -20 -96 Q 0 -88 20 -96" fill="none" stroke="#454150" strokeWidth={2.5} />
          <line x1={0} y1={-76} x2={0} y2={52} stroke="#111114" strokeWidth={5} />
          <line x1={0} y1={-76} x2={0} y2={52} stroke="#6B6B74" strokeWidth={1.8} strokeDasharray="4 3" />
          <rect x={-4} y={-80} width={8} height={12} rx={2} fill="#8A8A94" stroke={INK} strokeWidth={2} />
          <path d="M -46 22 L -14 34 L -16 52 L -48 50 Z" fill={hoodieDark} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M 46 22 L 14 34 L 16 52 L 48 50 Z" fill={hoodieDark} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M -50 44 Q 0 54 50 44 L 50 54 Q 0 64 -50 54 Z" fill={hoodieDark} stroke={INK} strokeWidth={3} />
        </g>
      ) : outfit === "casual" ? (
        <g>
          {/* Cream tee + open rust overshirt */}
          <path d="M -44 -106 L 44 -106 L 46 56 Q 0 64 -46 56 Z" fill="#F3E9D2" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M -24 -108 Q 0 -92 24 -108 L 18 -96 Q 0 -84 -18 -96 Z" fill="#E7D9BC" stroke={INK} strokeWidth={3} />
          <path d="M -56 -102 Q -40 -112 -22 -106 L -18 58 L -52 54 Q -58 0 -56 -102 Z" fill="#8A5A44" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 56 -102 Q 40 -112 22 -106 L 18 58 L 52 54 Q 58 0 56 -102 Z" fill="#8A5A44" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <rect x={-48} y={-40} width={22} height={24} rx={3} fill="#7A4E3A" stroke={INK} strokeWidth={2.2} />
          <rect x={26} y={-40} width={22} height={24} rx={3} fill="#7A4E3A" stroke={INK} strokeWidth={2.2} />
        </g>
      ) : (
        <g>
          {/* Hoodie body (dusty blue), kangaroo pocket, ribbed hem */}
          {outfit === "hoodie" && (
            <path d="M -40 -104 Q 0 -126 40 -104 L 34 -84 Q 0 -98 -34 -84 Z" fill="#3D4E6B" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          )}
          <path d="M -52 -104 Q 0 -116 52 -104 L 50 52 Q 0 62 -50 52 Z" fill="#4A5D7E" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M -26 -106 Q 0 -90 26 -106 L 20 -92 Q 0 -80 -20 -92 Z" fill="#3D4E6B" stroke={INK} strokeWidth={3} />
          <line x1={-12} y1={-94} x2={-15} y2={-58} stroke="#F3E9D2" strokeWidth={5} strokeLinecap="round" />
          <line x1={12} y1={-94} x2={15} y2={-58} stroke="#F3E9D2" strokeWidth={5} strokeLinecap="round" />
          <circle cx={-15} cy={-56} r={3.5} fill="#F3E9D2" stroke={INK} strokeWidth={2} />
          <circle cx={15} cy={-56} r={3.5} fill="#F3E9D2" stroke={INK} strokeWidth={2} />
          <path d="M -32 16 L 32 16 L 26 50 L -26 50 Z" fill="#425573" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M -32 16 L -18 34 M 32 16 L 18 34" stroke={INK} strokeWidth={2.5} />
          <path d="M -50 44 Q 0 54 50 44 L 50 54 Q 0 64 -50 54 Z" fill="#3D4E6B" stroke={INK} strokeWidth={3} />
        </g>
      )}

      {/* ARMS */}
      {pose === "walk" ? (
        <g>
          {/* Fore-aft arm swing seen from the front: the forward hand rises,
              comes slightly inward and grows; the back hand drops outward.
              Hands never cross the torso. */}
          <WebtoonArm
            shoulder={[-52, -98]}
            elbow={[-72 - wb.armSwing * 4, -26 + wb.armSwing * 13]}
            hand={[-64 - wb.armSwing * 6, 44 + wb.armSwing * 20]}
            sleeve="#343945"
            width={23}
            handR={11 - wb.armSwing * 1.2}
          />
          <WebtoonArm
            shoulder={[52, -98]}
            elbow={[72 - wb.armSwing * 4, -26 - wb.armSwing * 13]}
            hand={[64 - wb.armSwing * 6, 44 - wb.armSwing * 20]}
            sleeve={sleeve}
            width={23}
            handR={11 + wb.armSwing * 1.2}
          />
        </g>
      ) : pose === "talk" || pose === "sitTalk" ? (
        <g>
          {/* Talk arms keep full neutral (A) length on both sides: left arm
              rests exactly as in idle, right arm gestures with a real elbow
              joint (upper ~81 + forearm ~67 = neutral ~148) so the raised
              hand never reads as a shorter arm. */}
          <WebtoonArm shoulder={[-52, -98]} elbow={[-68, -24]} hand={[-54, 44]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm
            shoulder={[52, -98]}
            elbow={[86, -24]}
            hand={[36 + talkA * 4, 20 + talkB * 6]}
            sleeve={sleeve}
            width={23}
            handR={11}
            jointed
          />
        </g>
      ) : pose === "eat" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-74, -28]} hand={[-32, 14]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonBowl x={-2} y={10} />
          <WebtoonSpoon
            x={34}
            y={30 - spoonEase * 128}
            angle={14 - spoonEase * 32}
            scale={0.85}
            food={spoonEase > 0.15 && spoonEase < 0.95}
          />
          <WebtoonArm
            shoulder={[52, -98]}
            elbow={[82, -34 - spoonEase * 26]}
            hand={[34, 30 - spoonEase * 128]}
            sleeve={sleeve}
            width={23}
            handR={11}
          />
        </g>
      ) : pose === "drink" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-68, -24]} hand={[-54, 44]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm
            shoulder={[52, -98]}
            elbow={[80, -30 - cupEase * 18]}
            hand={[58 - cupEase * 26, 44 - cupEase * 132]}
            sleeve={sleeve}
            width={23}
            handR={11}
          />
          <WebtoonCup x={62 - cupEase * 24} y={34 - cupEase * 130} angle={-cupEase * 34} />
        </g>
      ) : pose === "phone" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-70, -44]} hand={[-21, -26]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm shoulder={[52, -98]} elbow={[70, -44]} hand={[21, -26]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonPhone x={0} y={-36} angle={-3} frame={frame} />
          <circle cx={-22} cy={-28} r={10} fill={SKIN} stroke={INK} strokeWidth={3} />
          <circle cx={22} cy={-28} r={10} fill={SKIN} stroke={INK} strokeWidth={3} />
        </g>
      ) : pose === "point" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-68, -24]} hand={[-54, 44]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm shoulder={[52, -98]} elbow={[90, -94]} hand={[124, -86]} sleeve={sleeve} width={23} handR={10} />
          <line x1={130} y1={-88} x2={150} y2={-92} stroke={SKIN} strokeWidth={8} strokeLinecap="round" />
          <line x1={130} y1={-88} x2={150} y2={-92} stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.4} />
        </g>
      ) : pose === "shrug" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-74, -18]} hand={[-82, -54 + Math.sin(frame * 0.045) * 1.5]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm shoulder={[52, -98]} elbow={[74, -18]} hand={[82, -54 + Math.sin(frame * 0.045) * 1.5]} sleeve={sleeve} width={23} handR={11} />
        </g>
      ) : pose === "think" ? (
        <g>
          {/* Left arm folded across, right hand to chin */}
          <WebtoonArm shoulder={[-52, -98]} elbow={[-66, -30]} hand={[-4, -36]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm shoulder={[52, -98]} elbow={[68, -50]} hand={[19, -110]} sleeve={sleeve} width={23} handR={10.5} />
        </g>
      ) : pose === "laugh" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-70, -26]} hand={[-28, 24]} sleeve={sleeve} width={23} handR={11} />
          <WebtoonArm shoulder={[52, -98]} elbow={[74, -42]} hand={[37, -90]} sleeve={sleeve} width={23} handR={11} />
        </g>
      ) : pose === "wave" ? (
        <g>
          <WebtoonArm shoulder={[-52, -98]} elbow={[-68, -24]} hand={[-54, 44]} sleeve={sleeve} width={23} handR={11} />
          <g transform={`translate(52, -98) rotate(${-128 + Math.sin(frame * 0.11) * 8})`}>
            <path d="M 0 0 Q 14 58 6 128" fill="none" stroke={INK} strokeWidth={29} strokeLinecap="round" />
            <path d="M 0 0 Q 14 58 6 128" fill="none" stroke={sleeve} strokeWidth={23} strokeLinecap="round" />
            <circle cx={6} cy={136} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
          </g>
        </g>
      ) : pose === "hugUmbrella" ? (
        <g>
          {/* Folded Yellow Umbrella hugged close to chest */}
          <g transform="translate(0, -18) rotate(-5)">
            <path d="M 0 62 L 0 94 Q 0 108 -12 108 Q -22 108 -22 96" fill="none" stroke="#7A5230" strokeWidth={7} strokeLinecap="round" />
            <path d="M -14 62 L -5 -62 L 5 -62 L 14 62 Z" fill="#F2C85B" stroke={INK} strokeWidth={3.5} />
            <rect x={-12} y={4} width={24} height={9} rx={3} fill="#D49A2A" stroke={INK} strokeWidth={2.5} />
          </g>
          <path d="M -52 -96 Q -74 -25 -14 -8" fill="none" stroke={sleeve} strokeWidth={24} strokeLinecap="round" />
          <path d="M -52 -96 Q -74 -25 -14 -8" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 52 -96 Q 74 -25 14 -8" fill="none" stroke={sleeve} strokeWidth={24} strokeLinecap="round" />
          <path d="M 52 -96 Q 74 -25 14 -8" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={-12} cy={-8} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
          <circle cx={12} cy={-8} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        </g>
      ) : (
        <g>
          {/* Left arm relaxed (hand near pocket); armScale lengthens from shoulder */}
          <path d={`M -52 -98 Q ${-52 - 16 * armScale} ${-98 + 74 * armScale} ${-52 - 2 * armScale} ${-98 + 142 * armScale}`} fill="none" stroke={sleeve} strokeWidth={25} strokeLinecap="round" />
          <path d={`M -52 -98 Q ${-52 - 16 * armScale} ${-98 + 74 * armScale} ${-52 - 2 * armScale} ${-98 + 142 * armScale}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={-52 - 2 * armScale} cy={-98 + 150 * armScale} r={11 * (0.9 + 0.1 * armScale)} fill={SKIN} stroke={INK} strokeWidth={3} />
          {/* Right arm */}
          <path d={`M 52 -98 Q ${52 + 16 * armScale} ${-98 + 74 * armScale} ${52 + 4 * armScale} ${-98 + 146 * armScale}`} fill="none" stroke={sleeve} strokeWidth={25} strokeLinecap="round" />
          <path d={`M 52 -98 Q ${52 + 16 * armScale} ${-98 + 74 * armScale} ${52 + 4 * armScale} ${-98 + 146 * armScale}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={52 + 4 * armScale} cy={-98 + 154 * armScale} r={11 * (0.9 + 0.1 * armScale)} fill={SKIN} stroke={INK} strokeWidth={3} />
          {pose === "holdUmbrella" && (
            <g transform="translate(56, 128) rotate(3)">
              <path d="M 0 -76 L 0 -52" stroke="#7A5230" strokeWidth={6} strokeLinecap="round" />
              <path d="M -13 -48 L 13 -48 L 4 86 L -4 86 Z" fill="#F2C85B" stroke={INK} strokeWidth={3.5} />
              <line x1={0} y1={-48} x2={0} y2={86} stroke="#C99224" strokeWidth={2.5} />
              <rect x={-11} y={-8} width={22} height={8} rx={3} fill="#D49A2A" stroke={INK} strokeWidth={2.2} />
            </g>
          )}
        </g>
      )}

      {/* NECK & HEAD (Manhwa slender jawline!) */}
      <g transform={`translate(0, ${-104 + headDrop}) rotate(${headTilt})`}>
        {/* Neck */}
        <rect x={-14} y={-24} width={28} height={30} rx={8} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -14 -16 Q 0 -6 14 -16 L 14 -24 L -14 -24 Z" fill={SKIN_SHADE} opacity={0.7} />

        {/* Ears */}
        <ellipse cx={-40} cy={-56} rx={7} ry={12} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={40} cy={-56} rx={7} ry={12} fill={SKIN} stroke={INK} strokeWidth={3} />

        {/* Hood up shell behind head */}
        {outfit === "hoodieUp" && (
          <path d="M -58 -30 C -66 -118, -34 -150, 0 -150 C 34 -150, 66 -118, 58 -30 L 44 -18 L -44 -18 Z" fill="#4A5D7E" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        )}
        {/* Back hair (mullet: long layered back past the neck) */}
        {hair === "centerPart" ? (
          <path
            d="M -47 -64 C -54 -126, 54 -126, 47 -64 L 44 -36 L 36 -46 L -36 -46 L -44 -36 Z"
            fill="#26252B"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        ) : hair === "mullet" ? (
          <path
            d="M -47 -66 C -54 -126, 54 -126, 47 -66 L 45 -44 L 36 -54 L 38 -34 L -38 -34 L -36 -54 L -45 -44 Z"
            fill="#26252B"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M -46 -64 C -52 -124, 52 -124, 46 -64 L 44 -42 L -44 -42 Z"
            fill="#26252B"
            stroke={INK}
            strokeWidth={3.5}
          />
        )}

        {/* Manhwa Face Shape (soft tapered chin) */}
        <path
          d="M -38 -74 C -38 -108, 38 -108, 38 -74 L 36 -50 C 32 -28, 14 -14, 0 -12 C -14 -14, -32 -28, -36 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />

        {/* Subtle Blush */}
        <ellipse cx={-22} cy={-44} rx={9} ry={4} fill="#F29E9E" opacity={expression === "warm" ? 0.5 : mood === "shy" || mood === "crying" ? 0.55 : 0.25} />
        <ellipse cx={22} cy={-44} rx={9} ry={4} fill="#F29E9E" opacity={expression === "warm" ? 0.5 : mood === "shy" || mood === "crying" ? 0.55 : 0.25} />

        {/* Eyebrows */}
        <path
          d={mood === "sad" || mood === "crying" ? "M -28 -68 Q -18 -72 -10 -75" : expression === "warm" ? "M -28 -74 Q -18 -79 -9 -74" : "M -29 -73 Q -19 -76 -9 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d={mood === "sad" || mood === "crying" ? "M 28 -68 Q 18 -72 10 -75" : expression === "warm" ? "M 9 -74 Q 18 -79 28 -74" : "M 9 -73 Q 19 -76 29 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* Eyes (Webtoon sharp almond shape with iris + catchlight) */}
        {mood === "crying" ? (
          <g>
            <path d="M -27 -57 Q -18 -51 -9 -57" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -51 27 -57" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <path
              d={`M -21 -52 Q -23 -32 -20 ${-16 + tearDrop * 0.3}`}
              fill="none"
              stroke="#9DD8F8"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.88}
            />
            <path
              d={`M 21 -52 Q 23 -32 20 ${-16 + tearDrop * 0.3}`}
              fill="none"
              stroke="#9DD8F8"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.88}
            />
          </g>
        ) : blink ? (
          <g>
            <path d="M -27 -57 Q -18 -54 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -54 27 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <ellipse cx={-18} cy={-57} rx={9.5} ry={expression === "warm" ? 8 : 6.5} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-57} r={expression === "warm" ? 6 : 5.5} fill={hair === "wine" ? (expression === "warm" ? "#7A4A2E" : "#8E3B3B") : "#3A2820"} />
            <circle cx={-20 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M -28 -59 Q -18 -66 -8 -58" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
            {/* Right Eye */}
            <ellipse cx={18} cy={-57} rx={9.5} ry={expression === "warm" ? 8 : 6.5} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-57} r={expression === "warm" ? 6 : 5.5} fill={hair === "wine" ? (expression === "warm" ? "#7A4A2E" : "#8E3B3B") : "#3A2820"} />
            <circle cx={16 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M 8 -58 Q 18 -66 28 -59" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
            {hair === "wine" && expression !== "warm" && (<><path d="M -28 -61 Q -18 -57 -8 -61 L -8 -66 Q -18 -70 -28 -66 Z" fill={SKIN} /><path d="M 8 -61 Q 18 -57 28 -61 L 28 -66 Q 18 -70 8 -66 Z" fill={SKIN} /></>)}
            {mood === "sad" && (
              <>
                <circle cx={-13} cy={-52} r={2.2} fill="#A2DCFA" />
                <circle cx={23} cy={-52} r={2.2} fill="#A2DCFA" />
              </>
            )}
          </g>
        )}

        {/* Nose hint */}
        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke={SKIN_SHADE} strokeWidth={2.2} strokeLinecap="round" />

        {/* Audio-driven Lip-Sync Mouth */}
        {pose === "eat" ? (
          <ellipse cx={0} cy={-26} rx={6} ry={2 + chew * 4.5} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : pose === "laugh" ? (
          <path d="M -11 -30 Q 0 -12 11 -30 Q 0 -24 -11 -30 Z" fill="#8C4848" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        ) : m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.5 + m * 3.5} ry={2.5 + m * 5.2} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" || mood === "shy" || expression === "warm" ? (
          <path d="M -9 -28 Q 0 -22 9 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : mood === "sad" || mood === "crying" ? (
          <path d="M -8 -24 Q 0 -30 8 -24" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Bangs: centerPart = two curtains parted in the middle, forehead showing */}
        {hair === "wine" ? (
          <g>
            <path d="M -46 -52 C -52 -112, -20 -126, 2 -122 C -2 -132, 4 -140, 12 -142 C 6 -134, 8 -128, 14 -124 C 36 -120, 50 -100, 47 -70 C 46 -58, 44 -50, 40 -46 L 36 -66 L 28 -54 L 20 -72 L 12 -56 L 4 -76 L -4 -58 L -13 -78 L -21 -60 L -30 -76 L -37 -58 L -42 -70 Z" fill="#1D1D22" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M -34 -104 Q -10 -116 18 -108" fill="none" stroke="#4A4854" strokeWidth={2.4} strokeLinecap="round" />
            {/* Yellow lightning-bolt hairpin, right side (AOER: not the reference X) */}
            <path d="M 44 -96 L 29 -76 L 38 -76 L 32 -62 L 49 -82 L 40 -82 L 48 -96 Z" fill="#F2C230" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        ) : hair === "centerPart" ? (
          <g fill="#26252B" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
            <path d="M 0 -112 C -22 -120, -44 -108, -46 -82 C -47 -66, -45 -52, -38 -44 C -35 -62, -28 -79, -16 -89 C -9 -95, -3 -99, 0 -100 Z" />
            <path d="M 0 -112 C 22 -120, 44 -108, 46 -82 C 47 -66, 45 -52, 38 -44 C 35 -62, 28 -79, 16 -89 C 9 -95, 3 -99, 0 -100 Z" />
            <path d="M -30 -102 C -22 -96, -14 -96, -7 -101" fill="none" stroke="#4A4854" strokeWidth={2.4} strokeLinecap="round" />
            <path d="M 30 -102 C 22 -96, 14 -96, 7 -101" fill="none" stroke="#4A4854" strokeWidth={2.4} strokeLinecap="round" />
          </g>
        ) : hair === "mullet" ? (
          <path
            d="M -43 -70 C -48 -118, 6 -128, 43 -104 C 50 -90, 47 -76, 42 -68 L 34 -84 L 24 -72 L 14 -90 L 4 -70 L -6 -92 L -17 -72 L -28 -88 L -37 -70 Z"
            fill="#26252B"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M -44 -62 C -50 -116, 4 -126, 44 -102 C 52 -86, 48 -68, 42 -58 L 36 -74 L 26 -62 L 16 -82 L 6 -60 L -6 -84 L -18 -62 L -30 -78 L -38 -60 Z"
            fill="#26252B"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        )}
        {/* Hood rim around face */}
        {outfit === "hoodieUp" && (
          <path d="M -50 -34 C -58 -104, -30 -140, 0 -140 C 30 -140, 58 -104, 50 -34" fill="none" stroke="#3D4E6B" strokeWidth={13} strokeLinecap="round" />
        )}
        {/* Soft Webtoon Hair Shine */}
        <path d="M -26 -96 Q 0 -106 26 -94" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.22} />
      </g>
      </g>
    </g>
  );
};

// ============================================================================
// WEBTOON PROPORTIONED SMA CHARACTER 2: NARA (MATCHES OPSI 1 WEBTOON SHEET)
// ============================================================================
export type WebtoonNaraPose =
  | "idle"
  | "sit"
  | "holdPaper"
  | "wave"
  | "bust"
  | "walk"
  | "walkSide"
  | "talk"
  | "eat"
  | "drink"
  | "phone"
  | "sitTalk"
  | "point"
  | "shrug"
  | "think"
  | "laugh";

export const WebtoonNara: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: WebtoonMood;
  pose?: WebtoonNaraPose;
  mouthOpen?: number;
  lookX?: number;
  /** Mirror horizontally so she can walk/look toward the left. */
  flip?: boolean;
  /** Arm-length multiplier for neutral pose. 1 = current rig. */
  armScale?: number;
  /** Matching-couple variant: colorful zip hoodie + star pin (Raka = petir). */
  outfit?: "school" | "hoodie";
  hoodieColor?: string;
  hoodieDark?: string;
  turtleneckColor?: string;
  pin?: "ribbon" | "star";
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "warm",
  pose = "idle",
  mouthOpen = 0,
  lookX = 0,
  flip = false,
  armScale = 1,
  outfit = "school",
  hoodieColor = "#E87AA8",
  hoodieDark = "#C75C8A",
  turtleneckColor = "#F3E9D2",
  pin = "ribbon",
  frame,
}) => {
  if (pose === "walkSide") {
    return <WebtoonNaraWalkSide x={x} y={y} scale={scale} flip={flip} mouthOpen={mouthOpen} frame={frame} />;
  }
  const isWalk = pose === "walk";
  const walkAmp = 40;
  const walkPhase = frame * walkOmegaFor(walkAmp) + 0.6;
  const wb = walkBody(walkPhase);
  const breathe = isWalk ? 0 : Math.sin(frame * 0.05 + 1.1) * 1.2;
  const blink = (frame + 38) % 118 >= 114 && mood !== "crying";
  const m = Math.max(0, Math.min(1, mouthOpen));
  const hairSway = isWalk ? Math.sin(walkPhase - 0.65) * 10 : Math.sin(frame * 0.05) * 4;
  const waveRot = pose === "wave" ? -128 + Math.sin(frame * 0.11) * 8 : 0;
  const headTilt =
    pose === "phone"
      ? 7
      : pose === "laugh"
        ? -6 + Math.sin(frame * 0.14 + 1) * 0.8
        : pose === "think"
          ? 5
          : pose === "shrug"
            ? Math.sin(frame * 0.04 + 1) * 1.2
            : isWalk
              ? Math.sin(walkPhase) * 1.3
              : 0;
  const headDrop = pose === "phone" ? 9 : pose === "laugh" ? -4 : 0;
  const eatT = (frame % 90) / 90;
  const spoonUp = eatT < 0.35 ? eatT / 0.35 : eatT < 0.55 ? 1 : Math.max(0, 1 - (eatT - 0.55) / 0.3);
  const spoonEase = spoonUp * spoonUp * (3 - 2 * spoonUp);
  const chew = eatT >= 0.4 && eatT < 0.85 ? Math.abs(Math.sin(frame * 0.3 + 0.8)) : 0;
  const drinkT = (frame % 90) / 90;
  const cupUp =
    drinkT < 0.3 ? drinkT / 0.3 : drinkT < 0.62 ? 1 : Math.max(0, 1 - (drinkT - 0.62) / 0.3);
  const cupEase = cupUp * cupUp * (3 - 2 * cupUp);
  const talkEnv = Math.pow(Math.max(0, Math.sin(frame * 0.028 + 1.4)), 2);
  const talkA = Math.sin(frame * 0.05 + 1.4) * talkEnv;
  const talkB = Math.sin(frame * 0.05 + 1.4 + 2.1) * talkEnv;
  const skirtSway = isWalk ? Math.sin(walkPhase - 0.5) * 8 : 0;
  const sleeveColor = outfit === "hoodie" ? hoodieColor : "#FAF9F5";

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}>
      {pose !== "bust" && (
        <ellipse
          cx={0}
          cy={222}
          rx={isWalk ? 60 + wb.bob * 1.1 : 60}
          ry={12}
          fill="rgba(16, 18, 28, 0.22)"
          opacity={isWalk ? 1 + wb.bob * 0.03 : 1}
        />
      )}

      {pose !== "bust" && (
        <>
          {/* LEGS, WHITE SOCKS & BROWN LOAFERS (outside the bob group) */}
          {isWalk ? (
            <g>
              {([0, 1] as const).map((i) => {
                const leg = walkLeg(walkPhase + i * Math.PI);
                const stride = leg.stride * walkAmp;
                const hipX = i === 0 ? -16 : 16;
                const footX = hipX + stride;
                const footY = 196 - leg.lift * 30;
                const kneeX = hipX + stride * 0.52 + leg.kneeBend * 24;
                const kneeY = 138 + wb.bob * 0.5 - leg.kneeBend * 20 - leg.lift * 8;
                return (
                  <g key={i}>
                    <WebtoonLeg
                      hip={[hipX + wb.swayX * 0.6, 88 + wb.bob]}
                      knee={[kneeX, kneeY]}
                      ankle={[footX, footY]}
                      color={i === 0 ? SKIN_SHADE : SKIN}
                      width={16}
                    />
                    {/* White sock over the shin */}
                    <path
                      d={`M ${kneeX + (footX - kneeX) * 0.35} ${kneeY + (footY - kneeY) * 0.35} L ${footX} ${footY}`}
                      fill="none"
                      stroke={i === 0 ? "#E8E2D8" : "#FFFFFF"}
                      strokeWidth={15}
                      strokeLinecap="round"
                    />
                    <g transform={`translate(${footX}, ${footY}) rotate(${leg.footAngle})`}>
                      <path d="M -14 0 L 16 0 L 22 12 Q 2 18 -19 12 Z" fill={i === 0 ? "#4A352C" : "#5A4035"} stroke={INK} strokeWidth={3} />
                    </g>
                  </g>
                );
              })}
            </g>
          ) : (
          <g>
            <path d="M -28 84 L -26 196 L -8 196 L -6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
            <path d="M 28 84 L 26 196 L 8 196 L 6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
            {/* White Socks */}
            <rect x={-26} y={156} width={18} height={42} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
            <rect x={8} y={156} width={18} height={42} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
            {/* Brown Leather Loafers */}
            <path d="M -29 194 L -6 194 L -4 214 Q -18 220 -34 213 Z" fill="#5A4035" stroke={INK} strokeWidth={3.2} />
            <path d="M 6 194 L 29 194 L 34 213 Q 18 220 4 214 Z" fill="#5A4035" stroke={INK} strokeWidth={3.2} />
          </g>
          )}
        </>
      )}

      {/* Upper body carries the walk bob/sway; planted feet stay grounded. */}
      <g
        transform={
          isWalk
            ? `translate(${wb.swayX}, ${wb.bob}) rotate(${wb.tilt} 0 50)`
            : undefined
        }
      >
      {/* LONG FLOWING DARK BROWN BACK HAIR */}
      <path
        d={`M -48 -164 C -68 -90, ${-74 + hairSway} 10, ${-58 + hairSway} 42 L ${58 + hairSway} 42 C ${74 + hairSway} 10, 68 -90, 48 -164 Z`}
        fill="#44332C"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      {pose !== "bust" && (
        <>
          {/* GREY PLEATED SMA SKIRT */}
          <path
            d={`M -38 22 L 38 22 L ${54 + skirtSway} 102 Q ${skirtSway} 110 ${-54 + skirtSway} 102 Z`}
            fill={outfit === "hoodie" ? "#3A3A44" : "#7A818E"}
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {[-24, -8, 8, 24].map((px) => (
            <line key={px} x1={px * 0.85} y1={24} x2={px * 1.25} y2={103} stroke={outfit === "hoodie" ? "#26262E" : "#5A606D"} strokeWidth={2.6} />
          ))}

          {outfit === "hoodie" ? (
            <>
              {/* Hood resting behind neck */}
              <path d="M -34 -92 Q 0 -118 34 -92 L 30 -74 Q 0 -92 -30 -74 Z" fill={hoodieDark} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
              {/* Colorful zip hoodie torso */}
              <path d="M -38 -96 L 38 -96 L 40 28 Q 0 34 -40 28 Z" fill={hoodieColor} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
              {/* Turtleneck inner */}
              <path d="M -16 -96 L 16 -96 L 10 -66 Q 0 -60 -10 -66 Z" fill={turtleneckColor} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <line x1={0} y1={-64} x2={0} y2={28} stroke={hoodieDark} strokeWidth={3.4} />
              <circle cx={0} cy={-58} r={3.4} fill="#E8E2D8" stroke={INK} strokeWidth={2} />
              {/* Kangaroo pocket */}
              <path d="M -26 2 L 26 2 L 20 26 L -20 26 Z" fill={hoodieDark} opacity={0.55} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
              {/* Drawstrings */}
              <path d="M -10 -70 Q -13 -48 -10 -36" fill="none" stroke="#FFFFFF" strokeWidth={3.4} strokeLinecap="round" />
              <path d="M 10 -70 Q 13 -48 10 -36" fill="none" stroke="#FFFFFF" strokeWidth={3.4} strokeLinecap="round" />
              <circle cx={-10} cy={-34} r={3} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
              <circle cx={10} cy={-34} r={3} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
            </>
          ) : (
            <>
              <path d="M -38 -96 L 38 -96 L 40 28 Q 0 34 -40 28 Z" fill="#EFE5CF" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
              <polygon points="-20,-96 0,-64 20,-96" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
              <path d="M -40 16 Q 0 22 40 16" fill="none" stroke="#D1C2A3" strokeWidth={3} />
            </>
          )}

          {/* ARMS (White long sleeves) */}
          {pose === "walk" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-56 - wb.armSwing * 4, -26 + wb.armSwing * 12]} hand={[-50 - wb.armSwing * 6, 36 + wb.armSwing * 19]} sleeve={outfit === "hoodie" ? hoodieDark : "#EDE6DA"} width={19} handR={9.5 - wb.armSwing} />
              <WebtoonArm shoulder={[38, -88]} elbow={[56 - wb.armSwing * 4, -26 - wb.armSwing * 12]} hand={[50 - wb.armSwing * 6, 36 - wb.armSwing * 19]} sleeve={sleeveColor} width={19} handR={9.5 + wb.armSwing} />
            </g>
          ) : pose === "talk" || pose === "sitTalk" ? (
            <g>
              {/* Talk arms keep full neutral (A) length: left rests as in
                  idle, right gestures via a real elbow joint (upper ~72 +
                  forearm ~55 = neutral ~127), never shorter on one side. */}
              <WebtoonArm shoulder={[-38, -88]} elbow={[-54, -24]} hand={[-44, 38]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[70, -24]} hand={[30 + talkA * 4, 14 + talkB * 6]} sleeve={sleeveColor} width={19} handR={9.5} jointed />
            </g>
          ) : pose === "eat" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-60, -26]} hand={[-30, 10]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonBowl x={-2} y={6} scale={0.92} />
              <WebtoonSpoon x={31} y={24 - spoonEase * 118} angle={14 - spoonEase * 32} scale={0.8} food={spoonEase > 0.15 && spoonEase < 0.95} />
              <WebtoonArm shoulder={[38, -88]} elbow={[66, -30 - spoonEase * 24]} hand={[31, 24 - spoonEase * 118]} sleeve={sleeveColor} width={19} handR={9.5} />
            </g>
          ) : pose === "drink" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-54, -22]} hand={[-44, 38]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[64, -26 - cupEase * 16]} hand={[48 - cupEase * 22, 38 - cupEase * 122]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonCup x={52 - cupEase * 22} y={28 - cupEase * 120} angle={-cupEase * 34} scale={0.92} color="#D98CA6" />
            </g>
          ) : pose === "phone" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-58, -40]} hand={[-20, -24]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[58, -40]} hand={[20, -24]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonPhone x={0} y={-34} angle={3} scale={0.94} frame={frame} />
              <circle cx={-21} cy={-26} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              <circle cx={21} cy={-26} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
            </g>
          ) : pose === "point" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-54, -22]} hand={[-44, 38]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[74, -84]} hand={[106, -76]} sleeve={sleeveColor} width={19} handR={9} />
              <line x1={112} y1={-78} x2={130} y2={-82} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
            </g>
          ) : pose === "shrug" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-60, -16]} hand={[-68, -48 + Math.sin(frame * 0.045 + 1) * 1.5]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[60, -16]} hand={[68, -48 + Math.sin(frame * 0.045 + 1) * 1.5]} sleeve={sleeveColor} width={19} handR={9.5} />
            </g>
          ) : pose === "think" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-54, -28]} hand={[-4, -34]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[56, -46]} hand={[17, -102]} sleeve={sleeveColor} width={19} handR={9} />
            </g>
          ) : pose === "laugh" ? (
            <g>
              <WebtoonArm shoulder={[-38, -88]} elbow={[-56, -24]} hand={[-24, 20]} sleeve={sleeveColor} width={19} handR={9.5} />
              <WebtoonArm shoulder={[38, -88]} elbow={[60, -38]} hand={[32, -82]} sleeve={sleeveColor} width={19} handR={9.5} />
            </g>
          ) : pose === "holdPaper" ? (
            <g>
              <path d="M -38 -88 Q -56 -34 -16 -14" fill="none" stroke={sleeveColor} strokeWidth={20} strokeLinecap="round" />
              <path d="M -38 -88 Q -56 -34 -16 -14" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              <path d="M 38 -88 Q 56 -34 16 -14" fill="none" stroke={sleeveColor} strokeWidth={20} strokeLinecap="round" />
              <path d="M 38 -88 Q 56 -34 16 -14" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              {/* School Transfer Envelope */}
              <rect x={-26} y={-32} width={52} height={36} rx={4} fill="#F9F2DF" stroke={INK} strokeWidth={3} />
              <line x1={-16} y1={-18} x2={16} y2={-18} stroke="#9E8E78" strokeWidth={2.5} />
              <line x1={-16} y1={-9} x2={8} y2={-9} stroke="#9E8E78" strokeWidth={2.5} />
              <circle cx={-18} cy={-14} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              <circle cx={18} cy={-14} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
            </g>
          ) : (
            <g>
              <path d={`M -38 -88 Q ${-38 - 16 * armScale} ${-88 + 64 * armScale} ${-38 - 6 * armScale} ${-88 + 126 * armScale}`} fill="none" stroke={sleeveColor} strokeWidth={20} strokeLinecap="round" />
              <path d={`M -38 -88 Q ${-38 - 16 * armScale} ${-88 + 64 * armScale} ${-38 - 6 * armScale} ${-88 + 126 * armScale}`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              <circle cx={-38 - 6 * armScale} cy={-88 + 134 * armScale} r={9.5 * (0.9 + 0.1 * armScale)} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              <g transform={`translate(38, -88) rotate(${waveRot})`}>
                <path d={`M 0 0 Q ${14 * armScale} ${58 * armScale} ${6 * armScale} ${126 * armScale}`} fill="none" stroke={sleeveColor} strokeWidth={20} strokeLinecap="round" />
                <path d={`M 0 0 Q ${14 * armScale} ${58 * armScale} ${6 * armScale} ${126 * armScale}`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
                <circle cx={6 * armScale} cy={134 * armScale} r={9.5 * (0.9 + 0.1 * armScale)} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              </g>
            </g>
          )}
        </>
      )}

      {/* NECK & HEAD (Korean Webtoon feminine proportions) */}
      <g transform={`translate(0, ${-96 + headDrop}) rotate(${headTilt})`}>
        <rect x={-11} y={-22} width={22} height={26} rx={6} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -11 -16 Q 0 -8 11 -16 L 11 -22 L -11 -22 Z" fill={SKIN_SHADE} opacity={0.65} />

        {/* Face */}
        <path
          d="M -36 -74 C -36 -108, 36 -108, 36 -74 L 34 -50 C 30 -28, 12 -14, 0 -13 C -12 -14, -30 -28, -34 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Soft Rosy Blush */}
        <ellipse cx={-21} cy={-44} rx={10} ry={4.8} fill="#F59FA4" opacity={0.5} />
        <ellipse cx={21} cy={-44} rx={10} ry={4.8} fill="#F59FA4" opacity={0.5} />

        {/* Eyebrows */}
        <path
          d={mood === "sad" || mood === "crying" ? "M -26 -69 Q -17 -72 -9 -75" : "M -26 -74 Q -17 -77 -9 -74"}
          fill="none"
          stroke="#4A362E"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d={mood === "sad" || mood === "crying" ? "M 26 -69 Q 17 -72 9 -75" : "M 9 -74 Q 17 -77 26 -74"}
          fill="none"
          stroke="#4A362E"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Big Glossy Webtoon Eyes */}
        {blink ? (
          <g>
            <path d="M -26 -57 Q -17 -53 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 17 -53 26 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <ellipse cx={-17} cy={-56} rx={10} ry={8.5} fill="#FFFFFF" />
            <circle cx={-17 + lookX * 0.45} cy={-56} r={7.2} fill="#5C3D2E" />
            <circle cx={-17 + lookX * 0.45} cy={-57} r={4.2} fill="#2A1B15" />
            <circle cx={-20 + lookX * 0.45} cy={-60} r={2.6} fill="#FFFFFF" />
            <circle cx={-14 + lookX * 0.45} cy={-52} r={1.3} fill="#FFFFFF" />
            <path d="M -28 -59 Q -17 -68 -7 -58" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
            {/* Right Eye */}
            <ellipse cx={17} cy={-56} rx={10} ry={8.5} fill="#FFFFFF" />
            <circle cx={17 + lookX * 0.45} cy={-56} r={7.2} fill="#5C3D2E" />
            <circle cx={17 + lookX * 0.45} cy={-57} r={4.2} fill="#2A1B15" />
            <circle cx={14 + lookX * 0.45} cy={-60} r={2.6} fill="#FFFFFF" />
            <circle cx={20 + lookX * 0.45} cy={-52} r={1.3} fill="#FFFFFF" />
            <path d="M 7 -58 Q 17 -68 28 -59" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
            {(mood === "sad" || mood === "crying") && (
              <>
                <circle cx={-12} cy={-50} r={2.6} fill="#A2DCFA" />
                <circle cx={22} cy={-50} r={2.6} fill="#A2DCFA" />
              </>
            )}
          </g>
        )}

        {/* Nose dot */}
        <circle cx={0} cy={-41} r={1.3} fill={SKIN_SHADE} />

        {/* Audio-driven Lip-Sync Mouth */}
        {pose === "eat" ? (
          <ellipse cx={0} cy={-27} rx={5.2} ry={1.8 + chew * 4} fill="#B85C66" stroke={INK} strokeWidth={2} />
        ) : pose === "laugh" ? (
          <path d="M -10 -30 Q 0 -13 10 -30 Q 0 -24 -10 -30 Z" fill="#B85C66" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        ) : m > 0.08 ? (
          <ellipse cx={0} cy={-28} rx={4.8 + m * 3.2} ry={2.4 + m * 4.8} fill="#B85C66" stroke={INK} strokeWidth={2} />
        ) : mood === "warm" || mood === "wave" ? (
          <path d="M -8 -29 Q 0 -22 8 -29" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : mood === "sad" || mood === "crying" ? (
          <path d="M -7 -25 Q 0 -30 7 -25" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : (
          <line x1={-6} y1={-28} x2={6} y2={-28} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        )}

        {/* Front Hair Bangs & Side Locks */}
        <path
          d="M -42 -66 C -44 -116, 44 -116, 42 -66 L 34 -74 L 24 -56 L 14 -76 L 4 -56 L -8 -78 L -18 -56 L -28 -74 L -36 -56 Z"
          fill="#44332C"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        {/* Side hair framing cheeks */}
        <path d="M -42 -70 Q -48 -32 -36 14 L -28 8 Q -36 -30 -34 -64 Z" fill="#44332C" stroke={INK} strokeWidth={2.8} />
        <path d="M 42 -70 Q 48 -32 36 14 L 28 8 Q 36 -30 34 -64 Z" fill="#44332C" stroke={INK} strokeWidth={2.8} />
        {/* Hair halo highlight */}
        <path d="M -24 -94 Q 0 -104 24 -94" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.28} />

        {pin === "star" ? (
          /* Pink star pin, left side - distinct from Raka's yellow lightning */
          <g transform="translate(-34, -88) rotate(-14)">
            <polygon points="0,-13 3.8,-4.6 13,-4 5.8,2.2 8.2,11.5 0,6.4 -8.2,11.5 -5.8,2.2 -13,-4 -3.8,-4.6" fill="#FF8FB5" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
            <circle cx={0} cy={0} r={3.2} fill="#F2C230" stroke={INK} strokeWidth={1.8} />
          </g>
        ) : (
        <g transform="translate(36, -86) rotate(24)">
          <polygon points="0,0 -11,-6 -11,6" fill="#9E3B4A" stroke={INK} strokeWidth={2.4} />
          <polygon points="0,0 11,-6 11,6" fill="#9E3B4A" stroke={INK} strokeWidth={2.4} />
          <path d="M 0 2 L -5 18 M 0 2 L 6 17" stroke="#852E3B" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={0} cy={0} r={3.8} fill="#BD4D5E" stroke={INK} strokeWidth={2} />
        </g>
        )}
      </g>
      </g>
    </g>
  );
};
