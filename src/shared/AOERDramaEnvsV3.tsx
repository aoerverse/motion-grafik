import React from "react";
import { AbsoluteFill } from "remotion";
import { AOER_V3_PALETTE } from "./AOERCharacters2D";
import { AOERSkyBackdrop, AVStreetScene } from "./AOEREnvironments2D";

/**
 * Scene 1 — Sunny Morning High School Courtyard in AOERVERSE V3 Clean Vector Style.
 */
export const AVSchoolCourtyardV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill>
    <AOERSkyBackdrop timeOfDay="day" horizonY={1320} showCity={false} frame={frame} />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* School Building Facade */}
        <g transform="translate(540, 1340)">
          <rect x={-460} y={-480} width={920} height={480} fill="#EAE4D9" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
          <rect x={-480} y={-505} width={960} height={30} rx={4} fill="#6A615B" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} />
          {/* School Windows Grid */}
          {[-360, -220, -80, 60, 200, 340].map((wx) => (
            <g key={wx}>
              <rect x={wx - 42} y={-420} width={84} height={95} rx={4} fill="#93B7D9" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
              <rect x={wx - 42} y={-285} width={84} height={95} rx={4} fill="#93B7D9" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            </g>
          ))}
          {/* Main Entrance Canopy */}
          <rect x={-110} y={-140} width={220} height={140} fill="#465266" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <rect x={-135} y={-155} width={270} height={20} rx={4} fill={AOER_V3_PALETTE.slateMid} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          {/* School Clock */}
          <circle cx={0} cy={-452} r={22} fill="#FAF7F0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          <line x1={0} y1={-452} x2={0} y2={-464} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={0} y1={-452} x2={10} y2={-452} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} strokeLinecap="round" />
        </g>

        {/* Ground Paving + Trees */}
        <rect x={0} y={1340} width={1080} height={580} fill="#5C6778" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <AVStreetScene y={1340} timeOfDay="day" />
        {/* Warm Morning Sunlight Shaft */}
        <polygon points="580,0 1080,0 1080,980 220,1480 0,1260" fill="rgba(255, 244, 208, 0.14)" />
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

/**
 * Scene 2 — Bright Afternoon High School Classroom in AOERVERSE V3 Vector Style.
 */
export const AVClassroomV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E8E0D4" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Cream Classroom Wall & Wooden Wainscoting */}
      <rect x={0} y={0} width={1080} height={1380} fill="#E6DEC8" />
      <rect x={0} y={1020} width={1080} height={360} fill="#B88E65" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <rect x={0} y={1380} width={1080} height={540} fill="#8C6744" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Green Chalkboard on Left */}
      <rect x={48} y={320} width={460} height={320} rx={8} fill="#2F5241" stroke="#6E4E34" strokeWidth={12} />
      <line x1={96} y1={410} x2={340} y2={410} stroke="rgba(255,255,255,0.28)" strokeWidth={4} strokeLinecap="round" />
      <line x1={96} y1={460} x2={260} y2={460} stroke="rgba(255,255,255,0.22)" strokeWidth={4} strokeLinecap="round" />

      {/* Wall Clock */}
      <circle cx={278} cy={258} r={40} fill="#FAF7F0" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <line x1={278} y1={258} x2={278} y2={232} stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={278} y1={258} x2={295} y2={265} stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} strokeLinecap="round" />

      {/* Tall Sunlit Windows on Right */}
      <rect x={580} y={240} width={450} height={640} rx={6} fill="#9CC3E4" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <line x1={805} y1={240} x2={805} y2={880} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
      <line x1={580} y1={560} x2={1030} y2={560} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
      {/* Soft Cloud outside window */}
      <ellipse cx={710} cy={410} rx={68} ry={26} fill="#FFFFFF" opacity={0.85} />
      <ellipse cx={910} cy={360} rx={58} ry={22} fill="#FFFFFF" opacity={0.8} />

      {/* Sunlight Shaft + Floating Dust */}
      <polygon points="580,240 1030,240 620,1380 140,1380" fill="rgba(255, 245, 210, 0.2)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={320 + i * 130 + Math.sin(frame * 0.02 + i) * 18}
          cy={520 + i * 95 + Math.cos(frame * 0.02 + i) * 14}
          r={4.5}
          fill="#FFF6D6"
          opacity={0.55}
        />
      ))}
    </svg>
  </AbsoluteFill>
);

/**
 * Scene 3 — Warm School Cafeteria in AOERVERSE V3 Vector Style.
 */
