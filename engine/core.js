// HAI THANH PHO AI - engine core: scene graph, rig, morph, viseme, motion sampling.
// Asset files are plain data modules (export default {...}) so they load in browser + Node.
export const JOINTS = ["root","spine","chest","neck","head","jaw","brow.L","brow.R","eyelid.L","eyelid.R",
 "shoulder.L","elbow.L","wrist.L","shoulder.R","elbow.R","wrist.R","hip.L","knee.L","ankle.L","hip.R","knee.R","ankle.R"];
export const MORPHS = ["browUp","browDown","eyelid","eyeWide","mouthSmile","mouthOpen","mouthFrown","cheek","noseWrinkle","headTilt"];
export const VISEMES = { // Vietnamese lip-sync targets: jaw, lipRound, lipSpread, teeth, tongue
  REST:{jaw:0,lipRound:0,lipSpread:0,teeth:0,tongue:0}, A:{jaw:.85,lipRound:.1,lipSpread:.2,teeth:.2,tongue:.3},
  E:{jaw:.45,lipRound:0,lipSpread:.8,teeth:.7,tongue:.4}, I:{jaw:.25,lipRound:0,lipSpread:1,teeth:.8,tongue:.5},
  O:{jaw:.6,lipRound:.9,lipSpread:0,teeth:.1,tongue:.2}, U:{jaw:.35,lipRound:1,lipSpread:0,teeth:0,tongue:.2},
  M_B_P:{jaw:0,lipRound:.2,lipSpread:.1,teeth:0,tongue:0}, F_V:{jaw:.15,lipRound:0,lipSpread:.5,teeth:1,tongue:0},
  S_X:{jaw:.12,lipRound:0,lipSpread:.7,teeth:1,tongue:.6}, CH_TR:{jaw:.3,lipRound:.5,lipSpread:.2,teeth:.6,tongue:.7},
  NH:{jaw:.3,lipRound:0,lipSpread:.6,teeth:.5,tongue:.9}, NG_L:{jaw:.4,lipRound:0,lipSpread:.3,teeth:.4,tongue:1},
  R_GI_D:{jaw:.35,lipRound:.2,lipSpread:.5,teeth:.5,tongue:.8}, QU_W:{jaw:.3,lipRound:.95,lipSpread:0,teeth:.1,tongue:.3}};
export const CITY = {
  "Bình Minh":{sky:["#bfe8ff","#fff3d6"],ground:"#e8dcc3",key:"#fff1cf",rim:"#37c8b4",fog:"#dff3ee"},
  "Nửa Đêm":{sky:["#1b1035","#4b2566"],ground:"#2c2140",key:"#ffb15e",rim:"#9b5cff",fog:"#3a2758"},
  "Giữa hai bờ":{sky:["#9fd4e8","#f7e3c0"],ground:"#7fb7a5",key:"#fff1cf",rim:"#37c8b4",fog:"#cfe8dd"},
  "Chung":{sky:["#cfe4f2","#f2ead8"],ground:"#d8cfba",key:"#fff4dc",rim:"#7fb7a5",fog:"#e6e2d4"}};
export function validateAsset(a){
  const errs=[]; if(!a||!a.id) errs.push("missing id");
  if(a.kind==="visual"||a.kind==="character"||a.kind==="setting"){
    if(!Array.isArray(a.parts)||a.parts.length<4) errs.push("too few parts");
    const names=new Set();
    for(const p of a.parts||[]){ if(names.has(p.n)) errs.push("dup part "+p.n); names.add(p.n);
      if(!p.shape||!Array.isArray(p.p)||!Array.isArray(p.s)) errs.push("bad part "+p.n);
      if(p.s.some(v=>!(v>0)||v>60)) errs.push("bad scale "+p.n); }
  }
  if(a.kind==="motion"){ if(!a.tracks||!Object.keys(a.tracks).length) errs.push("no tracks");
    for(const [j,keys] of Object.entries(a.tracks||{})){ if(!JOINTS.includes(j)&&!j.startsWith("prop.")&&!j.startsWith("bridge.")) errs.push("unknown joint "+j);
      if(keys.length<3) errs.push("few keys "+j); } }
  if(a.kind==="expression"){ for(const k of Object.keys(a.morphs||{})) if(!MORPHS.includes(k)) errs.push("unknown morph "+k); }
  if(a.kind==="fx"){ if(!a.recipe||!a.recipe.emitter) errs.push("no fx recipe"); }
  if(a.kind==="overlay"){ if(!a.layout||!a.layout.elements?.length) errs.push("no layout"); }
  if(a.kind==="audio"||a.kind==="voice"){ if(!a.wavBase64||a.wavBase64.length<4000) errs.push("no embedded wav"); }
  return errs;
}
const ease={linear:t=>t,easeIn:t=>t*t,easeOut:t=>1-(1-t)*(1-t),easeInOut:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,
  bounce:t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375;},
  elastic:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1,
  back:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}};
export function sampleTrack(keys,t){ // keys: [[time,[x,y,z]|[rx,ry,rz]],...]
  if(t<=keys[0][0]) return keys[0][1]; if(t>=keys[keys.length-1][0]) return keys[keys.length-1][1];
  for(let i=0;i<keys.length-1;i++){const [t0,v0]=keys[i],[t1,v1]=keys[i+1];
    if(t>=t0&&t<=t1){const u=ease.easeInOut((t-t0)/Math.max(1e-6,t1-t0));
      return v0.map((v,k)=>v+(v1[k]-v)*u);}} return keys[keys.length-1][1];}
export function sampleMotion(asset,t){const out={};const dur=asset.duration||2;
  const tt=asset.loop?((t%dur)+dur)%dur:Math.min(t,dur);
  for(const [j,keys] of Object.entries(asset.tracks||{})) out[j]=sampleTrack(keys,tt); return out;}
export function sampleExpression(asset,t){const out={};const dur=asset.duration||1.6;
  const tt=asset.loop?((t%dur)+dur)%dur:Math.min(t,dur);
  for(const [m,keys] of Object.entries(asset.timeline||{}))
    out[m]=sampleTrack(keys.map(([k,v])=>[k,[v]]),tt)[0]; return out;}
export function attachPoint(asset,name){return (asset.attach||{})[name]||null;}
export function geometrySignature(asset){ // stable signature for duplicate detection
  const s=(asset.parts||[]).map(p=>[p.shape,...p.p.map(v=>v.toFixed(2)),...p.s.map(v=>v.toFixed(2)),p.mat?.c].join(",")).join("|");
  let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);} return (h>>>0).toString(16).padStart(8,"0");}
