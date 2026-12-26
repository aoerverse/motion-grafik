import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { WebtoonCoolBoy, WebtoonTomboyGirl } from "../shared/WebtoonSupport2D";
import { WebtoonGirl } from "../shared/WebtoonGirl2D";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
const boy=[
 {label:"Slate - idle cool",c:"#4A5D6B",d:"#374854",t:"#E8E4DA",pose:"idle" as const},
 {label:"Sage - talk",c:"#6B7F5E",d:"#52634A",t:"#F3E9D2",pose:"talk" as const},
 {label:"Maroon - phone",c:"#6E3B42",d:"#552E34",t:"#E8E4DA",pose:"phone" as const},
 {label:"Charcoal - think",c:"#3A3A40",d:"#2B2B30",t:"#D8D2C4",pose:"think" as const},
];
const girl=[
 {label:"Merah - confident",c:"#C93A3A",d:"#9E2B2B",t:"#FFFFFF",pose:"idle" as const,cap:false},
 {label:"Biru cap - wave",c:"#3565C7",d:"#274E9B",t:"#FFFFFF",pose:"wave" as const,cap:true},
 {label:"Kuning - talk",c:"#E9B949",d:"#C7952E",t:"#2E2E33",pose:"talk" as const,cap:false},
 {label:"Tosca - laugh",c:"#2AA8A0",d:"#1F7F79",t:"#FFFFFF",pose:"laugh" as const,cap:false},
];
export const SupportVariantSheet:React.FC=()=>{
 const xs=[240,720,1200,1680];
 return(<AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:20,left:0,width:"100%",textAlign:"center",fontSize:42,fontWeight:800,color:"#FFFFFF"}}>PENDAMPING - COWOK COOL BERKACAMATA + CEWEK TOMBOY PONYTAIL</div>
  <svg width={1920} height={1600} viewBox="0 0 1920 1600">
   {boy.map((v,i)=>(<WebtoonCoolBoy key={v.label} x={xs[i]} y={300} scale={0.92} frame={40} pose={v.pose} mouthOpen={v.pose==="talk"?0.6:0} hoodieColor={v.c} hoodieDark={v.d} innerColor={v.t}/>))}
   {girl.map((v,i)=>(<WebtoonTomboyGirl key={v.label} x={xs[i]} y={800} scale={0.92} frame={40} pose={v.pose} mouthOpen={v.pose==="talk"?0.6:v.pose==="laugh"?0.7:0} hoodieColor={v.c} hoodieDark={v.d} innerColor={v.t} cap={v.cap}/>))}
   {/* group of 4 */}
   <WebtoonRaka x={420} y={1330} scale={0.88} hair="wine" outfit="wineHoodie" frame={40} pose="wave" mood="warm" hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonGirl x={780} y={1330} scale={0.88} frame={40} pose="wave" mood="warm" hoodieColor="#E87AA8" hoodieDark="#C75C8A" turtleneckColor="#F3E9D2"/>
   <WebtoonCoolBoy x={1140} y={1330} scale={0.88} frame={40} pose="idle" hoodieColor="#4A5D6B" hoodieDark="#374854" innerColor="#E8E4DA"/>
   <WebtoonTomboyGirl x={1500} y={1330} scale={0.88} frame={40} pose="shrug" hoodieColor="#C93A3A" hoodieDark="#9E2B2B" innerColor="#FFFFFF"/>
  </svg>
  {boy.map((v,i)=>(<div key={v.label} style={{position:"absolute",left:xs[i]-200,top:525,width:400,textAlign:"center",fontSize:29,fontWeight:800,color:"#FFFFFF"}}>{v.label}</div>))}
  {girl.map((v,i)=>(<div key={v.label} style={{position:"absolute",left:xs[i]-200,top:1025,width:400,textAlign:"center",fontSize:29,fontWeight:800,color:"#FFFFFF"}}>{v.label}</div>))}
  <div style={{position:"absolute",left:560,top:1555,width:800,textAlign:"center",fontSize:32,fontWeight:800,color:"#FFE27A"}}>Berempat: Raka Petir + Bintang + Cool + Tomboy</div>
 </AbsoluteFill>);};

/** 5s animation proof: both supporting rigs talk (mouth open/close),
    blink, breathe/sway, wave and gesture. */
export const SupportAnimTest:React.FC=()=>{
 const frame=useCurrentFrame();
 const talk=(start:number,end:number)=>frame>=start&&frame<end?Math.abs(Math.sin(frame*0.55))*0.9:0;
 return(<AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:60,left:0,width:"100%",textAlign:"center",fontSize:52,fontWeight:800,color:"#FFFFFF"}}>TEST GERAK - NARA BINTANG IKUT GERAK</div>
  <div style={{position:"absolute",top:135,left:0,width:"100%",textAlign:"center",fontSize:34,fontWeight:700,color:"#FFE27A"}}>mulut talk - kedip - napas - gestur tangan</div>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
   <WebtoonCoolBoy x={300} y={760} scale={1.55} frame={frame} pose={frame<75?"talk":"wave"} mouthOpen={talk(0,75)} hoodieColor="#4A5D6B" hoodieDark="#374854" innerColor="#E8E4DA"/>
   <WebtoonTomboyGirl x={780} y={760} scale={1.55} frame={frame} pose={frame<75?"wave":"talk"} mouthOpen={talk(75,150)} hoodieColor="#C93A3A" hoodieDark="#9E2B2B" innerColor="#FFFFFF"/>
   <WebtoonRaka x={300} y={1480} scale={1.15} hair="wine" outfit="wineHoodie" frame={frame} pose="talk" mood="warm" mouthOpen={talk(0,150)*0.7} hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonGirl x={780} y={1480} scale={1.3} frame={frame} pose={frame<75?"talk":"wave"} mood="warm" mouthOpen={talk(0,75)} hoodieColor="#E87AA8" hoodieDark="#C75C8A" turtleneckColor="#F3E9D2"/>
  </svg>
 </AbsoluteFill>);};
