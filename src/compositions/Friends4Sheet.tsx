import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { WebtoonSportyBoy, WebtoonNerdyBoy, WebtoonBobGirl, WebtoonWavyGirl, WebtoonBagasNew } from "../shared/WebtoonFriends42D";
import { WebtoonGirl } from "../shared/WebtoonGirl2D";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
import { WebtoonCoolBoy, WebtoonTomboyGirl } from "../shared/WebtoonSupport2D";
const xs=[240,720,1200,1680];
const row1=[
 {label:"Fajar (sporty) - wave",pose:"wave" as const,c:"#E4572E",d:"#B93E1E"},
 {label:"Fajar biru - talk",pose:"talk" as const,c:"#3565C7",d:"#274E9B"},
 {label:"Bimo (nerdy) - think",pose:"think" as const,c:"#7A9E7E",d:"#5C7F61"},
 {label:"Bimo ungu - phone",pose:"phone" as const,c:"#8B6FC7",d:"#6E54A8"},
];
const row2=[
 {label:"Salsa (bob) - laugh",pose:"laugh" as const,c:"#E87AA8",d:"#C75C8A"},
 {label:"Salsa tosca - talk",pose:"talk" as const,c:"#2AA8A0",d:"#1F7F79"},
 {label:"Kirana (wavy) - wave",pose:"wave" as const,c:"#8B6FC7",d:"#6E54A8"},
 {label:"Kirana kuning - shy",pose:"shy" as const,c:"#E9B949",d:"#C7952E"},
];
export const Friends4Sheet:React.FC=()=>(
 <AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:18,left:0,width:"100%",textAlign:"center",fontSize:42,fontWeight:800,color:"#FFF"}}>2 TEMEN RAKA + 2 TEMEN NARA + BAGAS REMAKE</div>
  <div style={{position:"absolute",top:72,left:0,width:"50%",textAlign:"center",fontSize:30,fontWeight:800,color:"#FFE27A"}}>TEMEN RAKA</div>
  <div style={{position:"absolute",top:72,left:"50%",width:"50%",textAlign:"center",fontSize:30,fontWeight:800,color:"#FFC7DD"}}>TEMEN NARA (baris bawah)</div>
  <svg width={1920} height={1600} viewBox="0 0 1920 1600">
   <WebtoonSportyBoy x={xs[0]} y={310} scale={0.92} frame={40} pose="wave" hoodieColor={row1[0].c} hoodieDark={row1[0].d}/>
   <WebtoonSportyBoy x={xs[1]} y={310} scale={0.92} frame={40} pose="talk" mouthOpen={0.6} hoodieColor={row1[1].c} hoodieDark={row1[1].d}/>
   <WebtoonNerdyBoy x={xs[2]} y={310} scale={0.92} frame={40} pose="think" hoodieColor={row1[2].c} hoodieDark={row1[2].d}/>
   <WebtoonNerdyBoy x={xs[3]} y={310} scale={0.92} frame={40} pose="phone" hoodieColor={row1[3].c} hoodieDark={row1[3].d}/>
   <WebtoonBobGirl x={xs[0]} y={810} scale={0.92} frame={40} pose="laugh" hoodieColor={row2[0].c} hoodieDark={row2[0].d}/>
   <WebtoonBobGirl x={xs[1]} y={810} scale={0.92} frame={40} pose="talk" mouthOpen={0.6} hoodieColor={row2[1].c} hoodieDark={row2[1].d}/>
   <WebtoonWavyGirl x={xs[2]} y={810} scale={0.92} frame={40} pose="wave" hoodieColor={row2[2].c} hoodieDark={row2[2].d}/>
   <WebtoonWavyGirl x={xs[3]} y={810} scale={0.92} frame={40} pose="shy" hoodieColor={row2[3].c} hoodieDark={row2[3].d}/>
   {/* group: Raka + 2 friends | Nara + 2 friends */}
   <WebtoonRaka x={230} y={1340} scale={0.8} hair="wine" outfit="wineHoodie" frame={40} pose="wave" mood="warm" hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonSportyBoy x={500} y={1340} scale={0.8} frame={40} pose="idle"/>
   <WebtoonNerdyBoy x={750} y={1340} scale={0.8} frame={40} pose="shrug"/>
   <WebtoonBagasNew x={1000} y={1340} scale={0.84} frame={40} pose="talk" mouthOpen={0.5}/>
   <WebtoonGirl x={1250} y={1340} scale={0.8} frame={40} pose="wave" mood="warm" hoodieColor="#E87AA8" hoodieDark="#C75C8A" turtleneckColor="#F3E9D2"/>
   <WebtoonBobGirl x={1500} y={1340} scale={0.8} frame={40} pose="idle"/>
   <WebtoonWavyGirl x={1740} y={1340} scale={0.8} frame={40} pose="idle"/>
  </svg>
  {row1.map((v,i)=>(<div key={v.label} style={{position:"absolute",left:xs[i]-200,top:535,width:400,textAlign:"center",fontSize:29,fontWeight:800,color:"#FFF"}}>{v.label}</div>))}
  {row2.map((v,i)=>(<div key={v.label} style={{position:"absolute",left:xs[i]-200,top:1035,width:400,textAlign:"center",fontSize:29,fontWeight:800,color:"#FFF"}}>{v.label}</div>))}
  <div style={{position:"absolute",left:360,top:1555,width:1200,textAlign:"center",fontSize:31,fontWeight:800,color:"#FFE27A"}}>Grup: Raka + Fajar + Bimo + BAGAS (hoodie hijau) + Nara + Salsa + Kirana</div>
 </AbsoluteFill>);