export const AVCafeteriaV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E4D7C5" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1380} fill="#E4D7C5" />
      <rect x={0} y={1380} width={1080} height={540} fill="#B9AA98" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Canteen Stall Counter in Background */}
      <rect x={80} y={560} width={920} height={380} rx={10} fill="#7B5B44" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <rect x={115} y={605} width={850} height={240} rx={6} fill="#664B38" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
      <rect x={60} y={520} width={960} height={46} rx={6} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      {/* Menu Boards */}
      {[140, 430, 720].map((mx) => (
        <g key={mx}>
          <rect x={mx} y={320} width={220} height={130} rx={8} fill="#252D3B" stroke={AOER_V3_PALETTE.gold} strokeWidth={3} />
          <line x1={mx + 28} y1={362} x2={mx + 150} y2={362} stroke="#F5EFE4" strokeWidth={4} strokeLinecap="round" opacity={0.65} />
          <line x1={mx + 28} y1={392} x2={mx + 185} y2={392} stroke="#D4A857" strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />
          <line x1={mx + 28} y1={418} x2={mx + 130} y2={418} stroke="#F5EFE4" strokeWidth={3} strokeLinecap="round" opacity={0.45} />
        </g>
      ))}
      {/* Hanging Warm Pendant Lamps */}
      {[250, 540, 830].map((lx, idx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={190} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <circle cx={lx} cy={225} r={74} fill="rgba(255, 224, 150, 0.22)" opacity={0.8 + Math.sin(frame * 0.04 + idx) * 0.12} />
          <path d={`M ${lx - 38} 225 Q ${lx} 175 ${lx + 38} 225 Z`} fill="#D4A857" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

/**
 * Scene 4 — Cold-Blue Midnight Bedroom (22:30) with Warm Fairy Lights in AOERVERSE V3 Style.
 */
export const AVBedroomMidnightV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#141C2B" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1400} fill="#1B2538" />
      <rect x={0} y={1400} width={1080} height={520} fill="#111724" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Moonlight Window on Left */}
      <rect x={70} y={290} width={360} height={470} rx={8} fill="#2C4266" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <line x1={250} y1={290} x2={250} y2={760} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <line x1={70} y1={525} x2={430} y2={525} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
      <circle cx={160} cy={390} r={28} fill="#F4ECCF" opacity={0.9} />
      {/* Moonlight Beam */}
      <polygon points="70,760 430,760 660,1400 180,1400" fill="rgba(140, 195, 250, 0.1)" />

      {/* Warm Fairy Lights String Across Ceiling */}
      <path d="M -20 140 Q 270 210 540 160 Q 810 210 1100 140" fill="none" stroke="rgba(255, 224, 150, 0.35)" strokeWidth={3} />
      {[90, 225, 360, 495, 630, 765, 900, 1020].map((lx, idx) => {
        const ly = 165 + Math.sin(idx * 1.1) * 24;
        const glow = 0.65 + Math.sin(frame * 0.06 + idx) * 0.25;
        return (
          <g key={lx} opacity={glow}>
            <circle cx={lx} cy={ly} r={24} fill="rgba(255, 224, 150, 0.2)" />
            <circle cx={lx} cy={ly} r={6.5} fill="#FFF2CC" />
          </g>
        );
      })}

      {/* Bed Headboard, Pillow & Blanket in Background */}
      <rect x={540} y={920} width={470} height={480} rx={10} fill="#243047" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <rect x={575} y={1095} width={150} height={78} rx={22} fill="#DCE5F2" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} opacity={0.85} />
      <rect x={555} y={1165} width={455} height={235} rx={18} fill="#31415E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <path d="M 555 1235 Q 780 1205 1010 1235" fill="none" stroke="#4A628A" strokeWidth={4} />
    </svg>
  </AbsoluteFill>
);

/**
 * Scene 5 — Sunny Golden Morning School Corridor in AOERVERSE V3 Vector Style.
 */
