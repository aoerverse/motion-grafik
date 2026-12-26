import React from "react";
const INK="#231F20",SKIN="#FDE7D3";
export type FriendPose="idle"|"talk"|"wave"|"phone"|"laugh"|"shy"|"think"|"shrug";
type Kind="sportyBoy"|"nerdyBoy"|"bobGirl"|"wavyGirl"|"bagas";
type Props={x:number;y:number;scale?:number;pose?:FriendPose;mouthOpen?:number;hoodieColor?:string;hoodieDark?:string;innerColor?:string;frame:number};
/** 4 new supporting rigs: 2 friends of Raka (sporty cap boy, nerdy curly boy),
    2 friends of Nara bintang (bob+ribbon girl, long wavy+headband girl).
    Real rigs: mouthOpen talk, frame blink/breathe/sway/gestures. Exactly 2 hands. */
const Base:React.FC<Props&{kind:Kind}>=({kind,x,y,scale=1,pose="idle",mouthOpen=0,hoodieColor,hoodieDark,innerColor="#FFFFFF",frame}:any)=>{
 const girl=kind==="bobGirl"||kind==="wavyGirl";
 const def:{[k:string]:[string,string]}={sportyBoy:["#E4572E","#B93E1E"],nerdyBoy:["#7A9E7E","#5C7F61"],bobGirl:["#E87AA8","#C75C8A"],wavyGirl:["#8B6FC7","#6E54A8"],bagas:["#3E9B4F","#2E7A3D"]};
 const hc=hoodieColor??def[kind][0], hd=hoodieDark??def[kind][1];
 const seed={sportyBoy:0,nerdyBoy:40,bobGirl:80,wavyGirl:120,bagas:60}[kind];
 const breathe=Math.sin(frame*0.05+seed)*1.4, sway=Math.sin(frame*0.035+seed)*0.9;
 const blink=(frame+seed)%118>=114;
 const m=Math.max(0,Math.min(1,mouthOpen));
 const talkSwing=pose==="talk"?Math.sin(frame*0.22+seed)*7:0;
 const waveRot=pose==="wave"?-128+Math.sin(frame*0.11+seed)*9:0;
 const headTilt=(pose==="phone"?6:pose==="laugh"?-5:pose==="think"?4:pose==="shy"?-3:kind==="sportyBoy"?2:kind==="nerdyBoy"?-2:2)+Math.sin(frame*0.04+seed)*1.1;
 const HAIR={sportyBoy:"#241E1B",nerdyBoy:"#5A4030",bobGirl:"#33222B",wavyGirl:"#4A2E28",bagas:"#1F1B18"}[kind];
 const arm=(sx:number,sy:number,ex:number,ey:number,hx:number,hy:number)=>(<g><path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} fill="none" stroke={hc} strokeWidth={23} strokeLinecap="round"/><circle cx={hx} cy={hy+7} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g>);
 return(<g transform={`translate(${x},${y+breathe}) rotate(${sway}) scale(${scale})`}>
  <ellipse cx={0} cy={222} rx={58} ry={11} fill="rgba(16,18,28,0.22)"/>
  {/* long hair behind body */}
  {kind==="wavyGirl"&&<path d="M -48 -190 C -66 -90,-52 -10,-60 70 Q -40 88 -34 58 C -40 -20,-38 -110,-30 -170 Z M 48 -190 C 66 -90,52 -10,60 70 Q 40 88 34 58 C 40 -20,38 -110,30 -170 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>}
  {kind==="bobGirl"&&<path d="M -50 -180 C -58 -110,-54 -84,-48 -66 Q 0 -52 48 -66 C 54 -84,58 -110,50 -180 Q 0 -210 -50 -180 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>}
  {/* legs / skirt */}
  <path d="M -34 44 L -30 196 L -8 196 L -5 44 Z" fill={girl?"#F3D9C8":"#33363F"} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
  <path d="M 34 44 L 30 196 L 8 196 L 5 44 Z" fill={girl?"#F3D9C8":"#33363F"} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
  {kind==="sportyBoy"&&<><path d="M -32 60 L -29 190" stroke="#FFF" strokeWidth={5}/><path d="M 32 60 L 29 190" stroke="#FFF" strokeWidth={5}/></>}
  {girl&&<path d="M -44 30 L 44 30 L 56 92 Q 0 106 -56 92 Z" fill={hd} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>}
  <path d="M -32 194 L -4 194 L -2 214 Q -18 221 -38 213 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.2}/>
  <path d="M 4 194 L 32 194 L 38 213 Q 18 221 2 214 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.2}/>
  <path d="M -36 207 L -4 207" stroke={hc} strokeWidth={4}/><path d="M 4 207 L 36 207" stroke={hc} strokeWidth={4}/>
  {/* torso */}
  <path d="M -46 -96 Q 0 -108 46 -96 L 50 34 Q 0 46 -50 34 Z" fill={hc} stroke={INK} strokeWidth={3.5} strokeLinejoin="round"/>
  {kind==="sportyBoy"&&<><path d="M -46 -70 L 46 -70 L 47 -48 L -47 -48 Z" fill="#FFFFFF" opacity={0.9}/><circle cx={0} cy={-14} r={15} fill="#FFFFFF" stroke={INK} strokeWidth={2.8}/><text x={0} y={-7} textAnchor="middle" fontSize={19} fontWeight={800} fill={hd} fontFamily="sans-serif">7</text></>}
  {kind==="nerdyBoy"&&<><path d="M -16 -100 L 16 -100 L 12 -34 L -12 -34 Z" fill={innerColor} stroke={INK} strokeWidth={3} strokeLinejoin="round"/><path d="M -8 -96 L 0 -78 L 8 -96 L 5 -62 L -5 -62 Z" fill="#8B3A3A" stroke={INK} strokeWidth={2.4} strokeLinejoin="round"/><circle cx={-28} cy={-40} r={3.4} fill="#FFF"/><circle cx={-28} cy={-16} r={3.4} fill="#FFF"/><circle cx={-28} cy={8} r={3.4} fill="#FFF"/></>}
  {kind==="bagas"&&<><line x1={0} y1={-84} x2={0} y2={40} stroke={hd} strokeWidth={3.4}/><path d="M -28 6 L 28 6 L 22 36 L -22 36 Z" fill={hd} opacity={0.5} stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/><path d="M -12 -84 Q -15 -62 -12 -50 M 12 -84 Q 15 -62 12 -50" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round"/></>}
  {girl&&<><path d="M -18 -100 Q 0 -86 18 -100 L 14 -78 Q 0 -70 -14 -78 Z" fill={innerColor} stroke={INK} strokeWidth={3} strokeLinejoin="round"/><path d="M -28 6 L 28 6 L 22 36 L -22 36 Z" fill={hd} opacity={0.45} stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/></>}
  {/* arms exactly two */}
  {pose==="wave"?<>{arm(-42,-86,-58,-20,-48,42)}<g transform={`translate(42,-86) rotate(${waveRot})`}><path d="M 0 0 Q 14 58 6 126" fill="none" stroke={hc} strokeWidth={23} strokeLinecap="round"/><circle cx={6} cy={134} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g></>
  :pose==="talk"?<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,74,-34+talkSwing,40,-8+talkSwing)}</>
  :pose==="phone"?<>{arm(-42,-86,-60,-38,-22,-26)}{arm(42,-86,60,-38,22,-26)}<rect x={-17} y={-64} width={34} height={56} rx={6} fill="#232228" stroke={INK} strokeWidth={3}/><rect x={-12} y={-58} width={24} height={40} rx={3} fill="#BFE3F2"/></>
  :pose==="laugh"?<>{arm(-42,-86,-60,-20,-26,24)}{arm(42,-86,66,-40,50,-84)}</>
  :pose==="shy"?<>{arm(-42,-86,-62,-10,-34,26)}{arm(42,-86,62,-10,34,26)}</>
  :pose==="think"?<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,60,-40,16,-104)}</>
  :pose==="shrug"?<>{arm(-42,-86,-64,-14,-72,-46)}{arm(42,-86,64,-14,72,-46)}</>
  :<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,58,-20,48,42)}</>}
  {/* head */}
  <g transform={`translate(0,${-96+(pose==="phone"?8:pose==="laugh"?-4:0)}) rotate(${headTilt}) scale(1.08)`}>
   <rect x={-10} y={-24} width={20} height={28} rx={6} fill={SKIN} stroke={INK} strokeWidth={3}/>
   <path d="M -36 -72 C -36 -108, 36 -108, 36 -72 L 33 -46 C 28 -24, 12 -12, 0 -11 C -12 -12, -28 -24, -33 -46 Z" fill={SKIN} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <ellipse cx={-21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={girl?0.55:0.3}/><ellipse cx={21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={girl?0.55:0.3}/>
   {kind==="nerdyBoy"&&<g fill="#D9A07A"><circle cx={-24} cy={-44} r={1.8}/><circle cx={-18} cy={-42} r={1.8}/><circle cx={18} cy={-42} r={1.8}/><circle cx={24} cy={-44} r={1.8}/></g>}
   <path d="M -26 -70 Q -17 -74 -9 -70" fill="none" stroke="#4A3A34" strokeWidth={2.8} strokeLinecap="round"/>
   <path d="M 9 -70 Q 17 -74 26 -70" fill="none" stroke="#4A3A34" strokeWidth={2.8} strokeLinecap="round"/>
   {blink?<g><path d="M -26 -54 Q -17 -49 -9 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/><path d="M 9 -54 Q 17 -49 26 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/></g>
   :<g>{[-17,17].map(cx=>(<g key={cx}><ellipse cx={cx} cy={-53} rx={9.5} ry={girl?10.5:9} fill="#FFF"/><circle cx={cx} cy={-53} r={6.8} fill={kind==="sportyBoy"?"#3A2A20":kind==="nerdyBoy"||kind==="bagas"?"#4A5D3A":kind==="bobGirl"?"#7A3A4A":"#5B3A6E"}/><circle cx={cx} cy={-54} r={3.4} fill="#1C1410"/><circle cx={cx-2.5} cy={-57} r={2.4} fill="#FFF"/><path d={`M ${cx-10} -58 Q ${cx} -67 ${cx+10} -58`} fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round"/>{girl&&<path d={`M ${cx+(cx<0?-10:10)} -58 l ${cx<0?-5:5} -4`} stroke={INK} strokeWidth={2.6} strokeLinecap="round"/>}</g>))}</g>}
   <circle cx={0} cy={-39} r={1.3} fill="#EABFA1"/>
   {pose==="laugh"?<path d="M -10 -28 Q 0 -12 10 -28 Q 0 -22 -10 -28 Z" fill="#B85C66" stroke={INK} strokeWidth={2.2} strokeLinejoin="round"/>
   :m>0.08?<ellipse cx={0} cy={-26} rx={4.5+m*3} ry={2.2+m*4.4} fill="#B85C66" stroke={INK} strokeWidth={2}/>
   :kind==="sportyBoy"?<path d="M -9 -29 Q 0 -18 11 -28" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round"/>
   :<path d="M -8 -28 Q 0 -20 8 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round"/>}
   {/* hair / accessories */}
   {kind==="sportyBoy"&&<>
    {/* Fajar: textured crop fade + cap (AOER: cap like before), cap color follows jersey */}
    <path d="M -38 -78 Q -40 -52 -35 -42 L -29 -46 Q -31 -62 -30 -78 Z M 38 -78 Q 40 -52 35 -42 L 29 -46 Q 31 -62 30 -78 Z" fill="#3A332E" stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/>
    <path d="M -40 -74 C -42 -104,-30 -118,-18 -112 L -14 -126 L -4 -114 L 4 -128 L 12 -114 L 22 -124 L 26 -110 C 38 -108,42 -92,40 -74 Q 26 -88 10 -86 L 6 -78 L -2 -87 L -10 -78 L -16 -87 Q -30 -88 -40 -74 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -42 -88 C -40 -118,-20 -132,0 -132 C 20 -132,40 -118,42 -88 Q 0 -98 -42 -88 Z" fill={hc} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -42 -88 Q 0 -98 42 -88 L 56 -78 Q 0 -66 -56 -78 Z" fill={hd} stroke={INK} strokeWidth={3.2} strokeLinejoin="round"/>
    <circle cx={0} cy={-133} r={6} fill={hd} stroke={INK} strokeWidth={2.8}/>
    <path d="M 0 -132 Q -14 -116 -18 -94 M 0 -132 Q 14 -116 18 -94" fill="none" stroke={hd} strokeWidth={2.6}/>
   </>}
   {kind==="nerdyBoy"&&<>
    {/* Bimo new hair: Korean two-block, comma fringe swept right, short faded sides; glasses/cardigan kept */}
    <path d="M -40 -76 Q -42 -52 -36 -42 L -30 -46 Q -32 -62 -31 -76 Z M 40 -76 Q 42 -52 36 -42 L 30 -46 Q 32 -62 31 -76 Z" fill="#453227" stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/>
    <path d="M -44 -70 C -48 -112,-20 -124,8 -120 C 34 -116,46 -100,44 -72 Q 36 -88 18 -88 Q 28 -78 24 -70 Q 6 -84 -14 -82 Q -34 -80 -44 -70 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -30 -104 Q 0 -116 30 -102 M -34 -92 Q -6 -102 22 -92" fill="none" stroke="#7A5A40" strokeWidth={2.6} strokeLinecap="round"/>
    <g fill="none" stroke="#2E2E33" strokeWidth={3.2}><circle cx={-17} cy={-53} r={15}/><circle cx={17} cy={-53} r={15}/><path d="M -2 -56 Q 0 -59 2 -56"/><path d="M -32 -56 L -39 -60"/><path d="M 32 -56 L 39 -60"/></g>
   </>}
   {kind==="bobGirl"&&<>
    <path d="M -44 -58 C -48 -120, 48 -120, 44 -58 Q 30 -76 0 -78 Q -30 -76 -44 -58 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -44 -60 L -40 -28 L -30 -32 L -33 -64 Z M 44 -60 L 40 -28 L 30 -32 L 33 -64 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <g transform="translate(30,-104)"><path d="M 0 0 L -24 -13 Q -28 4 -20 13 Z M 0 0 L 24 -13 Q 28 4 20 13 Z" fill="#E4577A" stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/><circle cx={0} cy={0} r={6.5} fill="#C93A5E" stroke={INK} strokeWidth={2.6}/></g>
   </>}
   {kind==="wavyGirl"&&<>
    <path d="M -44 -56 C -48 -122, 48 -122, 44 -56 Q 28 -80 0 -80 Q -28 -80 -44 -56 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -44 -60 C -50 -30,-40 -18,-44 4 L -32 0 C -36 -24,-34 -44,-33 -64 Z M 44 -60 C 50 -30,40 -18,44 4 L 32 0 C 36 -24,34 -44,33 -64 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <path d="M -40 -92 Q 0 -112 40 -92 L 40 -80 Q 0 -99 -40 -80 Z" fill="#F2C230" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   </>}
   {kind==="bagas"&&<>
    <path d="M -44 -62 C -48 -116,-24 -128,-14 -112 L -6 -126 L 4 -110 L 16 -124 L 24 -108 C 42 -112,48 -88,44 -62 Q 28 -80 0 -80 Q -30 -80 -44 -62 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
    <path d="M -44 -64 Q -45 -44 -40 -36 L -32 -40 Q -34 -54 -33 -66 Z M 44 -64 Q 45 -44 40 -36 L 32 -40 Q 34 -54 33 -66 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <g fill="none" stroke="#2E2E33" strokeWidth={3.4}><rect x={-32} y={-68} width={29} height={27} rx={8}/><rect x={3} y={-68} width={29} height={27} rx={8}/><path d="M -3 -60 Q 0 -63 3 -60"/><path d="M -32 -62 L -39 -66"/><path d="M 32 -62 L 39 -66"/></g>
   </>}
  </g>
 </g>);
};
export const WebtoonSportyBoy:React.FC<Props>=(p)=><Base {...p} kind="sportyBoy"/>;
export const WebtoonNerdyBoy:React.FC<Props>=(p)=><Base {...p} kind="nerdyBoy"/>;
export const WebtoonBobGirl:React.FC<Props>=(p)=><Base {...p} kind="bobGirl"/>;
export const WebtoonBagasNew:React.FC<Props>=(p)=><Base {...p} kind="bagas"/>;
export const WebtoonWavyGirl:React.FC<Props>=(p)=><Base {...p} kind="wavyGirl"/>;
