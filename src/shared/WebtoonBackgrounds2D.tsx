import React from "react";

/**
 * Reusable webtoon background assets, drawn in a 1080x1920 (9:16) space.
 * Render inside an <svg viewBox="0 0 1080 1920">, or wrap in a scaled <g>
 * for sheets/thumbnails. Character-safe zone: center x 300-780, feet ~y1740
 * when the character is placed at y=1280 scale=2.1. Props stay on the sides
 * so nothing covers the character.
 */
export type WebtoonBackgroundKind =
  | "classroom"
  | "rooftop"
  | "cafe"
  | "warteg"
  | "rainyStreet"
  | "nightCity"
  | "parkSunset"
  | "bedroomChat"
  | "library"
  | "minimarket"
  | "busStop"
  | "beach"
  | "mountainCamp"
  | "mall"
  | "trainStation"
  | "schoolFestival";

export const WEBTOON_BACKGROUNDS: { kind: WebtoonBackgroundKind; label: string }[] = [
  { kind: "classroom", label: "Kelas" },
  { kind: "rooftop", label: "Rooftop Sekolah" },
  { kind: "cafe", label: "Cafe" },
  { kind: "warteg", label: "Warteg" },
  { kind: "rainyStreet", label: "Jalan Hujan" },
  { kind: "nightCity", label: "Kota Malam" },
  { kind: "parkSunset", label: "Taman Sunset" },
  { kind: "bedroomChat", label: "Kamar / Chat" },
];

export const WEBTOON_BACKGROUNDS_2: { kind: WebtoonBackgroundKind; label: string }[] = [
  { kind: "library", label: "Perpustakaan" },
  { kind: "minimarket", label: "Minimarket" },
  { kind: "busStop", label: "Halte Bus" },
  { kind: "beach", label: "Pantai" },
  { kind: "mountainCamp", label: "Gunung / Camp" },
  { kind: "mall", label: "Mall" },
  { kind: "trainStation", label: "Stasiun Kereta" },
  { kind: "schoolFestival", label: "Festival Sekolah" },
];

const INK = "#231F20";
const sw = 7;

const Classroom: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1400} fill="#F3E9D2" />
    <rect x={0} y={1400} width={1080} height={520} fill="#C99B6A" />
    {[1480, 1600, 1740].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#A87C50" strokeWidth={5} />
    ))}
    {/* windows */}
    {[40, 800].map((x) => (
      <g key={x}>
        <rect x={x} y={180} width={240} height={520} rx={14} fill="#BFE3F2" />
        <line x1={x + 120} y1={180} x2={x + 120} y2={700} />
        <line x1={x} y1={440} x2={x + 240} y2={440} />
        <path d={`M ${x} 180 L ${x + 70} 180 L ${x + 40} 700 L ${x} 700 Z`} fill="#F2A7B8" />
        <path d={`M ${x + 240} 180 L ${x + 170} 180 L ${x + 200} 700 L ${x + 240} 700 Z`} fill="#F2A7B8" />
      </g>
    ))}
    {/* blackboard */}
    <rect x={320} y={230} width={440} height={400} rx={16} fill="#2F5D50" />
    <rect x={320} y={230} width={440} height={400} rx={16} fill="none" stroke="#8A5A44" strokeWidth={16} />
    <path d="M 380 340 Q 470 310 560 340 T 720 335" fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.85} />
    <path d="M 390 440 Q 500 415 640 440" fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.6} />
    <path d="M 420 535 Q 540 510 680 535" fill="none" stroke="#FFE27A" strokeWidth={7} opacity={0.8} />
    {/* clock + poster */}
    <circle cx={540} cy={120} r={58} fill="#FFFFFF" />
    <line x1={540} y1={120} x2={540} y2={82} strokeWidth={8} />
    <line x1={540} y1={120} x2={572} y2={132} strokeWidth={8} />
    <rect x={70} y={790} width={180} height={240} rx={10} fill="#FFF7E6" />
    <circle cx={160} cy={875} r={42} fill="#E9B949" />
    <path d="M 100 975 L 220 975" stroke="#C93A3A" strokeWidth={10} />
    <rect x={830} y={790} width={180} height={240} rx={10} fill="#EAF4FF" />
    <path d="M 870 970 L 920 860 L 970 970 Z" fill="#7FB069" />
    {/* desks on sides */}
    {[30, 770].map((x) => (
      <g key={x}>
        <rect x={x} y={1330} width={280} height={42} rx={12} fill="#E8C08A" />
        <rect x={x + 24} y={1372} width={26} height={210} fill="#8A5A44" />
        <rect x={x + 230} y={1372} width={26} height={210} fill="#8A5A44" />
        <rect x={x + 60} y={1288} width={90} height={42} rx={8} fill="#C93A3A" />
        <rect x={x + 165} y={1298} width={70} height={32} rx={8} fill="#3565C7" />
      </g>
    ))}
  </g>
);