export const AVCorridorV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E5DAC9" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Ceiling, Walls & Warm Polished Floor */}
      <rect x={0} y={0} width={1080} height={1340} fill="#E5DAC9" />
      <rect x={0} y={1340} width={1080} height={580} fill="#B88E5E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Classroom Doors on Left */}
      <rect x={60} y={480} width={220} height={860} rx={6} fill="#8C623E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <rect x={95} y={530} width={150} height={240} rx={4} fill="#A7C4DC" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
      <rect x={320} y={540} width={180} height={800} rx={6} fill="#7B5636" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Tall Sunlit Hallway Windows on Right */}
      <rect x={600} y={240} width={430} height={740} rx={6} fill="#A5CBEB" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      <line x1={815} y1={240} x2={815} y2={980} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
      <line x1={600} y1={610} x2={1030} y2={610} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />

      {/* Golden Sunbeams across Corridor Floor */}
      <polygon points="600,240 1030,240 520,1700 80,1700" fill="rgba(255, 240, 190, 0.22)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={280 + i * 145 + Math.sin(frame * 0.02 + i) * 20}
          cy={460 + i * 110 + Math.cos(frame * 0.02 + i) * 14}
          r={5}
          fill="#FFF5CC"
          opacity={0.55}
        />
      ))}
    </svg>
  </AbsoluteFill>
);

/**
 * Act 3 — Overcast Rainy Afternoon Classroom in AOERVERSE V3 Style.
 */
export const AVRainyClassroomV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#8E9BA8" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Cool Muted Overcast Classroom Wall & Desk Floor */}
      <rect x={0} y={0} width={1080} height={1380} fill="#AEB8C2" />
      <rect x={0} y={1020} width={1080} height={360} fill="#7B848E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <rect x={0} y={1380} width={1080} height={540} fill="#5C646E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Chalkboard on Left */}
      <rect x={48} y={320} width={460} height={320} rx={8} fill="#253A36" stroke="#4D545E" strokeWidth={12} />
      <line x1={96} y1={410} x2={300} y2={410} stroke="rgba(255,255,255,0.18)" strokeWidth={4} strokeLinecap="round" />

      {/* Tall Rainy Overcast Window on Right */}
      <rect x={580} y={240} width={450} height={640} rx={6} fill="#5B728A" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
      {/* Animated Falling Rain Streaks outside window */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const rx = 605 + (i * 44) % 405;
        const ry = 250 + ((frame * 14 + i * 73) % 590);
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx - 10}
            y2={ry + 36}
            stroke="rgba(210, 232, 250, 0.52)"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        );
      })}
      <line x1={805} y1={240} x2={805} y2={880} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
      <line x1={580} y1={560} x2={1030} y2={560} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />

      {/* Cool Rainy Window Light Shaft */}
      <polygon points="580,240 1030,240 620,1380 140,1380" fill="rgba(165, 198, 230, 0.14)" />
    </svg>
  </AbsoluteFill>
);

/**
 * Act 4a — Lonely Dusk Sidewalk with Streetlamp & Parked Motorbike Silhouette.
 */
export const AVSidewalkLonelyV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#5C6B7E" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Dusk Overcast Sky */}
      <rect x={0} y={0} width={1080} height={1160} fill="#6E7F94" />
      <rect x={0} y={760} width={1080} height={400} fill="#88939E" opacity={0.45} />

      {/* Distant City & School Fence */}
      <rect x={0} y={960} width={1080} height={260} fill="#465263" />
      <rect x={60} y={790} width={180} height={370} fill="#505D70" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <rect x={280} y={840} width={220} height={320} fill="#4A5668" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <rect x={760} y={810} width={250} height={350} fill="#505D70" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Streetlamp on Right with Soft Warm Dusk Halo */}
      <line x1={880} y1={1220} x2={880} y2={480} stroke={AOER_V3_PALETTE.ink} strokeWidth={7} />
      <path d="M 880 480 Q 820 465 785 495" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={6} />
      <circle cx={785} cy={510} r={85} fill="rgba(255, 224, 155, 0.22)" opacity={0.85 + Math.sin(frame * 0.05) * 0.1} />
      <ellipse cx={785} cy={502} rx={22} ry={8} fill="#FFE9B5" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />

      {/* Sidewalk & Asphalt Road */}
      <rect x={0} y={1220} width={1080} height={320} fill="#8C9199" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <rect x={0} y={1540} width={1080} height={380} fill="#363D4A" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Simple Stylized Motorbike Silhouette parked near Randy & Gracee (right background) */}
      <g transform="translate(790, 1285) scale(0.88)">
        <circle cx={-56} cy={22} r={26} fill="#222834" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
        <circle cx={-56} cy={22} r={11} fill="#8D99AB" />
        <circle cx={58} cy={22} r={26} fill="#222834" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
        <circle cx={58} cy={22} r={11} fill="#8D99AB" />
        <path d="M -56 20 L -25 -22 L 32 -22 L 58 20 Z" fill="#2F3B4D" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} />
        <rect x={-32} y={-32} width={56} height={14} rx={6} fill="#1E242E" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
        <line x1={30} y1={-22} x2={44} y2={-54} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
        <circle cx={52} cy={-44} r={7} fill="#FFF2B8" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
      </g>
    </svg>
  </AbsoluteFill>
);

