import React from "react";
import { AbsoluteFill } from "remotion";
import { WebtoonGirl } from "../shared/WebtoonGirl2D";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
const v=[
 {label:"Pink",c:"#E87AA8",d:"#C75C8A",t:"#F3E9D2",pose:"idle" as const,mood:"warm" as const},
 {label:"Ungu",c:"#7B4FB3",d:"#5F3B8C",t:"#F3E9D2",pose:"talk" as const,mood:"warm" as const},
 {label:"Biru",c:"#3565C7",d:"#274E9B",t:"#F3E9D2",pose:"wave" as const,mood:"warm" as const},
 {label:"Kuning",c:"#E9B949",d:"#C7952E",t:"#2E2E33",pose:"phone" as const,mood:"neutral" as const},
 {label:"Tosca",c:"#2AA8A0",d:"#1F7F79",t:"#F3E9D2",pose:"laugh" as const,mood:"warm" as const},
 {label:"Merah",c:"#C93A3A",d:"#9E2B2B",t:"#F3E9D2",pose:"shy" as const,mood:"shy" as const},
 {label:"Hijau",c:"#3A9A5C",d:"#2C7747",t:"#232228",pose:"think" as const,mood:"neutral" as const},
];
export const GirlVariantSheet:React.FC=()=>{
 const xs=[240,720,1200,1680];
 return(<AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:24,left:0,width:"100%",textAlign:"center",fontSize:42,fontWeight:800,color:"#FFFFFF"}}>CEWEK BARU - RAMBUT LURUS PONI, PIN BINTANG, HOODIE WARNA-WARNI</div>
  <svg width={1920} height={1080} viewBox="0 0 1920 1080">
   {v.map((g,i)=>(<WebtoonGirl key={g.label} x={xs[i%4]} y={i<4?290:770} scale={0.95} frame={40} pose={g.pose} mood={g.mood} mouthOpen={g.pose==="talk"?0.5:g.pose==="laugh"?0.7:0} hoodieColor={g.c} hoodieDark={g.d} turtleneckColor={g.t} bottom={i===5?"skirt":"pants"}/>))}
   {/* comparison / couple cell */}
   <WebtoonRaka x={1560} y={770} scale={0.82} hair="wine" outfit="wineHoodie" frame={40} pose="wave" mood="warm" hoodieColor="#3565C7" hoodieDark="#274E9B" turtleneckColor="#F3E9D2"/>
   <WebtoonGirl x={1800} y={770} scale={0.82} frame={40} pose="wave" mood="warm" hoodieColor="#E87AA8" hoodieDark="#C75C8A" turtleneckColor="#F3E9D2"/>
  </svg>
  {v.map((g,i)=>(<div key={g.label} style={{position:"absolute",left:xs[i%4]-200,top:i<4?512:1012,width:400,textAlign:"center",fontSize:30,fontWeight:800,color:"#FFFFFF"}}>{g.label}</div>))}
  <div style={{position:"absolute",left:1480,top:1012,width:400,textAlign:"center",fontSize:30,fontWeight:800,color:"#FFE27A"}}>Raka Petir + Dia</div>
 </AbsoluteFill>);};