const Rooftop: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1250} fill="#AEE1F5" />
    <circle cx={890} cy={190} r={80} fill="#FFE27A" />
    {[
      [170, 210],
      [600, 290],
      [760, 360],
    ].map(([x, y]) => (
      <path key={x} d={`M ${x - 105} ${y + 18} Q ${x - 115} ${y - 30} ${x - 55} ${y - 34} Q ${x - 40} ${y - 82} ${x + 8} ${y - 72} Q ${x + 48} ${y - 96} ${x + 72} ${y - 46} Q ${x + 118} ${y - 34} ${x + 105} ${y + 18} Q ${x} ${y + 40} ${x - 105} ${y + 18} Z`} fill="#FFFFFF" />
    ))}
    {/* distant school buildings */}
    <rect x={-20} y={760} width={300} height={490} fill="#E8B4A0" />
    <rect x={800} y={700} width={300} height={550} fill="#D9A08C" />
    {[830, 930].map((y) =>
      [30, 140, 850, 960].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width={64} height={80} fill="#FFF3D6" />),
    )}
    {/* rooftop floor */}
    <rect x={0} y={1250} width={1080} height={670} fill="#B9BEC9" />
    {[1400, 1580, 1780].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#8E95A5" strokeWidth={5} />
    ))}
    {/* fence */}
    <rect x={0} y={1050} width={1080} height={22} fill="#5A6472" />
    <rect x={0} y={1230} width={1080} height={22} fill="#5A6472" />
    {Array.from({ length: 15 }, (_, i) => (
      <line key={i} x1={36 + i * 72} y1={1050} x2={36 + i * 72} y2={1252} stroke="#5A6472" strokeWidth={9} />
    ))}
    {/* door hut + water tank */}
    <rect x={36} y={900} width={230} height={360} fill="#F3E9D2" />
    <path d="M 16 905 L 151 800 L 286 905 Z" fill="#C93A3A" />
    <rect x={105} y={1010} width={92} height={250} rx={10} fill="#7A4A2E" />
    <circle cx={178} cy={1140} r={9} fill="#FFE27A" />
    <rect x={850} y={880} width={190} height={230} rx={26} fill="#7FB3D5" />
    <rect x={880} y={1110} width={24} height={150} fill="#5A6472" />
    <rect x={986} y={1110} width={24} height={150} fill="#5A6472" />
    {/* potted plant */}
    <path d="M 120 1620 L 250 1620 L 228 1760 L 142 1760 Z" fill="#C96F4A" />
    <path d="M 185 1620 Q 120 1480 70 1500 Q 130 1400 185 1520 Q 240 1400 300 1500 Q 250 1480 185 1620" fill="#5E9C59" />
  </g>
);