/**
 * Act 4b — Midnight Bedroom with Standing Mirror (Self-Reflection).
 */
export const AVBedroomMirrorV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#141C2B" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect x={0} y={0} width={1080} height={1400} fill="#1B2538" />
      <rect x={0} y={1400} width={1080} height={520} fill="#111724" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Tall Bedroom Mirror Frame centered-right */}
      <rect x={540} y={360} width={380} height={960} rx={20} fill="#364359" stroke={AOER_V3_PALETTE.ink} strokeWidth={6} />
      <rect x={564} y={384} width={332} height={912} rx={12} fill="#22314A" stroke="#53688A" strokeWidth={3} />
      {/* Subtle diagonal mirror glass glint */}
      <polygon points="564,460 720,384 820,384 564,560" fill="rgba(220, 238, 255, 0.08)" />
      <polygon points="564,650 896,490 896,550 564,710" fill="rgba(220, 238, 255, 0.05)" />

      {/* Soft Warm Bedside Lamp Glow on Left */}
      <circle cx={190} cy={880} r={140} fill="rgba(255, 210, 130, 0.14)" opacity={0.85 + Math.sin(frame * 0.05) * 0.1} />
      <rect x={110} y={1020} width={170} height={380} rx={8} fill="#253146" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <path d="M 155 940 L 225 940 L 240 1005 L 140 1005 Z" fill="#D4A857" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
      <line x1={190} y1={1005} x2={190} y2={1022} stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
    </svg>
  </AbsoluteFill>
);

/**
 * Act 5 — Bright Sunrise Morning Park (3-Year Glow-Up Transformation).
 */
