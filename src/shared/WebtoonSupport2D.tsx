import React from "react";
const INK="#231F20",SKIN="#FDE7D3";
export type SupportPose="idle"|"talk"|"wave"|"phone"|"laugh"|"shy"|"think"|"shrug";
export type SupportMood="warm"|"shy"|"neutral"|"cool"|"confident";
type Props={x:number;y:number;scale?:number;pose?:SupportPose;mood?:SupportMood;mouthOpen?:number;hoodieColor?:string;hoodieDark?:string;innerColor?:string;cap?:boolean;frame:number};

/** Supporting rigs matching Raka petir + girl bintang clean webtoon style.
    Both are REAL rigs: mouthOpen drives talk mouth, frame drives blink,
    breathing/sway, wave and talk arm gestures. Exactly two hands per pose. */
const Base:React.FC<Props&{kind:"coolBoy"|"tomboyGirl"}>=({kind,x,y,scale=1,pose="idle",mood,mouthOpen=0,hoodieColor,hoodieDark,innerColor="#F3E9D2",cap=false,frame}:any)=>{
 const boy=kind==="coolBoy";
 const hc=hoodieColor??(boy?"#4A5D6B":"#C93A3A"), hd=hoodieDark??(boy?"#374854":"#9E2B2B");
 const md=mood??(boy?"cool":"confident");
 const breathe=Math.sin(frame*0.05+(boy?0:1.7))*1.4;
 const sway=Math.sin(frame*0.035+(boy?0.6:2.2))*0.9;
 const blink=(frame+(boy?30:85))%118>=114;
 const m=Math.max(0,Math.min(1,mouthOpen));
 const talkSwing=pose==="talk"?Math.sin(frame*0.22)*7:0;
 const waveRot=pose==="wave"?-128+Math.sin(frame*0.11)*9:0;
 const headTilt=(pose==="phone"?6:pose==="laugh"?-5:pose==="think"?4:pose==="shy"?-3:boy?-1:2)+Math.sin(frame*0.04+(boy?0:2))*1.1;
 const HAIR=boy?"#4A4038":"#2B2126", HL=boy?"#6B5D50":"#4E3A44";
 const arm=(sx:number,sy:number,ex:number,ey:number,hx:number,hy:number)=>(<g><path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} fill="none" stroke={hc} strokeWidth={23} strokeLinecap="round"/><circle cx={hx} cy={hy+7} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g>);
 return(<g transform={`translate(${x},${y+breathe}) rotate(${sway}) scale(${scale})`}>
  <ellipse cx={0} cy={222} rx={58} ry={11} fill="rgba(16,18,28,0.22)"/>
  {/* tomboy high ponytail behind body */}
  {!boy&&<path d="M 26 -196 C 78 -178, 84 -84, 62 6 Q 48 34 36 8 C 46 -70, 40 -140, 14 -178 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>}
  {/* legs */}
  {boy?<>
   <path d="M -34 44 L -30 196 L -8 196 L -5 44 Z" fill="#33363F" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <path d="M 34 44 L 30 196 L 8 196 L 5 44 Z" fill="#33363F" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
  </>:<>
   <path d="M -34 44 L -30 196 L -8 196 L -5 44 Z" fill="#2E3A4A" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <path d="M 34 44 L 30 196 L 8 196 L 5 44 Z" fill="#2E3A4A" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <path d="M -36 44 L 36 44 L 34 78 L -34 78 Z" fill="#232B38" stroke={INK} strokeWidth={3.2} strokeLinejoin="round"/>
  </>}
  <path d="M -32 194 L -4 194 L -2 214 Q -18 221 -38 213 Z" fill={boy?"#EDEDF0":"#FFFFFF"} stroke={INK} strokeWidth={3.2}/>
  <path d="M 4 194 L 32 194 L 38 213 Q 18 221 2 214 Z" fill={boy?"#EDEDF0":"#FFFFFF"} stroke={INK} strokeWidth={3.2}/>
  {!boy&&<><path d="M -36 207 L -4 207" stroke="#E87AA8" strokeWidth={4}/><path d="M 4 207 L 36 207" stroke="#E87AA8" strokeWidth={4}/></>}
  {/* hood behind / jacket collar */}
  <path d="M -36 -92 Q 0 -120 36 -92 L 32 -70 Q 0 -90 -32 -70 Z" fill={hd} stroke={INK} strokeWidth={3.2} strokeLinejoin="round"/>
  {/* torso: hoodie (boy, muted) / varsity-style jacket (tomboy, colorful) */}
  <path d="M -46 -96 Q 0 -108 46 -96 L 50 34 Q 0 46 -50 34 Z" fill={hc} stroke={INK} strokeWidth={3.5} strokeLinejoin="round"/>
  {boy?<>
   <path d="M -15 -98 L 15 -98 L 9 -68 Q 0 -62 -9 -68 Z" fill={innerColor} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <line x1={0} y1={-66} x2={0} y2={42} stroke={hd} strokeWidth={3.4}/>
   <path d="M -28 8 L 28 8 L 22 38 L -22 38 Z" fill={hd} opacity={0.5} stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/>
   <path d="M -11 -72 Q -14 -50 -11 -38" fill="none" stroke="#E8E4DA" strokeWidth={3.4} strokeLinecap="round"/>
   <path d="M 11 -72 Q 14 -50 11 -38" fill="none" stroke="#E8E4DA" strokeWidth={3.4} strokeLinecap="round"/>
  </>:<>
   <path d="M -16 -100 L 16 -100 L 13 40 L -13 40 Z" fill={innerColor} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <path d="M -46 -96 L -16 -100 L -13 40 L -50 34 Z" fill={hc}/>
   <path d="M 46 -96 L 16 -100 L 13 40 L 50 34 Z" fill={hc}/>
   <path d="M -50 28 L 50 28 L 50 36 Q 0 48 -50 36 Z" fill={hd}/>
   <path d="M -50 28 L 50 28" stroke={INK} strokeWidth={2.6}/>
   <circle cx={-30} cy={-52} r={11} fill="#FFFFFF" stroke={INK} strokeWidth={2.6}/>
   <polygon points="-30,-59 -27.8,-54 -22.5,-54 -26.5,-50.8 -25,-45.8 -30,-48.8 -35,-45.8 -33.5,-50.8 -37.5,-54 -32.2,-54" fill="#F2C230" stroke={INK} strokeWidth={1.6} strokeLinejoin="round"/>
  </>}
  {/* arms - exactly two hands, talk/wave gesture from frame */}
  {pose==="wave"?<>{arm(-42,-86,-58,-20,-48,42)}<g transform={`translate(42,-86) rotate(${waveRot})`}><path d="M 0 0 Q 14 58 6 126" fill="none" stroke={hc} strokeWidth={23} strokeLinecap="round"/><circle cx={6} cy={134} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g></>
  :pose==="talk"?<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,74,-34+talkSwing,40,-8+talkSwing)}</>
  :pose==="phone"?<>{arm(-42,-86,-60,-38,-22,-26)}{arm(42,-86,60,-38,22,-26)}<rect x={-17} y={-64} width={34} height={56} rx={6} fill="#232228" stroke={INK} strokeWidth={3}/><rect x={-12} y={-58} width={24} height={40} rx={3} fill="#BFE3F2"/></>
  :pose==="laugh"?<>{arm(-42,-86,-60,-20,-26,24)}{arm(42,-86,66,-40,50,-84)}</>
  :pose==="shy"?<>{arm(-42,-86,-60,-24,-16,-38)}{arm(42,-86,60,-24,16,-38)}</>
  :pose==="think"?<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,60,-40,16,-104)}</>
  :pose==="shrug"?<>{arm(-42,-86,-64,-14,-72,-46)}{arm(42,-86,64,-14,72,-46)}</>
  :boy?<>{arm(-42,-86,-56,-18,-30,30)}{arm(42,-86,56,-18,30,30)}</>
  :<>{arm(-42,-86,-62,-24,-52,26)}{arm(42,-86,62,-24,52,26)}</>}
  {/* head */}
  <g transform={`translate(0,${-96+(pose==="phone"?8:pose==="laugh"?-4:0)}) rotate(${headTilt}) scale(1.08)`}>
   <rect x={-10} y={-24} width={20} height={28} rx={6} fill={SKIN} stroke={INK} strokeWidth={3}/>
   <path d="M -36 -72 C -36 -108, 36 -108, 36 -72 L 33 -46 C 28 -24, 12 -12, 0 -11 C -12 -12, -28 -24, -33 -46 Z" fill={SKIN} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <ellipse cx={-21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={boy?0.3:0.5}/><ellipse cx={21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={boy?0.3:0.5}/>
   {boy?<>
    <path d="M -26 -68 Q -17 -71 -9 -68" fill="none" stroke="#4A3A34" strokeWidth={2.6} strokeLinecap="round"/>
    <path d="M 9 -68 Q 17 -71 26 -68" fill="none" stroke="#4A3A34" strokeWidth={2.6} strokeLinecap="round"/>
   </>:<>
    <path d="M -26 -72 L -9 -66" stroke="#4A3A34" strokeWidth={3} strokeLinecap="round"/>
    <path d="M 26 -72 L 9 -66" stroke="#4A3A34" strokeWidth={3} strokeLinecap="round"/>
   </>}
   {blink?<g><path d="M -26 -54 Q -17 -49 -9 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/><path d="M 9 -54 Q 17 -49 26 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/></g>
   :<g>{[-17,17].map(cx=>(<g key={cx}><ellipse cx={cx} cy={-53} rx={9.5} ry={boy?7.5:10} fill="#FFF"/><circle cx={cx} cy={-53} r={6.8} fill={boy?"#3E4A56":"#5B3A2E"}/><circle cx={cx} cy={-54} r={3.4} fill="#1C1410"/><circle cx={cx-2.5} cy={-57} r={2.4} fill="#FFF"/><path d={`M ${cx-10} ${boy?-57:-58} Q ${cx} ${boy?-63:-67} ${cx+10} ${boy?-57:-58}`} fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round"/></g>))}</g>}
   <circle cx={0} cy={-39} r={1.3} fill="#EABFA1"/>
   {/* mouth: talk open/close via mouthOpen */}
   {pose==="laugh"?<path d="M -9 -28 Q 0 -14 9 -28 Q 0 -23 -9 -28 Z" fill="#B85C66" stroke={INK} strokeWidth={2.2} strokeLinejoin="round"/>
   :m>0.08?<ellipse cx={0} cy={-26} rx={4.5+m*3} ry={2.2+m*4.4} fill="#B85C66" stroke={INK} strokeWidth={2}/>
   :md==="cool"?<path d="M -6 -26 L 6 -26" stroke={INK} strokeWidth={2.7} strokeLinecap="round"/>
   :md==="confident"?<path d="M -8 -29 Q 2 -20 10 -28" fill="none" stroke={INK} strokeWidth={2.9} strokeLinecap="round"/>
   :md==="shy"?<path d="M -5 -25 Q 0 -28 5 -25" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round"/>
   :<path d="M -8 -28 Q 0 -20 8 -28" fill="none" stroke={INK} strokeWidth={2.7} strokeLinecap="round"/>}
   {/* hair */}
   {boy?<>
    {/* neat side-swept ash-brown hair, short sides - different from Raka messy fringe */}
    <path d="M -42 -62 C -46 -118, 44 -122, 42 -68 Q 26 -78 2 -80 Q -28 -82 -42 -62 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -42 -64 Q -43 -46 -39 -38 L -31 -40 Q -34 -52 -33 -66 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <path d="M 42 -68 Q 43 -48 39 -38 L 31 -40 Q 34 -54 33 -70 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <path d="M -30 -98 Q 4 -110 32 -96" fill="none" stroke={HL} strokeWidth={4} strokeLinecap="round" opacity={0.85}/>
    {/* round glasses */}
    <g fill="none" stroke="#2E2E33" strokeWidth={3}>
     <circle cx={-17} cy={-53} r={14}/><circle cx={17} cy={-53} r={14}/>
     <path d="M -3 -56 Q 0 -59 3 -56"/><path d="M -31 -56 L -38 -60"/><path d="M 31 -56 L 38 -60"/>
    </g>
   </>:<>
    {/* tomboy: pulled-back top, side fringe, high ponytail tie */}
    <path d="M -42 -60 C -44 -118, 44 -118, 42 -60 Q 24 -78 -2 -76 Q -28 -74 -42 -60 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -42 -62 Q -46 -28 -38 -8 L -29 -14 Q -34 -40 -33 -64 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <path d="M 42 -62 Q 45 -36 39 -16 L 31 -20 Q 34 -44 33 -66 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <path d="M -28 -100 Q 0 -112 28 -100" fill="none" stroke={HL} strokeWidth={4} strokeLinecap="round" opacity={0.85}/>
    <circle cx={30} cy={-102} r={8} fill="#E87AA8" stroke={INK} strokeWidth={2.6}/>
    {cap&&<g><path d="M -40 -88 C -34 -124, 34 -124, 40 -88 Q 0 -98 -40 -88 Z" fill="#3565C7" stroke={INK} strokeWidth={3.2} strokeLinejoin="round"/><path d="M -40 -88 Q -62 -84 -68 -74 Q -50 -72 -38 -78 Z" fill="#274E9B" stroke={INK} strokeWidth={3} strokeLinejoin="round"/></g>}
   </>}
  </g>
 </g>);
};
export const WebtoonCoolBoy:React.FC<Props>=(p)=><Base {...p} kind="coolBoy"/>;
export const WebtoonTomboyGirl:React.FC<Props>=(p)=><Base {...p} kind="tomboyGirl"/>;
