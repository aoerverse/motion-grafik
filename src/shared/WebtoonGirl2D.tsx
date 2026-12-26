import React from "react";
const INK="#231F20",SKIN="#FDE7D3",HAIR="#232027",HAIR_HL="#4A4453";
export type GirlPose="idle"|"talk"|"wave"|"phone"|"laugh"|"shy"|"think"|"shrug";
/** Clean simple girl matching Raka petir aesthetic: long straight black hair,
    blunt bangs, small yellow star pin, soft eyes, oversized colorful hoodie.
    No twin tail, no streak, no fang. Same webtoon proportions as Raka rig. */
export const WebtoonGirl:React.FC<{x:number;y:number;scale?:number;pose?:GirlPose;mood?:"warm"|"shy"|"neutral";mouthOpen?:number;hoodieColor?:string;hoodieDark?:string;turtleneckColor?:string;bottom?:"pants"|"skirt";frame:number}>=({x,y,scale=1,pose="idle",mood="warm",mouthOpen=0,hoodieColor="#E87AA8",hoodieDark="#C75C8A",turtleneckColor="#F3E9D2",bottom="pants",frame})=>{
 const breathe=Math.sin(frame*0.06+2)*2.2, sway=Math.sin(frame*0.04+1.2)*1.4, blink=(frame+70)%118>=114, m=Math.max(0,Math.min(1,mouthOpen));
 const waveRot=pose==="wave"?-128+Math.sin(frame*0.16)*14:0;
 const talkSwing=pose==="talk"?Math.sin(frame*0.28)*12:0;
 const laughBounce=pose==="laugh"?Math.abs(Math.sin(frame*0.3))*-7:0;
 const headBob=Math.sin(frame*0.09+1)*2.4+(pose==="talk"?Math.sin(frame*0.28)*1.6:0);
 const headTilt=(pose==="phone"?6:pose==="laugh"?-5:pose==="think"?4:pose==="shy"?-3:1.5)+Math.sin(frame*0.05+2)*2.2;
 const arm=(sx:number,sy:number,ex:number,ey:number,hx:number,hy:number)=>(<g><path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} fill="none" stroke={hoodieColor} strokeWidth={23} strokeLinecap="round"/><circle cx={hx} cy={hy+7} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g>);
 return(<g transform={`translate(${x},${y+breathe+laughBounce}) rotate(${sway}) scale(${scale})`}>
  <ellipse cx={0} cy={222} rx={58} ry={11} fill="rgba(16,18,28,0.22)"/>
  {/* long straight hair behind body, down to waist */}
  <path d="M -48 -152 C -56 -60, -54 24, -46 84 Q 0 98 46 84 C 54 24, 56 -60, 48 -152 Q 0 -180 -48 -152 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
  {/* legs / bottom */}
  {bottom==="skirt"?<>
   <path d="M -26 92 L -24 196 L -8 196 L -6 92 Z" fill={SKIN} stroke={INK} strokeWidth={3.2}/>
   <path d="M 26 92 L 24 196 L 8 196 L 6 92 Z" fill={SKIN} stroke={INK} strokeWidth={3.2}/>
   <rect x={-24} y={158} width={16} height={40} fill="#FFFFFF" stroke={INK} strokeWidth={2.8}/>
   <rect x={8} y={158} width={16} height={40} fill="#FFFFFF" stroke={INK} strokeWidth={2.8}/>
   <path d="M -42 44 L 42 44 L 56 110 Q 0 120 -56 110 Z" fill="#33313E" stroke={INK} strokeWidth={3.5} strokeLinejoin="round"/>
  </>:<>
   <path d="M -34 44 L -30 196 L -8 196 L -5 44 Z" fill="#3A3F4A" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <path d="M 34 44 L 30 196 L 8 196 L 5 44 Z" fill="#3A3F4A" stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
  </>}
  <path d="M -32 194 L -4 194 L -2 214 Q -18 221 -38 213 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.2}/>
  <path d="M 4 194 L 32 194 L 38 213 Q 18 221 2 214 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.2}/>
  {/* oversized hoodie */}
  <path d="M -36 -92 Q 0 -120 36 -92 L 32 -70 Q 0 -90 -32 -70 Z" fill={hoodieDark} stroke={INK} strokeWidth={3.2} strokeLinejoin="round"/>
  <path d="M -46 -96 Q 0 -108 46 -96 L 50 34 Q 0 46 -50 34 Z" fill={hoodieColor} stroke={INK} strokeWidth={3.5} strokeLinejoin="round"/>
  <path d="M -15 -98 L 15 -98 L 9 -68 Q 0 -62 -9 -68 Z" fill={turtleneckColor} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
  <line x1={0} y1={-66} x2={0} y2={42} stroke={hoodieDark} strokeWidth={3.4}/>
  <path d="M -28 8 L 28 8 L 22 38 L -22 38 Z" fill={hoodieDark} opacity={0.5} stroke={INK} strokeWidth={2.8} strokeLinejoin="round"/>
  <path d="M -11 -72 Q -14 -50 -11 -38" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round"/>
  <path d="M 11 -72 Q 14 -50 11 -38" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round"/>
  {/* arms - exactly two hands */}
  {pose==="wave"?<>{arm(-42,-86,-58,-20,-48,42)}<g transform={`translate(42,-86) rotate(${waveRot})`}><path d="M 0 0 Q 14 58 6 126" fill="none" stroke={hoodieColor} strokeWidth={23} strokeLinecap="round"/><circle cx={6} cy={134} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8}/></g></>
  :pose==="talk"?<>{arm(-42,-86,-58,-20,-48,42+talkSwing*0.4)}{arm(42,-86,82,-30+talkSwing,66,-34+talkSwing)}</>
  :pose==="phone"?<>{arm(-42,-86,-60,-38,-22,-26)}{arm(42,-86,60,-38,22,-26)}<rect x={-17} y={-64} width={34} height={56} rx={6} fill="#232228" stroke={INK} strokeWidth={3}/><rect x={-12} y={-58} width={24} height={40} rx={3} fill="#BFE3F2"/></>
  :pose==="laugh"?<>{arm(-42,-86,-60,-20,-26,24+Math.sin(frame*0.3)*6)}{arm(42,-86,66,-40,50,-84+Math.cos(frame*0.3)*7)}</>
  :pose==="shy"?<>{arm(-42,-86,-60,-24,-16,-38)}{arm(42,-86,60,-24,16,-38)}</>
  :pose==="think"?<>{arm(-42,-86,-58,-20,-48,42)}{arm(42,-86,60,-40,16,-104)}</>
  :pose==="shrug"?<>{arm(-42,-86,-64,-14,-72,-46)}{arm(42,-86,64,-14,72,-46)}</>
  :<>{arm(-42,-86,-58,-20,-48,42+Math.sin(frame*0.06)*3)}{arm(42,-86,58,-20,48,42+Math.cos(frame*0.06)*3)}</>}
  {/* head */}
  <g transform={`translate(0,${-96+headBob+(pose==="phone"?8:pose==="laugh"?-4:0)}) rotate(${headTilt}) scale(1.08)`}>
   <rect x={-10} y={-24} width={20} height={28} rx={6} fill={SKIN} stroke={INK} strokeWidth={3}/>
   <path d="M -36 -72 C -36 -108, 36 -108, 36 -72 L 33 -46 C 28 -24, 12 -12, 0 -11 C -12 -12, -28 -24, -33 -46 Z" fill={SKIN} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <ellipse cx={-21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={0.55}/><ellipse cx={21} cy={-40} rx={10} ry={5} fill="#F6A8B8" opacity={0.55}/>
   <path d="M -26 -70 Q -17 -74 -9 -70" fill="none" stroke="#4A3A34" strokeWidth={2.4} strokeLinecap="round"/>
   <path d="M 9 -70 Q 17 -74 26 -70" fill="none" stroke="#4A3A34" strokeWidth={2.4} strokeLinecap="round"/>
   {blink?<g><path d="M -26 -54 Q -17 -49 -9 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/><path d="M 9 -54 Q 17 -49 26 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"/></g>
   :<g>{[-17,17].map(cx=>(<g key={cx}><ellipse cx={cx} cy={-53} rx={9.5} ry={10} fill="#FFF"/><circle cx={cx} cy={-53} r={6.8} fill="#5B3A2E"/><circle cx={cx} cy={-54} r={3.4} fill="#241612"/><circle cx={cx-2.5} cy={-57} r={2.4} fill="#FFF"/><path d={`M ${cx-10} -58 Q ${cx} -67 ${cx+10} -58`} fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round"/></g>))}</g>}
   <circle cx={0} cy={-39} r={1.3} fill="#EABFA1"/>
   {pose==="laugh"?<path d="M -9 -28 Q 0 -14 9 -28 Q 0 -23 -9 -28 Z" fill="#B85C66" stroke={INK} strokeWidth={2.2} strokeLinejoin="round"/>
   :m>0.08?<ellipse cx={0} cy={-26} rx={4.5+m*3} ry={2.2+m*4.4} fill="#B85C66" stroke={INK} strokeWidth={2}/>
   :mood==="shy"?<path d="M -5 -25 Q 0 -28 5 -25" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round"/>
   :<path d="M -8 -28 Q 0 -20 8 -28" fill="none" stroke={INK} strokeWidth={2.7} strokeLinecap="round"/>}
   {/* clean blunt bangs + straight side strands */}
   <path d="M -43 -62 C -46 -120, 46 -120, 43 -62 Q 22 -70 0 -70 Q -22 -70 -43 -62 Z" fill={HAIR} stroke={INK} strokeWidth={3.4} strokeLinejoin="round"/>
   <path d="M -43 -64 Q -50 -6 -42 38 L -29 34 Q -34 -12 -33 -58 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <path d="M 43 -64 Q 50 -6 42 38 L 29 34 Q 34 -12 33 -58 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <path d="M -26 -102 Q 0 -112 26 -102" fill="none" stroke={HAIR_HL} strokeWidth={4} strokeLinecap="round" opacity={0.8}/>
   {/* small yellow star pin */}
   <g transform="translate(33,-88) rotate(12)"><polygon points="0,-11 3,-3.5 11,-3.5 4.5,1.5 7,9 0,4.5 -7,9 -4.5,1.5 -11,-3.5 -3,-3.5" fill="#F2C230" stroke={INK} strokeWidth={2.4} strokeLinejoin="round"/></g>
  </g>
 </g>);
};