const Cafe: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1380} fill="#F7E3C3" />
    <rect x={0} y={1380} width={1080} height={540} fill="#A9714B" />
    {[1500, 1650, 1820].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#86582F" strokeWidth={5} />
    ))}
    {/* awning stripes */}
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M ${i * 135} 0 L ${i * 135 + 135} 0 L ${i * 135 + 115} 150 Q ${i * 135 + 67} 185 ${i * 135 + 20} 150 Z`} fill={i % 2 ? "#FFF7E6" : "#C96F4A"} />
    ))}
    {/* menu board */}
    <rect x={350} y={270} width={380} height={330} rx={18} fill="#33302E" />
    <text x={540} y={345} textAnchor="middle" fontFamily="sans-serif" fontSize={54} fontWeight={800} fill="#FFE27A" stroke="none">MENU</text>
    {[410, 470, 530].map((y) => (
      <g key={y}>
        <line x1={410} y1={y} x2={600} y2={y} stroke="#FFFFFF" strokeWidth={8} opacity={0.8} />
        <line x1={640} y1={y} x2={685} y2={y} stroke="#F2A7B8" strokeWidth={8} />
      </g>
    ))}
    {/* pendant lamps */}
    {[170, 910].map((x) => (
      <g key={x}>
        <line x1={x} y1={150} x2={x} y2={330} strokeWidth={6} />
        <path d={`M ${x - 75} 430 L ${x} 330 L ${x + 75} 430 Z`} fill="#E9B949" />
        <circle cx={x} cy={452} r={26} fill="#FFF3B0" />
      </g>
    ))}
    {/* counter left, window right */}
    <rect x={0} y={980} width={290} height={420} fill="#8A5A44" />
    <rect x={0} y={940} width={320} height={48} rx={12} fill="#5E3B28" />
    <rect x={45} y={820} width={200} height={120} rx={14} fill="#DFF3FA" />
    <circle cx={105} cy={885} r={30} fill="#F2A7B8" />
    <circle cx={180} cy={885} r={30} fill="#FFE27A" />
    <rect x={810} y={700} width={240} height={420} rx={16} fill="#BFE3F2" />
    <line x1={930} y1={700} x2={930} y2={1120} />
    {/* tables sides */}
    {[90, 830].map((x) => (
      <g key={x}>
        <ellipse cx={x + 80} cy={1480} rx={130} ry={34} fill="#FFF7E6" />
        <rect x={x + 68} y={1480} width={24} height={220} fill="#5E3B28" />
        <path d={`M ${x + 30} 1448 L ${x + 82} 1448 L ${x + 74} 1398 L ${x + 38} 1398 Z`} fill="#FFFFFF" />
        <path d={`M ${x + 82} 1412 Q ${x + 112} 1422 ${x + 80} 1440`} fill="none" strokeWidth={6} />
      </g>
    ))}
  </g>
);

const Warteg: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1380} fill="#DFF0D8" />
    <rect x={0} y={1380} width={1080} height={540} fill="#C9B8A3" />
    {[1520, 1680, 1840].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#A8947A" strokeWidth={5} />
    ))}
    {/* banner */}
    <rect x={190} y={110} width={700} height={170} rx={24} fill="#2E8B57" />
    <text x={540} y={232} textAnchor="middle" fontFamily="sans-serif" fontSize={96} fontWeight={900} fill="#FFFFFF" stroke="none">WARTEG</text>
    {/* hanging lamp */}
    <line x1={540} y1={280} x2={540} y2={400} strokeWidth={6} />
    <path d="M 455 500 L 540 400 L 625 500 Z" fill="#E9B949" />
    <circle cx={540} cy={522} r={28} fill="#FFF3B0" />
    {/* glass food display left */}
    <rect x={24} y={700} width={300} height={560} rx={16} fill="#EAF7FA" />
    <rect x={24} y={700} width={300} height={560} rx={16} fill="none" stroke="#8A5A44" strokeWidth={14} />
    {[860, 1030].map((y) => (
      <line key={y} x1={24} y1={y} x2={324} y2={y} stroke="#8A5A44" strokeWidth={10} />
    ))}
    {[770, 940, 1110].map((y) =>
      [95, 175, 255].map((x) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y + 42} rx={34} ry={12} fill="#FFFFFF" />
          <path d={`M ${x - 28} ${y + 40} Q ${x} ${y - 18} ${x + 28} ${y + 40} Z`} fill={x === 175 ? "#E08A3C" : "#7FB069"} />
        </g>
      )),
    )}
    {/* menu right */}
    <rect x={790} y={640} width={250} height={360} rx={16} fill="#FFF7E6" />
    <text x={915} y={725} textAnchor="middle" fontFamily="sans-serif" fontSize={44} fontWeight={800} fill="#2E8B57" stroke="none">MENU</text>
    {[790, 860, 930].map((y) => (
      <line key={y} x1={835} y1={y} x2={995} y2={y} stroke="#8A5A44" strokeWidth={8} opacity={0.7} />
    ))}
    {/* long bench + stools */}
    <rect x={700} y={1330} width={360} height={44} rx={14} fill="#E8C08A" />
    <rect x={730} y={1374} width={26} height={200} fill="#8A5A44" />
    <rect x={1000} y={1374} width={26} height={200} fill="#8A5A44" />
    {[120, 880].map((x) => (
      <g key={x}>
        <rect x={x} y={1560} width={120} height={36} rx={14} fill="#C93A3A" />
        <rect x={x + 14} y={1596} width={20} height={150} fill="#5E3B28" />
        <rect x={x + 86} y={1596} width={20} height={150} fill="#5E3B28" />
      </g>
    ))}
    {/* rice cooker */}
    <path d="M 60 1330 Q 60 1210 170 1210 Q 280 1210 280 1330 Z" fill="#F2F2F2" />
    <rect x={130} y={1180} width={80} height={36} rx={16} fill="#C93A3A" />
  </g>
);

const RainyStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1250} fill="#8FA8BC" />
    <rect x={-30} y={420} width={330} height={830} fill="#7A8CA3" />
    <rect x={790} y={360} width={320} height={890} fill="#6E8098" />
    {[520, 700, 880].map((y) =>
      [40, 170, 850, 960].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width={78} height={96} fill="#FFE9A8" opacity={0.9} />),
    )}
    {/* shop awnings */}
    <path d="M 0 1010 L 330 1010 L 290 1130 L 0 1130 Z" fill="#C93A3A" />
    <path d="M 760 980 L 1080 980 L 1080 1100 L 800 1100 Z" fill="#3565C7" />
    {/* wet road */}
    <rect x={0} y={1250} width={1080} height={670} fill="#55677A" />
    <ellipse cx={220} cy={1600} rx={190} ry={42} fill="#A9C6D8" opacity={0.75} stroke="none" />
    <ellipse cx={850} cy={1750} rx={220} ry={46} fill="#A9C6D8" opacity={0.7} stroke="none" />
    <ellipse cx={540} cy={1850} rx={260} ry={40} fill="#93B4C9" opacity={0.55} stroke="none" />
    {[1450, 1620].map((y) => (
      <line key={y} x1={430} y1={y} x2={650} y2={y} stroke="#FFE27A" strokeWidth={14} strokeDasharray="60 46" opacity={0.8} />
    ))}
    {/* streetlamp */}
    <rect x={118} y={760} width={20} height={560} fill="#333A45" />
    <path d="M 128 760 Q 210 720 250 770" fill="none" stroke="#333A45" strokeWidth={16} />
    <circle cx={258} cy={790} r={34} fill="#FFF3B0" />
    {/* rain streaks (animated by frame) */}
    {Array.from({ length: 70 }, (_, i) => {
      const x = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1040 + 20;
      const y = ((Math.abs(Math.sin(i * 311.7) * 12543.8) % 1750) + frame * 26) % 1750 - 60;
      return <line key={i} x1={x} y1={y} x2={x - 26} y2={y + 92} stroke="#DFF3FA" strokeWidth={7} opacity={0.85} strokeLinecap="round" />;
    })}
  </g>
);

const NightCity: React.FC<{ frame: number }> = ({ frame }) => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1300} fill="#1E2748" />
    <circle cx={880} cy={210} r={78} fill="#FFF3B0" />
    <circle cx={848} cy={188} r={66} fill="#1E2748" stroke="none" />
    {Array.from({ length: 36 }, (_, i) => {
      const x = (i * 197) % 1040 + 20;
      const y = (i * 149) % 620 + 40;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.06 + i));
      return <circle key={i} cx={x} cy={y} r={5} fill="#FFFFFF" opacity={tw} stroke="none" />;
    })}
    {/* buildings */}
    <rect x={-30} y={560} width={310} height={740} fill="#2C3557" />
    <rect x={300} y={760} width={210} height={540} fill="#252D4C" />
    <rect x={800} y={500} width={310} height={800} fill="#2C3557" />
    {[640, 790, 940, 1090].map((y) =>
      [36, 150, 350, 850, 965].map((x, j) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={62} height={78} fill={(x + y + j) % 3 === 0 ? "#3D4770" : "#FFE9A8"} opacity={0.95} />
      )),
    )}
    {/* neon sign */}
    <rect x={820} y={700} width={230} height={110} rx={20} fill="#2A1E3F" stroke="#F26D9D" strokeWidth={8} />
    <text x={935} y={775} textAnchor="middle" fontFamily="sans-serif" fontSize={52} fontWeight={900} fill="#F9A8C9" stroke="none">CAFE</text>
    {/* road */}
    <rect x={0} y={1300} width={1080} height={620} fill="#232A42" />
    <rect x={0} y={1300} width={1080} height={70} fill="#39415F" />
    {[1500, 1680].map((y) => (
      <line key={y} x1={400} y1={y} x2={680} y2={y} stroke="#FFE27A" strokeWidth={14} strokeDasharray="64 48" opacity={0.85} />
    ))}
    {/* streetlamps */}
    {[150, 930].map((x) => (
      <g key={x}>
        <rect x={x - 10} y={900} width={20} height={480} fill="#141A2E" />
        <circle cx={x} cy={872} r={40} fill="#FFF3B0" />
        <circle cx={x} cy={872} r={86} fill="#FFE27A" opacity={0.18} stroke="none" />
      </g>
    ))}
  </g>
);

const ParkSunset: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <defs>
      <linearGradient id="parkSunsetSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7E6BB8" />
        <stop offset="45%" stopColor="#F28C6B" />
        <stop offset="100%" stopColor="#FFD98A" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1280} fill="url(#parkSunsetSky)" />
    <circle cx={540} cy={575} r={115} fill="#FFDF8E" />
    {[
      [210, 300],
      [820, 220],
      [620, 470],
    ].map(([x, y]) => (
      <path key={x} d={`M ${x - 125} ${y + 20} Q ${x - 135} ${y - 34} ${x - 66} ${y - 38} Q ${x - 48} ${y - 92} ${x + 10} ${y - 80} Q ${x + 58} ${y - 106} ${x + 86} ${y - 52} Q ${x + 140} ${y - 38} ${x + 125} ${y + 20} Q ${x} ${y + 44} ${x - 125} ${y + 20} Z`} fill="#FFD9C2" opacity={0.9} />
    ))}
    {/* birds */}
    {[
      [300, 560],
      [430, 620],
      [700, 540],
    ].map(([x, y]) => (
      <path key={x} d={`M ${x - 36} ${y} Q ${x - 12} ${y - 24} ${x} ${y} Q ${x + 12} ${y - 24} ${x + 36} ${y}`} fill="none" strokeWidth={7} strokeLinecap="round" />
    ))}
    {/* grass + path */}
    <rect x={0} y={1280} width={1080} height={640} fill="#6FA85C" />
    <path d="M 430 1920 L 500 1280 L 580 1280 L 650 1920 Z" fill="#E8D3AC" />
    {/* trees */}
    {[150, 930].map((x) => (
      <g key={x}>
        <path d={`M ${x - 26} 1400 L ${x - 14} 980 L ${x + 14} 980 L ${x + 26} 1400 Z`} fill="#6E4A2F" />
        <circle cx={x} cy={880} r={170} fill="#4E7D46" />
        <circle cx={x - 110} cy={960} r={110} fill="#5E9C59" />
        <circle cx={x + 110} cy={960} r={110} fill="#5E9C59" />
        <circle cx={x - 60} cy={830} r={16} fill="#F2A7B8" stroke="none" />
        <circle cx={x + 70} cy={920} r={16} fill="#F2A7B8" stroke="none" />
      </g>
    ))}
    {/* bench left, lamp right */}
    <g>
      <rect x={40} y={1470} width={300} height={36} rx={12} fill="#8A5A44" />
      <rect x={40} y={1540} width={300} height={36} rx={12} fill="#8A5A44" />
      <rect x={60} y={1400} width={26} height={280} fill="#5E3B28" />
      <rect x={294} y={1400} width={26} height={280} fill="#5E3B28" />
    </g>
    <rect x={920} y={1180} width={20} height={420} fill="#333A45" />
    <circle cx={930} cy={1148} r={42} fill="#FFF3B0" />
    {/* flowers */}
    {[90, 260, 800, 990].map((x, i) => (
      <g key={x}>
        <line x1={x} y1={1820} x2={x} y2={1750} stroke="#4E7D46" strokeWidth={7} />
        <circle cx={x} cy={1736} r={22} fill={i % 2 ? "#F2A7B8" : "#FFE27A"} />
      </g>
    ))}
  </g>
);

const BedroomChat: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect x={0} y={0} width={1080} height={1400} fill="#334155" />
    <rect x={0} y={1400} width={1080} height={520} fill="#4A3A2E" />
    <ellipse cx={540} cy={1740} rx={400} ry={110} fill="#64748B" opacity={0.65} />
    {/* window night */}
    <rect x={70} y={200} width={280} height={440} rx={16} fill="#232C52" />
    <line x1={210} y1={200} x2={210} y2={640} stroke="#94A3B8" strokeWidth={10} />
    <line x1={70} y1={420} x2={350} y2={420} stroke="#94A3B8" strokeWidth={10} />
    <circle cx={280} cy={300} r={36} fill="#FFF3B0" />
    {[
      [130, 280],
      [160, 520],
      [290, 540],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={6} fill="#FFFFFF" stroke="none" />
    ))}
    <path d="M 70 200 L 140 200 L 115 640 L 70 640 Z" fill="#475569" />
    <path d="M 350 200 L 280 200 L 305 640 L 350 640 Z" fill="#475569" />
    {/* poster with lightning */}
    <rect x={760} y={220} width={240} height={320} rx={14} fill="#1E293B" />
    <path d="M 905 270 L 835 410 L 885 410 L 855 500 L 940 365 L 888 365 Z" fill="#F2C230" />
    {/* chat bubbles on wall */}
    <g>
      <rect x={430} y={300} width={270} height={96} rx={42} fill="#E2E8F0" />
      <path d="M 490 392 L 470 440 L 545 396 Z" fill="#E2E8F0" />
      {[490, 545, 600].map((x) => (
        <circle key={x} cx={x} cy={348} r={13} fill="#B9BEC9" stroke="none" />
      ))}
      <rect x={400} y={500} width={300} height={96} rx={42} fill="#CDEAC0" />
      <path d="M 630 592 L 655 640 L 575 596 Z" fill="#CDEAC0" />
      <line x1={455} y1={548} x2={645} y2={548} stroke="#5E9C59" strokeWidth={10} strokeLinecap="round" />
    </g>
    {/* bed left */}
    <rect x={0} y={1180} width={340} height={260} rx={24} fill="#3B5B7E" />
    <rect x={0} y={1080} width={70} height={380} rx={20} fill="#6E4A2F" />
    <rect x={60} y={1120} width={170} height={90} rx={36} fill="#FFFFFF" />
    <path d="M 0 1300 Q 170 1240 340 1300 L 340 1440 L 0 1440 Z" fill="#2F4A66" />
    {/* desk + lamp + phone right */}
    <rect x={740} y={1260} width={340} height={44} rx={14} fill="#7A5A3E" />
    <rect x={770} y={1304} width={28} height={240} fill="#8A5A44" />
    <rect x={1010} y={1304} width={28} height={240} fill="#8A5A44" />
    <path d="M 800 1260 L 855 1110 L 910 1260" fill="none" strokeWidth={12} />
    <path d="M 790 1120 L 855 1020 L 920 1120 Z" fill="#E9B949" />
    <circle cx={855} cy={1145} r={24} fill="#FFF3B0" />
    <rect x={945} y={1150} width={76} height={118} rx={16} fill="#2E2E33" transform="rotate(8 983 1209)" />
    <rect x={957} y={1168} width={52} height={74} rx={8} fill="#CDEAC0" transform="rotate(8 983 1209)" stroke="none" />
    {/* string lights */}
    <path d="M 0 90 Q 270 190 540 90 Q 810 190 1080 90" fill="none" strokeWidth={5} />
    {[135, 270, 405, 540, 675, 810, 945].map((x, i) => (
      <circle key={x} cx={x} cy={i % 2 ? 128 : 142} r={17} fill={["#FFE27A", "#64748B", "#A9D8F0"][i % 3]} />
    ))}
  </g>
);


const Shelf: React.FC<{x:number;y:number;w:number}> = ({x,y,w}) => (
  <g>
    <rect x={x} y={y} width={w} height={760} fill="#8A5A44"/>
    {[0,1,2,3].map(r=>(
      <g key={r}>
        <rect x={x+14} y={y+24+r*185} width={w-28} height={150} fill="#F3E9D2"/>
        {Array.from({length:6},(_,i)=>(<rect key={i} x={x+28+i*((w-56)/6)} y={y+48+r*185} width={(w-80)/6} height={126} rx={6} fill={["#C93A3A","#3565C7","#E9B949","#5E9C59","#8E6BB8","#E87AA8"][(i+r)%6]}/>))}
      </g>
    ))}
  </g>
);

const Library: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1380} fill="#EFE3CC"/><rect y={1380} width={1080} height={540} fill="#A9714B"/>
    <rect x={330} y={130} width={420} height={120} rx={20} fill="#5E3B28"/>
    <text x={540} y={212} textAnchor="middle" fontFamily="sans-serif" fontSize={58} fontWeight={900} fill="#FFE27A" stroke="none">PERPUS</text>
    <Shelf x={24} y={330} w={286}/><Shelf x={770} y={330} w={286}/>
    <circle cx={540} cy={430} r={72} fill="#FFF7E6"/><line x1={540} y1={430} x2={540} y2={382} strokeWidth={8}/><line x1={540} y1={430} x2={578} y2={448} strokeWidth={8}/>
    {[150,930].map(x=>(<g key={x}><ellipse cx={x} cy={1510} rx={140} ry={36} fill="#E8C08A"/><rect x={x-14} y={1510} width={28} height={230} fill="#5E3B28"/><rect x={x-70} y={1440} width={95} height={58} rx={8} fill="#3565C7" transform={`rotate(-8 ${x} 1470)`}/></g>))}
    {[220,860].map(x=>(<g key={x}><line x1={x} y1={0} x2={x} y2={210}/><path d={`M ${x-70} 310 L ${x} 210 L ${x+70} 310 Z`} fill="#5E9C59"/><circle cx={x} cy={332} r={24} fill="#FFF3B0"/></g>))}
  </g>
);

const Minimarket: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1360} fill="#EAF4FF"/><rect y={1360} width={1080} height={560} fill="#D9DEE7"/>
    {[1500,1660,1820].map(y=><line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#AAB4C4" strokeWidth={5}/>)}
    <rect x={120} y={90} width={840} height={180} rx={28} fill="#2E9E6B"/>
    <rect x={120} y={230} width={840} height={40} fill="#E94F4F" stroke="none"/>
    <text x={540} y={215} textAnchor="middle" fontFamily="sans-serif" fontSize={92} fontWeight={900} fill="#FFFFFF" stroke="none">MINIMARKET</text>
    {[24,756].map(x=>(
      <g key={x}><rect x={x} y={430} width={300} height={780} rx={18} fill="#FFFFFF"/>
      {[0,1,2,3].map(r=>(<g key={r}><line x1={x+16} y1={600+r*165} x2={x+284} y2={600+r*165} stroke="#B9BEC9" strokeWidth={10}/>
      {[0,1,2,3].map(i=>(<rect key={i} x={x+34+i*64} y={505+r*165} width={46} height={86} rx={10} fill={["#F2C230","#E87AA8","#5EC8D8","#7FB069"][(i+r)%4]}/>))}</g>))}
      </g>
    ))}
    <rect x={370} y={430} width={340} height={300} rx={18} fill="#DFF3FA"/>
    <text x={540} y={560} textAnchor="middle" fontFamily="sans-serif" fontSize={64} fontWeight={900} fill="#E94F4F" stroke="none">PROMO!</text>
    <circle cx={540} cy={650} r={42} fill="#F2C230"/>
    {[170,910].map(x=>(<g key={x}><rect x={x-90} y={1420} width={180} height={110} rx={16} fill="#3565C7"/><circle cx={x-52} cy={1560} r={24} fill="#333A45"/><circle cx={x+52} cy={1560} r={24} fill="#333A45"/><path d={`M ${x-90} 1420 L ${x-120} 1320`} fill="none" strokeWidth={12}/></g>))}
  </g>
);

const BusStop: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1240} fill="#AEE1F5"/><circle cx={150} cy={180} r={72} fill="#FFE27A"/>
    <rect x={790} y={430} width={320} height={810} fill="#E8B4A0"/>
    {[540,720,900].map(y=>[850,960].map(x=><rect key={`${x}${y}`} x={x} y={y} width={66} height={84} fill="#FFF3D6"/>))}
    <rect y={1240} width={1080} height={680} fill="#9AA3B2"/>
    <rect y={1540} width={1080} height={380} fill="#55677A"/>
    <line x1={0} y1={1710} x2={1080} y2={1710} stroke="#FFE27A" strokeWidth={14} strokeDasharray="70 54"/>
    {/* shelter sides, center open */}
    <path d="M 30 620 Q 540 470 1050 620 L 1050 700 Q 540 560 30 700 Z" fill="#3565C7"/>
    <rect x={70} y={680} width={24} height={720} fill="#5A6472"/><rect x={986} y={680} width={24} height={720} fill="#5A6472"/>
    <rect x={36} y={820} width={240} height={430} rx={16} fill="#DFF3FA" opacity={0.85}/>
    <rect x={804} y={820} width={240} height={430} rx={16} fill="#FFF7E6"/>
    <text x={924} y={920} textAnchor="middle" fontFamily="sans-serif" fontSize={54} fontWeight={900} fill="#3565C7" stroke="none">HALTE</text>
    {[990,1070,1150].map(y=><line key={y} x1={850} y1={y} x2={998} y2={y} stroke="#8A5A44" strokeWidth={9}/>)}
    <rect x={60} y={1330} width={300} height={40} rx={14} fill="#E8C08A"/><rect x={720} y={1330} width={300} height={40} rx={14} fill="#E8C08A"/>
    {/* bus hint far left */}
    <rect x={-70} y={1080} width={250} height={300} rx={34} fill="#E9B949"/>
    <rect x={-40} y={1130} width={180} height={90} rx={14} fill="#BFE3F2"/>
    <text x={70} y={1330} textAnchor="middle" fontFamily="sans-serif" fontSize={52} fontWeight={900} fill="#FFFFFF" stroke="none">BUS</text><circle cx={20} cy={1400} r={42} fill="#333A45"/><circle cx={140} cy={1400} r={42} fill="#333A45"/>
  </g>
);

const Beach: React.FC<{frame:number}> = ({frame}) => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={900} fill="#AEE1F5"/><circle cx={900} cy={190} r={84} fill="#FFE27A"/>
    <path d="M 90 300 Q 180 220 280 300 Q 360 230 440 300" fill="none" stroke="#FFFFFF" strokeWidth={34} strokeLinecap="round"/>
    <rect y={820} width={1080} height={520} fill="#3FA7C4"/>
    {[920,1040,1160].map((y,r)=>(<path key={y} d={`M -40 ${y} Q 140 ${y-44} 320 ${y} T 680 ${y} T 1040 ${y} T 1400 ${y}`} fill="none" stroke="#DFF7FF" strokeWidth={13} strokeLinecap="round" transform={`translate(${(frame*2+r*40)%90-45},0)`}/>))}
    <path d="M 0 1280 Q 540 1180 1080 1280 L 1080 1920 L 0 1920 Z" fill="#F6DC9F"/>
    {/* palm trees */}
    {[140,940].map((x,i)=>(<g key={x}><path d={`M ${x} 1500 Q ${x+(i?-50:50)} 1150 ${x+(i?-90:90)} 920`} fill="none" stroke="#8A5A44" strokeWidth={42} strokeLinecap="round"/>
      {[0,1,2,3,4].map(j=>(<path key={j} d={`M ${x+(i?-90:90)} 920 Q ${x+(i?-90:90)+(j-2)*95} ${800-Math.abs(j-2)*10} ${x+(i?-90:90)+(j-2)*165} ${900+Math.abs(j-2)*46}`} fill="none" stroke="#4E9C59" strokeWidth={30} strokeLinecap="round"/>))}
      <circle cx={x+(i?-105:75)} cy={955} r={28} fill="#6E4A2F"/><circle cx={x+(i?-60:120)} cy={965} r={28} fill="#6E4A2F"/></g>))}
    {/* umbrella + towel sides */}
    <g><path d="M 60 1450 Q 220 1260 380 1450 Q 300 1400 220 1450 Q 140 1400 60 1450 Z" fill="#E94F4F"/><line x1={220} y1={1420} x2={250} y2={1680} strokeWidth={12}/></g>
    <rect x={760} y={1580} width={270} height={150} rx={18} fill="#5EC8D8" transform="rotate(-6 895 1655)"/>
    <circle cx={170} cy={1780} r={58} fill="#FFFFFF"/><path d="M 125 1745 Q 170 1780 215 1745 L 215 1820 Q 170 1790 125 1820 Z" fill="#E94F4F"/>
    <path d="M 880 1800 l 18 42 l 45 4 l -34 30 l 10 44 l -39 -24 l -39 24 l 10 -44 l -34 -30 l 45 -4 Z" fill="#F2A65A"/>
  </g>
);

const MountainCamp: React.FC<{frame:number}> = ({frame}) => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1250} fill="#BFE3F2"/><circle cx={880} cy={200} r={76} fill="#FFE27A"/>
    <path d="M -80 1250 L 300 430 L 560 1250 Z" fill="#7A93A8"/>
    <path d="M 190 660 L 300 430 L 410 660 L 340 610 L 300 665 L 255 610 Z" fill="#FFFFFF"/>
    <path d="M 520 1250 L 830 520 L 1160 1250 Z" fill="#68849C"/>
    <path d="M 735 720 L 830 520 L 925 720 L 865 675 L 830 725 L 790 675 Z" fill="#FFFFFF"/>
    <rect y={1250} width={1080} height={670} fill="#5E9C59"/>
    <path d="M 430 1920 L 510 1250 L 570 1250 L 650 1920 Z" fill="#D9C49A"/>
    {[110,250,830,970].map(x=>(<g key={x}><path d={`M ${x} 930 L ${x-95} 1220 L ${x+95} 1220 Z`} fill="#3E7D46"/><path d={`M ${x} 1060 L ${x-110} 1380 L ${x+110} 1380 Z`} fill="#4E9C59"/><rect x={x-18} y={1380} width={36} height={110} fill="#6E4A2F"/></g>))}
    {/* tent left */}
    <path d="M 30 1660 L 230 1400 L 430 1660 Z" fill="#E8833A"/>
    <path d="M 150 1660 L 230 1490 L 310 1660 Z" fill="#8A4A22"/>
    {/* campfire right, flame flickers */}
    <g><ellipse cx={870} cy={1700} rx={130} ry={34} fill="#8A5A44"/>
    <path d={`M 870 ${1520-Math.sin(frame*0.35)*16} Q 790 1620 825 1700 Q 870 1650 915 1700 Q 950 1620 870 ${1520-Math.sin(frame*0.35)*16} Z`} fill="#F2762E"/>
    <path d="M 870 1590 Q 825 1650 845 1700 Q 870 1665 895 1700 Q 915 1650 870 1590 Z" fill="#F2C230"/>
    {[790,870,950].map(x=><circle key={x} cx={x} cy={1735} r={28} fill="#9AA3B2"/>)}</g>
    <rect x={90} y={1720} width={210} height={44} rx={20} fill="#8A5A44"/>
  </g>
);

const Mall: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1360} fill="#F3E9F5"/><rect y={1360} width={1080} height={560} fill="#E7DFF0"/>
    {[1520,1680,1840].map(y=><line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#C4B5D9" strokeWidth={5}/>)}
    <rect x={300} y={90} width={480} height={140} rx={30} fill="#8E6BB8"/>
    <text x={540} y={188} textAnchor="middle" fontFamily="sans-serif" fontSize={88} fontWeight={900} fill="#FFFFFF" stroke="none">MALL</text>
    {/* upper balcony */}
    <rect x={0} y={560} width={1080} height={54} fill="#D9C7EE"/>
    {Array.from({length:14},(_,i)=><line key={i} x1={40+i*76} y1={430} x2={40+i*76} y2={560} stroke="#B79BD6" strokeWidth={10}/>)}
    <rect x={0} y={420} width={1080} height={26} fill="#B79BD6"/>
    {/* shopfronts sides */}
    {[24,716].map((x,i)=>(
      <g key={x}><rect x={x} y={700} width={340} height={620} rx={18} fill="#FFFFFF"/>
      <rect x={x} y={700} width={340} height={110} rx={18} fill={i?"#E87AA8":"#5EC8D8"}/>
      <text x={x+170} y={778} textAnchor="middle" fontFamily="sans-serif" fontSize={52} fontWeight={900} fill="#FFFFFF" stroke="none">{i?"FASHION":"CAFE"}</text>
      <rect x={x+36} y={850} width={268} height={360} rx={14} fill="#DFF3FA"/>
      <path d={`M ${x+80} 930 L ${x+140} 900 L ${x+200} 930 L ${x+235} 990 L ${x+190} 1015 L ${x+190} 1140 L ${x+90} 1140 L ${x+90} 1015 L ${x+45} 990 Z`} fill={i?"#E87AA8":"#F2C230"}/><circle cx={x+245} cy={1080} r={38} fill="#FFFFFF"/>
      </g>
    ))}
    {/* escalator hints + plant */}
    <path d="M 40 1600 L 300 1360 L 360 1360 L 120 1600 Z" fill="#B9BEC9"/>
    <path d="M 1040 1600 L 780 1360 L 720 1360 L 960 1600 Z" fill="#B9BEC9"/>
    {[170,910].map(x=>(<g key={x}><path d={`M ${x-62} 1660 L ${x+62} 1660 L ${x+42} 1800 L ${x-42} 1800 Z`} fill="#C96F4A"/><circle cx={x} cy={1560} r={86} fill="#5E9C59"/><circle cx={x-66} cy={1620} r={56} fill="#4E9C59"/><circle cx={x+66} cy={1620} r={56} fill="#4E9C59"/></g>))}
    {[270,540,810].map(x=>(<g key={x}><line x1={x} y1={230} x2={x} y2={330}/><circle cx={x} cy={362} r={32} fill="#FFF3B0"/></g>))}
  </g>
);

const TrainStation: React.FC = () => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1180} fill="#DDE8F2"/>
    <path d="M 0 300 Q 540 120 1080 300 L 1080 430 Q 540 270 0 430 Z" fill="#5A7A9C"/>
    <rect x={300} y={470} width={480} height={130} rx={22} fill="#23406B"/>
    <text x={540} y={560} textAnchor="middle" fontFamily="sans-serif" fontSize={72} fontWeight={900} fill="#FFFFFF" stroke="none">STASIUN</text>
    <circle cx={390} cy={730} r={60} fill="#FFFFFF"/><line x1={390} y1={730} x2={390} y2={690} strokeWidth={8}/><line x1={390} y1={730} x2={420} y2={744} strokeWidth={8}/>
    {/* train left */}
    <g><rect x={-40} y={820} width={380} height={380} rx={44} fill="#3565C7"/>
    <rect x={-40} y={960} width={380} height={54} fill="#F2C230" stroke="none"/>
    {[30,140,250].map(x=><rect key={x} x={x} y={865} width={82} height={82} rx={14} fill="#DFF3FA"/>)}
    <circle cx={60} cy={1245} r={44} fill="#333A45"/><circle cx={250} cy={1245} r={44} fill="#333A45"/></g>
    {/* sign + bench right */}
    <rect x={800} y={760} width={250} height={170} rx={18} fill="#2E9E6B"/>
    <text x={925} y={845} textAnchor="middle" fontFamily="sans-serif" fontSize={52} fontWeight={900} fill="#FFFFFF" stroke="none">JALUR 2</text>
    <rect x={905} y={930} width={40} height={300} fill="#5A6472"/>
    <rect x={730} y={1330} width={330} height={42} rx={14} fill="#E8C08A"/>
    <rect x={760} y={1372} width={26} height={180} fill="#5E3B28"/><rect x={1000} y={1372} width={26} height={180} fill="#5E3B28"/>
    {/* platform + tracks */}
    <rect y={1280} width={1080} height={330} fill="#B9BEC9"/>
    <rect y={1460} width={1080} height={44} fill="#F2C230"/>
    {Array.from({length:12},(_,i)=><rect key={i} x={20+i*92} y={1460} width={44} height={44} fill="#333A45" stroke="none"/>)}
    <rect y={1610} width={1080} height={310} fill="#6B5A4A"/>
    <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#D9DEE7" strokeWidth={16}/>
    <line x1={0} y1={1830} x2={1080} y2={1830} stroke="#D9DEE7" strokeWidth={16}/>
    {Array.from({length:10},(_,i)=><rect key={i} x={30+i*112} y={1660} width={54} height={220} fill="#4A3A2E"/>)}
    {/* suitcase */}
    <rect x={120} y={1400} width={150} height={190} rx={22} fill="#C93A3A"/>
    <path d="M 160 1400 Q 195 1330 230 1400" fill="none" strokeWidth={12}/>
  </g>
);

const SchoolFestival: React.FC<{frame:number}> = ({frame}) => (
  <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <rect width={1080} height={1260} fill="#BFE3F2"/><circle cx={140} cy={170} r={68} fill="#FFE27A"/>
    <rect x={290} y={360} width={500} height={900} fill="#F3E9D2"/>
    <path d="M 250 380 L 540 210 L 830 380 Z" fill="#C93A3A"/>
    {[700,860].map(y=>[370,490,610,710].map(x=><rect key={`${x}${y}`} x={x} y={y} width={72} height={92} fill="#BFE3F2"/>))}
    <rect x={330} y={520} width={420} height={110} rx={20} fill="#E94F4F"/>
    <text x={540} y={598} textAnchor="middle" fontFamily="sans-serif" fontSize={62} fontWeight={900} fill="#FFFFFF" stroke="none">FESTIVAL</text>
    <rect y={1260} width={1080} height={660} fill="#8FC97F"/>
    <path d="M 420 1920 L 500 1260 L 580 1260 L 660 1920 Z" fill="#F6DC9F"/>
    {/* bunting */}
    {[180,330].map((y,r)=>(
      <g key={y}><path d={`M 0 ${y} Q 540 ${y+150} 1080 ${y}`} fill="none" strokeWidth={6}/>
      {Array.from({length:11},(_,i)=>{const x=50+i*98;const yy=y+Math.sin((i/10)*Math.PI)*72;return <path key={i} d={`M ${x-34} ${yy} L ${x+34} ${yy} L ${x} ${yy+74} Z`} fill={["#E94F4F","#F2C230","#5EC8D8","#E87AA8","#7FB069"][(i+r)%5]}/>})}
      </g>
    ))}
    {/* booths sides */}
    {[24,716].map((x,i)=>(
      <g key={x}><rect x={x} y={1050} width={340} height={430} fill="#FFF7E6"/>
      {Array.from({length:5},(_,j)=><path key={j} d={`M ${x+j*68} 1050 L ${x+j*68+68} 1050 L ${x+j*68+54} 950 Q ${x+j*68+34} 920 ${x+j*68+14} 950 Z`} fill={j%2?"#FFFFFF":(i?"#3565C7":"#E94F4F")}/>)}
      <rect x={x+20} y={1260} width={300} height={44} rx={12} fill="#8A5A44"/>
      {[0,1,2].map(j=><circle key={j} cx={x+80+j*90} cy={1200} r={34} fill={["#F2C230","#E87AA8","#5EC8D8"][j]}/>)}
      </g>
    ))}
    {/* balloons bobbing */}
    {[150,930].map((x,i)=>{const bob=Math.sin(frame*0.08+i*2)*18;return (
      <g key={x} transform={`translate(0,${bob})`}>
        <path d={`M ${x} 900 Q ${x-24} 1010 ${x} 1100`} fill="none" strokeWidth={5}/>
        <ellipse cx={x-52} cy={820} rx={52} ry={66} fill="#E87AA8"/>
        <ellipse cx={x+52} cy={800} rx={52} ry={66} fill="#5EC8D8"/>
        <ellipse cx={x} cy={735} rx={56} ry={70} fill="#F2C230"/>
      </g>)})}
  </g>
);

export const WebtoonBackground: React.FC<{ kind: WebtoonBackgroundKind; frame?: number }> = ({
  kind,
  frame = 0,
}) => {
  switch (kind) {
    case "classroom":
      return <Classroom />;
    case "rooftop":
      return <Rooftop />;
    case "cafe":
      return <Cafe />;
    case "warteg":
      return <Warteg />;
    case "rainyStreet":
      return <RainyStreet frame={frame} />;
    case "nightCity":
      return <NightCity frame={frame} />;
    case "parkSunset":
      return <ParkSunset />;
    case "bedroomChat":
      return <BedroomChat />;
    case "library":
      return <Library />;
    case "minimarket":
      return <Minimarket />;
    case "busStop":
      return <BusStop />;
    case "beach":
      return <Beach frame={frame} />;
    case "mountainCamp":
      return <MountainCamp frame={frame} />;
    case "mall":
      return <Mall />;
    case "trainStation":
      return <TrainStation />;
    case "schoolFestival":
      return <SchoolFestival frame={frame} />;
  }
};
