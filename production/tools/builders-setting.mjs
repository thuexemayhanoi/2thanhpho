// Setting builder: layered depth, character slots, camera points, lighting per city.
import {P} from "./builders-character.mjs";
function room(parts,{w=7,h=3.4,d=5,wall,floor,accent,roof}){
  parts.push(P("floor","box",0,-0.06,0,w,0.12,d,floor));
  parts.push(P("backWall","box",0,h/2,-d/2,w,h,0.18,wall));
  parts.push(P("leftWall","box",-w/2,h/2,0,0.18,h,d,wall));
  parts.push(P("rightWall","box",w/2,h/2,0,0.18,h,d,wall));
  if(roof)parts.push(P("roof","prism",0,h+0.55,-0.4,w+0.7,1.15,d*0.8,roof));
  parts.push(P("skirting","box",0,0.14,-d/2+0.12,w,0.28,0.06,accent));
  for(let i=0;i<5;i++)parts.push(P("floorPlank"+i,"box",-w/2+0.7+i*(w-1.4)/4,0.015,0,0.05,0.03,d-0.4,accent));
}
function window_(parts,x,y,z,w,h,c="#bfe8ff",shape="box"){
  parts.push(P("winFrame"+x+"_"+y,shape,x,y,z,w+0.14,h+0.14,0.1,"#f4f1e6"));
  parts.push(P("winGlass"+x+"_"+y,shape==="disc"?"disc":"plane",x,y,z+0.07,w,h,0.04,c,{emissive:.65,opacity:.9}));
  parts.push(P("winBarV"+x+"_"+y,"box",x,y,z+0.1,0.05,h,0.03,"#f4f1e6"));
  parts.push(P("winBarH"+x+"_"+y,"box",x,y,z+0.1,w,0.05,0.03,"#f4f1e6"));}
function shelf(parts,x,y,z,w,items,cols){
  parts.push(P("shelfFrame"+x,"box",x,y,z,w,1.9,0.34,"#6b4226"));
  for(let r=0;r<4;r++){parts.push(P(`shelfBoard${x}.${r}`,"box",x,y-0.72+r*0.48,z+0.1,w-0.1,0.05,0.3,"#8a5a3b"));
    for(let i=0;i<items;i++)parts.push(P(`shelfItem${x}.${r}.${i}`,"box",x-w/2+0.22+i*(w-0.44)/Math.max(1,items-1),
      y-0.52+r*0.48,z+0.12,0.16,0.34,0.2,cols[(r*3+i)%cols.length]));}}
function tableSet(parts,x,z,c="#8a5a3b"){
  parts.push(P("tableTop"+x,"box",x,0.78,z,1.7,0.09,0.95,c));
  for(const dx of[-0.72,0.72])for(const dz of[-0.36,0.36])
    parts.push(P(`tableLeg${x}.${dx}.${dz}`,"cylinder",x+dx,0.38,z+dz,0.06,0.76,0.06,"#6b4226"));
  for(const s of[-1,1]){parts.push(P("chairSeat"+x+s,"box",x+s*0.45,0.48,z+0.78,0.48,0.07,0.46,c));
    parts.push(P("chairBack"+x+s,"box",x+s*0.45,0.85,z+1.0,0.48,0.7,0.06,c));}}
