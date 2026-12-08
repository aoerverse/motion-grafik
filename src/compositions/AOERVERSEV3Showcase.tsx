import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  AOERCharacter,
  AOERExpression,
  AOER_V3_PALETTE,
  AVGoldMonogram,
} from "../shared/AOERCharacters2D";
import {
  AOERSkyBackdrop,
  AVBedroomNight,
  AVHouse2Story,
  AVPropItem,
  AVSpeechBubble,
  AVStreetScene,
  AVStudioBuilding,
  AVWorkspaceRoom,
} from "../shared/AOEREnvironments2D";

const EXPRESSIONS: AOERExpression[] = [
  "neutral",
  "smile",
  "happy",
  "sad",
  "tired",
  "angry",
  "surprised",
  "confused",
  "shy",
  "closed",
];

/**
 * AOERVERSE-V3-Showcase — Visual QC & Reference Board across frames:
 * - Frame 0..29:   Hero Duo + 10 Facial Expressions + Outfit Variants
 * - Frame 30..59:  Action Poses Grid (point, wave, phone, coffee, camera, sit_block, run, jump, back)
 * - Frame 60..89:  Exterior Buildings (AV Studio Tower + 2-Story House) + Street + AV Props
 * - Frame 90..119: Interior Acting Demo (Workspace Room + Characters + Speech Bubbles)
 * - Frame 120..149: Night Bedroom Acting Demo
 */
