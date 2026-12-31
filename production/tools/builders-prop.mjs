// Prop / story-object builder: semantic composite geometry per Vietnamese name.
import {P} from "./builders-character.mjs";
export function seeded(id){let h=2166136261;for(const c of id){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
  return ()=>{h=(h*1103515245+12345)&0x7fffffff;return h/0x7fffffff;};}
const PAL=["#c96a2e","#37c8b4","#ffb15e","#7b5cff","#e23a6e","#3a6ea5","#57a773","#ffd23e","#ff7a5c","#2e3a5c"];
function base(parts,c="#8a6a4a"){parts.push(P("base","box",0,0.05,0,0.9,0.1,0.7,c));
  parts.push(P("shadowTrim","box",0,0.11,0,0.94,0.03,0.74,"#2a2430"));}
function legs(parts,w=0.7,h=0.55,c="#6b4226"){for(const x of[-w/2,w/2])for(const z of[-0.24,0.24])
  parts.push(P(`leg${x>0?"R":"L"}${z>0?"F":"B"}`,"cylinder",x,h/2,z,0.06,h,0.06,c));}
function screen(parts,x,y,z,w,h,label,c="#12303a"){parts.push(P("screenFrame","box",x,y,z,w+0.06,h+0.06,0.05,"#2a2430"));
  parts.push(P("screen","plane",x,y,z+0.035,w,h,0.02,c,{emissive:.55,label,labelColor:"#bff3ff"}));}
function dials(parts,y,z,n=3,rnd){for(let i=0;i<n;i++){const x=(i-(n-1)/2)*0.2;
  parts.push(P("dial"+i,"disc",x,y,z,0.13,0.13,0.04,"#f4f1e6",{metal:.4}));
  parts.push(P("dialNeedle"+i,"box",x,y+0.02,z+0.03,0.018,0.09,0.015,"#e23a3a",{r:[0,0,rnd()*2-1]}));}}
function buttons(parts,y,z,n=4){for(let i=0;i<n;i++)parts.push(P("button"+i,"sphere",(i-(n-1)/2)*0.14,y,z,0.07,0.05,0.05,PAL[i%PAL.length],{emissive:.5}));}
function paper(parts,w=0.55,h=0.75,label="§",c="#f7ead0",x=0,y=0.55,z=0){
  parts.push(P("paper","plane",x,y,z,w,h,0.02,c,{label,labelColor:"#5a4632"}));
  for(let i=0;i<4;i++)parts.push(P("paperLine"+i,"box",x,y+h*0.28-i*h*0.16,z+0.015,w*0.72,0.018,0.008,"#9a8a72"));
  parts.push(P("paperSeal","disc",x+w*0.3,y-h*0.32,z+0.02,0.1,0.1,0.02,"#c9202e"));}
function creature(parts,kind,rnd){
  const bodyC={turtle:"#57a773",dog:"#e8dcc3",chicken:"#ffffff",dragon:"#c93a3a",unicorn:"#f4f1e6",
    horse:"#8a5a3b",duck:"#ffd23e",snail:"#ffb15e",monster:"#7b5cff",soldier:"#e8dcc3",robot:"#cfd6dd"}[kind]||"#57a773";
  const big=kind==="dragon"||kind==="horse"||kind==="unicorn";
  parts.push(P("body","capsule",0,big?0.85:0.55,0,big?1.35:0.85,big?0.8:0.55,0.62,bodyC,{joint:"spine"}));
  parts.push(P("belly","capsule",0.05,big?0.68:0.42,0.16,big?1.0:0.62,0.45,0.42,"#fff3d6"));
  parts.push(P("head","sphere",big?0.82:0.52,big?1.25:0.88,0,0.46,0.48,0.44,bodyC,{joint:"head"}));
  for(const s of[-1,1]){parts.push(P("eye"+s,"sphere",(big?0.92:0.6),(big?1.34:0.96),s*0.17,0.09,0.1,0.05,"#ffffff"));
    parts.push(P("iris"+s,"sphere",(big?0.95:0.63),(big?1.34:0.96),s*0.21,0.05,0.06,0.03,kind==="monster"?"#ff2e88":"#2a2018",{emissive:kind==="monster"?.7:.1}));
    parts.push(P("brow"+s,"box",(big?0.92:0.6),(big?1.46:1.07),s*0.17,0.13,0.035,0.05,"#2a2018",{r:[0,0,kind==="monster"||kind==="dragon"?-0.45:0.1]}));
    parts.push(P("legF"+s,"capsule",0.32,0.24,s*0.22,0.15,0.48,0.15,bodyC,{joint:s<0?"hip.L":"hip.R"}));
    parts.push(P("legB"+s,"capsule",-0.32,0.24,s*0.22,0.16,0.48,0.16,bodyC,{joint:s<0?"knee.L":"knee.R"}));
    parts.push(P("footF"+s,"box",0.38,0.04,s*0.22,0.24,0.08,0.16,"#2a2430"));
    parts.push(P("footB"+s,"box",-0.26,0.04,s*0.22,0.24,0.08,0.16,"#2a2430"));}
  if(kind==="turtle"){parts.push(P("shell","sphere",-0.05,0.78,0,0.95,0.55,0.8,"#2e6b45"));
    for(let i=0;i<5;i++)parts.push(P("shellPlate"+i,"disc",-0.35+i*0.18,1.02,0,0.15,0.06,0.3,"#57a773"));}
  if(kind==="dog"){for(const s of[-1,1])parts.push(P("ear"+s,"capsule",0.42,0.92,s*0.24,0.1,0.34,0.06,"#c98a5e",{r:[s*0.4,0,0]}));
    parts.push(P("snout","box",0.78,0.8,0,0.3,0.2,0.26,"#fff3d6"));parts.push(P("nose","sphere",0.94,0.86,0,0.09,0.08,0.09,"#2a2018"));
    parts.push(P("tail","capsule",-0.55,0.72,0,0.08,0.42,0.08,bodyC,{r:[0,0,0.9]}));}
  if(kind==="chicken"||kind==="duck"){parts.push(P("beak","cone",0.82,0.86,0,0.16,0.3,0.2,"#ffb15e",{r:[0,0,-1.57]}));
    if(kind==="chicken"){for(let i=0;i<3;i++)parts.push(P("comb"+i,"sphere",0.48+i*0.09,1.16,0,0.1,0.13,0.06,"#e23a3a"));
      parts.push(P("tailFeathers","cone",-0.55,0.78,0,0.3,0.55,0.12,"#ffb15e",{r:[0,0,0.8]}));}
    for(const s of[-1,1])parts.push(P("wing"+s,"capsule",-0.02,0.6,s*0.36,0.55,0.34,0.08,kind==="duck"?"#ffe98a":"#f2ead8",{r:[s*0.5,0,0.15]}));}
  if(kind==="dragon"){for(const s of[-1,1]){parts.push(P("horn"+s,"cone",0.68,1.62,s*0.18,0.09,0.36,0.09,"#fff6e0",{r:[s*0.3,0,-0.4]}));
      parts.push(P("wing"+s,"plane",-0.15,1.25,s*0.62,0.95,0.6,0.04,"#ff7a5c",{opacity:.9,r:[s*0.7,0,0.3]}));}
    parts.push(P("tail","cone",-1.05,0.8,0,0.4,1.25,0.36,bodyC,{r:[0,0,1.8]}));
    for(let i=0;i<6;i++)parts.push(P("spike"+i,"cone",-0.6+i*0.26,1.32,0,0.13,0.28,0.08,"#ffd23e"));
    parts.push(P("fireBreath","cone",1.35,1.12,0,0.34,0.75,0.3,"#ff7a2e",{emissive:1,opacity:.85,r:[0,0,-1.57]}));}
  if(kind==="unicorn"){parts.push(P("horn","cone",0.95,1.55,0,0.09,0.5,0.09,"#ffd23e",{metal:.7,emissive:.4,r:[0,0,-0.5]}));
    for(let i=0;i<5;i++)parts.push(P("mane"+i,"capsule",0.62-i*0.13,1.3-i*0.1,0,0.12,0.4,0.08,PAL[i]));}
  if(kind==="horse"){parts.push(P("mane","capsule",0.55,1.18,0,0.18,0.75,0.1,"#3a2a20",{r:[0,0,0.45]}));
    parts.push(P("tail","capsule",-0.78,0.82,0,0.12,0.7,0.12,"#3a2a20",{r:[0,0,0.35]}));
    parts.push(P("directorCap","disc",0.82,1.56,0,0.42,0.07,0.42,"#2a2430"));}
  if(kind==="snail"){parts.push(P("shell","sphere",-0.18,0.72,0,0.72,0.72,0.5,"#e23a6e"));
    parts.push(P("shellSpiral","ring",-0.18,0.72,0.27,0.44,0.44,0.07,"#ffd9e8"));
    for(const s of[-1,1]){parts.push(P("stalk"+s,"cylinder",0.58,1.12,s*0.12,0.035,0.34,0.035,bodyC,{r:[s*0.3,0,-0.2]}));
      parts.push(P("stalkEye"+s,"sphere",0.64,1.32,s*0.17,0.09,0.09,0.09,"#2a2018"));}}
  if(kind==="monster"){for(let i=0;i<7;i++){const a=i/7*Math.PI*2;
      parts.push(P("spike"+i,"cone",Math.cos(a)*0.42,0.85+Math.sin(a)*0.34,0,0.1,0.3,0.08,"#3a2566",{r:[0,0,-a+1.57]}));}
    parts.push(P("mouth","box",0.62,0.72,0.2,0.3,0.16,0.06,"#3a0a1a"));
    for(let i=0;i<5;i++)parts.push(P("fang"+i,"cone",0.5+i*0.07,0.62,0.24,0.035,0.11,0.035,"#fff6e0",{r:[3.14,0,0]}));}
  if(kind==="robot"){parts.push(P("antenna","cylinder",0.52,1.3,0,0.03,0.34,0.03,"#9aa7b4",{metal:.7}));
    parts.push(P("antennaBall","sphere",0.52,1.52,0,0.09,0.09,0.09,"#ff5fa2",{emissive:.9}));
    screen(parts,0,0.62,0.34,0.44,0.3,"♥");parts.push(P("wheel","torus",0,0.24,0,0.5,0.5,0.14,"#2a2430"));}
  if(kind==="soldier"){parts.push(P("hat","cone",0.52,1.22,0,0.42,0.36,0.42,"#c93a3a"));
    parts.push(P("rifle","box",0.55,0.62,0.34,0.65,0.07,0.07,"#6b4226",{r:[0,0,0.25]}));}
}
function food(parts,name,rnd){
  base(parts,"#d9c9a8");
  if(/bánh kem|bánh cưới/.test(name)){const tiers=/nhiều tầng/.test(name)?4:3;
    for(let i=0;i<tiers;i++){parts.push(P("cakeTier"+i,"cylinder",0,0.28+i*0.24,0,1.0-i*0.18,0.24,1.0-i*0.18,i%2?"#ffd9e8":"#fff3d6"));
      for(let j=0;j<6;j++){const a=j/6*Math.PI*2;parts.push(P(`berry${i}.${j}`,"sphere",Math.cos(a)*(0.42-i*0.08),0.43+i*0.24,Math.sin(a)*(0.42-i*0.08),0.07,0.07,0.07,"#e23a3a"));}}
    parts.push(P("candle","cylinder",0,0.35+tiers*0.24,0,0.045,0.24,0.045,"#37c8b4"));
    parts.push(P("flame","cone",0,0.56+tiers*0.24,0,0.07,0.16,0.07,"#ffb15e",{emissive:1}));return;}
  if(/phở|súp|mì|nồi|lẩu|chảo|ấm/.test(name)){
    parts.push(P("pot","cylinder",0,0.42,0,0.95,0.55,0.95,/trong suốt/.test(name)?"#bfe8ff":"#4a5266",{metal:.55,opacity:/trong suốt/.test(name)?.45:1}));
    parts.push(P("soup","disc",0,0.71,0,0.86,0.06,0.86,"#ffb15e",{emissive:.25}));
    for(let i=0;i<5;i++)parts.push(P("herb"+i,"sphere",(rnd()-0.5)*0.6,0.76,(rnd()-0.5)*0.6,0.09,0.04,0.09,"#57a773"));
    for(const s of[-1,1])parts.push(P("handle"+s,"torus",s*0.52,0.5,0,0.2,0.2,0.05,"#2a2430",{r:[0,1.57,0]}));
    parts.push(P("steam1","capsule",-0.15,1.05,0,0.1,0.45,0.08,"#ffffff",{opacity:.45}));
    parts.push(P("steam2","capsule",0.18,1.12,0,0.08,0.5,0.07,"#ffffff",{opacity:.35}));
    if(/chảo/.test(name))parts.push(P("panHandle","box",0.75,0.45,0,0.6,0.06,0.12,"#2a2430"));
    return;}
  if(/kem|kẹo/.test(name)){parts.push(P("cone","cone",0,0.38,0,0.42,0.75,0.42,"#c98a5e",{r:[3.14,0,0]}));
    parts.push(P("scoop","sphere",0,0.88,0,0.52,0.5,0.52,/kẹo/.test(name)?"#ff8fab":"#ffd9e8"));
    parts.push(P("scoop2","sphere",0.14,1.12,0,0.36,0.34,0.36,"#bff3ff"));
    parts.push(P("cherry","sphere",0,1.34,0,0.11,0.11,0.11,"#e23a3a"));return;}
  if(/dưa hấu|sầu riêng|trứng/.test(name)){
    parts.push(P("fruit","sphere",0,0.55,0,0.95,0.8,0.8,/sầu/.test(name)?"#8a9a3a":/trứng/.test(name)?"#fff3d6":"#2e7d4f"));
    if(/dưa/.test(name))for(let i=0;i<4;i++)parts.push(P("stripe"+i,"torus",0,0.55,0,0.92-i*0.04,0.78,0.045,"#17452c",{r:[0,i*0.5,0]}));
    if(/sầu/.test(name))for(let i=0;i<14;i++){const a=rnd()*6.28,b=rnd()*3.14;
      parts.push(P("spike"+i,"cone",Math.cos(a)*0.45,0.55+Math.cos(b)*0.36,Math.sin(a)*0.38,0.07,0.18,0.07,"#6b7a2e"));}
    parts.push(P("stem","cylinder",0,1.02,0,0.05,0.22,0.05,"#6b4226",{r:[0,0,0.3]}));return;}
  if(/gà|đĩa|thực đơn|buffet|xúc xích/.test(name)){
    parts.push(P("plate","disc",0,0.2,0,1.05,0.09,1.05,"#f4f1e6"));
    parts.push(P("dish","sphere",0,0.42,0,0.72,0.45,0.6,/xúc xích/.test(name)?"#c96a4a":"#e8a34a"));
    for(let i=0;i<6;i++)parts.push(P("garnish"+i,"sphere",(rnd()-0.5)*0.55,0.62,(rnd()-0.5)*0.45,0.08,0.06,0.08,PAL[i]));
    if(/xúc xích/.test(name))for(let i=0;i<4;i++)parts.push(P("sausage"+i,"capsule",-0.3+i*0.2,0.72,0,0.11,0.42,0.11,"#a34a2e",{r:[0,0,0.5]}));
    return;}
  parts.push(P("plate","disc",0,0.2,0,1.0,0.09,1.0,"#f4f1e6"));
  parts.push(P("dish","sphere",0,0.45,0,0.7,0.5,0.65,PAL[Math.floor(rnd()*PAL.length)]));
  for(let i=0;i<5;i++)parts.push(P("topping"+i,"sphere",(rnd()-0.5)*0.5,0.72,(rnd()-0.5)*0.45,0.09,0.08,0.09,PAL[i]));
}
function machine(parts,name,rnd,label){
  const c=PAL[Math.floor(rnd()*PAL.length)];
  base(parts,"#4a5266");
  const bw=0.88+(name.length%5)*0.045,bh=0.95+(name.length%4)*0.07;
  parts.push(P("body","box",0,0.68,0,bw,bh,0.72,c,{metal:.3,rough:.4}));
  parts.push(P("bodyTrim","box",0,1.24,0,1.0,0.1,0.76,"#2a2430"));
  screen(parts,0,0.92,0.37,0.62,0.42,label);
  dials(parts,0.52,0.38,3,rnd);buttons(parts,0.3,0.38,4);
  parts.push(P("leverBase","sphere",0.56,0.55,0.15,0.11,0.11,0.11,"#2a2430"));
  parts.push(P("lever","cylinder",0.62,0.82,0.15,0.035,0.55,0.035,"#cfd6dd",{metal:.7,r:[0,0,-0.35]}));
  parts.push(P("leverKnob","sphere",0.72,1.1,0.15,0.09,0.09,0.09,"#e23a3a",{emissive:.4}));
  for(const s of[-1,1]){parts.push(P("pipe"+s,"cylinder",s*0.42,1.45,-0.1,0.09,0.45,0.09,"#9aa7b4",{metal:.65}));
    parts.push(P("vent"+s,"box",s*0.3,0.18,0.37,0.3,0.14,0.03,"#2a2430"));}
  parts.push(P("antenna","cylinder",-0.35,1.62,-0.15,0.025,0.55,0.025,"#cfd6dd",{metal:.7,r:[0,0,0.25]}));
  parts.push(P("antennaLight","sphere",-0.42,1.92,-0.15,0.08,0.08,0.08,"#ff5fa2",{emissive:1}));
  for(const x of[-0.34,0.34])parts.push(P("wheel"+x,"torus",x,0.13,0.3,0.24,0.24,0.09,"#20242c"));
  if(/cổng|vệ tinh|điều hòa|khoan|động cơ|thang máy/.test(name)){
    parts.push(P("topUnit","box",0,1.55,0,0.7,0.4,0.55,"#e8edf2",{metal:.4}));
    for(let i=0;i<4;i++)parts.push(P("fin"+i,"box",-0.27+i*0.18,1.55,0.3,0.08,0.32,0.03,"#9aa7b4",{metal:.6}));}
}
export function buildProp(asset){
  const name=asset.ten.toLowerCase(), rnd=seeded(asset.id), parts=[];
  const label=asset.id.replace(/[0-9]/g,"")+"·"+asset.ten.split(" ").slice(0,2).join(" ");
  let kind="prop", states=["idle","active"], attach={"hand.R":[0.42,0.95,0.1],"hand.L":[-0.42,0.95,0.1]};
  const has=re=>re.test(name);
  if(has(/rùa/))creature(parts,"turtle",rnd);
  else if(has(/chó/))creature(parts,"dog",rnd);
  else if(has(/gà máy|gà /))creature(parts,"chicken",rnd);
  else if(has(/rồng/))creature(parts,"dragon",rnd);
  else if(has(/kỳ lân/))creature(parts,"unicorn",rnd);
  else if(has(/ngựa/))creature(parts,"horse",rnd);
  else if(has(/vịt/))creature(parts,"duck",rnd);
  else if(has(/ốc sên/))creature(parts,"snail",rnd);
  else if(has(/quái vật|miệng biết cãi|miệng máy/))creature(parts,"monster",rnd);
  else if(has(/lính giấy/))creature(parts,"soldier",rnd);
  else if(has(/robot/))creature(parts,"robot",rnd);
  else if(has(/quân cờ/)){base(parts,"#6b4226");
    parts.push(P("chessBase","cylinder",0,0.22,0,0.62,0.22,0.62,"#2a2430"));
    parts.push(P("chessBody","cone",0,0.68,0,0.5,0.72,0.5,"#f4f1e6"));
    parts.push(P("chessCollar","torus",0,0.92,0,0.36,0.14,0.1,"#ffd23e",{metal:.6,r:[1.35,0,0]}));
    parts.push(P("chessHead","sphere",0,1.22,0,0.34,0.36,0.34,"#f4f1e6"));
    parts.push(P("chessCrossV","box",0,1.52,0,0.07,0.3,0.07,"#ffd23e",{metal:.7}));
    parts.push(P("chessCrossH","box",0,1.56,0,0.22,0.07,0.07,"#ffd23e",{metal:.7}));
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)parts.push(P(`boardSq${i}.${j}`,"box",-0.57+i*0.38,0.13,-0.57+j*0.38,0.36,0.04,0.36,(i+j)%2?"#2a2430":"#f4f1e6"));
    parts.push(P("blackPawnBase","cylinder",0.52,0.24,0.42,0.34,0.16,0.34,"#17110d"));
    parts.push(P("blackPawnBody","cone",0.52,0.55,0.42,0.3,0.48,0.3,"#2a2430"));
    parts.push(P("blackPawnHead","sphere",0.52,0.9,0.42,0.24,0.26,0.24,"#17110d"));}
  else if(has(/chiếu ngồi|chiếu/)){parts.push(P("mat","box",0,0.06,0,1.7,0.07,1.15,"#e0c184"));
    for(let i=0;i<9;i++)parts.push(P("matWeave"+i,"box",-0.76+i*0.19,0.105,0,0.09,0.025,1.12,i%2?"#c9a35e":"#f0d9a0"));
    for(let i=0;i<5;i++)parts.push(P("matStripe"+i,"box",0,0.11,-0.46+i*0.23,1.68,0.02,0.07,i%2?"#c93a3a":"#37c8b4"));
    parts.push(P("matRoll","cylinder",0.92,0.16,0,0.24,1.12,0.24,"#e0c184",{r:[1.57,0,0]}));}
  else if(has(/đĩa tiệc|đĩa/)){base(parts,"#d9c9a8");
    parts.push(P("plate","disc",0,0.22,0,1.15,0.1,1.15,"#ffffff"));
    parts.push(P("plateRim","ring",0,0.27,0,1.12,1.12,0.06,"#ffd23e",{metal:.5,r:[1.57,0,0]}));
    parts.push(P("plateWell","disc",0,0.28,0,0.78,0.05,0.78,"#f2ead8"));
    for(let i=0;i<6;i++){const a=i/6*6.28;parts.push(P("partyBite"+i,"sphere",Math.cos(a)*0.3,0.4,Math.sin(a)*0.3,0.17,0.15,0.17,PAL[i]));}}
  else if(has(/bánh|phở|súp|mì|nồi|lẩu|chảo|ấm trà|kem|kẹo|dưa hấu|sầu riêng|trứng|đĩa gà|thực đơn|buffet|xúc xích|tô |cơm|gia vị|hộp cơm|bộ đồ ăn|bát/))food(parts,name,rnd);
  else if(has(/xe máy/)){ // motorbike with two clocks (DC05)
    for(const x of[-0.55,0.55]){parts.push(P("wheel"+x,"torus",x,0.34,0,0.62,0.62,0.16,"#20242c"));
      parts.push(P("hub"+x,"disc",x,0.34,0.09,0.2,0.2,0.05,"#cfd6dd",{metal:.7}));}
    parts.push(P("frame","capsule",0,0.62,0,1.0,0.34,0.3,"#c93a3a",{metal:.35,r:[0,0,0.08]}));
    parts.push(P("tank","capsule",0.18,0.82,0,0.55,0.3,0.34,"#e23a3a",{metal:.4,rough:.3}));
    parts.push(P("seat","box",-0.32,0.86,0,0.55,0.12,0.3,"#2a2018"));
    parts.push(P("fork","cylinder",0.52,0.72,0,0.06,0.75,0.06,"#cfd6dd",{metal:.7,r:[0,0,-0.35]}));
    parts.push(P("handlebar","cylinder",0.42,1.08,0,0.045,0.62,0.045,"#2a2430",{r:[1.57,0,0]}));
    parts.push(P("headlamp","sphere",0.62,0.95,0,0.17,0.17,0.17,"#fff3b0",{emissive:.9}));
    for(const s of[-1,1]){parts.push(P("clock"+s,"disc",0.4,1.18,s*0.18,0.19,0.19,0.05,"#f4f1e6",{label:s<0?"7:00":"7:05"}));
      parts.push(P("mirror"+s,"disc",0.36,1.32,s*0.34,0.13,0.16,0.03,"#bfe8ff",{metal:.6}));
      parts.push(P("exhaust"+s,"cylinder",-0.45,0.42,s*0.17,0.09,0.62,0.09,"#9aa7b4",{metal:.7,r:[0,0,1.45]}));}
    parts.push(P("engine","box",0,0.42,0,0.42,0.34,0.36,"#4a5266",{metal:.6}));
    states=["parked","riding","aging","young"];attach={"seat":[0,0.95,0],"handlebar":[0.42,1.08,0]};}
  else if(has(/xe buýt|tàu|đĩa bay|phi thuyền|vệ tinh/)){
    const c=has(/vệ tinh/)?"#cfd6dd":has(/đĩa bay/)?"#9aa7b4":"#ffb15e";
    parts.push(P("hull","capsule",0,0.72,0,1.7,0.72,0.78,c,{metal:.45,rough:.3}));
    for(let i=0;i<5;i++)parts.push(P("window"+i,"box",-0.6+i*0.3,0.82,0.4,0.2,0.26,0.03,"#bfe8ff",{emissive:.5}));
    parts.push(P("roof","box",0,1.12,0,1.45,0.12,0.66,"#2a4256"));
    for(const x of[-0.55,0.55])parts.push(P("wheel"+x,"torus",x,0.26,0.3,0.46,0.46,0.14,"#20242c"));
    if(has(/vệ tinh|đĩa bay|phi thuyền/)){for(const s of[-1,1])parts.push(P("solarWing"+s,"plane",s*1.15,0.85,0,0.85,0.42,0.04,"#2e3a8a",{metal:.5,emissive:.3}));
      parts.push(P("dome","sphere",0,1.18,0,0.62,0.42,0.62,"#bfe8ff",{opacity:.5}));}
    states=["idle","moving","doorsOpen"];}
  else if(has(/khăn bàn|khăn trải/)){legs(parts,1.05,0.7,"#6b4226");
    parts.push(P("clothTop","box",0,0.8,0,1.5,0.07,0.95,"#fff8e6"));
    parts.push(P("clothDrapeF","plane",0,0.52,0.49,1.5,0.55,0.03,"#ffd9e8"));
    parts.push(P("clothDrapeB","plane",0,0.52,-0.49,1.5,0.55,0.03,"#ffd9e8"));
    for(const sx of[-1,1])parts.push(P("clothDrape"+sx,"plane",sx*0.76,0.52,0,0.95,0.55,0.03,"#ffb3c8",{r:[0,1.57,0]}));
    for(let i=0;i<7;i++)parts.push(P("lace"+i,"sphere",-0.66+i*0.22,0.26,0.5,0.09,0.09,0.05,"#ffffff"));
    parts.push(P("clothStripe","box",0,0.85,0,1.5,0.03,0.18,"#e23a3a"));}
  else if(has(/bàn|ghế|bục|khán đài|quầy|kệ|tủ|giường|chiếu|thảm|đường đua|sân|vạch/)){
    const c=has(/mạ vàng|vàng/)?"#ffd23e":has(/nhựa/)?"#e23a3a":"#8a5a3b";
    if(has(/ghế|bục/)){legs(parts,0.55,0.5,c);parts.push(P("seat","box",0,0.55,0,0.68,0.09,0.6,c,{metal:has(/vàng/)?0.65:0.05}));
      parts.push(P("backrest","box",0,0.95,-0.28,0.68,0.75,0.08,c));
      parts.push(P("backCrest","sphere",0,1.38,-0.28,0.3,0.24,0.1,c,{metal:has(/vàng/)?0.7:0.05}));
      for(const s of[-1,1])parts.push(P("armrest"+s,"box",s*0.36,0.78,0,0.08,0.07,0.55,c));}
    else if(has(/giường/)){parts.push(P("bedFrame","box",0,0.32,0,1.7,0.28,0.85,"#6b4226"));
      parts.push(P("mattress","box",0,0.52,0,1.62,0.18,0.78,"#f4f1e6"));
      parts.push(P("pillow","capsule",-0.6,0.66,0,0.42,0.16,0.55,"#ffffff"));
      parts.push(P("blanket","box",0.28,0.6,0,0.95,0.1,0.8,PAL[Math.floor(rnd()*6)]));
      parts.push(P("headboard","box",-0.88,0.72,0,0.09,0.95,0.85,"#6b4226"));
      if(has(/tầng|kéo dài/)){parts.push(P("topBunk","box",0,1.35,0,1.62,0.16,0.78,"#d9e2ec"));
        for(const x of[-0.8,0.8])parts.push(P("bunkPost"+x,"cylinder",x,0.95,0.36,0.06,1.5,0.06,"#4a5266",{metal:.5}));
        for(let i=0;i<4;i++)parts.push(P("ladderRung"+i,"cylinder",0.88,0.35+i*0.32,0,0.04,0.5,0.04,"#9aa7b4",{r:[1.57,0,0]}));}}
    else if(has(/khán đài/)){for(let i=0;i<4;i++){parts.push(P("tier"+i,"box",0,0.25+i*0.32,-i*0.22,1.9,0.16,0.55,PAL[i%4]));
        for(let j=0;j<7;j++)parts.push(P(`seat${i}.${j}`,"box",-0.78+j*0.26,0.42+i*0.32,-i*0.22,0.2,0.22,0.3,PAL[(i+j)%6]));}}
    else{legs(parts,1.15,0.72,c);parts.push(P("tableTop","box",0,0.78,0,1.45,0.09,0.85,c,{metal:has(/vàng/)?0.6:0.05}));
      parts.push(P("tableEdge","box",0,0.72,0.44,1.45,0.06,0.05,"#2a2430"));
      if(has(/cờ/)){for(let i=0;i<8;i++)for(let j=0;j<4;j++)parts.push(P(`sq${i}.${j}`,"box",-0.49+i*0.14,0.84,-0.24+j*0.14,0.13,0.02,0.13,(i+j)%2?"#2a2430":"#f4f1e6"));
        for(let i=0;i<6;i++){parts.push(P("pieceA"+i,"cone",-0.42+i*0.17,0.94,-0.18,0.09,0.2,0.09,"#f4f1e6"));
          parts.push(P("pieceB"+i,"cone",-0.42+i*0.17,0.94,0.24,0.09,0.2,0.09,"#2a2430"));}}
      else{parts.push(P("tableObject","box",-0.3,0.95,0,0.34,0.24,0.28,PAL[Math.floor(rnd()*6)]));
        parts.push(P("tableLamp","cone",0.42,1.05,0,0.26,0.3,0.26,"#ffb15e",{emissive:.7}));
        parts.push(P("lampStem","cylinder",0.42,0.9,0,0.04,0.24,0.04,"#2a2430"));}}
    states=["idle","inUse","folded"];}
  else if(has(/cổng|cửa|khung thành|hầm|vách|rèm/)){
    const c=has(/hoa/)?"#57a773":has(/cuốn/)?"#9aa7b4":"#6b4226";
    for(const s of[-1,1])parts.push(P("post"+s,"box",s*0.72,0.85,0,0.16,1.7,0.22,c));
    parts.push(P("lintel","box",0,1.74,0,1.62,0.18,0.26,c));
    if(has(/cuốn/))for(let i=0;i<7;i++)parts.push(P("slat"+i,"box",0,0.22+i*0.2,0.05,1.32,0.16,0.05,"#cfd6dd",{metal:.55}));
    else if(has(/cổng hoa/)){parts.push(P("archTop","torus",0,1.55,0,1.55,1.15,0.14,"#2e7d4f"));
      parts.push(P("archVeilL","plane",-0.62,0.95,-0.08,0.3,1.35,0.03,"#fff8e6",{opacity:.75}));
      parts.push(P("archVeilR","plane",0.62,0.95,-0.08,0.3,1.35,0.03,"#fff8e6",{opacity:.75}));}
    else{for(const s of[-1,1])parts.push(P("doorLeaf"+s,"box",s*0.34,0.82,0,0.62,1.56,0.07,has(/thời gian|dịch chuyển/)?"#37c8b4":c,{emissive:has(/thời gian|dịch chuyển/)?0.65:0,opacity:has(/trong suốt/)?0.4:1}));
      for(const s of[-1,1])parts.push(P("knob"+s,"sphere",s*0.09,0.85,0.09,0.07,0.07,0.07,"#ffd23e",{metal:.7}));}
    if(has(/hoa/))for(let i=0;i<12;i++){const a=i/11*Math.PI;parts.push(P("flower"+i,"sphere",Math.cos(a)*0.78,0.95+Math.sin(a)*0.85,0.14,0.13,0.13,0.1,PAL[i%6],{emissive:.25}));}
    if(has(/dịch chuyển|thời gian/)){parts.push(P("portalGlow","plane",0,0.88,-0.06,1.25,1.55,0.03,"#37c8b4",{opacity:.4,emissive:1}));
      parts.push(P("portalRing","ring",0,0.88,0.02,1.05,1.35,0.07,"#bff3ff",{emissive:.9}));}
    states=["closed","open","locked"];attach={"handle":[0.09,0.85,0.12]};}
  else if(has(/nhẫn|kính|mũ|áo|váy|giày|dép|tất|găng|cà vạt|kẹp|tóc giả|com lê|tạp dề|khăn/)){
    if(has(/nhẫn/)){for(const s of[-1,1]){parts.push(P("ring"+s,"torus",s*0.24,0.42,0,0.42,0.42,0.11,"#ffd23e",{metal:.85,rough:.2}));
        parts.push(P("gem"+s,"sphere",s*0.24,0.68,0.05,0.13,0.13,0.1,s<0?"#37c8b4":"#ff5fa2",{emissive:.7}));}
      parts.push(P("ringBox","box",0,0.1,0,0.85,0.18,0.55,"#6e2440"));}
    else if(has(/kính/)){for(const s of[-1,1]){parts.push(P("lens"+s,"ring",s*0.26,0.55,0,0.42,0.42,0.05,"#ffb15e",{metal:.7}));
        parts.push(P("glass"+s,"disc",s*0.26,0.55,-0.01,0.38,0.38,0.02,"#bfe8ff",{opacity:.35}));
        parts.push(P("temple"+s,"cylinder",s*0.52,0.62,-0.25,0.03,0.55,0.03,"#2a2430",{r:[1.35,0,0]}));}
      parts.push(P("bridge","box",0,0.62,0,0.16,0.04,0.04,"#ffb15e",{metal:.7}));
      if(has(/một mắt/))parts.push(P("chain","cylinder",0.42,0.25,0,0.018,0.55,0.018,"#ffb15e",{metal:.7,r:[0,0,0.3]}));}
    else if(has(/giày|dép/)){for(const s of[-1,1]){const c=has(/lệch màu/)?(s<0?"#e23a3a":"#2e7bd6"):PAL[Math.floor(rnd()*6)];
        parts.push(P("shoe"+s,"box",s*0.26,0.14,0.05,0.26,0.2,0.62,c));
        parts.push(P("shoeToe"+s,"sphere",s*0.26,0.13,0.34,0.26,0.18,0.24,c));
        parts.push(P("sole"+s,"box",s*0.26,0.035,0.06,0.28,0.07,0.68,"#f4f1e6"));
        for(let i=0;i<3;i++)parts.push(P(`lace${s}.${i}`,"box",s*0.26,0.26,-0.05+i*0.13,0.2,0.03,0.05,"#ffffff"));}}
    else if(has(/mũ/)){parts.push(P("hatDome","sphere",0,0.52,0,0.66,0.5,0.66,PAL[Math.floor(rnd()*6)]));
      parts.push(P("hatBrim","disc",0,0.34,0.08,0.95,0.07,0.9,PAL[Math.floor(rnd()*6)]));
      parts.push(P("hatBand","cylinder",0,0.42,0,0.74,0.14,0.74,"#2a2430"));
      if(has(/chỉnh năm|bảo hiểm/))screen(parts,0,0.55,0.34,0.3,0.17,"2045");
      if(has(/thị trưởng/))parts.push(P("hatGem","sphere",0,0.86,0.15,0.13,0.13,0.1,"#ffd23e",{metal:.8,emissive:.5}));}
    else{ // garment on stand
      parts.push(P("stand","cylinder",0,0.55,0,0.05,1.1,0.05,"#4a5266",{metal:.6}));
      parts.push(P("standBase","disc",0,0.05,0,0.55,0.07,0.55,"#2a2430"));
      parts.push(P("garment","capsule",0,0.95,0,0.72,0.95,0.42,PAL[Math.floor(rnd()*8)],{opacity:has(/tàng hình/)?0.3:1}));
      parts.push(P("garmentTrim","torus",0,1.38,0,0.4,0.2,0.07,"#ffd23e",{r:[1.25,0,0]}));
      for(const s of[-1,1])parts.push(P("sleeve"+s,"capsule",s*0.44,1.05,0,0.18,0.62,0.2,PAL[Math.floor(rnd()*8)],{r:[0,0,s*0.25]}));}
    states=["worn","held","display"];}
  else if(has(/bút|kéo|chổi|đũa|thước|chìa khóa|còi|loa|mic|máy ảnh|máy quay|điện thoại|điều khiển|tay cầm|găng quyền anh|cúp|bóng|đồng xu|đồng vàng|tiền|con dấu/)){
    if(has(/bóng/)){parts.push(P("ball","sphere",0,0.42,0,0.78,0.78,0.78,"#f4f1e6"));
      for(let i=0;i<6;i++){const a=i/6*6.28;parts.push(P("patch"+i,"disc",Math.cos(a)*0.3,0.42+Math.sin(a)*0.28,0.34,0.2,0.2,0.04,"#20242c"));}}
    else if(has(/cúp/)){parts.push(P("cup","cylinder",0,0.85,0,0.62,0.62,0.62,"#ffd23e",{metal:.85,rough:.2}));
      for(const s of[-1,1])parts.push(P("cupHandle"+s,"torus",s*0.42,0.9,0,0.3,0.36,0.07,"#ffd23e",{metal:.85}));
      parts.push(P("cupStem","cylinder",0,0.42,0,0.14,0.3,0.14,"#ffd23e",{metal:.85}));
      parts.push(P("cupBase","box",0,0.16,0,0.55,0.2,0.45,"#2a2430"));}
    else if(has(/đồng xu|đồng vàng|tiền/)){for(let i=0;i<7;i++)parts.push(P("coin"+i,"disc",(rnd()-0.5)*0.6,0.12+i*0.045,(rnd()-0.5)*0.45,0.34,0.045,0.34,"#ffd23e",{metal:.85,label:i===6?"₫":""}));
      parts.push(P("coinTop","disc",0,0.52,0,0.4,0.05,0.4,"#ffe98a",{metal:.85,label:"₫"}));}
    else if(has(/con dấu/)){parts.push(P("stampHandle","sphere",0,0.72,0,0.3,0.34,0.3,"#8a5a3b"));
      parts.push(P("stampNeck","cylinder",0,0.48,0,0.16,0.28,0.16,"#6b4226"));
      parts.push(P("stampBase","box",0,0.24,0,0.52,0.2,0.52,"#c9202e"));
      parts.push(P("stampFace","plane",0,0.13,0,0.46,0.03,0.46,"#ff8a8a",{label:"印"}));}
    else if(has(/mic|loa/)){parts.push(P("micHandle","cylinder",0,0.45,0,0.13,0.75,0.13,"#2a2430",{r:[0,0,0.15]}));
      parts.push(P("micHead","sphere",0.08,0.95,0,0.34,0.38,0.34,"#4a5266",{metal:.4}));
      for(let i=0;i<3;i++)parts.push(P("micRing"+i,"torus",0.08,0.86+i*0.1,0,0.32,0.1,0.05,"#9aa7b4",{r:[1.35,0,0]}));
      if(has(/loa phóng/))parts.push(P("megaphone","cone",0.35,0.85,0,0.55,0.75,0.55,"#e23a3a",{r:[0,0,-1.57]}));}
    else if(has(/máy ảnh|máy quay|điện thoại|điều khiển|tay cầm/)){
      parts.push(P("deviceBody","box",0,0.55,0,0.85,0.6,0.32,"#2a2430",{metal:.35}));
      screen(parts,0,0.58,0.18,0.62,0.4,"● REC");
      parts.push(P("lens","cylinder",0.28,0.58,0.24,0.24,0.18,0.24,"#12303a",{r:[1.57,0,0],emissive:.4}));
      buttons(parts,0.22,0.18,4);
      if(has(/tay cầm/))for(const s of[-1,1])parts.push(P("grip"+s,"capsule",s*0.48,0.42,0,0.16,0.42,0.2,"#4a5266",{r:[0,0,s*0.4]}));}
    else{ // hand tool
      parts.push(P("toolHandle","cylinder",0,0.45,0,0.09,0.8,0.09,"#8a5a3b",{r:[0,0,0.25]}));
      parts.push(P("toolHead","box",0.14,0.92,0,0.34,0.28,0.14,PAL[Math.floor(rnd()*6)],{metal:.5}));
      parts.push(P("toolTip","cone",0.14,1.22,0,0.14,0.34,0.14,"#cfd6dd",{metal:.7}));
      if(has(/kéo/))for(const s of[-1,1])parts.push(P("blade"+s,"cone",s*0.09,1.05,0,0.07,0.55,0.03,"#cfd6dd",{metal:.8,r:[0,0,s*0.22]}));
      if(has(/chổi/))for(let i=0;i<7;i++)parts.push(P("bristle"+i,"cylinder",-0.18+i*0.06,0.16,0,0.035,0.34,0.035,"#ffd23e",{r:[0,0,(i-3)*0.12]}));
      if(has(/chìa khóa/)){parts.push(P("keyRing","ring",0,1.05,0,0.34,0.34,0.05,"#cfd6dd",{metal:.8}));
        parts.push(P("keyTeeth","box",0.12,0.18,0,0.2,0.1,0.04,"#ffd23e",{metal:.8}));}}
    states=["held","inUse","stored"];}
  else if(has(/giấy|tờ|thiệp|vé|phiếu|sổ|đơn|hóa đơn|ảnh|bản đồ|kịch bản|thẻ|biển|bảng|cuộn|phong bì|lịch|vở|sách|tập đề|hồ sơ|thực đơn|chiếu/)){
    if(has(/phong bì|phong bao/)){for(const s of[-1,1]){parts.push(P("envelope"+s,"box",s*0.3,0.48,0,0.58,0.4,0.05,s<0?"#f7ead0":"#ffd9e8",{r:[0,0,s*0.08]}));
        parts.push(P("envelopeFlap"+s,"prism",s*0.3,0.62,0.04,0.56,0.22,0.03,s<0?"#e8d5ae":"#ffb3c8"));
        parts.push(P("envelopeSeal"+s,"disc",s*0.3,0.48,0.06,0.1,0.1,0.025,"#c9202e"));}
      parts.push(P("ribbon","torus",0,0.48,0.05,0.5,0.3,0.05,"#e23a3a"));}
    else if(has(/cuộn|dải lịch/)){parts.push(P("scroll","cylinder",0,0.55,0,0.34,1.05,0.34,"#f7ead0",{r:[0,0,1.57]}));
      for(const s of[-1,1])parts.push(P("scrollEnd"+s,"disc",s*0.55,0.55,0,0.38,0.38,0.06,"#c9202e"));
      parts.push(P("scrollBand","torus",0,0.55,0,0.37,0.37,0.07,"#ffd23e",{r:[0,1.57,0]}));
      if(has(/lịch/))for(let i=0;i<5;i++)parts.push(P("calPage"+i,"plane",-0.4+i*0.2,0.18,0.22,0.17,0.24,0.015,"#ffffff",{label:String(i+1)}));}
    else if(has(/biển|bảng/)){parts.push(P("signPost","cylinder",0,0.45,0,0.07,0.9,0.07,"#4a5266",{metal:.6}));
      parts.push(P("signBoard","box",0,1.12,0,1.15,0.62,0.07,PAL[Math.floor(rnd()*6)]));
      parts.push(P("signFace","plane",0,1.12,0.05,1.02,0.5,0.02,"#fff8e6",{label:asset.ten.split(" ").slice(-2).join(" ")}));
      parts.push(P("signBase","disc",0,0.05,0,0.5,0.08,0.5,"#2a2430"));}
    else if(has(/sách|vở|sổ|hồ sơ|tập đề/)){parts.push(P("bookCover","box",0,0.5,0,0.68,0.9,0.14,PAL[Math.floor(rnd()*7)]));
      parts.push(P("bookPages","box",0.04,0.5,0.02,0.62,0.84,0.1,"#fff8e6"));
      parts.push(P("bookTitle","plane",0,0.66,0.09,0.5,0.3,0.02,"#ffffff",{label:asset.ten.split(" ")[0]}));
      parts.push(P("bookmark","plane",0.2,0.22,0.06,0.07,0.4,0.01,"#e23a3a"));}
    else if(has(/máy bay giấy|hạc giấy/)){parts.push(P("planeBody","prism",0,0.55,0,0.3,0.22,1.05,"#ffffff",{r:[0,0,0]}));
      for(const s of[-1,1])parts.push(P("wing"+s,"plane",s*0.42,0.62,-0.08,0.78,0.34,0.62,"#f2ead8",{r:[0,0,s*0.28]}));
      parts.push(P("planeStripe","box",0,0.6,0.2,0.08,0.05,0.6,"#e23a3a"));}
    else if(has(/đơn tách hộ/)){paper(parts,0.62,0.86,"TÁCH HỘ","#fff8e6");
      parts.push(P("footprint","sphere",0.12,0.3,0.04,0.16,0.26,0.03,"#8a5a3b",{r:[0,0,0.3]}));
      for(let i=0;i<4;i++)parts.push(P("toePrint"+i,"sphere",0.02+i*0.07,0.48,0.04,0.05,0.06,0.03,"#8a5a3b"));}
    else paper(parts,has(/ảnh/)?0.72:has(/thiệp/)?0.66:0.58,has(/ảnh/)?0.55:has(/thiệp/)?0.48:0.78,
      has(/ảnh/)?"♥":has(/vé/)?"AI-250":has(/thiệp/)?"♥ ♥":"§",
      has(/lì xì/)?"#e23a3a":has(/thiệp/)?"#ffd9e8":"#f7ead0");
    if(has(/ảnh/)){parts.push(P("photoFrame","box",0,0.55,-0.03,0.82,0.65,0.04,"#8a5a3b"));
      parts.push(P("photoHeart","sphere",0,0.58,0.03,0.2,0.2,0.05,"#ff5fa2",{emissive:.4}));}
    states=["held","read","signed","folded"];}
  else if(has(/đồng hồ|gương|đèn|bong bóng|lọ|hộp|két|tủ|gối|khăn bàn|dây|lá|cây|hoa|mây|sao|mặt trăng|hành tinh|chòm sao/)){
    if(has(/đồng hồ cát/)){for(const s of[-1,1])parts.push(P("glass"+s,"cone",0,0.55+s*0.24,0,0.5,0.48,0.5,"#bfe8ff",{opacity:.45,r:s<0?[0,0,0]:[3.14,0,0]}));
      parts.push(P("sandTop","cone",0,0.72,0,0.3,0.26,0.3,"#ffd23e",{r:[3.14,0,0]}));
      parts.push(P("sandBot","cone",0,0.3,0,0.34,0.28,0.34,"#ffb15e"));
      for(const x of[-0.26,0.26])parts.push(P("pillar"+x,"cylinder",x,0.55,0,0.05,0.95,0.05,"#8a5a3b"));
      parts.push(P("capTop","disc",0,1.06,0,0.62,0.07,0.62,"#6b4226"));parts.push(P("capBot","disc",0,0.05,0,0.62,0.07,0.62,"#6b4226"));}
    else if(has(/đồng hồ/)){parts.push(P("clockBody","disc",0,0.62,0,0.85,0.85,0.12,"#2a4256",{metal:.4}));
      parts.push(P("clockFace","disc",0,0.62,0.07,0.74,0.74,0.04,"#fff8e6"));
      for(let i=0;i<12;i++){const a=i/12*6.28;parts.push(P("tick"+i,"box",Math.cos(a)*0.3,0.62+Math.sin(a)*0.3,0.1,0.03,0.08,0.02,"#2a2430",{r:[0,0,-a]}));}
      parts.push(P("hourHand","box",0.08,0.7,0.11,0.04,0.3,0.02,"#2a2430",{r:[0,0,-0.8]}));
      parts.push(P("minuteHand","box",-0.05,0.78,0.11,0.03,0.42,0.02,"#e23a3a",{r:[0,0,0.45]}));
      if(has(/bấm giờ|đếm ngược/))parts.push(P("stopButton","sphere",0,1.12,0,0.12,0.1,0.12,"#e23a3a",{emissive:.5}));}
    else if(has(/gương/)){parts.push(P("mirrorFrame","box",0,0.75,0,0.78,1.25,0.08,"#ffd23e",{metal:.65}));
      parts.push(P("mirrorGlass","plane",0,0.75,0.05,0.64,1.1,0.02,"#bfe8ff",{opacity:.75,emissive:.35}));
      parts.push(P("mirrorStand","box",0,0.08,0,0.6,0.14,0.4,"#6b4226"));}
    else if(has(/đèn|dây đèn/)){parts.push(P("lampPost","cylinder",0,0.6,0,0.06,1.2,0.06,"#2a4256",{metal:.6}));
      for(let i=0;i<5;i++)parts.push(P("bulb"+i,"sphere",-0.5+i*0.25,1.28-Math.abs(i-2)*0.07,0,0.11,0.13,0.11,PAL[i],{emissive:1}));
      parts.push(P("lampWire","torus",0,1.34,0,1.15,0.3,0.025,"#2a2430"));
      parts.push(P("lampBase","disc",0,0.05,0,0.45,0.08,0.45,"#2a2430"));}
    else if(has(/bong bóng/)){for(let i=0;i<6;i++)parts.push(P("bubble"+i,"sphere",(rnd()-0.5)*0.9,0.45+rnd()*0.85,(rnd()-0.5)*0.5,0.3+rnd()*0.25,0.3+rnd()*0.25,0.3,"#bfe8ff",{opacity:.4,emissive:.3}));
      parts.push(P("bubbleWand","torus",0.45,0.35,0.2,0.22,0.22,0.04,"#ff8fab"));}
    else if(has(/cây|lá|hoa/)){parts.push(P("pot","cylinder",0,0.24,0,0.55,0.45,0.55,"#c96a4a"));
      parts.push(P("trunk","cylinder",0,0.72,0,0.09,0.6,0.09,"#6b4226"));
      for(let i=0;i<8;i++){const a=i/8*6.28;parts.push(P("leaf"+i,"sphere",Math.cos(a)*0.34,1.12+((i%3)-1)*0.16,Math.sin(a)*0.3,0.34,0.2,0.24,i%2?"#57a773":"#2e7d4f",{r:[0,0,a]}));}
      for(let i=0;i<5;i++)parts.push(P("flower"+i,"sphere",(rnd()-0.5)*0.7,1.25+rnd()*0.3,0.25,0.1,0.1,0.08,PAL[i],{emissive:.35}));}
    else if(has(/mây|sao|mặt trăng|hành tinh|chòm/)){
      if(has(/mây/)){for(let i=0;i<6;i++)parts.push(P("cloudPuff"+i,"sphere",-0.55+i*0.22,0.72+((i%2)*0.14),0,0.42,0.34,0.4,"#ffffff",{opacity:.95}));}
      else{parts.push(P("planet","sphere",0,0.72,0,0.85,0.85,0.85,PAL[Math.floor(rnd()*6)],{emissive:.3}));
        parts.push(P("planetRing","torus",0,0.72,0,1.25,0.42,0.07,"#ffd23e",{metal:.5,r:[1.15,0,0.2]}));
        for(let i=0;i<8;i++)parts.push(P("star"+i,"sphere",(rnd()-0.5)*1.7,0.35+rnd()*1.1,-0.3,0.06,0.06,0.06,"#fff3b0",{emissive:1}));}}
    else{ // container / box / jar / safe / pillow
      const c=PAL[Math.floor(rnd()*7)];
      parts.push(P("container","box",0,0.48,0,0.82,0.85,0.68,has(/lọ|trong suốt/)?"#bfe8ff":c,{opacity:has(/lọ/)?0.45:1,metal:has(/két/)?0.55:0.1}));
      parts.push(P("lid","box",0,0.96,0,0.88,0.12,0.74,"#2a2430"));
      parts.push(P("latch","box",0,0.82,0.36,0.18,0.2,0.05,"#ffd23e",{metal:.7}));
      if(has(/két/)){parts.push(P("safeDial","disc",0,0.55,0.36,0.3,0.3,0.05,"#cfd6dd",{metal:.7}));
        for(let i=0;i<8;i++){const a=i/8*6.28;parts.push(P("safeTick"+i,"box",Math.cos(a)*0.11,0.55+Math.sin(a)*0.11,0.4,0.025,0.06,0.02,"#2a2430",{r:[0,0,-a]}));}}
      if(has(/lọ/))parts.push(P("jarContents","sphere",0,0.42,0,0.5,0.55,0.45,"#57e6c9",{emissive:.65,opacity:.8}));
      if(has(/gối/)){parts.length=0;parts.push(P("pillow","capsule",0,0.4,0,1.0,0.42,0.68,"#ffd9e8"));
        parts.push(P("pillowTrim","torus",0,0.4,0,1.0,0.42,0.05,"#ff8fab"));}
    }
    states=["idle","open","closed","glowing"];}
  else if(has(/máy|tủ lạnh|robot hút|vệ tinh|điều hòa|khoan|động cơ|thang máy|bộ phát|màn hình|loa|in |phiên dịch|đếm|thu |lọc|chấm|phóng|tín hiệu|mật khẩu|nút|khóa|ổ khóa/))
    machine(parts,name,rnd,label);
  else if(has(/tượng|mô hình|chung cư|nhà |lâu đài|núi lửa|hố đen|trạm|bến|ga /)){
    base(parts,"#7a8a6a");
    parts.push(P("building","box",0,0.75,0,0.95,1.35,0.8,PAL[Math.floor(rnd()*6)]));
    parts.push(P("roof","prism",0,1.58,0,1.1,0.42,0.95,"#c96a4a"));
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)parts.push(P(`win${i}.${j}`,"box",-0.3+i*0.3,0.42+j*0.36,0.42,0.18,0.22,0.03,(i+j)%2?"#fff3b0":"#bfe8ff",{emissive:.55}));
    parts.push(P("door","box",0,0.32,0.42,0.26,0.5,0.04,"#6b4226"));
    if(has(/núi lửa/)){parts.length=0;base(parts,"#5a4632");
      parts.push(P("volcano","cone",0,0.75,0,1.5,1.45,1.3,"#6b4a3a"));
      parts.push(P("lavaTop","disc",0,1.48,0,0.42,0.09,0.42,"#ff7a2e",{emissive:1}));
      for(let i=0;i<4;i++)parts.push(P("lavaFlow"+i,"capsule",-0.35+i*0.23,0.95,0.42,0.11,0.8,0.06,"#ff5a1e",{emissive:.9,r:[0,0,(i-1.5)*0.18]}));}
    if(has(/hố đen/)){parts.length=0;parts.push(P("blackHole","sphere",0,0.8,0,0.72,0.72,0.72,"#0a0614"));
      parts.push(P("accretion","torus",0,0.8,0,1.55,0.5,0.12,"#ffb15e",{emissive:1,r:[1.2,0,0.25]}));
      parts.push(P("photonRing","ring",0,0.8,0.1,0.92,0.92,0.06,"#fff3b0",{emissive:1}));}
  }
  else if(has(/dấu câu|lưỡi móc|vệt|dải|gạch|thảm đấu|bộ trống|hộp ảo thuật|khung tranh|khung thành/)){
    if(has(/dấu câu/)){const glyphs=["?","!",".",",",";",":"];
      glyphs.forEach((g,i)=>parts.push(P("punct"+i,"plane",-0.55+i*0.22,0.62+((i%2)*0.18),0,0.2,0.34,0.03,PAL[i],{label:g,labelColor:"#ffffff",emissive:.4})));}
    else if(has(/lưỡi móc/)){parts.push(P("hook","torus",0,0.72,0,0.62,0.78,0.13,"#ff5fa2",{emissive:.45}));
      parts.push(P("hookDot","sphere",0,0.18,0,0.16,0.16,0.14,"#ff5fa2",{emissive:.6}));
      parts.push(P("hookStem","cylinder",0,1.18,0,0.07,0.35,0.07,"#c93a7a"));}
    else if(has(/trống/)){for(let i=0;i<3;i++){parts.push(P("drum"+i,"cylinder",-0.45+i*0.45,0.42,0,0.42,0.5,0.42,PAL[i*2],{metal:.3}));
        parts.push(P("drumSkin"+i,"disc",-0.45+i*0.45,0.69,0,0.4,0.05,0.4,"#fff8e6"));}
      for(const s of[-1,1])parts.push(P("stick"+s,"cylinder",s*0.3,0.95,0.2,0.03,0.55,0.03,"#c98a5e",{r:[0.7,0,s*0.5]}));}
    else{base(parts);parts.push(P("frame","box",0,0.72,0,1.05,1.05,0.09,PAL[Math.floor(rnd()*6)]));
      parts.push(P("frameInner","plane",0,0.72,0.06,0.88,0.88,0.03,"#fff8e6",{label:asset.ten.split(" ")[0]}));
      parts.push(P("frameStand","box",0,0.12,-0.1,0.6,0.2,0.4,"#6b4226"));}
  }
  else machine(parts,name,rnd,label);
  // detail pass: per-asset nameplate + emblem + accent lights (unique signature, studio tag)
  const bb=parts.reduce((a,p)=>Math.max(a,p.p[1]+p.s[1]/2),0);
  const dr=seeded(asset.id+"-detail");
  const accent=PAL[Math.floor(dr()*PAL.length)], accent2=PAL[Math.floor(dr()*PAL.length)];
  const plateY=0.16+dr()*0.22, plateX=(dr()-0.5)*0.24;
  parts.push(P("nameplate","plane",plateX,plateY,0.44,0.52+dr()*0.16,0.15,0.02,"#fff8e6",
    {label:asset.ten.slice(0,18),labelColor:"#22304a"}));
  parts.push(P("nameplateFrame","box",plateX,plateY,0.425,0.58+dr()*0.16,0.2,0.015,accent,{metal:.45}));
  parts.push(P("emblem","disc",-0.42+dr()*0.14,Math.min(bb-0.12,0.72+dr()*0.5),0.4,0.13+dr()*0.07,0.13+dr()*0.07,0.035,accent2,
    {metal:.6,emissive:.45,label:asset.id.replace(/[0-9]/g,"")}));
  for(let i=0;i<3;i++)parts.push(P("accentLight"+i,"sphere",-0.3+i*(0.24+dr()*0.1),0.34+dr()*0.5,0.42,
    0.055+dr()*0.03,0.055+dr()*0.03,0.05,PAL[Math.floor(dr()*PAL.length)],{emissive:.9}));
  parts.push(P("detailTrim","box",(dr()-0.5)*0.2,Math.max(0.06,bb*0.06),0.4,0.55+dr()*0.35,0.035,0.03,accent,{metal:.55,emissive:.25}));
  parts.push(P("sideStripe","box",0.5+dr()*0.12,0.45+dr()*0.4,0.18,0.045,0.5+dr()*0.45,0.045,accent2,{emissive:.3}));
  return {parts,states,attach,kind};
}