export const AVMorningParkV3: React.FC<{ frame: number }> = ({ frame }) => {
  const scrollX = (frame * 2.4) % 540;
  return (
    <AbsoluteFill style={{ backgroundColor: "#CBE3F5" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* Fresh Morning Sunrise Sky */}
        <rect x={0} y={0} width={1080} height={1100} fill="#B8D9F2" />
        <rect x={0} y={640} width={1080} height={460} fill="#F4DFC0" opacity={0.55} />
        <circle cx={850} cy={320} r={72} fill="#FFF2C2" opacity={0.92} />
        <circle cx={850} cy={320} r={130} fill="rgba(255, 242, 194, 0.25)" />

        {/* Rolling Green Park Hills */}
        <path d="M 0 1080 Q 280 940 580 1040 Q 860 950 1080 1060 L 1080 1300 L 0 1300 Z" fill="#7CA87B" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

        {/* Gently Scrolling Park Trees */}
        {[0, 1, 2, 3].map((i) => {
          const tx = ((i * 360 - scrollX + 1440) % 1440) - 180;
          return (
            <g key={i} transform={`translate(${tx}, 1020)`}>
              <rect x={-10} y={-20} width={20} height={140} fill="#6E5340" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <circle cx={0} cy={-60} r={68} fill="#5C8F66" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} />
              <circle cx={-34} cy={-38} r={44} fill="#6FA377" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
              <circle cx={36} cy={-36} r={42} fill="#6FA377" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            </g>
          );
        })}

        {/* Clean Jogging Path */}
        <rect x={0} y={1280} width={1080} height={640} fill="#D9CFC1" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <line x1={0} y1={1485} x2={1080} y2={1485} stroke="#B8AA98" strokeWidth={4} strokeDasharray="36 28" />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Act 6 & 7 — Warm Modern City Cafe with Large Glass Entrance Door (4 Years Later).
 */
export const AVModernCafeV3: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: "#E8DDD0" }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      {/* Warm Cream Cafe Wall & Wood Floor */}
      <rect x={0} y={0} width={1080} height={1380} fill="#EDE3D5" />
      <rect x={0} y={1380} width={1080} height={540} fill="#9C7A5B" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

      {/* Large Glass Entrance Door / Window on Right showing Daylight City Outside */}
      <rect x={540} y={240} width={470} height={1140} rx={8} fill="#BCD6EA" stroke={AOER_V3_PALETTE.ink} strokeWidth={6} />
      {/* Distant Modern City Buildings Outside Glass */}
      <rect x={570} y={560} width={110} height={820} fill="#9CB5C9" />
      <rect x={700} y={440} width={135} height={940} fill="#8FA8BE" />
      <rect x={855} y={620} width={125} height={760} fill="#9CB5C9" />
      {/* Glass Door Frame & Handle */}
      <line x1={775} y1={240} x2={775} y2={1380} stroke={AOER_V3_PALETTE.ink} strokeWidth={4.5} />
      <rect x={752} y={760} width={10} height={96} rx={4} fill="#D4A857" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
      {/* Soft Sunlight Diagonal Glint on Glass */}
      <polygon points="540,240 1010,240 520,1380 160,1380" fill="rgba(255, 244, 214, 0.22)" />

      {/* Warm Cafe Shelves & Framed Art on Left */}
      <rect x={64} y={380} width={390} height={240} rx={8} fill="#D6C6B2" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
      <rect x={92} y={408} width={334} height={184} rx={4} fill="#465362" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
      <circle cx={259} cy={500} r={44} fill="#D4A857" opacity={0.8} />

      {/* Hanging Warm Cafe Pendant Lamps */}
      {[210, 440].map((lx, idx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={200} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
          <circle cx={lx} cy={235} r={76} fill="rgba(255, 224, 150, 0.24)" opacity={0.8 + Math.sin(frame * 0.04 + idx) * 0.12} />
          <path d={`M ${lx - 36} 235 Q ${lx} 185 ${lx + 36} 235 Z`} fill="#2E3642" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        </g>
      ))}

      {/* Background Cafe Patrons (Lively Coffee Shop Atmosphere) */}
      <g opacity={0.82}>
        {/* Two Patrons Chatting at Left Back Table */}
        <g transform={`translate(145, 1085)`}>
          <g transform={`translate(0, ${Math.sin(frame * 0.08) * 2})`}>
            <rect x={-28} y={-10} width={56} height={82} rx={12} fill="#6F8299" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <circle cx={0} cy={-44} r={28} fill="#F5E1D0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <path d="M -30 -46 C -30 -76 30 -76 30 -46 C 14 -54 -14 -54 -30 -46 Z" fill="#2E2622" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <circle cx={8} cy={-42} r={3} fill={AOER_V3_PALETTE.ink} />
            <path d="M 4 -30 Q 10 -26 15 -30" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} strokeLinecap="round" />
          </g>
        </g>
        <g transform={`translate(345, 1085)`}>
          <g transform={`translate(0, ${Math.sin(frame * 0.08 + 1.5) * 2})`}>
            <path d="M -30 -54 L -34 10 L 34 10 L 30 -54 Z" fill="#4B3429" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <rect x={-26} y={-10} width={52} height={82} rx={12} fill="#C98A7A" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <circle cx={0} cy={-44} r={28} fill="#FCEAE0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <path d="M -30 -46 C -30 -76 30 -76 30 -46 C 14 -54 -14 -54 -30 -46 Z" fill="#4B3429" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <circle cx={-8} cy={-42} r={3} fill={AOER_V3_PALETTE.ink} />
            <path d="M -15 -30 Q -10 -26 -4 -30" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} strokeLinecap="round" />
          </g>
        </g>
        {/* Back Table & Small Coffee Cups */}
        <rect x={95} y={1135} width={300} height={22} rx={6} fill="#7B5B44" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
        <rect x={175} y={1112} width={22} height={24} rx={4} fill="#FAF7F0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
        <rect x={285} y={1112} width={22} height={24} rx={4} fill="#FAF7F0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />

        {/* Solo Patron Working on Laptop by Right Window */}
        <g transform="translate(885, 1110)">
          <g transform={`translate(0, ${Math.sin(frame * 0.07 + 2.2) * 1.8})`}>
            <rect x={-26} y={-10} width={52} height={78} rx={12} fill="#50665B" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <circle cx={0} cy={-42} r={26} fill="#F2DBC8" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <path d="M -28 -44 C -28 -72 28 -72 28 -44 C 12 -52 -12 -52 -28 -44 Z" fill="#232832" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <circle cx={-7} cy={-40} r={2.8} fill={AOER_V3_PALETTE.ink} />
          </g>
          <rect x={-95} y={34} width={175} height={20} rx={5} fill="#7B5B44" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
          <rect x={-62} y={-4} width={64} height={38} rx={4} fill="#2A3342" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
        </g>
      </g>
    </svg>
  </AbsoluteFill>
);