export const AOERVERSEV3Showcase: React.FC = () => {
  const frame = useCurrentFrame();

  // Page 0: Hero Duo + Expressions
  if (frame < 30) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#F2EFE9" }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Top Brand Header */}
          <rect x={0} y={0} width={1080} height={240} fill={AOER_V3_PALETTE.charcoal} />
          <AVGoldMonogram x={125} y={115} scale={2.3} strokeWidth={2.8} />
          <text
            x={215}
            y={112}
            fontSize={44}
            fontWeight={800}
            letterSpacing={6}
            fill={AOER_V3_PALETTE.cream}
            fontFamily="sans-serif"
          >
            AOERVERSE V3 RIG
          </text>
          <text
            x={218}
            y={158}
            fontSize={22}
            letterSpacing={4}
            fill={AOER_V3_PALETTE.goldBright}
            fontFamily="sans-serif"
          >
            CHARACTERS & EXPRESSIONS
          </text>

          {/* Hero Couple Standees */}
          <AOERCharacter
            gender="male"
            pose="idle"
            expression="neutral"
            x={330}
            y={940}
            scale={2.15}
            frame={frame}
          />
          <AOERCharacter
            gender="female"
            pose="wave"
            expression="smile"
            x={735}
            y={940}
            scale={2.15}
            frame={frame}
          />

          {/* Expression Showcase Grid */}
          <rect x={55} y={1000} width={970} height={840} rx={24} fill="#FFFFFF" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <text
            x={540}
            y={1060}
            textAnchor="middle"
            fontSize={28}
            fontWeight={800}
            fill={AOER_V3_PALETTE.ink}
            fontFamily="sans-serif"
          >
            10 LIVE EXPRESSIONS (MALE & FEMALE)
          </text>

          {EXPRESSIONS.slice(0, 5).map((exp, idx) => (
            <g key={`m-${exp}`}>
              <AOERCharacter
                gender="male"
                pose="idle"
                expression={exp}
                x={160 + idx * 190}
                y={1405}
                scale={0.92}
                frame={frame}
                showShadow={false}
              />
              <text
                x={160 + idx * 190}
                y={1445}
                textAnchor="middle"
                fontSize={19}
                fontWeight={700}
                fill={AOER_V3_PALETTE.slateDark}
                fontFamily="sans-serif"
              >
                {exp}
              </text>
            </g>
          ))}

          {EXPRESSIONS.slice(5, 10).map((exp, idx) => (
            <g key={`f-${exp}`}>
              <AOERCharacter
                gender="female"
                pose="idle"
                expression={exp}
                femaleOutfit={idx % 2 === 1 ? "skirt" : "pants"}
                x={160 + idx * 190}
                y={1765}
                scale={0.92}
                frame={frame}
                showShadow={false}
              />
              <text
                x={160 + idx * 190}
                y={1805}
                textAnchor="middle"
                fontSize={19}
                fontWeight={700}
                fill={AOER_V3_PALETTE.slateDark}
                fontFamily="sans-serif"
              >
                {exp}
              </text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  // Page 1: Action Poses Showcase
  if (frame < 60) {
    const localF = frame - 30;
    const poseCards: Array<{
      gender: "male" | "female";
      pose: React.ComponentProps<typeof AOERCharacter>["pose"];
      exp: AOERExpression;
      label: string;
      skirt?: boolean;
      thought?: React.ComponentProps<typeof AOERCharacter>["thought"];
      backpack?: boolean;
    }> = [
      { gender: "male", pose: "point", exp: "neutral", label: "point" },
      { gender: "male", pose: "phone", exp: "tired", label: "phone", thought: "tangle" },
      { gender: "male", pose: "sit_block", exp: "sad", label: "sit_block" },
      { gender: "male", pose: "run", exp: "surprised", label: "run + pack", backpack: true },
      { gender: "female", pose: "camera", exp: "happy", label: "camera", skirt: true },
      { gender: "female", pose: "coffee", exp: "shy", label: "coffee" },
      { gender: "female", pose: "laptop", exp: "confused", label: "laptop" },
      { gender: "female", pose: "jump", exp: "happy", label: "jump + skirt", skirt: true, thought: "heart" },
      { gender: "male", pose: "back", exp: "neutral", label: "back (male)", backpack: true },
      { gender: "female", pose: "back", exp: "neutral", label: "back (female)" },
      { gender: "female", pose: "sit_floor", exp: "closed", label: "sit_floor" },
      { gender: "male", pose: "crossed", exp: "angry", label: "crossed" },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: "#F2EFE9" }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect x={0} y={0} width={1080} height={150} fill={AOER_V3_PALETTE.charcoal} />
          <text
            x={540}
            y={94}
            textAnchor="middle"
            fontSize={38}
            fontWeight={800}
            letterSpacing={4}
            fill={AOER_V3_PALETTE.goldBright}
            fontFamily="sans-serif"
          >
            ACTION POSES & BACKPACK / SKIRT
          </text>

          {poseCards.map((card, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const cx = 195 + col * 345;
            const cy = 530 + row * 425;
            return (
              <g key={card.label}>
                <rect
                  x={cx - 150}
                  y={cy - 330}
                  width={300}
                  height={370}
                  rx={20}
                  fill="#FFFFFF"
                  stroke={AOER_V3_PALETTE.slateLight}
                  strokeWidth={2}
                />
                <AOERCharacter
                  gender={card.gender}
                  pose={card.pose}
                  expression={card.exp}
                  femaleOutfit={card.skirt ? "skirt" : "pants"}
                  backpack={card.backpack}
                  thought={card.thought}
                  x={cx}
                  y={cy - 15}
                  scale={1.05}
                  frame={localF}
                />
                <text
                  x={cx}
                  y={cy + 22}
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={700}
                  fill={AOER_V3_PALETTE.ink}
                  fontFamily="sans-serif"
                >
                  {card.label}
                </text>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  // Page 2: Exterior Studio Building, 2-Story House, Street & Props
  if (frame < 90) {
    const localF = frame - 60;
    return (
      <AbsoluteFill>
        <AOERSkyBackdrop timeOfDay="day" horizonY={1180} frame={localF} />
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <AVStudioBuilding x={315} y={1180} scale={0.92} timeOfDay="day" />
          <AVHouse2Story x={810} y={1180} scale={0.86} timeOfDay="day" />
          <AVStreetScene y={1180} timeOfDay="day" />

          {/* Characters walking & chatting outside */}
          <AOERCharacter
            gender="male"
            pose="walk"
            expression="smile"
            x={365}
            y={1210}
            scale={1.08}
            frame={localF}
          />
          <AOERCharacter
            gender="female"
            pose="coffee"
            expression="happy"
            facing="left"
            x={575}
            y={1210}
            scale={1.08}
            frame={localF}
          />

          {/* Props Shelf Card */}
          <rect x={60} y={1320} width={960} height={470} rx={24} fill="rgba(255,255,255,0.95)" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <text
            x={540}
            y={1380}
            textAnchor="middle"
            fontSize={28}
            fontWeight={800}
            fill={AOER_V3_PALETTE.ink}
            fontFamily="sans-serif"
          >
            AOERVERSE V3 PROPS & UI ELEMENTS
          </text>
          <AVPropItem kind="laptop" x={175} y={1545} scale={1.35} />
          <AVPropItem kind="phone" x={340} y={1525} scale={1.3} />
          <AVPropItem kind="headphones" x={490} y={1525} scale={1.3} />
          <AVPropItem kind="backpack" x={650} y={1525} scale={1.3} />
          <AVPropItem kind="coffee" x={800} y={1525} scale={1.3} />
          <AVPropItem kind="notebook" x={925} y={1525} scale={1.3} />

          <AVSpeechBubble x={340} y={1690} width={340} height={74} text="Kenapa kita capek?" tail="left" />
          <AVSpeechBubble x={755} y={1690} width={340} height={74} text="Yuk bahas pelan-pelan." tail="right" />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Page 3: Workspace Indoor Acting Demo
  if (frame < 120) {
    const localF = frame - 90;
    return (
      <AbsoluteFill>
        <AVWorkspaceRoom timeOfDay="sunset" floorY={1340} />
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <AOERCharacter
            gender="male"
            pose="laptop"
            expression="tired"
            thought="tangle"
            x={420}
            y={1360}
            scale={1.55}
            frame={localF}
          />
          <AOERCharacter
            gender="female"
            pose="coffee"
            expression="smile"
            facing="left"
            thought="idea"
            x={785}
            y={1360}
            scale={1.55}
            frame={localF}
          />
          <AVSpeechBubble x={360} y={760} width={410} height={82} text="Kok kerjaan gak habis-habis ya..." tail="left" />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Page 4: Bedroom Night Acting Demo
  if (frame < 150) {
    const localF = frame - 120;
    return (
      <AbsoluteFill>
        <AVBedroomNight floorY={1340} />
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width="100%" height="100%">
            <AOERCharacter
              gender="female"
              pose="phone"
              expression="shy"
              femaleOutfit="skirt"
              thought="heart"
              x={520}
              y={1360}
              scale={1.65}
              frame={localF}
            />
            <AVSpeechBubble x={680} y={770} width={380} height={80} text="Masih kebangun jam segini..." tail="left" />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Page 5: Full 4-Character Roster (Male AV, Female AV, Quiet Friend, Cheerful Friend) + Side Profile Walk + Sheet 3 Props
  const localF = frame - 150;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F3EFE9" }}>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <rect x={0} y={0} width={1080} height={190} fill={AOER_V3_PALETTE.charcoal} />
          <text
            x={540}
            y={94}
            textAnchor="middle"
            fontSize={36}
            fontWeight={800}
            letterSpacing={4}
            fill={AOER_V3_PALETTE.goldBright}
            fontFamily="sans-serif"
          >
            4-CHARACTER CAST & SIDE WALK
          </text>
          <text
            x={540}
            y={142}
            textAnchor="middle"
            fontSize={21}
            letterSpacing={3}
            fill={AOER_V3_PALETTE.cream}
            fontFamily="sans-serif"
          >
            MALE AV · FEMALE AV · CHARACTER A (QUIET) · CHARACTER B (CHEERFUL)
          </text>

          {/* Row 1: All 4 Characters Standing Side-by-Side */}
          <AOERCharacter character="male" pose="idle" expression="neutral" x={165} y={720} scale={1.5} frame={localF} />
          <AOERCharacter character="female" pose="wave" expression="smile" x={410} y={720} scale={1.5} frame={localF} />
          <AOERCharacter character="quiet" pose="idle" expression="neutral" backpack x={660} y={720} scale={1.5} frame={localF} />
          <AOERCharacter character="cheerful" pose="wave" expression="happy" slingBag x={910} y={720} scale={1.5} frame={localF} />

          {/* Row 2: Side-Profile Walking & Side Idle */}
          <rect x={55} y={790} width={970} height={630} rx={24} fill="#FFFFFF" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <text x={540} y={850} textAnchor="middle" fontSize={26} fontWeight={800} fill={AOER_V3_PALETTE.ink} fontFamily="sans-serif">
            TRUE 2D SIDE-PROFILE WALKING & ACTIONS
          </text>
          <AOERCharacter character="quiet" view="side" pose="idle" expression="neutral" backpack x={180} y={1320} scale={1.45} frame={localF} />
          <AOERCharacter character="quiet" pose="walk" expression="tired" backpack x={415} y={1320} scale={1.45} frame={localF + 4} />
          <AOERCharacter character="cheerful" pose="walk" expression="happy" slingBag x={665} y={1320} scale={1.45} frame={localF + 10} />
          <AOERCharacter character="cheerful" pose="back" slingBag x={900} y={1320} scale={1.45} frame={localF} />

          {/* Row 3: Sheet 3 Props */}
          <rect x={55} y={1460} width={970} height={360} rx={24} fill="#FFFFFF" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <text x={540} y={1520} textAnchor="middle" fontSize={25} fontWeight={800} fill={AOER_V3_PALETTE.ink} fontFamily="sans-serif">
            NEW FRIENDS PROPS & BAGS
          </text>
          <AVPropItem kind="tote_bag" x={200} y={1680} scale={1.5} />
          <AVPropItem kind="iced_coffee" x={425} y={1680} scale={1.5} />
          <AVPropItem kind="cafe_cup" x={655} y={1680} scale={1.5} />
          <AVPropItem kind="sling_bag" x={875} y={1680} scale={1.5} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
