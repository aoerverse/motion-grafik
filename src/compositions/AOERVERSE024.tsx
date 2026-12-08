import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP024 — "Bikin Rencana Berhari-hari tapi Gak Pernah Dimulai: Lu Bukan Pemalas, Lu Cuma Takut Gak Sempurna"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3600 frames (~120.00s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas):
 * - Act 1 (Hook: 20 - 580): Quiet midnight desk, ideal anatomical human silhouette sitting, sleek modern laptop with blinking cursor, journal with pristine to-do list.
 * - Act 2 (Illusion of Progress: 615 - 1127): Floating constellation of task cards, dopamine meter, protective glass bubble.
 * - Act 3 (Perfectionistic Paralysis: 1162 - 1768): Heavy armor of perfection, sparkling crystal orb in sky vs rough earthly stone on ground.
 * - Act 4 (Myth of Right Timing: 1803 - 2173): Endless drifting calendar leaves ("Senin Depan", "Awal Bulan"), frozen hourglass.
 * - Act 5 (Reframe & Bloom: 2208 - 2841): Armor dissolves into golden embers, crumpled messy paper sprouts blooming wildflowers.
 * - Act 6 (The First Step: 2876 - 3280): Character writes the first stroke, warm Terracotta sunrise, reflection takeaway.
 * - Act 7 (Official Closing Outro: 3340 - 3600): Dedicated official AOERVERSE Minimal Lockup synchronized with "Ini adalah AOERVERSE. Beyond what you see."
 */

