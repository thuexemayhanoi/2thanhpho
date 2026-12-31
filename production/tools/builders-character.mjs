// Character builder: articulated rigged figures with locked designs (docs/DESIGN-BIBLE.md)
export const P=(n,shape,x,y,z,sx,sy,sz,c,o={})=>({n,shape,p:[+x.toFixed(3),+y.toFixed(3),+z.toFixed(3)],
  s:[+sx.toFixed(3),+sy.toFixed(3),+sz.toFixed(3)],r:o.r||[0,0,0],
  mat:{c,rough:o.rough??.55,metal:o.metal??0,...(o.emissive?{emissive:o.emissive}:{}),...(o.opacity!==undefined?{opacity:o.opacity}:{})},
  ...(o.joint?{joint:o.joint}:{}),...(o.label?{label:o.label,labelColor:o.labelColor}:{})});
const SKIN=["#f2c49b","#e8b088","#c98a5e","#8a5a3b","#ffd9b3"];
// id: [height, build, skin, hairStyle, hairColor, outfit, accent, city, extras[]]
export const CHAR={
NV01:[1.78,1.05,0,"short","#3a2a20","#c96a2e","#ffb15e","Bình Minh",["headset","bigGloves","armor","tapeMeasure"]],
NV02:[1.72,.92,4,"long","#17b6a4","#f4f1e6","#37c8b4","Bình Minh",["scarf","shield","armor","skirt"]],
NV03:[1.68,.9,4,"waves","#ff7a5c","#efe3cc","#ff9d76","Bình Minh",["brushSpear","armor","palette"]],
NV04:[1.76,1.0,1,"helmet","#20242c","#23262e","#ffd23e","Bình Minh",["visor","electricGloves","armor","boots"]],
NV05:[1.8,.95,0,"silver","#cfd6dd","#5a6b8a","#8a7bff","Bình Minh",["silverFace","heterochromia","timeRings","armor"]],
NV06:[1.82,.9,0,"slick","#1d1a24","#2e3a5c","#ffb15e","Nửa Đêm",["monocle","fangs","contract","stamp","longCoat","villain"]],
NV07:[1.7,.88,4,"long","#5b2a86","#6d34a3","#ff5fa2","Nửa Đêm",["pinkEyes","claws","questionTongue","armor","villain"]],
NV08:[1.74,.92,0,"hood","#241b33","#33254d","#57e6c9","Nửa Đêm",["crackedMask","clockHalo","hourglass","cloak","villain"]],
NV09:[1.95,1.35,3,"mohawk","#3a1c10","#4a3a34","#ff7a2e","Nửa Đêm",["tusks","mechFists","furnace","armor","villain"]],
NV10:[1.66,1.15,0,"tallHat","#4a2a3a","#6e2440","#ffd23e","Nửa Đêm",["coinMustache","invoiceTie","bittenCoin","villain"]],
NV11:[1.66,.88,4,"ponytail","#2a2018","#37c8b4","#ffb15e","Bình Minh",["leafClip","mismatchShoes"]],
NV12:[1.7,1.02,1,"bald","#6b6b6b","#d9e2ec","#c96a2e","Bình Minh",["mustache","keys","rolledSleeves"]],
VT01:[1.02,.8,4,"ponytail","#2a2018","#ffb15e","#37c8b4","Bình Minh",["leafClip","mismatchShoes","child"]],
VT02:[1.58,.95,0,"bun","#b8b8b8","#8a5a7a","#ffd9b3","Bình Minh",["glasses","shawl","cane"]],
VT03:[1.68,.9,4,"bun","#3a2a20","#3a6ea5","#f4f1e6","Bình Minh",["glasses","pointer","book"]],
VT04:[1.35,.82,1,"short","#241a12","#f4f1e6","#c93a3a","Bình Minh",["backpack","scarfRed","child"]],
VT05:[1.66,.9,4,"long","#4a2c17","#ff8fab","#fff","Bình Minh",["handbag"]],
VT06:[1.76,1.0,1,"short","#1d1a24","#3a6ea5","#d9e2ec","Bình Minh",["cap"]],
VT07:[1.6,.98,1,"bun","#5a4632","#57a773","#ffd23e","Bình Minh",["apron","tray","teaGlasses"]],
VT09:[1.55,.95,0,"robot","#cfd6dd","#e8edf2","#37c8b4","Bình Minh",["robot","tray","antenna"]],
VT10:[1.6,.85,0,"alien","#57e6c9","#7b5cff","#57e6c9","Nửa Đêm",["alien","bigEyes"]],
VT11:[1.74,1.0,0,"slick","#241a12","#2e3a5c","#c93a3a","Bình Minh",["suit","tie","folder"]],
VT12:[1.78,1.05,2,"cap","#2a3a2a","#3a5a3a","#ffd23e","Bình Minh",["guardCap","baton"]],
VT13:[1.74,.95,2,"short","#1d1a24","#f4f1e6","#20242c","Bình Minh",["whistle","stripes","cards"]],
VT14:[1.7,.92,0,"short","#3a2a20","#d9e2ec","#3a6ea5","Bình Minh",["lanyard","laptop"]],
VT15:[1.68,.95,1,"ponytail","#241a12","#ffb15e","#c93a3a","Bình Minh",["apron","priceTags"]],
VT16:[1.7,.95,0,"waves","#6b4226","#7b5cff","#ffd23e","Bình Minh",["foamHand","scarfFan"]],
VT17:[1.74,1.05,0,"helmet","#f4f1e6","#f4f1e6","#c93a3a","Bình Minh",["astronaut","backpackLife"]],
VT18:[1.72,.92,4,"waves","#241a12","#c93a3a","#ffd23e","Bình Minh",["mic","bowtie"]],
VT19:[1.72,1.08,1,"chef","#f4f1e6","#f4f1e6","#c93a3a","Bình Minh",["chefHat","ladle","apron"]],
VT20:[1.8,1.12,2,"cap","#20242c","#2e3a5c","#ffd23e","Bình Minh",["guardCap","flashlight","badge"]],
VT21:[1.15,.8,1,"short","#241a12","#57a773","#ffd23e","Bình Minh",["child","toyCar"]],
VT22:[1.76,1.05,0,"crown","#6b4226","#7b2a4a","#ffd23e","Nửa Đêm",["crown","cape","scepter"]],
VT23:[1.66,.88,4,"bun","#3a2a20","#37c8b4","#f4f1e6","Bình Minh",["headset","nameTag"]],
VT24:[1.78,1.08,2,"short","#1d1a24","#c93a3a","#f4f1e6","Bình Minh",["jersey","ball"]],
VT25:[1.7,.9,0,"waves","#4a2c17","#2e3a5c","#ffb15e","Bình Minh",["guitar"]],
VT26:[0.62,.9,4,"bald","#2a2018","#ffd9e8","#ff8fab","Bình Minh",["baby","blanket"]],
VT27:[1.74,1.0,2,"cap","#3a6ea5","#3a6ea5","#ffd23e","Bình Minh",["driverCap","steeringWheel"]],
VT28:[1.72,1.02,1,"cap","#c96a2e","#4a5568","#ffb15e","Bình Minh",["wrench","toolBelt","capBack"]]};
export function humanoid(id,spec){
  const [H,B,skinI,hairStyle,hairC,outfit,accent,city,extras]=spec;
  const skin=SKIN[skinI], u=H/1.75, parts=[]; const has=x=>extras.includes(x);
  const legY=0.42*u, hipY=0.92*u, chestY=1.26*u, headY=1.62*u, headR=0.165*u*(has("child")?1.25:has("baby")?1.5:1);
  // legs + shoes (Mít: mismatched)
  for(const s of[-1,1]){const L=s<0?"L":"R";
    parts.push(P(`thigh.${L}`,"capsule",s*0.11*B*u,0.68*u,0,0.15*B*u,0.52*u,0.16*u,has("skirt")?outfit:"#3a4256",{joint:`hip.${L}`}));
    parts.push(P(`shin.${L}`,"capsule",s*0.11*B*u,0.28*u,0,0.12*B*u,0.5*u,0.13*u,has("armor")?accent:"#4a5266",{joint:`knee.${L}`,metal:has("armor")?.35:0}));
    const shoeC=has("mismatchShoes")?(s<0?"#e23a3a":"#2e7bd6"):"#2a2430";
    parts.push(P(`shoe.${L}`,"box",s*0.11*B*u,0.045*u,0.05*u,0.13*u,0.09*u,0.27*u,shoeC,{joint:`ankle.${L}`}));
    parts.push(P(`shoeSole.${L}`,"box",s*0.11*B*u,0.015*u,0.05*u,0.14*u,0.03*u,0.29*u,"#f4f1e6"));}
  if(has("skirt"))parts.push(P("skirt","cone",0,0.86*u,0,0.62*u,0.42*u,0.5*u,outfit));
  if(has("longCoat")||has("cloak")||has("cape"))parts.push(P("coatBack","plane",0,0.95*u,-0.17*u,0.56*B*u,1.15*u,0.05,has("cape")?"#7b2a4a":outfit,{opacity:.96}));
  // torso layers
  parts.push(P("hips","box",0,hipY,0,0.4*B*u,0.24*u,0.26*u,outfit,{joint:"root"}));
  parts.push(P("belt","box",0,hipY+0.13*u,0,0.43*B*u,0.09*u,0.29*u,"#2a2430"));
  parts.push(P("beltBuckle","box",0,hipY+0.13*u,0.15*u,0.11*u,0.07*u,0.02,accent,{metal:.6,emissive:.15}));
  parts.push(P("torso","capsule",0,chestY,0,0.44*B*u,0.6*u,0.32*u,outfit,{joint:"spine"}));
  parts.push(P("chestPlate","box",0,chestY+0.06*u,0.14*u,0.36*B*u,0.36*u,0.06*u,has("armor")?accent:outfit,{joint:"chest",metal:has("armor")?.45:.05,rough:.35}));
  parts.push(P("chestEmblem","disc",0,chestY+0.12*u,0.2*u,0.15*u,0.15*u,0.03,accent,{emissive:.55,metal:.3}));
  parts.push(P("collar","torus",0,chestY+0.32*u,0,0.26*u,0.12*u,0.08*u,accent,{r:[1.2,0,0]}));
  if(has("furnace")){parts.push(P("furnaceDoor","box",0,chestY,0.2*u,0.3*u,0.34*u,0.05,"#2a1a12",{metal:.5}));
    parts.push(P("furnaceFire","sphere",0,chestY,0.23*u,0.2*u,0.24*u,0.06,"#ff7a2e",{emissive:1}));
    for(let i=0;i<3;i++)parts.push(P("furnaceBar"+i,"box",-0.09*u+i*0.09*u,chestY,0.26*u,0.025*u,0.3*u,0.02,"#17110d",{metal:.6}));}
  if(has("apron"))parts.push(P("apron","plane",0,1.08*u,0.19*u,0.4*B*u,0.55*u,0.03,"#f4f1e6"));
  if(has("stripes"))for(let i=-1;i<=1;i++)parts.push(P("stripe"+i,"box",i*0.14*u,chestY,0.19*u,0.07*u,0.5*u,0.02,"#20242c"));
  if(has("jersey"))parts.push(P("jerseyNumber","plane",0,chestY+0.05*u,0.2*u,0.2*u,0.24*u,0.02,"#f4f1e6",{label:"10"}));
  // arms
  for(const s of[-1,1]){const L=s<0?"L":"R";
    parts.push(P(`shoulderPad.${L}`,"sphere",s*0.31*B*u,chestY+0.26*u,0,0.17*u,0.15*u,0.17*u,has("armor")?accent:outfit,{joint:`shoulder.${L}`,metal:has("armor")?.4:0}));
    parts.push(P(`upperArm.${L}`,"capsule",s*0.36*B*u,chestY+0.02*u,0,0.13*B*u,0.42*u,0.14*u,outfit,{joint:`shoulder.${L}`,r:[0,0,s*0.12]}));
    parts.push(P(`forearm.${L}`,"capsule",s*0.4*B*u,chestY-0.34*u,0.02*u,0.12*B*u,0.4*u,0.13*u,has("armor")?accent:skin,{joint:`elbow.${L}`,r:[0,0,s*0.06]}));
    const glove=has("bigGloves")||has("electricGloves")||has("mechFists");
    const hs=glove?0.2*u:0.11*u;
    parts.push(P(`hand.${L}`,"sphere",s*0.42*B*u,chestY-0.58*u,0.03*u,hs,hs*1.15,hs,glove?accent:skin,{joint:`wrist.${L}`,metal:has("mechFists")?.6:0,emissive:has("electricGloves")?.5:0}));
    for(let f=0;f<4;f++)parts.push(P(`finger.${L}.${f}`,"capsule",s*0.42*B*u+(f-1.5)*0.028*u,chestY-0.68*u,0.05*u,0.024*u,0.09*u,0.024*u,has("claws")?"#f4f1e6":(glove?accent:skin),{joint:`wrist.${L}`,r:[0,0,(f-1.5)*0.09]}));
    if(has("claws"))for(let f=0;f<3;f++)parts.push(P(`claw.${L}.${f}`,"cone",s*0.42*B*u+(f-1)*0.04*u,chestY-0.78*u,0.06*u,0.03*u,0.13*u,0.03*u,"#ffe9f4",{r:[3.14,0,(f-1)*0.25]}));
    if(has("timeRings")){parts.push(P(`timeRing.${L}`,"torus",s*0.4*B*u,chestY-0.42*u,0.03*u,0.17*u,0.17*u,0.05,s<0?"#37c8b4":"#8a7bff",{emissive:.7,metal:.5,r:[1.2,0,0]}));
      parts.push(P(`watchFace.${L}`,"disc",s*0.4*B*u,chestY-0.42*u,0.1*u,0.09*u,0.09*u,0.02,"#f4f1e6",{label:s<0?"7:00":"7:05"}));}}
  // neck + head + face
  parts.push(P("neck","cylinder",0,chestY+0.4*u,0,0.13*u,0.16*u,0.13*u,has("robot")?"#9aa7b4":skin,{joint:"neck"}));
  parts.push(P("head","sphere",0,headY,0,headR*2,headR*2.25,headR*1.9,has("silverFace")?"#cfd6dd":has("robot")?"#e8edf2":has("alien")?"#9fe8c9":skin,{joint:"head",metal:has("silverFace")||has("robot")?.55:0,rough:.4}));
  for(const s of[-1,1]){const L=s<0?"L":"R";
    parts.push(P(`ear.${L}`,"sphere",s*headR*0.98,headY,0,0.05*u,0.08*u,0.04*u,skin));
    const iris=has("heterochromia")?(s<0?"#2e7bd6":"#8a4bff"):has("pinkEyes")?"#ff2e88":"#2a2018";
    const eyeS=has("bigEyes")?0.08*u:0.052*u;
    parts.push(P(`eyeWhite.${L}`,"sphere",s*0.055*u,headY+0.03*u,headR*0.88,eyeS*1.5,eyeS*1.7,0.03,"#ffffff",{joint:`eyelid.${L}`}));
    parts.push(P(`iris.${L}`,"sphere",s*0.055*u,headY+0.03*u,headR*0.97,eyeS,eyeS*1.15,0.02,iris,{emissive:has("villain")?.45:.12}));
    parts.push(P(`pupil.${L}`,"sphere",s*0.055*u,headY+0.03*u,headR*1.02,eyeS*.45,eyeS*.55,0.015,"#120e18"));
    parts.push(P(`brow.${L}`,"box",s*0.058*u,headY+0.1*u,headR*0.92,0.085*u,0.02*u,0.02,has("villain")?"#17110d":hairC,{joint:`brow.${L}`,r:[0,0,s*(has("villain")?-0.38:0.08)]}));}
  parts.push(P("nose","cone",0,headY-0.02*u,headR*1.0,0.045*u,0.09*u,0.05*u,skin,{r:[1.35,0,0]}));
  parts.push(P("mouth","torus",0,headY-0.1*u,headR*0.9,0.09*u,0.05*u,0.025,has("villain")?"#7a1020":"#a34a4a",{joint:"jaw",r:[0.3,0,0]}));
  if(has("fangs")||has("tusks"))for(const s of[-1,1])
    parts.push(P("fang"+(s<0?"L":"R"),"cone",s*0.045*u,headY-0.15*u,headR*0.95,0.035*u,(has("tusks")?0.17:0.1)*u,0.035*u,"#fff6e0",{r:[3.14,0,s*0.15]}));
  if(has("mustache")||has("coinMustache"))for(const s of[-1,1])
    parts.push(P("mustache"+(s<0?"L":"R"),"capsule",s*0.055*u,headY-0.075*u,headR*0.95,0.11*u,0.035*u,0.04*u,has("coinMustache")?"#b87333":"#5a5a5a",{r:[0,0,s*0.35]}));
  if(has("questionTongue")){parts.push(P("tongueHook","torus",0.1*u,headY-0.16*u,headR*1.05,0.13*u,0.17*u,0.04,"#ff5fa2",{emissive:.3}));
    parts.push(P("tongueDot","sphere",0.1*u,headY-0.3*u,headR*1.05,0.045*u,0.045*u,0.04,"#ff5fa2"));}
  // hair / headgear
  const hy=headY+headR*1.02;
  if(hairStyle==="long"||hairStyle==="waves"){parts.push(P("hairTop","sphere",0,hy,-0.02*u,headR*2.15,headR*1.05,headR*1.9,hairC));
    parts.push(P("hairBack","capsule",0,headY-0.28*u,-0.13*u,0.3*u,0.72*u,0.12*u,hairC));
    for(const s of[-1,1])parts.push(P("hairSide"+s,"capsule",s*headR*0.95,headY-0.18*u,0.02*u,0.09*u,0.55*u,0.1*u,hairC));}
  else if(hairStyle==="ponytail"){parts.push(P("hairTop","sphere",0,hy,-0.02*u,headR*2.1,headR*1.0,headR*1.85,hairC));
    parts.push(P("ponytail","capsule",0,headY-0.05*u,-0.17*u,0.1*u,0.5*u,0.1*u,hairC,{r:[0.35,0,0]}));}
  else if(hairStyle==="bun"){parts.push(P("hairTop","sphere",0,hy,-0.02*u,headR*2.05,headR*0.95,headR*1.8,hairC));
    parts.push(P("bun","sphere",0,hy+0.13*u,-0.05*u,0.13*u,0.13*u,0.13*u,hairC));}
  else if(hairStyle==="hood"){parts.push(P("hood","sphere",0,hy+0.02*u,-0.04*u,headR*2.5,headR*2.2,headR*2.3,outfit));
    parts.push(P("hoodRim","torus",0,headY,headR*0.75,headR*1.9,headR*2.1,0.06,accent,{emissive:.25}));}
  else if(hairStyle==="helmet"&&!has("astronaut")){parts.push(P("helmet","sphere",0,hy,0,headR*2.3,headR*1.9,headR*2.15,outfit,{metal:.35,rough:.3}));
    parts.push(P("helmetStripe","box",0,hy+0.1*u,0,0.07*u,0.1*u,headR*2.1,accent));}
  else if(hairStyle==="tallHat"){parts.push(P("hatBrim","disc",0,hy+0.03*u,0,0.42*u,0.05*u,0.42*u,outfit));
    parts.push(P("hatTop","cylinder",0,hy+0.24*u,0,0.3*u,0.42*u,0.3*u,outfit));
    parts.push(P("hatBand","cylinder",0,hy+0.08*u,0,0.32*u,0.08*u,0.32*u,accent,{metal:.5}));}
  else if(hairStyle==="mohawk"){for(let i=0;i<5;i++)parts.push(P("mohawk"+i,"cone",0,hy+0.08*u,(i-2)*0.055*u,0.05*u,0.18*u,0.07*u,"#ff7a2e",{emissive:.35}));}
  else if(hairStyle==="crown"){parts.push(P("hairTop","sphere",0,hy,-0.02*u,headR*2.05,headR*0.95,headR*1.8,hairC));
    parts.push(P("crownBand","cylinder",0,hy+0.09*u,0,0.3*u,0.1*u,0.3*u,"#ffd23e",{metal:.7}));
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;parts.push(P("crownPoint"+i,"cone",Math.cos(a)*0.13*u,hy+0.2*u,Math.sin(a)*0.13*u,0.06*u,0.14*u,0.06*u,"#ffd23e",{metal:.7}));}}
  else if(hairStyle==="chef"){parts.push(P("chefBand","cylinder",0,hy+0.05*u,0,0.32*u,0.14*u,0.32*u,"#ffffff"));
    parts.push(P("chefTop","sphere",0,hy+0.22*u,0,0.38*u,0.3*u,0.38*u,"#ffffff"));}
  else if(hairStyle==="cap"||has("guardCap")||has("driverCap")){parts.push(P("capTop","sphere",0,hy,0,headR*2.15,headR*1.3,headR*2,outfit));
    parts.push(P("capBrim","disc",0,hy-0.02*u,headR*1.15,0.26*u,0.03*u,0.2*u,accent));}
  else if(hairStyle!=="bald"&&hairStyle!=="robot"&&hairStyle!=="alien")
    parts.push(P("hairTop","sphere",0,hy,-0.02*u,headR*2.1,headR*1.4,headR*1.95,hairC));
  if(has("astronaut")){parts.push(P("helmetGlass","sphere",0,headY+0.02*u,0.02*u,headR*2.7,headR*2.7,headR*2.7,"#bfe8ff",{opacity:.28,rough:.1}));
    parts.push(P("helmetRing","torus",0,headY-0.12*u,0,headR*2.5,headR*2.5,0.08,"#cfd6dd",{metal:.6,r:[1.35,0,0]}));}
  if(has("crackedMask")){parts.push(P("mask","sphere",0,headY,headR*0.45,headR*1.75,headR*2,headR*1.1,"#e8e0cc",{rough:.7}));
    parts.push(P("maskCrack","box",0.05*u,headY+0.05*u,headR*1.02,0.015*u,0.2*u,0.01,"#241b33",{r:[0,0,0.5]}));
    for(const s of[-1,1])parts.push(P("maskEye"+s,"sphere",s*0.055*u,headY+0.03*u,headR*1.0,0.045*u,0.06*u,0.02,"#120e18",{emissive:.6}));}
  if(has("clockHalo")){parts.push(P("clockHalo","torus",0,headY+0.32*u,-0.06*u,0.52*u,0.52*u,0.045,"#57e6c9",{emissive:.8,metal:.4}));
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;parts.push(P("haloTick"+i,"box",Math.cos(a)*0.26*u,headY+0.32*u+Math.sin(a)*0.26*u,-0.06*u,0.02*u,0.05*u,0.02,"#eafffa",{emissive:.7,r:[0,0,-a]}));}}
  if(has("leafClip")){parts.push(P("leafClip","sphere",0.12*u,hy+0.05*u,0.08*u,0.11*u,0.05*u,0.07*u,"#57a773",{r:[0,0,-0.6]}));
    parts.push(P("leafStem","cylinder",0.07*u,hy,0.07*u,0.02*u,0.09*u,0.02*u,"#2e6b45",{r:[0,0,0.8]}));}
  if(has("glasses")){for(const s of[-1,1])parts.push(P("lens"+s,"ring",s*0.058*u,headY+0.03*u,headR*1.02,0.085*u,0.085*u,0.018,"#2a2430"));
    parts.push(P("glassesBridge","box",0,headY+0.05*u,headR*1.02,0.05*u,0.015*u,0.015,"#2a2430"));}
  if(has("monocle")){parts.push(P("monocle","ring",0.058*u,headY+0.03*u,headR*1.05,0.1*u,0.1*u,0.02,"#ffb15e",{metal:.7,emissive:.3}));
    parts.push(P("monocleChain","cylinder",0.14*u,headY-0.14*u,headR*0.7,0.012*u,0.3*u,0.012*u,"#ffb15e",{metal:.7,r:[0,0,0.25]}));}
  if(has("visor"))parts.push(P("visor","box",0,headY+0.04*u,headR*0.92,0.24*u,0.09*u,0.04*u,"#14181f",{rough:.15,metal:.4}));
  if(has("headset")){parts.push(P("headsetBand","torus",0,headY+0.06*u,0,headR*2.2,headR*2.3,0.035,accent,{r:[0,0,0]}));
    for(const s of[-1,1])parts.push(P("earCup"+s,"cylinder",s*headR*1.05,headY,0,0.06*u,0.13*u,0.13*u,accent,{r:[0,0,1.57]}));
    parts.push(P("headsetMic","cylinder",0.13*u,headY-0.1*u,0.1*u,0.018*u,0.2*u,0.018*u,"#2a2430",{r:[0.9,0,0.7]}));}
  // held / worn accessories
  const hx=0.42*B*u, hy2=chestY-0.58*u;
  if(has("shield")){parts.push(P("shield","disc",-hx-0.08*u,hy2+0.1*u,0.12*u,0.52*u,0.62*u,0.05,"#37c8b4",{opacity:.55,emissive:.8}));
    parts.push(P("shieldRim","ring",-hx-0.08*u,hy2+0.1*u,0.13*u,0.54*u,0.64*u,0.04,"#eafffa",{emissive:.9}));}
  if(has("scarf")||has("scarfRed")||has("scarfFan")){const sc=has("scarfRed")?"#e23a3a":accent;
    parts.push(P("scarfWrap","torus",0,chestY+0.36*u,0,0.32*u,0.18*u,0.09*u,sc,{r:[1.25,0,0]}));
    parts.push(P("scarfTail","plane",0.16*u,chestY-0.05*u,-0.14*u,0.16*u,0.7*u,0.03,sc,{r:[0.15,0,0.12]}));}
  if(has("brushSpear")){parts.push(P("brushHandle","cylinder",hx+0.05*u,hy2+0.35*u,0.08*u,0.045*u,1.5*u,0.045*u,"#8a5a3b",{r:[0,0,-0.18]}));
    parts.push(P("brushTip","cone",hx+0.19*u,hy2+1.12*u,0.08*u,0.13*u,0.34*u,0.13*u,"#ff9d76",{emissive:.85,r:[0,0,-0.18]}));
    parts.push(P("brushFerrule","cylinder",hx+0.16*u,hy2+0.92*u,0.08*u,0.09*u,0.14*u,0.09*u,"#ffd23e",{metal:.7,r:[0,0,-0.18]}));}
  if(has("contract")){parts.push(P("contractPaper","plane",-hx-0.05*u,hy2+0.12*u,0.16*u,0.34*u,0.46*u,0.02,"#f7ead0",{r:[0,0,0.12],label:"§"}));
    parts.push(P("contractSeal","disc",-hx+0.03*u,hy2-0.02*u,0.18*u,0.09*u,0.09*u,0.025,"#c9202e",{emissive:.2}));}
  if(has("stamp"))parts.push(P("stampInHand","cylinder",hx,hy2+0.05*u,0.1*u,0.09*u,0.14*u,0.09*u,"#8a5a3b"));
  if(has("hourglass")){parts.push(P("hourglassTop","cone",hx,hy2+0.16*u,0.1*u,0.16*u,0.2*u,0.16*u,"#bfe8ff",{opacity:.5,r:[3.14,0,0]}));
    parts.push(P("hourglassBot","cone",hx,hy2-0.02*u,0.1*u,0.16*u,0.2*u,0.16*u,"#bfe8ff",{opacity:.5}));
    parts.push(P("hourglassSand","cone",hx,hy2-0.08*u,0.1*u,0.1*u,0.1*u,0.1*u,"#57e6c9",{emissive:.8}));}
  if(has("invoiceTie")){parts.push(P("invoiceTie","plane",0,chestY-0.12*u,0.21*u,0.13*u,0.85*u,0.02,"#f7ead0",{label:"$ $ $"}));
    parts.push(P("tieKnot","box",0,chestY+0.3*u,0.2*u,0.1*u,0.1*u,0.04,"#ffd23e",{metal:.6}));}
  if(has("bittenCoin"))parts.push(P("bittenCoin","disc",hx,hy2+0.08*u,0.12*u,0.17*u,0.17*u,0.03,"#ffd23e",{metal:.8,emissive:.25,label:"₫"}));
  if(has("keys")){parts.push(P("keyRing","ring",0.2*u,hipY+0.02*u,0.16*u,0.09*u,0.09*u,0.018,"#cfd6dd",{metal:.8}));
    for(let i=0;i<3;i++)parts.push(P("key"+i,"box",0.17*u+i*0.035*u,hipY-0.09*u,0.16*u,0.025*u,0.11*u,0.015,"#ffd23e",{metal:.8,r:[0,0,(i-1)*0.2]}));}
  if(has("tapeMeasure")){parts.push(P("tapeCase","box",-hx,hy2+0.04*u,0.1*u,0.13*u,0.13*u,0.07,"#ffd23e"));
    parts.push(P("tapeBlade","plane",-hx-0.55*u,hy2+0.1*u,0.1*u,1.0*u,0.045*u,0.01,"#fff3b0",{r:[0,0,0.06],label:"1 2 3 4 5"}));}
  if(has("palette"))parts.push(P("palette","disc",-hx-0.04*u,hy2+0.08*u,0.1*u,0.3*u,0.24*u,0.03,"#c98a5e"));
  if(has("backpack")||has("backpackLife"))parts.push(P("backpack","box",0,chestY+0.02*u,-0.24*u,0.42*B*u,0.55*u,0.2*u,accent));
  if(has("tray")){parts.push(P("tray","disc",hx+0.06*u,hy2+0.14*u,0.1*u,0.42*u,0.05*u,0.42*u,"#cfd6dd",{metal:.6}));
    if(has("teaGlasses"))for(let i=0;i<3;i++)parts.push(P("teaGlass"+i,"cylinder",hx-0.05*u+i*0.11*u,hy2+0.22*u,0.1*u,0.07*u,0.12*u,0.07*u,"#ffb15e",{opacity:.75}));}
  if(has("antenna")){parts.push(P("antenna","cylinder",0,hy+0.18*u,0,0.02*u,0.3*u,0.02*u,"#9aa7b4",{metal:.7}));
    parts.push(P("antennaBall","sphere",0,hy+0.36*u,0,0.07*u,0.07*u,0.07*u,accent,{emissive:.9}));}
  if(has("mic")){parts.push(P("micHandle","cylinder",hx,hy2+0.12*u,0.1*u,0.045*u,0.3*u,0.045*u,"#2a2430",{r:[0,0,-0.3]}));
    parts.push(P("micHead","sphere",hx+0.05*u,hy2+0.3*u,0.1*u,0.11*u,0.11*u,0.11*u,"#4a5266"));}
  if(has("pointer"))parts.push(P("pointer","cylinder",hx+0.1*u,hy2+0.2*u,0.08*u,0.02*u,0.65*u,0.02*u,"#8a5a3b",{r:[0,0,-0.7]}));
  if(has("book"))parts.push(P("book","box",-hx-0.03*u,hy2+0.06*u,0.12*u,0.24*u,0.32*u,0.06,"#c93a3a"));
  if(has("wrench"))parts.push(P("wrench","box",hx+0.04*u,hy2+0.1*u,0.1*u,0.05*u,0.34*u,0.03,"#cfd6dd",{metal:.8,r:[0,0,-0.5]}));
  if(has("guitar")){parts.push(P("guitarBody","sphere",0.1*u,chestY-0.25*u,0.24*u,0.42*u,0.5*u,0.12*u,"#c96a2e",{r:[0,0,0.5]}));
    parts.push(P("guitarNeck","box",0.42*u,chestY+0.12*u,0.24*u,0.07*u,0.62*u,0.05*u,"#6b4226",{r:[0,0,-0.7]}));}
  if(has("ball"))parts.push(P("ball","sphere",hx+0.08*u,hy2+0.02*u,0.12*u,0.24*u,0.24*u,0.24*u,"#f4f1e6"));
  if(has("scepter")){parts.push(P("scepter","cylinder",hx,hy2+0.3*u,0.08*u,0.035*u,0.85*u,0.035*u,"#ffd23e",{metal:.8}));
    parts.push(P("scepterOrb","sphere",hx,hy2+0.78*u,0.08*u,0.11*u,0.11*u,0.11*u,"#c9202e",{emissive:.5}));}
  if(has("cane"))parts.push(P("cane","cylinder",hx+0.05*u,0.45*u,0.08*u,0.03*u,0.9*u,0.03*u,"#6b4226",{r:[0,0,0.1]}));
  if(has("handbag"))parts.push(P("handbag","box",-hx-0.04*u,hy2-0.05*u,0.08*u,0.26*u,0.3*u,0.1*u,accent));
  if(has("laptop"))parts.push(P("laptop","box",-hx-0.03*u,hy2+0.05*u,0.14*u,0.34*u,0.24*u,0.03,"#4a5266",{label:"▦"}));
  if(has("folder"))parts.push(P("folder","box",-hx-0.03*u,hy2+0.05*u,0.12*u,0.28*u,0.38*u,0.04,"#ffd23e"));
  if(has("ladle"))parts.push(P("ladle","cylinder",hx+0.05*u,hy2+0.15*u,0.1*u,0.025*u,0.42*u,0.025*u,"#cfd6dd",{metal:.7,r:[0,0,-0.4]}));
  if(has("flashlight"))parts.push(P("flashlight","cylinder",hx,hy2+0.05*u,0.12*u,0.06*u,0.2*u,0.06*u,"#2a2430",{r:[1.2,0,0]}));
  if(has("steeringWheel"))parts.push(P("steeringWheel","ring",0,chestY-0.15*u,0.34*u,0.44*u,0.44*u,0.045,"#2a2430"));
  if(has("toyCar"))parts.push(P("toyCar","box",hx+0.04*u,hy2+0.02*u,0.12*u,0.26*u,0.12*u,0.14*u,"#e23a3a"));
  if(has("blanket"))parts.push(P("blanket","capsule",0,0.42*u,0.05*u,0.5*u,0.7*u,0.34*u,"#ffd9e8"));
  if(has("foamHand"))parts.push(P("foamHand","box",hx+0.05*u,hy2+0.3*u,0.08*u,0.2*u,0.42*u,0.06,"#ffd23e",{label:"#1"}));
  if(has("whistle"))parts.push(P("whistle","box",0,chestY+0.18*u,0.22*u,0.09*u,0.05*u,0.05*u,"#20242c"));
  if(has("bowtie"))for(const s of[-1,1])parts.push(P("bowtie"+s,"cone",s*0.06*u,chestY+0.34*u,0.18*u,0.09*u,0.09*u,0.04,"#ffd23e",{r:[0,0,s*1.57]}));
  if(has("lanyard"))parts.push(P("idCard","plane",0,chestY+0.02*u,0.2*u,0.11*u,0.15*u,0.015,"#ffffff",{label:"ID"}));
  if(has("nameTag"))parts.push(P("nameTag","plane",0.14*u,chestY+0.18*u,0.2*u,0.14*u,0.06*u,0.015,"#ffffff"));
  if(has("badge"))parts.push(P("badge","disc",-0.15*u,chestY+0.18*u,0.2*u,0.08*u,0.08*u,0.02,"#ffd23e",{metal:.7,label:"★"}));
  if(has("toolBelt"))for(let i=0;i<3;i++)parts.push(P("toolPouch"+i,"box",(-0.14+i*0.14)*u,hipY-0.02*u,0.16*u,0.1*u,0.14*u,0.06,"#8a5a3b"));
  if(has("priceTags"))for(let i=0;i<3;i++)parts.push(P("priceTag"+i,"plane",(-0.12+i*0.12)*u,chestY-0.2*u,0.21*u,0.08*u,0.1*u,0.01,"#fff3b0",{label:"₫"}));
  if(has("shawl"))parts.push(P("shawl","plane",0,chestY+0.18*u,-0.16*u,0.55*B*u,0.5*u,0.03,accent));
  if(has("tie"))parts.push(P("tie","plane",0,chestY-0.02*u,0.2*u,0.09*u,0.5*u,0.02,accent));
  if(has("suit"))for(const s of[-1,1])parts.push(P("lapel"+s,"plane",s*0.1*u,chestY+0.16*u,0.19*u,0.13*u,0.34*u,0.02,"#1d2740",{r:[0,0,s*0.25]}));
  if(has("rolledSleeves"))for(const s of[-1,1])parts.push(P("sleeveRoll"+s,"torus",s*0.38*B*u,chestY-0.12*u,0.01*u,0.17*u,0.17*u,0.06,"#ffffff",{r:[0.4,0,s*0.1]}));
  return {parts,city,height:H,extras};
}
export function dinosaur(){
  const parts=[];const body="#57a773",belly="#d9e8b0";
  parts.push(P("body","capsule",0,0.95,0,1.5,0.95,0.8,body,{joint:"spine",r:[0,0,0.12]}));
  parts.push(P("belly","capsule",0.08,0.78,0.18,1.15,0.7,0.55,belly));
  parts.push(P("tail","cone",-1.15,0.95,0,0.55,1.5,0.5,body,{r:[0,0,1.85],joint:"root"}));
  parts.push(P("neck","capsule",0.78,1.35,0,0.42,0.75,0.42,body,{joint:"neck",r:[0,0,-0.5]}));
  parts.push(P("head","box",1.12,1.68,0,0.62,0.42,0.44,body,{joint:"head"}));
  parts.push(P("snout","box",1.42,1.58,0,0.34,0.26,0.36,belly,{joint:"jaw"}));
  for(let i=0;i<6;i++)parts.push(P("tooth"+i,"cone",1.28+i*0.055,1.42,0.14,0.035,0.09,0.035,"#fff6e0",{r:[3.14,0,0]}));
  for(const s of[-1,1]){parts.push(P("eye"+s,"sphere",1.18,1.82,s*0.2,0.09,0.1,0.05,"#ffffff"));
    parts.push(P("iris"+s,"sphere",1.2,1.82,s*0.24,0.05,0.06,0.03,"#2a2018"));
    parts.push(P("brow"+s,"box",1.18,1.94,s*0.2,0.14,0.04,0.06,"#2e6b45",{r:[0,0,-0.3]}));
    parts.push(P("arm"+s,"capsule",0.55,1.0,s*0.42,0.14,0.42,0.14,body,{joint:s<0?"shoulder.L":"shoulder.R",r:[s*0.4,0,-0.5]}));
    parts.push(P("leg"+s,"capsule",-0.25,0.42,s*0.3,0.34,0.85,0.36,body,{joint:s<0?"hip.L":"hip.R"}));
    parts.push(P("foot"+s,"box",-0.12,0.05,s*0.3,0.48,0.1,0.3,belly));
    for(let f=0;f<3;f++)parts.push(P(`toe${s}.${f}`,"cone",0.16,0.05,s*0.3+(f-1)*0.1,0.07,0.16,0.07,"#fff6e0",{r:[0,0,-1.57]}));}
  for(let i=0;i<7;i++)parts.push(P("backPlate"+i,"cone",-0.75+i*0.26,1.52-Math.abs(i-3)*0.05,0,0.16,0.3,0.08,"#2e6b45"));
  // helmet it wears in AI026 (comic beat) - separate state, shown resting on head
  parts.push(P("helmetOnHead","sphere",1.05,1.98,0,0.52,0.34,0.52,"#ffd23e"));
  parts.push(P("helmetStripe","box",1.05,2.12,0,0.1,0.08,0.52,"#e23a3a"));
  return {parts,city:"Bình Minh",height:2.15,extras:["dinosaur","helmet"]};
}
export function bridgeActor(){ // NV13: eyes + tripod legs + face, mounts on C01 body
  const parts=[];
  parts.push(P("facePanel","box",0,1.55,0,1.15,0.72,0.34,"#f4f1e6",{joint:"head",metal:.25,rough:.35}));
  parts.push(P("faceTrimAmber","box",0,1.94,0.1,1.18,0.09,0.2,"#ffb15e",{emissive:.8}));
  parts.push(P("faceTrimJade","box",0,1.16,0.1,1.18,0.09,0.2,"#37c8b4",{emissive:.8}));
  for(const s of[-1,1]){const L=s<0?"L":"R";
    parts.push(P(`eyeStalk.${L}`,"cylinder",s*0.3,2.12,0,0.07,0.42,0.07,"#9aa7b4",{metal:.6,joint:`eyelid.${L}`}));
    parts.push(P(`eyeBall.${L}`,"sphere",s*0.3,2.42,0.05,0.34,0.38,0.3,"#ffffff",{joint:"head"}));
    parts.push(P(`iris.${L}`,"sphere",s*0.3,2.42,0.2,0.17,0.2,0.08,"#17b6a4",{emissive:.7}));
    parts.push(P(`pupil.${L}`,"sphere",s*0.3,2.42,0.27,0.08,0.1,0.04,"#120e18"));
    parts.push(P(`lid.${L}`,"sphere",s*0.3,2.56,0.08,0.36,0.18,0.3,"#37c8b4",{joint:`eyelid.${L}`}));
    parts.push(P(`brow.${L}`,"box",s*0.3,2.68,0.12,0.34,0.06,0.06,"#2a4256",{joint:`brow.${L}`,r:[0,0,s*0.1]}));
    parts.push(P(`cheekLight.${L}`,"disc",s*0.44,1.42,0.19,0.14,0.14,0.03,s<0?"#ffb15e":"#37c8b4",{emissive:.9}));}
  parts.push(P("mouthGrille","box",0,1.38,0.19,0.44,0.13,0.03,"#2a4256",{joint:"jaw"}));
  for(let i=0;i<5;i++)parts.push(P("grilleBar"+i,"box",-0.16+i*0.08,1.38,0.21,0.03,0.11,0.015,"#bfe8ff",{emissive:.5}));
  parts.push(P("neckPost","cylinder",0,1.02,0,0.2,0.4,0.2,"#9aa7b4",{metal:.6,joint:"neck"}));
  parts.push(P("mountSocket","cylinder",0,0.8,0,0.52,0.22,0.52,"#2a4256",{metal:.5,label:"C01"}));
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+0.5;
    parts.push(P("tripodLeg"+i,"capsule",Math.cos(a)*0.42,0.38,Math.sin(a)*0.42,0.13,0.85,0.13,"#e8edf2",
      {metal:.45,joint:i===0?"hip.L":i===1?"hip.R":"knee.L",r:[Math.sin(a)*0.5,0,-Math.cos(a)*0.5]}));
    parts.push(P("tripodFoot"+i,"disc",Math.cos(a)*0.66,0.04,Math.sin(a)*0.66,0.3,0.07,0.3,"#2a4256",{metal:.5}));}
  parts.push(P("hatMount","disc",0,2.02,-0.05,0.5,0.05,0.5,"#ffd23e",{metal:.4}));
  return {parts,city:"Giữa hai bờ",height:2.75,extras:["bridgeActor","mountsOnC01"]};
}