export const Friends4AnimTest:React.FC=()=>{
 const frame=useCurrentFrame();
 const talk=(s:number,e:number)=>frame>=s&&frame<e?Math.abs(Math.sin(frame*0.55))*0.9:0;
 return(<AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:60,left:0,width:"100%",textAlign:"center",fontSize:50,fontWeight:800,color:"#FFF"}}>TEST GERAK 4 TEMEN BARU</div>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
   <WebtoonSportyBoy x={270} y={700} scale={1.35} frame={frame} pose={frame<75?"talk":"wave"} mouthOpen={talk(0,75)}/>
   <WebtoonNerdyBoy x={810} y={700} scale={1.35} frame={frame} pose={frame<75?"wave":"talk"} mouthOpen={talk(75,150)}/>
   <WebtoonBobGirl x={270} y={1450} scale={1.35} frame={frame} pose={frame<75?"wave":"talk"} mouthOpen={talk(75,150)}/>
   <WebtoonWavyGirl x={810} y={1450} scale={1.35} frame={frame} pose={frame<75?"talk":"wave"} mouthOpen={talk(0,75)}/>
  </svg>
 </AbsoluteFill>);};
export const BoysHairSheet:React.FC=()=>(
 <AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:18,left:0,width:"100%",textAlign:"center",fontSize:42,fontWeight:800,color:"#FFF"}}>RAMBUT BARU FAJAR + BIMO (cewek tetap)</div>
  <svg width={1920} height={1600} viewBox="0 0 1920 1600">
   <WebtoonSportyBoy x={240} y={330} scale={0.95} frame={40} pose="wave"/>
   <WebtoonSportyBoy x={720} y={330} scale={0.95} frame={40} pose="talk" mouthOpen={0.6} hoodieColor="#3565C7" hoodieDark="#274E9B"/>
   <WebtoonNerdyBoy x={1200} y={330} scale={0.95} frame={40} pose="think"/>
   <WebtoonNerdyBoy x={1680} y={330} scale={0.95} frame={40} pose="phone" hoodieColor="#8B6FC7" hoodieDark="#6E54A8"/>
   {/* reference row: distinct from Raka / Dimas / Bagas */}
   <WebtoonRaka x={360} y={850} scale={0.85} hair="wine" outfit="wineHoodie" frame={40} pose="idle" mood="warm" hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonCoolBoy x={960} y={850} scale={0.85} frame={40} pose="idle"/>
   <WebtoonBagasNew x={1560} y={850} scale={0.85} frame={40} pose="idle"/>
   {/* group all */}
   <WebtoonRaka x={180} y={1360} scale={0.72} hair="wine" outfit="wineHoodie" frame={40} pose="wave" mood="warm" hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonSportyBoy x={420} y={1360} scale={0.72} frame={40} pose="idle"/>
   <WebtoonNerdyBoy x={650} y={1360} scale={0.72} frame={40} pose="shrug"/>
   <WebtoonCoolBoy x={880} y={1360} scale={0.72} frame={40} pose="idle"/>
   <WebtoonBagasNew x={1110} y={1360} scale={0.75} frame={40} pose="talk" mouthOpen={0.5}/>
   <WebtoonGirl x={1340} y={1360} scale={0.72} frame={40} pose="wave" mood="warm" hoodieColor="#E87AA8" hoodieDark="#C75C8A" turtleneckColor="#F3E9D2"/>
   <WebtoonBobGirl x={1570} y={1360} scale={0.72} frame={40} pose="idle"/>
   <WebtoonWavyGirl x={1790} y={1360} scale={0.72} frame={40} pose="idle"/>
  </svg>
  {["Fajar crop fade - wave","Fajar biru - talk","Bimo two-block - think","Bimo ungu - phone"].map((v,i)=>(<div key={v} style={{position:"absolute",left:xs[i]-220,top:565,width:440,textAlign:"center",fontSize:30,fontWeight:800,color:"#FFF"}}>{v}</div>))}
  {["Raka petir (ref)","Dimas cool (ref)","Bagas (ref)"].map((v,i)=>(<div key={v} style={{position:"absolute",left:[360,960,1560][i]-220,top:1075,width:440,textAlign:"center",fontSize:28,fontWeight:800,color:"#FFE27A"}}>{v}</div>))}
  <div style={{position:"absolute",left:260,top:1545,width:1400,textAlign:"center",fontSize:30,fontWeight:800,color:"#FFE27A"}}>Grup: Raka + Fajar + Bimo + Dimas + Bagas + Nara + Salsa + Kirana</div>
 </AbsoluteFill>);