export function buildSetting(asset){
  const parts=[];const id=asset.id;
  const BM={wall:"#f7ead0",floor:"#d9b98a",accent:"#37c8b4"},ND={wall:"#3a2758",floor:"#2c2140",accent:"#9b5cff"};
  let city="Bình Minh",slots=[[-1.4,0,0.6],[0,0,0.9],[1.4,0,0.6]],cameras=[];
  if(id==="BM01"){room(parts,{...BM,roof:"#e07840"});
    window_(parts,-2.1,2.0,-2.4,1.3,1.4);window_(parts,2.1,2.0,-2.4,1.3,1.4);
    tableSet(parts,0,0.2);shelf(parts,-2.9,1.35,-2.1,1.3,4,["#e23a3a","#37c8b4","#ffd23e","#ff8fab"]);
    parts.push(P("fridge","box",2.95,1.05,-1.9,0.95,2.1,0.8,"#e8edf2",{metal:.4}));
    parts.push(P("fridgeSplit","box",2.95,1.05,-1.48,0.04,2.0,0.03,"#9aa7b4"));
    parts.push(P("stairs","box",-2.6,0.7,1.2,1.1,1.4,1.6,"#c98a5e"));
    for(let i=0;i<5;i++)parts.push(P("step"+i,"box",-2.6,0.18+i*0.3,1.85-i*0.3,1.05,0.1,0.34,"#e0aa72"));
    parts.push(P("partyBanner","plane",0,2.95,-2.3,3.4,0.5,0.04,"#ff8fab",{label:"♥ ♥ ♥",labelColor:"#ffffff"}));
    for(let i=0;i<7;i++)parts.push(P("partyLight"+i,"sphere",-2.4+i*0.8,2.62,-2.2,0.11,0.13,0.11,["#ffd23e","#37c8b4","#ff8fab"][i%3],{emissive:1}));
    parts.push(P("cakeOnTable","cylinder",0.35,0.98,0.2,0.55,0.3,0.55,"#ffd9e8"));}
  else if(id==="BM02"){ // mini Hanoi street
    parts.push(P("street","box",0,-0.05,0.6,11,0.1,4.6,"#8a8f98"));
    parts.push(P("sidewalk","box",0,0.04,-1.9,11,0.16,1.5,"#d9c9a8"));
    parts.push(P("lake","disc",-3.6,0.03,2.6,3.4,0.06,2.2,"#37b6c8",{emissive:.3}));
    parts.push(P("turtleTower","box",-3.6,0.55,2.6,0.7,1.0,0.7,"#c9b896"));
    parts.push(P("towerRoof","prism",-3.6,1.25,2.6,0.95,0.42,0.9,"#8a5a3b"));
    const shopC=["#ffb15e","#ff8fab","#37c8b4","#ffd23e","#ff7a5c"];
    for(let i=0;i<5;i++){const x=-4.4+i*2.2,h=2.4+((i*37)%10)/6;
      parts.push(P("shop"+i,"box",x,h/2,-3.1,1.95,h,1.1,shopC[i]));
      parts.push(P("shopRoof"+i,"prism",x,h+0.32,-3.1,2.15,0.62,1.3,"#a34a2e"));
      parts.push(P("shopAwning"+i,"plane",x,1.55,-2.35,1.8,0.5,0.06,i%2?"#37c8b4":"#e23a3a",{r:[0.5,0,0]}));
      window_(parts,x-0.45,1.0,-2.52,0.62,0.85);window_(parts,x+0.45,1.0,-2.52,0.62,0.85);
      parts.push(P("shopSign"+i,"plane",x,2.05,-2.5,1.5,0.34,0.04,"#fff8e6",{label:["PHỞ","TRÀ ĐÁ","XE MÁY","CÀ PHÊ","BÁNH"][i]}));}
    for(let i=0;i<4;i++){parts.push(P("teaStool"+i,"box",2.6+i*0.55,0.24,-1.55,0.42,0.48,0.42,i%2?"#e23a3a":"#2e7bd6"));}
    parts.push(P("teaTable","box",3.4,0.42,-1.15,1.1,0.07,0.7,"#f4f1e6"));
    for(let i=0;i<6;i++)parts.push(P("streetLamp"+i,"sphere",-4.5+i*1.8,2.5,-1.2,0.15,0.17,0.15,"#fff3b0",{emissive:1}));
    for(let i=0;i<8;i++)parts.push(P("roadDash"+i,"box",-4.6+i*1.3,0.02,0.6,0.65,0.03,0.14,"#ffffff"));
    slots=[[-1.6,0,-0.6],[0,0,0.2],[1.8,0,-0.6]];}
  else if(id==="BM03"){room(parts,{w:9,h:4,d:5.5,...BM});
    parts.push(P("platform","box",0,0.22,1.2,8.4,0.44,2.2,"#c9b896"));
    parts.push(P("track","box",0,0.05,2.9,9,0.1,1.1,"#4a5266",{metal:.5}));
    for(let i=0;i<10;i++)parts.push(P("sleeper"+i,"box",-4+i*0.9,0.12,2.9,0.5,0.06,1.0,"#6b4226"));
    parts.push(P("trainBody","capsule",-1.6,1.25,2.9,4.6,1.5,1.35,"#37c8b4",{metal:.4,rough:.3}));
    for(let i=0;i<6;i++)parts.push(P("trainWin"+i,"box",-3.4+i*0.72,1.45,3.6,0.5,0.55,0.04,"#fff3b0",{emissive:.7}));
    parts.push(P("bigClock","disc",0,3.1,-2.65,1.25,1.25,0.14,"#fff8e6",{label:"12:00"}));
    parts.push(P("clockRim","ring",0,3.1,-2.55,1.32,1.32,0.1,"#c96a2e",{metal:.5}));
    for(let i=0;i<4;i++)window_(parts,-3.3+i*2.2,2.2,-2.68,1.2,1.7);
    parts.push(P("stationSign","plane",0,3.85,-2.6,3.6,0.5,0.05,"#2a4256",{label:"GA THỜI GIAN",labelColor:"#fff3b0"}));
    shelf(parts,3.7,1.3,-2.2,1.2,3,["#ffd23e","#37c8b4","#ff8fab"]);}
  else if(id==="BM04"){room(parts,{w:9,h:4.4,d:6,wall:"#2a3a5c",floor:"#3a4a6e",accent:"#8a7bff"});
    parts.push(P("dome","sphere",0,4.2,-0.5,7.6,3.2,5.4,"#7fb7d9",{opacity:.35,rough:.15}));
    for(let i=0;i<26;i++){const a=i*2.4;parts.push(P("star"+i,"sphere",Math.cos(a)*(1.5+(i%5)*0.65),2.6+((i*37)%16)/9,-2.2+((i*13)%10)/6,0.07,0.07,0.07,"#fff3b0",{emissive:1}));}
    parts.push(P("planetModel","sphere",-2.2,1.7,-1.2,1.25,1.25,1.25,"#ff9d76",{emissive:.35}));
    parts.push(P("planetRing","torus",-2.2,1.7,-1.2,1.9,0.62,0.09,"#ffd23e",{r:[1.15,0,0.2],metal:.5}));
    parts.push(P("planetStand","cylinder",-2.2,0.65,-1.2,0.09,1.1,0.09,"#9aa7b4",{metal:.6}));
    parts.push(P("orrery","disc",1.9,0.95,-0.8,2.3,0.12,2.3,"#2a4256",{metal:.4}));
    for(let i=0;i<4;i++){const a=i*1.7;parts.push(P("orbitBall"+i,"sphere",1.9+Math.cos(a)*(0.45+i*0.22),1.35+i*0.13,-0.8+Math.sin(a)*(0.45+i*0.22),0.22,0.22,0.22,["#37c8b4","#ffb15e","#ff8fab","#8a7bff"][i],{emissive:.5}));
      parts.push(P("orbitRing"+i,"ring",1.9,1.25+i*0.13,-0.8,(0.9+i*0.44),(0.9+i*0.44),0.03,"#bfe8ff",{opacity:.6,r:[1.35,0,0]}));}
    parts.push(P("ufoDock","disc",3.4,0.35,1.4,1.9,0.22,1.9,"#9aa7b4",{metal:.6}));
    parts.push(P("ufo","disc",3.4,0.95,1.4,1.6,0.34,1.6,"#cfd6dd",{metal:.7}));
    parts.push(P("ufoDome","sphere",3.4,1.22,1.4,0.72,0.5,0.72,"#bfe8ff",{opacity:.55}));
    for(let i=0;i<6;i++){const a=i/6*6.28;parts.push(P("ufoLight"+i,"sphere",3.4+Math.cos(a)*0.72,0.86,1.4+Math.sin(a)*0.72,0.1,0.1,0.1,"#57e6c9",{emissive:1}));}
    city="Bình Minh";}
  else if(id==="BM05"){room(parts,{w:8.5,h:3.8,d:5.5,wall:"#e8edf2",floor:"#b9c4cf",accent:"#37c8b4"});
    window_(parts,0,2.3,-2.68,1.9,1.9,"#d9c9ff","disc");
    parts.push(P("purpleTowerView","box",0,1.9,-3.6,1.1,3.4,0.5,"#5b2a86",{emissive:.3}));
    for(let i=0;i<4;i++)window_(parts,-3.2+i*2.15,2.3,-2.68,1.15,1.7);
    tableSet(parts,-1.8,-0.6,"#4a5266");
    parts.push(P("bossDesk","box",1.9,0.8,-1.5,2.2,0.12,1.0,"#6b4226"));
    parts.push(P("monitor","box",1.9,1.35,-1.75,1.05,0.68,0.07,"#2a2430"));
    parts.push(P("monitorScreen","plane",1.9,1.35,-1.7,0.95,0.58,0.03,"#12303a",{emissive:.7,label:"▦ KPI"}));
    parts.push(P("printer","box",3.4,0.62,-1.8,0.85,0.62,0.7,"#e8edf2",{metal:.3}));
    parts.push(P("printerPaper","plane",3.4,1.08,-1.55,0.5,0.4,0.02,"#ffffff",{r:[0.5,0,0]}));
    parts.push(P("elevator","box",-3.7,1.45,0.8,1.25,2.9,0.24,"#9aa7b4",{metal:.65}));
    parts.push(P("elevatorSplit","box",-3.7,1.45,0.94,0.045,2.8,0.03,"#4a5266"));
    parts.push(P("elevatorLight","sphere",-3.7,3.05,0.95,0.13,0.13,0.08,"#57e6c9",{emissive:1}));
    shelf(parts,3.6,1.35,0.9,1.1,3,["#37c8b4","#ffd23e","#ff8fab"]);}
  else if(id==="BM06"){room(parts,{w:9,h:3.4,d:5.5,wall:"#f7e3c0",floor:"#d9b98a",accent:"#ffb15e"});
    for(let i=0;i<3;i++){const x=-2.9+i*2.9;
      parts.push(P("stall"+i,"box",x,0.75,-2.0,2.3,1.5,0.95,["#ff8fab","#37c8b4","#ffb15e"][i]));
      parts.push(P("stallAwning"+i,"plane",x,1.85,-1.7,2.5,0.7,0.06,i%2?"#e23a3a":"#57a773",{r:[0.55,0,0]}));
      parts.push(P("stallSign"+i,"plane",x,2.25,-2.42,1.7,0.4,0.04,"#fff8e6",{label:["LẨU","PHỞ","CHÈ"][i]}));
      for(let j=0;j<5;j++)parts.push(P(`food${i}.${j}`,"sphere",x-0.8+j*0.4,1.62,-1.85,0.24,0.2,0.24,["#ffb15e","#57a773","#e23a3a","#ffd23e","#ff8fab"][j]));}
    tableSet(parts,-1.7,0.9);tableSet(parts,1.7,0.9);
    for(let i=0;i<8;i++)parts.push(P("lantern"+i,"sphere",-3.5+i,2.95,-0.6,0.2,0.26,0.2,i%2?"#ffb15e":"#ff8fab",{emissive:1}));
    parts.push(P("riverEdge","box",0,0.03,2.75,9,0.07,0.9,"#37b6c8",{emissive:.3}));}
  else if(id==="BM07"){room(parts,{w:8.5,h:3.6,d:5.5,wall:"#e6f2e2",floor:"#d9c9a8",accent:"#57a773"});
    parts.push(P("blackboard","box",0,2.0,-2.66,4.6,1.7,0.1,"#2e5a45"));
    parts.push(P("boardText","plane",0,2.05,-2.59,4.3,1.45,0.03,"#356b52",{label:"2 + 2 = ?  ·  HAI THÀNH PHỐ",labelColor:"#ffffff"}));
    for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-2.7+i*1.8,z=-0.4+r*1.7;
      parts.push(P(`desk${r}.${i}`,"box",x,0.72,z,1.15,0.08,0.65,"#c98a5e"));
      parts.push(P(`deskLeg${r}.${i}`,"box",x,0.36,z,1.0,0.66,0.5,"#a8763e"));
      parts.push(P(`chair${r}.${i}`,"box",x,0.46,z+0.62,0.5,0.08,0.46,"#57a773"));
      parts.push(P(`book${r}.${i}`,"box",x-0.25,0.82,z,0.34,0.06,0.44,["#e23a3a","#3a6ea5","#ffd23e","#37c8b4"][(r+i)%4]));}
    window_(parts,-3.4,2.2,-2.68,1.2,1.6);window_(parts,3.4,2.2,-2.68,1.2,1.6);
    parts.push(P("globe","sphere",3.5,1.25,-1.9,0.62,0.62,0.62,"#7fb7d9",{emissive:.25}));
    parts.push(P("globeStand","cylinder",3.5,0.72,-1.9,0.07,0.75,0.07,"#6b4226"));
    shelf(parts,-3.7,1.3,-1.9,1.1,4,["#e23a3a","#ffd23e","#37c8b4","#ff8fab"]);}
  else if(id==="BM08"){room(parts,{w:10,h:4.2,d:6.5,wall:"#e8edf2",floor:"#c98a5e",accent:"#e23a3a"});
    parts.push(P("court","box",0,0.03,0.4,7.6,0.06,4.4,"#e0aa72"));
    parts.push(P("courtCircle","ring",0,0.08,0.4,1.9,1.9,0.07,"#ffffff",{r:[1.57,0,0]}));
    parts.push(P("courtLine","box",0,0.08,0.4,0.09,0.03,4.4,"#ffffff"));
    for(const s of[-1,1]){parts.push(P("hoopPost"+s,"cylinder",s*3.9,1.7,0.4,0.09,3.4,0.09,"#4a5266",{metal:.6}));
      parts.push(P("backboard"+s,"box",s*3.65,3.15,0.4,0.08,1.0,1.5,"#ffffff"));
      parts.push(P("hoop"+s,"torus",s*3.35,2.85,0.4,0.55,0.14,0.55,"#e23a3a",{metal:.5,r:[1.57,0,0]}));}
    for(let i=0;i<4;i++){parts.push(P("bleacher"+i,"box",0,0.35+i*0.42,-2.55-i*0.28,8.6,0.18,0.6,["#37c8b4","#ffd23e","#ff8fab","#7b5cff"][i]));
      for(let j=0;j<9;j++)parts.push(P(`fanSeat${i}.${j}`,"box",-3.6+j*0.9,0.58+i*0.42,-2.55-i*0.28,0.62,0.3,0.42,["#f4f1e6","#ffb15e","#bfe8ff"][(i+j)%3]));}
    parts.push(P("scoreboard","box",0,3.75,-3.15,3.2,1.0,0.14,"#2a2430"));
    parts.push(P("scoreText","plane",0,3.75,-3.06,3.0,0.85,0.04,"#120e18",{label:"BM 88 : 88 NĐ",labelColor:"#ffd23e",emissive:.7}));
    parts.push(P("chessTable","box",3.9,0.78,2.2,1.3,0.09,1.3,"#6b4226"));
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)parts.push(P(`chessSq${i}.${j}`,"box",3.48+i*0.28,0.85,1.78+j*0.28,0.26,0.03,0.26,(i+j)%2?"#2a2430":"#f4f1e6"));}
  else if(id==="NĐ01"){city="Nửa Đêm";room(parts,{w:8,h:3.8,d:5.5,...ND});
    // triangular window
    parts.push(P("triWindow","prism",0,2.45,-2.68,2.3,1.9,0.12,"#ffb15e",{emissive:.8}));
    parts.push(P("triWindowGlass","prism",0,2.45,-2.6,1.95,1.6,0.06,"#ffe3b0",{emissive:.9,opacity:.9}));
    tableSet(parts,0,-0.5,"#3a2a4a");
    shelf(parts,-3.2,1.4,-2.2,1.5,5,["#5b2a86","#ffb15e","#3a2758","#c9202e"]);
    shelf(parts,3.2,1.4,-2.2,1.5,5,["#ffb15e","#5b2a86","#c9202e","#3a2758"]);
    for(let i=0;i<8;i++)parts.push(P("flyingPaper"+i,"plane",-2.2+i*0.62,2.3+((i*37)%10)/14,-1.2+((i*13)%10)/16,0.42,0.56,0.02,"#f7ead0",{r:[0.3,i*0.4,i*0.2]}));
    parts.push(P("deskLamp","cone",0.85,1.25,-0.7,0.42,0.42,0.42,"#ffb15e",{emissive:.9}));
    parts.push(P("contractStack","box",-0.55,0.95,-0.45,0.65,0.28,0.5,"#f7ead0"));
    parts.push(P("waxSealBig","disc",-0.55,1.12,-0.45,0.24,0.06,0.24,"#c9202e",{emissive:.3}));}
  else if(id==="NĐ02"){city="Nửa Đêm";room(parts,{w:8.5,h:3.8,d:5.5,...ND});
    parts.push(P("console","box",0,0.85,-1.6,4.6,1.1,1.1,"#2c2140",{metal:.45}));
    for(let i=0;i<3;i++){parts.push(P("monitor"+i,"box",-1.7+i*1.7,2.15,-2.2,1.45,0.95,0.09,"#17110d"));
      parts.push(P("monitorScreen"+i,"plane",-1.7+i*1.7,2.15,-2.14,1.32,0.82,0.04,"#2a0f2e",{emissive:.8,label:["LỆNH ?","CHỮ → LỆNH","! ! !"][i],labelColor:"#ff8ad4"}));}
    for(let r=0;r<3;r++)for(let i=0;i<12;i++)parts.push(P(`key${r}.${i}`,"box",-1.95+i*0.355,1.46+r*0.02,-1.25+r*0.28,0.3,0.07,0.22,(r*12+i)%7===0?"#ff5fa2":"#4a3570",{emissive:(r*12+i)%7===0?.8:.15}));
    for(const s of[-1,1]){parts.push(P("speaker"+s,"box",s*3.5,1.7,-2.0,0.85,1.7,0.7,"#241b33",{metal:.4}));
      for(let i=0;i<3;i++)parts.push(P(`speakerCone${s}.${i}`,"disc",s*3.5,1.15+i*0.55,-1.63,0.5-i*0.08,0.5-i*0.08,0.06,"#9b5cff",{emissive:.55}));}
    const glyphs=["?","!",".",",",";",":"];
    glyphs.forEach((g,i)=>parts.push(P("magnetPunct"+i,"plane",-2.4+i*0.95,3.25,-2.6,0.55,0.7,0.05,"#ff5fa2",{label:g,labelColor:"#ffffff",emissive:.7})));}
  else if(id==="NĐ03"){city="Nửa Đêm";room(parts,{w:8,h:3.8,d:6,...ND});
    for(const sx of[-2.9,-1.45,1.45,2.9]){parts.push(P("jarShelf"+sx,"box",sx,1.5,-1.6,1.25,3.0,0.5,"#241b33"));
      for(let r=0;r<4;r++)for(let i=0;i<3;i++){
        parts.push(P(`jar${sx}.${r}.${i}`,"cylinder",sx-0.38+i*0.38,0.55+r*0.72,-1.3,0.27,0.52,0.27,"#bfe8ff",{opacity:.42}));
        parts.push(P(`jarGlow${sx}.${r}.${i}`,"sphere",sx-0.38+i*0.38,0.5+r*0.72,-1.3,0.17,0.3,0.17,["#57e6c9","#ffb15e","#ff8fab"][(r+i)%3],{emissive:.9,opacity:.85}));
        parts.push(P(`jarLid${sx}.${r}.${i}`,"disc",sx-0.38+i*0.38,0.84+r*0.72,-1.3,0.29,0.06,0.29,"#8a5a3b"));}}
    parts.push(P("hourglassBig","cone",0,1.15,-2.3,0.85,1.15,0.85,"#bfe8ff",{opacity:.45,r:[3.14,0,0]}));
    parts.push(P("hourglassBig2","cone",0,0.35,-2.3,0.85,1.15,0.85,"#bfe8ff",{opacity:.45}));
    parts.push(P("memorySand","cone",0,0.28,-2.3,0.55,0.5,0.55,"#57e6c9",{emissive:.9}));
    parts.push(P("aisleGlow","box",0,0.04,0.6,1.5,0.05,4.6,"#57e6c9",{emissive:.55,opacity:.7}));}
  else if(id==="NĐ04"){city="Nửa Đêm";room(parts,{w:9,h:4,d:6,...ND});
    parts.push(P("conveyor","box",0,0.72,0.4,7.2,0.28,1.25,"#4a3570",{metal:.55}));
    for(let i=0;i<12;i++)parts.push(P("roller"+i,"cylinder",-3.3+i*0.6,0.9,0.4,0.16,1.15,0.16,"#9aa7b4",{metal:.7,r:[1.57,0,0]}));
    for(let i=0;i<4;i++){const x=-2.7+i*1.8;
      parts.push(P("clonePod"+i,"capsule",x,1.75,0.4,0.85,1.5,0.8,"#bfe8ff",{opacity:.38}));
      parts.push(P("cloneFigure"+i,"capsule",x,1.62,0.4,0.52,1.15,0.45,i===3?"#ff8fab":"#ffb15e",{emissive:.35,r:[0,0,i===3?0.28:0]}));
      parts.push(P("cloneHead"+i,"sphere",x+(i===3?0.18:0),2.42,0.4,0.36,0.4,0.36,"#f2c49b"));}
    parts.push(P("furnace","box",-3.8,1.35,-1.9,1.7,2.7,1.3,"#3a2a2a",{metal:.5}));
    parts.push(P("furnaceMouth","box",-3.8,1.15,-1.22,1.05,1.25,0.08,"#ff7a2e",{emissive:1}));
    for(let i=0;i<4;i++)parts.push(P("furnaceBar"+i,"box",-4.2+i*0.27,1.15,-1.16,0.07,1.2,0.05,"#17110d",{metal:.6}));
    parts.push(P("chimney","cylinder",-3.8,3.15,-1.9,0.42,0.95,0.42,"#4a3570",{metal:.55}));
    shelf(parts,3.8,1.4,-2.1,1.3,3,["#ff7a2e","#9b5cff","#ffb15e"]);
    for(let i=0;i<6;i++)parts.push(P("spark"+i,"sphere",-3.8+((i*37)%10-5)/7,2.2+((i*13)%10)/8,-1.1,0.07,0.07,0.07,"#ffb15e",{emissive:1}));}
  else if(id==="NĐ05"){city="Nửa Đêm";room(parts,{w:9,h:4.2,d:6,...ND});
    // diamond window looking to Binh Minh
    parts.push(P("diamondWindow","prism",0,2.6,-2.92,2.6,2.1,0.14,"#ffd23e",{emissive:.75,r:[0,0,0.785]}));
    parts.push(P("diamondGlass","prism",0,2.6,-2.84,2.25,1.8,0.07,"#ffe9b0",{emissive:.95,opacity:.92,r:[0,0,0.785]}));
    parts.push(P("stage","box",0,0.32,-1.4,5.6,0.64,2.4,"#4a2566"));
    parts.push(P("podium","box",-1.7,1.05,-1.5,0.85,0.85,0.75,"#6e2440"));
    parts.push(P("gavel","cylinder",-1.55,1.62,-1.4,0.07,0.5,0.07,"#8a5a3b",{r:[0,0,1.1]}));
    parts.push(P("mayorChair","box",1.7,1.25,-1.7,1.0,1.35,0.85,"#ffd23e",{metal:.75,rough:.25}));
    parts.push(P("mayorChairBack","box",1.7,2.25,-2.05,1.05,1.15,0.18,"#ffd23e",{metal:.75}));
    parts.push(P("chairGem","sphere",1.7,2.95,-2.0,0.24,0.24,0.16,"#c9202e",{emissive:.7}));
    for(let i=0;i<4;i++){parts.push(P("bidSeat"+i,"box",-2.7+i*1.8,0.5,1.55,0.95,0.75,0.8,"#5b2a86"));
      parts.push(P("bidPaddle"+i,"plane",-2.7+i*1.8,1.28,1.35,0.5,0.42,0.04,"#fff8e6",{label:String((i+1)*100)}));}
    for(let i=0;i<10;i++)parts.push(P("goldCoin"+i,"disc",-0.4+((i*37)%10)/9,0.72,-0.7+((i*13)%10)/14,0.24,0.045,0.24,"#ffd23e",{metal:.85}));
    parts.push(P("auctionSign","plane",0,3.85,-2.85,3.8,0.52,0.05,"#2c1030",{label:"SÀN ĐẤU GIÁ",labelColor:"#ffd23e"}));}
  else if(id==="C01"){city="Giữa hai bờ";
    parts.push(P("river","box",0,-0.55,0,13,0.18,8,"#2e8aa8",{emissive:.25,rough:.2}));
    for(let i=0;i<10;i++)parts.push(P("wave"+i,"capsule",-5.4+i*1.2,-0.42,1.8+((i%3)-1)*1.5,0.85,0.14,0.3,"#bfe8ff",{opacity:.7}));
    parts.push(P("deck","box",0,0.55,0,10.5,0.42,2.3,"#f4f1e6",{metal:.3,rough:.35}));
    parts.push(P("deckStripeAmber","box",0,0.78,1.02,10.5,0.09,0.22,"#ffb15e",{emissive:.85}));
    parts.push(P("deckStripeJade","box",0,0.78,-1.02,10.5,0.09,0.22,"#37c8b4",{emissive:.85}));
    for(const s of[-1,1]){parts.push(P("rail"+s,"box",0,1.28,s*1.08,10.5,0.09,0.09,"#9aa7b4",{metal:.65}));
      for(let i=0;i<11;i++)parts.push(P(`railPost${s}.${i}`,"cylinder",-5+i,1.02,s*1.08,0.045,0.55,0.045,"#9aa7b4",{metal:.65}));}
    for(const x of[-3.6,3.6]){parts.push(P("pylon"+x,"box",x,1.9,0,0.55,3.4,0.55,x<0?"#f7ead0":"#5b2a86",{metal:.35}));
      parts.push(P("pylonCap"+x,"cone",x,3.85,0,0.75,0.55,0.75,x<0?"#ffb15e":"#9b5cff",{emissive:.6}));
      for(let i=0;i<5;i++)parts.push(P(`cable${x}.${i}`,"cylinder",x+(x<0?1:-1)*(0.7+i*0.62),2.45-i*0.24,0,0.028,1.55,0.028,"#e8edf2",{metal:.6,r:[0,0,(x<0?-1:1)*(0.95-i*0.13)]}));}
    parts.push(P("guardBooth","box",0,1.45,0.72,1.25,1.45,0.95,"#e8edf2",{metal:.3}));
    parts.push(P("boothWindow","plane",0,1.68,1.21,0.95,0.62,0.04,"#bfe8ff",{emissive:.6}));
    parts.push(P("boothRoof","prism",0,2.38,0.72,1.5,0.42,1.15,"#c96a2e"));
    parts.push(P("actorMount","cylinder",0,0.92,-0.45,0.85,0.3,0.85,"#2a4256",{metal:.55,label:"NV13"}));
    for(const x of[-2.2,2.2]){parts.push(P("pier"+x,"box",x,-0.05,0,0.85,1.15,1.7,"#8a97a5"));
      parts.push(P("pierFoot"+x,"disc",x,-0.52,0,1.5,0.18,2.1,"#6b7a88"));}
    parts.push(P("splitSign","plane",-1.55,1.55,1.16,1.25,0.55,0.05,"#fff8e6",{label:"TÁCH HỘ →"}));
    parts.push(P("chessDeck","box",2.1,0.85,-0.55,1.15,0.08,1.15,"#6b4226"));
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)parts.push(P(`deckSq${i}.${j}`,"box",1.68+i*0.28,0.92,-0.97+j*0.28,0.26,0.03,0.26,(i+j)%2?"#2a2430":"#f4f1e6"));
    parts.push(P("bankBM","box",-6.3,0.35,0,2.2,1.15,4.6,"#e8dcc3"));
    parts.push(P("bankND","box",6.3,0.35,0,2.2,1.15,4.6,"#3a2758"));
    parts.push(P("bankHouseBM","box",-6.5,1.55,-1.2,1.5,1.5,1.4,"#f7ead0"));
    parts.push(P("bankRoofBM","prism",-6.5,2.55,-1.2,1.75,0.6,1.6,"#e07840"));
    parts.push(P("bankTowerND","box",6.5,2.1,-1.2,1.25,3.3,1.25,"#5b2a86",{emissive:.25}));
    parts.push(P("bankTowerTop","cone",6.5,4.15,-1.2,1.05,0.9,1.05,"#9b5cff",{emissive:.7}));
    slots=[[-2.4,0.76,0],[0,0.76,0.35],[2.4,0.76,0]];}
  // foreground layer + lights + cameras (all settings)
  parts.push(P("fgLeft","capsule",-3.9,0.75,2.6,0.55,1.6,0.5,city==="Nửa Đêm"?"#241b33":"#cfe0c8",{opacity:.92}));
  parts.push(P("fgRight","capsule",3.9,0.65,2.6,0.48,1.35,0.45,city==="Nửa Đêm"?"#2c2140":"#e6d9bd",{opacity:.92}));
  const lights=[{name:"key",type:"directional",color:city==="Nửa Đêm"?"#ffb15e":"#fff1cf",intensity:1.25,position:[4,6,5]},
    {name:"rim",type:"directional",color:city==="Nửa Đêm"?"#9b5cff":"#37c8b4",intensity:0.8,position:[-5,4,-4]},
    {name:"fill",type:"ambient",color:"#ffffff",intensity:0.42,position:[0,3,6]}];
  cameras=[{name:"wide",position:[0,2.2,9.5],lookAt:[0,1.3,0],fov:42},
    {name:"close",position:[2.6,1.8,4.6],lookAt:[0,1.35,0],fov:34},
    {name:"lowHero",position:[-3.2,0.7,5.4],lookAt:[0,1.7,0],fov:38}];
  return {parts,city,slots,cameras,lights,layers:{background:"backWall/sky",mid:"slots",foreground:"fgLeft/fgRight"}};
}