export const AOERVERSE_024_CONFIG = {
  id: "AOERVERSE-024",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3600,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 560 }, // 20 - 580 (Hook)
    vo02: { from: 615, duration: 512 }, // 615 - 1127 (Ilusi Kemajuan)
    vo03: { from: 1162, duration: 606 }, // 1162 - 1768 (Sains: Perfectionistic Paralysis)
    vo04: { from: 1803, duration: 370 }, // 1803 - 2173 (Mitos: Waktu yang Sempurna)
    vo05: { from: 2208, duration: 633 }, // 2208 - 2841 (Reframe: Draf yang Berantakan)
    vo06: { from: 2876, duration: 402 }, // 2876 - 3278 (Closing: Ambil Satu Langkah Nyata)
    vo07: { from: 3340, duration: 131 }, // 3340 - 3471 (Outro: AOERVERSE Beyond what you see)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 580)
  {
    start: 20,
    end: 290,
    parts: [
      { text: "Pernah nggak, lu duduk berjam-jam bikin " },
      { text: "rencana hidup yang rapi banget", accent: true },
      { text: "... to-do list estetik, jadwal jam per jam..." },
    ],
  },
  {
    start: 295,
    end: 580,
    parts: [
      { text: "...tapi pas tiba waktunya untuk mulai kerja, " },
      { text: "kursornya cuma berkedip di layar kosong", accent: true },
      { text: ", dan lu nggak melakukan apa-apa?" },
    ],
  },

  // Act 2: Illusion of Progress (615 - 1127)
  {
    start: 615,
    end: 860,
    parts: [
      { text: "Di dalam hati, lu merasa sudah berjuang keras. Karena merencanakan sesuatu memang memberi otak kita " },
      { text: "dopamin palsu", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 865,
    end: 1127,
    parts: [
      { text: "...seolah kita sudah selangkah lebih maju. Di dalam rencana, " },
      { text: "nggak ada kemungkinan gagal dan kritik", accent: true },
      { text: ", semuanya aman." },
    ],
  },

  // Act 3: Perfectionistic Paralysis (1162 - 1768)
  {
    start: 1162,
    end: 1460,
    parts: [
      { text: "Tapi di tingkat psikologi, lu sedang mengalami " },
      { text: "Perfectionistic Paralysis", accent: true },
      { text: ". Perfeksionisme bukan tanda standar tinggi..." },
    ],
  },
  {
    start: 1465,
    end: 1768,
    parts: [
      { text: "...melainkan " },
      { text: "rasa takut yang memakai pakaian rapi", accent: true },
      { text: ". Takut kalau idemu dieksekusi, hasilnya nggak seindah di bayanganmu." },
    ],
  },

  // Act 4: Myth of the Right Timing (1803 - 2173)
  {
    start: 1803,
    end: 1980,
    parts: [
      { text: "Akhirnya lu terus menunda dengan alasan menunggu " },
      { text: "'momen yang tepat'", accent: true },
      { text: ". Nanti awal bulan, nanti pas mood-nya pas..." },
    ],
  },
  {
    start: 1985,
    end: 2173,
    parts: [
      { text: "...padahal lu tahu, " },
      { text: "momen yang sempurna itu nggak pernah ada", accent: true },
      { text: " di kalender." },
    ],
  },

  // Act 5: Reframe & The Beauty of the Messy Draft (2208 - 2841)
  {
    start: 2208,
    end: 2510,
    parts: [
      { text: "Satu draf tulisan yang jelek jauh lebih berharga daripada " },
      { text: "seribu rencana hebat yang cuma di angan-angan", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2515,
    end: 2841,
    parts: [
      { text: "...izinkan dirimu untuk " },
      { text: "memulai dengan berantakan", accent: true },
      { text: ". Orang berhasil bukan yang tanpa cela, tapi yang berani melangkah walau terbata-bata." },
    ],
  },

  // Act 6: Closing & First Step (2876 - 3280)
  {
    start: 2876,
    end: 3080,
    parts: [
      { text: "Tutup buku rencanamu. Ambil " },
      { text: "satu langkah kecil hari ini", accent: true },
      { text: ", seburuk apa pun hasilnya..." },
    ],
  },
  {
    start: 3085,
    end: 3278,
    parts: [
      { text: "...karena kenyataan yang berantakan selalu lebih nyata daripada " },
      { text: "kesempurnaan yang tak pernah dimulai", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Official Closing Outro (3340 - 3480)
  {
    start: 3345,
    end: 3480,
    parts: [
      { text: "Ini adalah AOERVERSE. " },
      { text: "Beyond what you see.", accent: true },
    ],
  },
];

/**
 * Modern Pictogram Stickman Workspace Scene (Visual Reference Aligned)
 * - Pure iconic ISO/Pictogram stick figure matching the user's reference image:
 *   - Solid circular floating head with clear gap above torso
 *   - Ergonomic curved spine leaning towards desk
 *   - Smooth rounded arms typing on keyboard / writing in notebook
 *   - Clean horizontal thighs, vertical shins, flat feet
 * - Authentic office swivel chair with curved lumbar backrest, center hydraulic stem, and wheeled star-base
 * - Modern workstation with desktop monitor, drawer cabinet pedestal, and ambient glow
 */
const WorkspaceScene: React.FC<{
  frame: number;
  stageY: number;
  isWriting?: boolean;
}> = ({ frame, stageY, isWriting = false }) => {
  // Gentle natural breathing
  const breathY = Math.sin(frame * 0.06) * 1.6;
  const armWriteX = isWriting ? Math.sin(frame * 0.22) * 3.5 : 0;
  const armWriteY = isWriting ? Math.cos(frame * 0.22) * 2 : 0;

  const charColor = "#141A23"; // Deep crisp charcoal stickman silhouette

  return (
    <g transform={`translate(0, ${stageY - 1040})`}>
      {/* 1. Office Desk with Right Drawer Cabinet Pedestal (Matches reference pictogram) */}
      {/* Desktop Tabletop */}
      <rect x="440" y="865" width="540" height="15" rx="3" fill="#18202A" />
      <line x1="440" y1="865" x2="980" y2="865" stroke="rgba(247, 242, 232, 0.4)" strokeWidth="1.5" />

      {/* Desk Left Leg */}
      <line x1="475" y1="880" x2="475" y2="1040" stroke="#121720" strokeWidth="8" strokeLinecap="round" />

      {/* Desk Right Pedestal Cabinet (As seen in "Working", "Gaming", "Watching Video" pictograms) */}
      <rect x="790" y="880" width="170" height="155" rx="4" fill="#121720" />
      <line x1="790" y1="880" x2="790" y2="1035" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
      {/* Drawer Segments */}
      <line x1="805" y1="925" x2="945" y2="925" stroke="#1E2734" strokeWidth="2" />
      <line x1="805" y1="975" x2="945" y2="975" stroke="#1E2734" strokeWidth="2" />
      {/* Minimal Drawer Pulls */}
      <rect x="860" y="900" width="30" height="4" rx="2" fill="#2E3C4E" />
      <rect x="860" y="945" width="30" height="4" rx="2" fill="#2E3C4E" />
      <rect x="860" y="995" width="30" height="4" rx="2" fill="#2E3C4E" />

      {/* 2. Swivel Office Task Chair with Wheeled Base (Matching reference image) */}
      {/* Curved Lumbar Backrest */}
      <path
        d="M 305 865 C 295 805 300 745 315 675"
        fill="none"
        stroke="#121720"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Seat Cushion */}
      <rect x="290" y="865" width="125" height="14" rx="6" fill="#121720" />
      {/* Center Swivel Stem */}
      <line x1="350" y1="879" x2="350" y2="990" stroke="#121720" strokeWidth="9" />
      {/* 5-Star Wheeled Base with Castor Wheels */}
      <path
        d="M 285 1028 L 350 990 L 415 1028"
        fill="none"
        stroke="#121720"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Castor Wheels */}
      <circle cx="285" cy="1034" r="5" fill="#121720" />
      <circle cx="350" cy="1034" r="5" fill="#121720" />
      <circle cx="415" cy="1034" r="5" fill="#121720" />

      {/* 3. ICONIC PICTOGRAPHIC STICKMAN (Visual Reference Standard) */}
      <g transform={`translate(0, ${breathY})`}>
        {/* Legs: Sitting position */}
        {/* Thigh (Horizontal from hip to knee) */}
        <line
          x1="335"
          y1="862"
          x2="445"
          y2="862"
          stroke={charColor}
          strokeWidth="28"
          strokeLinecap="round"
        />
        {/* Shin (Vertical down from knee to floor) */}
        <line
          x1="445"
          y1="862"
          x2="445"
          y2="1025"
          stroke={charColor}
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Foot resting flat on floor */}
        <line
          x1="445"
          y1="1025"
          x2="480"
          y2="1025"
          stroke={charColor}
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Torso: Ergonomic leaning spine with thick rounded stroke */}
        <path
          d="M 335 855 C 330 795 348 745 378 685"
          fill="none"
          stroke={charColor}
          strokeWidth="38"
          strokeLinecap="round"
        />

        {/* Signature Floating Circle Head (Detached from body with distinct gap) */}
        <circle
          cx="410"
          cy={615 + breathY * 0.4}
          r="30"
          fill={charColor}
        />

        {/* Arms: Depending on Working vs Writing */}
        {!isWriting ? (
          <>
            {/* Left Arm (Slightly behind, resting towards keyboard for depth) */}
            <path
              d="M 368 700 L 400 775 L 515 840"
              fill="none"
              stroke={charColor}
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
            />
            {/* Right Arm (Reaching forward directly to typing position) */}
            <path
              d="M 378 695 L 410 775 L 535 838"
              fill="none"
              stroke={charColor}
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            {/* Left Arm (Resting on journal edge) */}
            <path
              d="M 368 700 L 400 775 L 495 842"
              fill="none"
              stroke={charColor}
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
            />
            {/* Right Arm (Actively writing on open journal) */}
            <path
              d={`M 378 695 L 415 778 L ${525 + armWriteX} ${838 + armWriteY}`}
              fill="none"
              stroke={charColor}
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Pen holding stylus */}
            <line
              x1={520 + armWriteX}
              y1={824 + armWriteY}
              x2={536 + armWriteX}
              y2={848 + armWriteY}
              stroke={SURREAL_PALETTE.amberBright}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        )}
      </g>

      {/* 4. SLEEK MODERN LAPTOP & MONITOR (PROPORTIONAL & CLEAN) */}
      <g transform="translate(-25, 0)">
        {/* Ambient Screen Light Cone onto Desk & Face */}
        <polygon
          points="548,750 652,857 480,870 410,670"
          fill="url(#screen-glow-soft)"
          opacity="0.24"
        />

        {/* Laptop Base (Ultra-thin aluminum chassis) */}
        <polygon
          points="540,868 670,868 662,862 548,862"
          fill="#3D5066"
          stroke="#526C83"
          strokeWidth="1"
        />

        {/* Laptop Screen Lid (Angled naturally at 115 degrees) */}
        <polygon
          points="662,862 645,745 542,745 548,862"
          fill="#12171E"
          stroke="#8EA8C3"
          strokeWidth="1.8"
        />

        {/* Glowing Display Window Panel */}
        <polygon
          points="652,857 637,750 548,750 554,857"
          fill="#070B10"
        />

        {/* Window Header Bar */}
        <rect x="552" y="753" width="82" height="10" fill="#182330" />
        {/* 3 Window Control Dots */}
        <circle cx="558" cy="758" r="1.8" fill="#E07A5F" />
        <circle cx="564" cy="758" r="1.8" fill="#F5BE7C" />
        <circle cx="570" cy="758" r="1.8" fill="#00E5FF" />
        {/* Title */}
        <text x="578" y="760.5" fill="#8EA8C3" fontSize="5.5" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
          DRAF_01.TXT
        </text>

        {/* Inside Editor Screen */}
        {!isWriting ? (
          <>
            {/* Blinking Cursor on Empty Screen */}
            {Math.floor(frame / 15) % 2 === 0 && (
              <line x1="558" y1="772" x2="558" y2="788" stroke="#F5BE7C" strokeWidth="2" strokeLinecap="round" />
            )}
            {/* Faint Empty Placeholder Guides */}
            <line x1="558" y1="800" x2="620" y2="800" stroke="#3B5166" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <line x1="558" y1="814" x2="600" y2="814" stroke="#3B5166" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          </>
        ) : (
          <>
            {/* Act 6: Written text line appearing on screen */}
            <text x="558" y="778" fill="#F5BE7C" fontSize="6.5" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
              1. LANGKAH PERTAMA
            </text>
            <line x1="558" y1="785" x2="626" y2="785" stroke="#00E5FF" strokeWidth="1.4" />
            <text x="558" y="798" fill="#D8D3C8" fontSize="5.5" fontFamily={SURREAL_FONTS.sans}>
              Kenyataan lebih indah.
            </text>
          </>
        )}
      </g>

      {/* 5. Minimalist Desk Accessories */}
      {/* Open Leather Journal with Ribbon Bookmark */}
      {isWriting ? (
        /* In Act 6: Journal positioned directly under stickman's hand for writing */
        <g transform="translate(485, 846)">
          <rect x="0" y="5" width="75" height="15" rx="3" fill="#F7F2E8" stroke="#3B5166" strokeWidth="1" />
          {/* Spine & Pages */}
          <line x1="37" y1="5" x2="37" y2="20" stroke="#D97F3E" strokeWidth="1.2" />
          <line x1="8" y1="10" x2="30" y2="10" stroke="#D97F3E" strokeWidth="1.5" />
          <line x1="8" y1="14" x2="25" y2="14" stroke="#8EA8C3" strokeWidth="1" />
          <line x1="44" y1="10" x2="68" y2="10" stroke="#D97F3E" strokeWidth="1.5" />
          <line x1="44" y1="14" x2="60" y2="14" stroke="#8EA8C3" strokeWidth="1" />
        </g>
      ) : (
        /* In Act 1: Neatly kept on right side of desk */
        <g transform="translate(730, 845)">
          <rect x="0" y="15" width="85" height="12" rx="2" fill="#D8D3C8" stroke="#3B5166" strokeWidth="1" />
          {/* Ribbon bookmark */}
          <path d="M 42 15 L 42 32 L 47 28 L 52 32 L 52 15 Z" fill="#D97F3E" />
          {/* Sticky Notes */}
          <rect x="10" y="17" width="22" height="4" fill="#F5BE7C" />
          <rect x="10" y="22" width="18" height="4" fill="#8EA8C3" />
        </g>
      )}

      {/* Ceramic Coffee Mug with Subtle Steam */}
      <g transform="translate(845, 845)">
        <rect x="0" y="5" width="20" height="22" rx="3" fill="#D97F3E" />
        {/* Mug Handle */}
        <path d="M 20 9 C 26 9 26 21 20 21" fill="none" stroke="#D97F3E" strokeWidth="2.5" />
        {/* Rising Steam */}
        {(() => {
          const steamShift = Math.sin(frame * 0.1) * 3;
          return (
            <path
              d={`M 10 2 Q ${8 + steamShift} -8 ${12 - steamShift} -18 T 10 -28`}
              fill="none"
              stroke="rgba(245, 190, 124, 0.35)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          );
        })()}
      </g>

      {/* Sleek Architect Desk Lamp on Right Edge */}
      <g transform="translate(930, 868)">
        <rect x="-16" y="-4" width="32" height="4" rx="2" fill="#222D3A" />
        <line x1="0" y1="-4" x2="-20" y2="-90" stroke="#222D3A" strokeWidth="4" />
        <line x1="-20" y1="-90" x2="-60" y2="-120" stroke="#222D3A" strokeWidth="3.5" />
        {/* Lamp Shade */}
        <path d="M -75 -132 L -45 -132 L -50 -105 L -70 -105 Z" fill="#D97F3E" />
        {/* Lamp Light Bulb */}
        <circle cx="-60" cy="-108" r="4" fill="#F5BE7C" />
        {/* Soft Ambient Light Cone */}
        <polygon
          points="-60,-108 -180,0 20,0"
          fill="url(#lamp-light-cone)"
          opacity="0.22"
        />
      </g>
    </g>
  );
};

export const AOERVERSE024: React.FC<{
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  // Subtitles
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Transitions between Acts
  const act1Opacity = interpolate(frame, [0, 20, 580, 615], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [610, 630, 1127, 1162], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1155, 1175, 1768, 1803], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1795, 1815, 2173, 2208], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2200, 2220, 2841, 2876], [0, 1, 1, 0], clamp);
  // Act 6 runs until frame 3278 (when VO completes), with reflection fading to 3320
  const act6Opacity = interpolate(frame, [2868, 2890, 3290, 3320], [0, 1, 1, 0], clamp);
  // Act 7 (Official Closing Outro) starts at frame 3320 with official lockup and VO
  const outroOpacity = interpolate(frame, [3315, 3340, 3560, 3600], [0, 1, 1, 0], clamp);

  // Stage base line Y
  const stageY = AOERVERSE_024_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* Two-tone Surreal 2D Horizon Canvas */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [2200, 2900], [1, 0.2], clamp)}
      />

      {/* SVG Definitions for Gradients */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="lamp-light-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F5BE7C" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="screen-glow-soft" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8EA8C3" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top Editorial Brand Anchor */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: SURREAL_FONTS.sans,
          fontSize: 14,
          letterSpacing: "0.22em",
          color: SURREAL_PALETTE.ivoryMuted,
          opacity: 0.8,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: SURREAL_PALETTE.amberBright }} />
          <span>AOERVERSE // REFLEKSI BATIN</span>
        </div>
        <span style={{ fontFamily: SURREAL_FONTS.serif, fontStyle: "italic", opacity: 0.7 }}>
          Ep. 024 • Perfectionistic Paralysis
        </span>
      </div>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — DUDUK BERJAM-JAM DI DEPAN RENCANA RAPI (20 - 580)       */}
      {/* ===================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          {/* Ideal Workspace Scene */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <WorkspaceScene frame={frame} stageY={stageY} isWriting={false} />
          </svg>

          {/* Floating Aesthetic Research Tabs above Head */}
          <div
            style={{
              position: "absolute",
              top: 280,
              left: 100,
              right: 100,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(20, 27, 36, 0.88)",
                border: "1px solid rgba(164, 184, 196, 0.35)",
                borderRadius: 24,
                padding: "10px 24px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#F5BE7C" }} />
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, letterSpacing: 1, color: "#F7F2E8" }}>
                TAB 14 // 100+ RISET &amp; VIDEO TUTORIAL
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(20, 27, 36, 0.88)",
                border: "1px solid rgba(245, 190, 124, 0.4)",
                borderRadius: 24,
                padding: "10px 24px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#00E5FF" }} />
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, letterSpacing: 1, color: "#F7F2E8" }}>
                STATUS: RENCANA SEMPURNA • EKSEKUSI: 0%
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: ILUSI KEMAJUAN — DOPAMIN PALSU MERENCANAKAN (615 - 1127)       */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          {/* Floating Constellation of Perfect Planners & Cards */}
          <div
            style={{
              position: "absolute",
              top: 300,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(245, 190, 124, 0.15)",
                border: "1px solid #F5BE7C",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                letterSpacing: 2,
                color: "#F5BE7C",
                marginBottom: 20,
              }}
            >
              ILUSI PSIKOLOGIS
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 38,
                textAlign: "center",
                color: "#F7F2E8",
                maxWidth: 880,
                lineHeight: 1.3,
              }}
            >
              Merencanakan Terasa Seperti &quot;Sudah Berjuang&quot;
            </div>

            {/* Orbit of Aesthetic Cards & Safe Bubble */}
            <svg width="800" height="520" viewBox="0 0 800 520" style={{ marginTop: 24 }}>
              {/* Ethereal Safe Zone Glass Bubble */}
              <circle
                cx="400"
                cy="260"
                r="180"
                fill="rgba(142, 168, 195, 0.08)"
                stroke="#8EA8C3"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Center Silhouette in Safe Bubble */}
              <g transform="translate(250, 100)">
                <circle cx="150" cy="120" r="22" fill={SURREAL_PALETTE.charcoal} />
                <path d="M 125 180 C 135 150 165 150 175 180 Z" fill={SURREAL_PALETTE.charcoal} />
                <text x="150" y="220" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} letterSpacing="2">
                  ZONA NYAMAN: 0% GAGAL
                </text>
              </g>

              {/* Orbiting Card 1 (Top Left): Aesthetic Schedule */}
              <g transform="translate(100, 80)">
                <rect width="180" height="110" rx="14" fill="#182330" stroke="#8EA8C3" strokeWidth="1.5" />
                <text x="20" y="35" fill="#8EA8C3" fontSize="11" fontFamily={SURREAL_FONTS.sans}>JADWAL JAM 08:00</text>
                <line x1="20" y1="50" x2="150" y2="50" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="20" y1="70" x2="120" y2="70" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="4 4" />
                <rect x="20" y="85" width="45" height="12" rx="6" fill="#F5BE7C" />
              </g>

              {/* Orbiting Card 2 (Top Right): Dopamine Spike Indicator */}
              <g transform="translate(520, 80)">
                <rect width="180" height="110" rx="14" fill="#182330" stroke="#F5BE7C" strokeWidth="1.5" />
                <text x="20" y="35" fill="#F5BE7C" fontSize="11" fontFamily={SURREAL_FONTS.sans}>DOPAMIN PALSU</text>
                <path d="M 20 80 Q 60 20, 110 60 T 160 30" fill="none" stroke="#F5BE7C" strokeWidth="2.5" />
                <circle cx="160" cy="30" r="4" fill="#F5BE7C" />
                <text x="20" y="100" fill="#D8D3C8" fontSize="10" fontFamily={SURREAL_FONTS.sans}>LONJAKAN +90%</text>
              </g>

              {/* Orbiting Card 3 (Bottom Center): Zero Rejection */}
              <g transform="translate(310, 390)">
                <rect width="180" height="90" rx="14" fill="#182330" stroke="#3B5166" strokeWidth="1.5" />
                <text x="90" y="40" textAnchor="middle" fill="#D8D3C8" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  BEBAS KRITIK
                </text>
                <text x="90" y="65" textAnchor="middle" fill="#8EA8C3" fontSize="10" fontFamily={SURREAL_FONTS.sans}>
                  Selama Belum Ada Karya
                </text>
              </g>
            </svg>

            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontStyle: "italic",
                fontSize: 18,
                color: SURREAL_PALETTE.ivoryMuted,
                marginTop: 10,
                textAlign: "center",
              }}
            >
              Di dalam rencana, tidak ada orang yang menolakmu.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PERFECTIONISTIC PARALYSIS — BAJU ZIRAH KETAKUTAN (1162 - 1768)  */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 300,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(224, 122, 95, 0.15)",
                border: "1px solid #E07A5F",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                letterSpacing: 2,
                color: "#E07A5F",
                marginBottom: 20,
              }}
            >
              AKAR PSIKOLOGIS
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 40,
                textAlign: "center",
                color: "#F7F2E8",
                lineHeight: 1.3,
              }}
            >
              Perfeksionisme Bukan Standar Tinggi
            </div>
            <div
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                color: "#8EA8C3",
                letterSpacing: 3,
                marginTop: 6,
                textTransform: "uppercase",
              }}
            >
              Melainkan Baju Zirah yang Melindungi Ego dari Rasa Malu
            </div>

            {/* Surreal Scale: Crystal Orb in the Sky vs Rough Stone on Ground */}
            <svg width="860" height="540" viewBox="0 0 860 540" style={{ marginTop: 24 }}>
              {/* Pedestal & Scale Beam */}
              <line x1="430" y1="120" x2="430" y2="460" stroke="#3B5166" strokeWidth="3" />
              <line x1="200" y1="200" x2="660" y2="280" stroke="#8EA8C3" strokeWidth="2.5" />

              {/* LEFT (High): Sparkling Pristine Crystal Orb (The Idea in Head) */}
              <g transform="translate(200, 200)">
                <line x1="0" y1="0" x2="0" y2="60" stroke="#8EA8C3" strokeWidth="1.5" />
                <circle cx="0" cy="90" r="45" fill="rgba(245, 190, 124, 0.25)" stroke="#F5BE7C" strokeWidth="2.5" />
                <circle cx="0" cy="90" r="25" fill="#F5BE7C" opacity="0.6" />
                {/* Sparkle rays */}
                <line x1="-55" y1="90" x2="-45" y2="90" stroke="#F5BE7C" strokeWidth="2" />
                <line x1="45" y1="90" x2="55" y2="90" stroke="#F5BE7C" strokeWidth="2" />
                <line x1="0" y1="35" x2="0" y2="45" stroke="#F5BE7C" strokeWidth="2" />
                <line x1="0" y1="135" x2="0" y2="145" stroke="#F5BE7C" strokeWidth="2" />

                <text x="0" y="165" textAnchor="middle" fill="#F5BE7C" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontWeight="700">
                  IDE DI KEPALA (SEMPURNA)
                </text>
                <text x="0" y="185" textAnchor="middle" fill="#D8D3C8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                  100% Bersih &amp; Tanpa Cacat
                </text>
              </g>

              {/* RIGHT (Low): The Raw, Rough Ground of Reality */}
              <g transform="translate(660, 280)">
                <line x1="0" y1="0" x2="0" y2="60" stroke="#8EA8C3" strokeWidth="1.5" />
                {/* Rough Jagged Stone */}
                <polygon
                  points="-40,110 -25,60 15,65 45,95 30,125 -25,120"
                  fill="#1C242F"
                  stroke="#8EA8C3"
                  strokeWidth="2"
                />
                <text x="0" y="165" textAnchor="middle" fill="#8EA8C3" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontWeight="700">
                  EKSEKUSI NYATA (BERANTAKAN)
                </text>
                <text x="0" y="185" textAnchor="middle" fill="#D8D3C8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                  Perlu Waktu &amp; Proses Belajar
                </text>
              </g>

              {/* Central Fear Gap Indicator */}
              <text x="430" y="495" textAnchor="middle" fill="#E07A5F" fontSize="13" fontFamily={SURREAL_FONTS.sans} letterSpacing="2">
                LU TAKUT MELIHAT JURANG ANTARA KEDUANYA
              </text>
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: MITOS WAKTU YANG TEPAT (1803 - 2173)                           */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 310,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(142, 168, 195, 0.15)",
                border: "1px solid #8EA8C3",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                letterSpacing: 2,
                color: "#8EA8C3",
                marginBottom: 20,
              }}
            >
              PARADOKS PENUNDAAN
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 38,
                textAlign: "center",
                color: "#F7F2E8",
                lineHeight: 1.3,
              }}
            >
              &quot;Nanti Pas Momennya Sudah Tepat...&quot;
            </div>

            {/* Drifting Floating Calendar Pages */}
            <svg width="860" height="520" viewBox="0 0 860 520" style={{ marginTop: 24 }}>
              {/* Drifting Page 1: Senin Depan */}
              {(() => {
                const shift1 = Math.sin(frame * 0.05) * 12;
                return (
                  <g transform={`translate(${140 + shift1}, 100) rotate(-6)`}>
                    <rect width="170" height="210" rx="12" fill="#141E28" stroke="#8EA8C3" strokeWidth="2" />
                    <rect width="170" height="45" rx="12" fill="#E07A5F" />
                    <text x="85" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                      SENIN DEPAN
                    </text>
                    <text x="85" y="125" textAnchor="middle" fill="#8EA8C3" fontSize="48" fontFamily={SURREAL_FONTS.serif}>
                      01
                    </text>
                    <text x="85" y="170" textAnchor="middle" fill="#D8D3C8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                      Tunggu Awal Minggu
                    </text>
                  </g>
                );
              })()}

              {/* Drifting Page 2: Awal Bulan */}
              {(() => {
                const shift2 = Math.cos(frame * 0.04) * 14;
                return (
                  <g transform={`translate(${530 + shift2}, 120) rotate(8)`}>
                    <rect width="170" height="210" rx="12" fill="#141E28" stroke="#F5BE7C" strokeWidth="2" />
                    <rect width="170" height="45" rx="12" fill="#D97F3E" />
                    <text x="85" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                      BULAN DEPAN
                    </text>
                    <text x="85" y="125" textAnchor="middle" fill="#F5BE7C" fontSize="48" fontFamily={SURREAL_FONTS.serif}>
                      15
                    </text>
                    <text x="85" y="170" textAnchor="middle" fill="#D8D3C8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                      Tunggu Mood Enak
                    </text>
                  </g>
                );
              })()}

              {/* Floating Center Hourglass with Frozen Sand */}
              <g transform="translate(370, 160)">
                <path d="M 30 20 L 90 20 L 70 80 L 90 140 L 30 140 L 50 80 Z" fill="none" stroke="#F5BE7C" strokeWidth="3" />
                <circle cx="60" cy="80" r="4" fill="#F5BE7C" />
                <path d="M 45 35 L 75 35 L 60 70 Z" fill="#F5BE7C" opacity="0.4" />
                <path d="M 40 135 L 80 135 L 60 100 Z" fill="#F5BE7C" opacity="0.6" />
                <text x="60" y="180" textAnchor="middle" fill="#F7F2E8" fontSize="13" fontFamily={SURREAL_FONTS.sans} letterSpacing="2">
                  WAKTU SEMPURNA ITU ILUSI
                </text>
              </g>
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: REFRAME — KEINDAHAN DRAF YANG BERANTAKAN (2208 - 2841)          */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 290,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(245, 190, 124, 0.15)",
                border: "1px solid #F5BE7C",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                letterSpacing: 2,
                color: "#F5BE7C",
                marginBottom: 20,
              }}
            >
              DIGITAL THERAPY &amp; REFRAME
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 40,
                textAlign: "center",
                color: "#F7F2E8",
                lineHeight: 1.3,
                maxWidth: 880,
              }}
            >
              Izinkan Dirimu untuk Memulai dengan Berantakan
            </div>

            {/* Blooming Crumpled Paper with Golden Sprouts & Flowers */}
            <svg width="860" height="540" viewBox="0 0 860 540" style={{ marginTop: 24 }}>
              {/* Unfurling Messy Paper Manuscript */}
              <g transform="translate(230, 80)">
                <rect width="400" height="340" rx="16" fill="#F7F2E8" stroke="#D8D3C8" strokeWidth="2" />
                {/* Messy Handwritten Lines & Crossouts */}
                <line x1="50" y1="50" x2="280" y2="50" stroke="#14181E" strokeWidth="3" strokeLinecap="round" />
                {/* Crossed out line */}
                <line x1="50" y1="80" x2="220" y2="80" stroke="#14181E" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="45" y1="80" x2="225" y2="80" stroke="#E07A5F" strokeWidth="3" />

                <line x1="50" y1="110" x2="350" y2="110" stroke="#14181E" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="50" y1="140" x2="300" y2="140" stroke="#14181E" strokeWidth="2.5" strokeLinecap="round" />

                {/* Golden Sprouts Blooming from the Raw Ink Lines */}
                {/* Vine 1 */}
                <path
                  d="M 280 50 Q 320 20, 340 70 T 380 40"
                  fill="none"
                  stroke="#F5BE7C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="340" cy="70" r="5" fill="#D97F3E" />
                <circle cx="380" cy="40" r="7" fill="#F5BE7C" />

                {/* Vine 2 blooming downward */}
                <path
                  d="M 50 170 Q 20 220, 60 260 T 120 280"
                  fill="none"
                  stroke="#526C83"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="260" r="6" fill="#A4B8C4" />
                <circle cx="120" cy="280" r="8" fill="#F5BE7C" />

                {/* Stamp of Reality */}
                <rect x="220" y="240" width="140" height="50" rx="8" fill="rgba(217, 127, 62, 0.15)" stroke="#D97F3E" strokeWidth="2" />
                <text x="290" y="270" textAnchor="middle" fill="#D97F3E" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  DRAF NYATA
                </text>
              </g>

              {/* Bottom Reframe Text */}
              <text x="430" y="475" textAnchor="middle" fill="#F7F2E8" fontSize="16" fontFamily={SURREAL_FONTS.serif} fontStyle="italic">
                Satu draf jelek lebih berharga daripada seribu rencana di angan-angan.
              </text>
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — SATU LANGKAH NYATA (2876 - 3425)             */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          {/* Ideal Workspace Scene Now Confidently Writing */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <WorkspaceScene frame={frame} stageY={stageY} isWriting={true} />
          </svg>

          {/* Master Reflection Callout (PURE NARRATIVE FOCUS — NO LOGO YET) */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 38,
                color: "#F7F2E8",
                lineHeight: 1.35,
                maxWidth: 880,
              }}
            >
              Kenyataan yang Berantakan Selalu Lebih Berharga daripada Kesempurnaan yang Tak Pernah Dimulai.
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 18,
                color: SURREAL_PALETTE.amberBright,
                marginTop: 20,
                letterSpacing: 2,
              }}
            >
              Tutup rencanamu. Ambil satu langkah kecil hari ini.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 7: DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (3340 - 3600)        */}
      {/* (Runs with official lockup + VO "Ini adalah AOERVERSE. Beyond what you see.") */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: outroOpacity,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AOERVERSEMinimalLockup frame={frame - 3340} scale={1.15} />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SYNCHRONIZED SUBTITLES LAYER                                          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 230,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 40,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(18, 25, 34, 0.94)",
              border: "1px solid rgba(164, 184, 196, 0.3)",
              borderRadius: 20,
              padding: "24px 36px",
              maxWidth: 920,
              boxShadow: "0 16px 48px rgba(0, 0, 0, 0.8), 0 0 20px rgba(245, 190, 124, 0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 29,
                lineHeight: 1.45,
                fontWeight: 600,
                color: "#F7F2E8",
                fontFamily: SURREAL_FONTS.sans,
                letterSpacing: "-0.01em",
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: "#F5BE7C",
                          fontWeight: 700,
                          textShadow: "0 0 16px rgba(245, 190, 124, 0.4)",
                        }
                      : {}
                  }
                >
                  {p.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* AUDIO ENGINE: VO, SIGNATURE PIANO BGM, CALM AMBIENCE, & SFX           */}
      {/* ===================================================================== */}
      {/* 1. Charon Voiceover Pipeline */}
      <Sequence from={AOERVERSE_024_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-02-illusion.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-04-myth-timing.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-05-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_024_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_024_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse024/audio/vo-07-aoerverse-beyond.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [3520, 3600], [0.22, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* 3. Deep Calming Room Ambience (Gentle Wind / Quiet Midnight Air) */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.12}
        loop
      />

      {/* 4. Subtle Clock Ticking in Midnight Study (Act 1 & Act 4) */}
      <Sequence from={20} durationInFrames={480}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={0.12}
          loop
        />
      </Sequence>

      <Sequence from={1803} durationInFrames={370}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={0.12}
          loop
        />
      </Sequence>

      {/* 5. Tactile Paper Handling & Page Turning Rustle */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/aoerverse007/audio/sfx-photo-handle.mp3")} volume={0.25} />
      </Sequence>

      <Sequence from={2208} durationInFrames={40}>
        <Audio src={staticFile("assets/aoerverse007/audio/sfx-photo-handle.mp3")} volume={0.25} />
      </Sequence>

      <Sequence from={2876} durationInFrames={40}>
        <Audio src={staticFile("assets/aoerverse007/audio/sfx-photo-handle.mp3")} volume={0.25} />
      </Sequence>

      {/* 6. Delicate Musical Plucks, Transitions & Chimes */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={615} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1162} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={1803} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      <Sequence from={2208} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2876} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={3340} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
