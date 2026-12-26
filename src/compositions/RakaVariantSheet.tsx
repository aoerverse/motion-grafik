import React from "react";
import { AbsoluteFill } from "remotion";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
const variants=[
 {label:"Hitam idle",hoodieColor:"#232228",hoodieDark:"#17171B",turtleneckColor:"#5A5566",pose:"idle" as const},
 {label:"Biru talk",hoodieColor:"#3565C7",hoodieDark:"#274E9B",turtleneckColor:"#F3E9D2",pose:"talk" as const},
 {label:"Merah wave",hoodieColor:"#C93A3A",hoodieDark:"#9E2B2B",turtleneckColor:"#F3E9D2",pose:"wave" as const},
 {label:"Kuning phone",hoodieColor:"#E9B949",hoodieDark:"#C7952E",turtleneckColor:"#2E2E33",pose:"phone" as const},
];
export const RakaVariantSheet: React.FC=()=>{
 const xs=[240,720,1200,1680];
 const rows=[{title:"DINGIN - BADBOY",expression:"cold" as const,y:285,labelY:500},{title:"HANGAT",expression:"warm" as const,y:770,labelY:1005}];
 return(<AbsoluteFill style={{backgroundColor:"#5B7186",fontFamily:"sans-serif"}}>
  <div style={{position:"absolute",top:16,left:0,width:"100%",textAlign:"center",fontSize:42,fontWeight:800,color:"#FFFFFF"}}>RAKA PETIR - DINGIN vs HANGAT</div>
  <svg width={1920} height={1080} viewBox="0 0 1920 1080">
   {rows.map(r=>variants.map((v,i)=>(<WebtoonRaka key={r.expression+v.label} x={xs[i]} y={r.y} scale={0.92} hair="wine" outfit="wineHoodie" expression={r.expression} frame={40} pose={v.pose} mood="neutral" mouthOpen={v.pose==="talk"?0.5:0} hoodieColor={v.hoodieColor} hoodieDark={v.hoodieDark} turtleneckColor={v.turtleneckColor}/>)))}
  </svg>
  {rows.map(r=>(<div key={r.title} style={{position:"absolute",left:24,top:r.y-210,fontSize:34,fontWeight:900,color:"#FFE27A",writingMode:"vertical-rl",transform:"rotate(180deg)"}}>{r.title}</div>))}
  {rows.map(r=>variants.map((v,i)=>(<div key={r.expression+v.label} style={{position:"absolute",left:xs[i]-200,top:r.labelY,width:400,textAlign:"center",fontSize:28,fontWeight:800,color:"#FFFFFF"}}>{r.expression==="cold"?"Dingin":"Hangat"} - {v.label}</div>)))}
 </AbsoluteFill>);};