export function buildGenericSetting(asset){
  const parts=[];const name=(asset.ten+" "+(asset.mota||"")).toLowerCase();
  const dark=/nửa đêm|tháp tím|hắc ước|quỷ bút|dạ hồn|hỏa nanh|lão nuốt|ma |hồn|đêm|tím/.test(name);
  const city=dark?"Nửa Đêm":"Bình Minh";
  const pal=dark?{wall:"#3a2758",floor:"#2c2140",accent:"#9b5cff"}:{wall:"#f7ead0",floor:"#d9b98a",accent:"#37c8b4"};
  room(parts,{w:8.5,h:3.8,d:5.5,...pal,...(/nhà|lễ đường|trường|mẫu giáo/.test(name)?{roof:dark?"#4a2566":"#e07840"}:{})});
  window_(parts,-2.6,2.2,-2.68,1.35,1.6,dark?"#ffb15e":"#bfe8ff");
  window_(parts,2.6,2.2,-2.68,1.35,1.6,dark?"#c9b8ff":"#fff3b0");
  parts.push(P("setSign","plane",0,3.35,-2.62,4.4,0.55,0.05,dark?"#2c1030":"#2a4256",
    {label:asset.ten.slice(0,34),labelColor:dark?"#ffe9b0":"#fff3b0"}));
  tableSet(parts,-1.6,-0.7,dark?"#3a2a4a":"#8a5a3b");
  shelf(parts,3.35,1.35,-2.15,1.25,4,dark?["#9b5cff","#ffb15e","#5b2a86","#c9202e"]:["#e23a3a","#37c8b4","#ffd23e","#ff8fab"]);
  // themed hero set piece by keyword
  const hero=(label,c)=>{parts.push(P("heroBase","box",1.55,0.5,-1.5,1.7,1.0,1.1,c,{metal:.3}));
    parts.push(P("heroTop","sphere",1.55,1.45,-1.5,0.95,0.85,0.85,c,{emissive:.35}));
    parts.push(P("heroSign","plane",1.55,0.62,-0.92,1.35,0.42,0.04,"#fff8e6",{label}));};
  if(/bệnh viện|phòng khám|siêu âm/.test(name)){parts.push(P("examBed","box",1.4,0.72,-1.4,2.5,0.5,1.1,"#e8f4f2"));
    parts.push(P("examPillow","capsule",0.45,1.05,-1.4,0.55,0.22,0.8,"#ffffff"));
    parts.push(P("crossSign","plane",1.4,2.5,-2.6,0.85,0.85,0.05,"#ffffff",{label:"✚",labelColor:"#e23a3a"}));}
  else if(/ngân hàng|siêu thị|chợ|quán|gara|bưu điện/.test(name)){hero("₫","#ffb15e");
    for(let i=0;i<6;i++)parts.push(P("coinStack"+i,"disc",0.9+i*0.24,1.06,-1.15,0.2,0.05,0.2,"#ffd23e",{metal:.85}));}
  else if(/trường|mẫu giáo|phòng thi|hội trường/.test(name)){parts.push(P("board","box",0,2.0,-2.66,3.6,1.45,0.1,"#2e5a45"));
    parts.push(P("boardText","plane",0,2.0,-2.59,3.3,1.2,0.03,"#356b52",{label:"HAI THÀNH PHỐ",labelColor:"#ffffff"}));}
  else if(/hồ|sông|biển|bến|cầu/.test(name)){parts.push(P("water","box",0,0.06,1.9,8.5,0.1,1.7,"#37b6c8",{emissive:.3}));
    for(let i=0;i<6;i++)parts.push(P("wave"+i,"capsule",-3.2+i*1.3,0.16,1.9,0.8,0.13,0.28,"#bfe8ff",{opacity:.75}));
    parts.push(P("miniBridge","box",0,0.55,1.9,4.6,0.24,0.9,"#f4f1e6"));}
  else if(/xưởng|mỏ|kho|gara|phòng máy/.test(name)){hero("⚙","#4a5266");
    parts.push(P("conveyor","box",-0.6,0.55,1.15,4.8,0.3,1.0,"#4a3570",{metal:.55}));
    for(let i=0;i<8;i++)parts.push(P("roller"+i,"cylinder",-2.6+i*0.58,0.74,1.15,0.15,0.9,0.15,"#9aa7b4",{metal:.7,r:[1.57,0,0]}));}
  else if(/vũ trụ|sao|mặt trăng|phi thuyền|ngoài hành tinh/.test(name)){
    for(let i=0;i<18;i++)parts.push(P("setStar"+i,"sphere",-3.6+(i*37%72)/10,1.6+(i*13%20)/10,-2.45,0.07,0.07,0.07,"#fff3b0",{emissive:1}));
    parts.push(P("setPlanet","sphere",2.3,2.35,-2.2,0.95,0.95,0.95,"#ff9d76",{emissive:.4}));
    parts.push(P("setPlanetRing","torus",2.3,2.35,-2.2,1.5,0.5,0.08,"#ffd23e",{r:[1.15,0,0.2],metal:.5}));}
  else if(/lễ đường|cưới|tiệc|sân khấu|hội/.test(name)){
    for(const sx of[-1.7,1.7])parts.push(P("archPost"+sx,"box",sx,1.25,-1.7,0.2,2.5,0.24,"#57a773"));
    parts.push(P("archTop","torus",0,2.35,-1.7,3.5,1.5,0.16,"#2e7d4f"));
    for(let i=0;i<11;i++){const a=i/10*Math.PI;parts.push(P("archFlower"+i,"sphere",Math.cos(a)*1.75,1.6+Math.sin(a)*1.15,-1.55,0.2,0.2,0.16,["#ff8fab","#ffd23e","#37c8b4"][i%3],{emissive:.4}));}}
  else hero(asset.ten.split(" ")[0],"#37c8b4");
  for(let i=0;i<6;i++)parts.push(P("setLamp"+i,"sphere",-3.4+i*1.36,3.15,-0.9,0.13,0.15,0.13,dark?"#ffb15e":"#fff3b0",{emissive:1}));
  parts.push(P("fgLeft","capsule",-3.9,0.75,2.6,0.55,1.6,0.5,dark?"#241b33":"#cfe0c8",{opacity:.92}));
  parts.push(P("fgRight","capsule",3.9,0.65,2.6,0.48,1.35,0.45,dark?"#2c2140":"#e6d9bd",{opacity:.92}));
  return {parts,city,slots:[[-1.5,0,0.7],[0,0,1.0],[1.5,0,0.7]],
    cameras:[{name:"wide",position:[0,2.2,9.5],lookAt:[0,1.3,0],fov:42},
      {name:"close",position:[2.6,1.8,4.6],lookAt:[0,1.35,0],fov:34},
      {name:"lowHero",position:[-3.2,0.7,5.4],lookAt:[0,1.7,0],fov:38}],
    lights:[{name:"key",type:"directional",color:dark?"#ffb15e":"#fff1cf",intensity:1.25,position:[4,6,5]},
      {name:"rim",type:"directional",color:dark?"#9b5cff":"#37c8b4",intensity:0.8,position:[-5,4,-4]},
      {name:"fill",type:"ambient",color:"#ffffff",intensity:0.42,position:[0,3,6]}],
    layers:{background:"backWall/sky",mid:"slots",foreground:"fgLeft/fgRight"}};
}
