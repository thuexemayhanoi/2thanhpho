// Generate asset files from production/source.jsonl (+ optional BS audit).
// Usage: node production/tools/generate.mjs [--only AI001,AI026] [--bs path] [--limit N]
import fs from "node:fs";import path from "node:path";import crypto from "node:crypto";
import {CHAR,humanoid,dinosaur,bridgeActor,P} from "./builders-character.mjs";
import {seeded} from "./builders-prop.mjs";
import {buildProp} from "./builders-prop.mjs";
import {buildSetting,buildGenericSetting} from "./builders-setting.mjs";
import {buildMotion,buildExpression,buildFX,buildOverlay,buildAudio,VOICE_MAP} from "./builders-other.mjs";
import {renderRecipe,wavBase64} from "../../engine/fx-audio.js";
const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),"../..");
const args=process.argv.slice(2);
const only=args.includes("--only")?args[args.indexOf("--only")+1].split(","):null;
const bsPath=args.includes("--bs")?args[args.indexOf("--bs")+1]:null;
const recs=fs.readFileSync(path.join(ROOT,"production/source.jsonl"),"utf8").trim().split("\n").map(l=>JSON.parse(l));
let assets=recs.filter(r=>r.type==="asset");
if(bsPath&&fs.existsSync(bsPath)){
  const bs=JSON.parse(fs.readFileSync(bsPath,"utf8")).bs||[];
  assets=assets.concat(bs.map(b=>({id:b.id,ten:b.ten,nhom:b.nhom,dot:"BS",mota:b.mo_ta_tao_hinh_hoac_hanh_vi||b.cong_dung,
    lien_quan:(b.tap_canh||[]).join(","),nguon:"Bổ sung BS",taps:(b.tap_canh||[]).map(t=>parseInt(String(t).replace(/\D/g,""))).filter(Boolean),
    bs:b})));
}
const order={AI001:0,AI026:1,AI225:2,MO_RONG:3,BS:4};
assets.sort((a,b)=>(order[a.dot]-order[b.dot])||a.id.localeCompare(b.id));
if(only)assets=assets.filter(a=>only.includes(a.dot)||only.includes(a.id));
const prefix=id=>id.match(/^[A-ZĐ]+/)[0];
// --- voice sample processing (VieNeu-TTS presets, Apache-2.0) ---
const voiceDirs=fs.existsSync("/home/hatch/workspace/phimtruong/voices-src")
  ?fs.readdirSync("/home/hatch/workspace/phimtruong/voices-src").filter(d=>d.startsWith("GIONG-")).sort():[];
function readWav24(p){const buf=fs.readFileSync(p);let off=12,fmt=null,data=null;
  while(off<buf.length-8){const id=buf.toString("ascii",off,off+4),sz=buf.readUInt32LE(off+4);
    if(id==="fmt ")fmt={ch:buf.readUInt16LE(off+10),rate:buf.readUInt32LE(off+12),bits:buf.readUInt16LE(off+22)};
    if(id==="data")data=buf.subarray(off+8,off+8+sz);off+=8+sz+(sz%2);}
  const bytes=fmt.bits/8,n=Math.floor(data.length/bytes/fmt.ch),out=new Float32Array(n);
  for(let i=0;i<n;i++){let v=0;for(let c=0;c<fmt.ch;c++){const o=(i*fmt.ch+c)*bytes;
      if(bytes===3){let x=data[o]|(data[o+1]<<8)|(data[o+2]<<16);if(x&0x800000)x-=0x1000000;v+=x/8388608;}
      else if(bytes===2)v+=data.readInt16LE(o)/32768;else v+=data.readInt32LE(o)/2147483648;}
    out[i]=v/fmt.ch;}
  return {samples:out,rate:fmt.rate};}
function voiceWav(gtId){
  const v=VOICE_MAP[gtId];if(!v||!voiceDirs.length)return null;
  const dir=voiceDirs[(v.preset-1)%voiceDirs.length];
  const files=fs.readdirSync(path.join("/home/hatch/workspace/phimtruong/voices-src",dir))
    .filter(f=>f.endsWith(".wav")).sort();
  const file=files[(v.preset*3)%files.length];
  const {samples,rate}=readWav24(path.join("/home/hatch/workspace/phimtruong/voices-src",dir,file));
  const outRate=16000, ratio=Math.pow(2,v.pitch/12)/v.tempo; // pitch+tempo via resample
  const outLen=Math.min(outRate*3.2,Math.floor(samples.length/ratio*outRate/rate));
  const out=new Float32Array(outLen);
  for(let i=0;i<outLen;i++){const pos=i*rate/outRate*ratio,j=Math.floor(pos),f=pos-j;
    out[i]=(samples[j]||0)*(1-f)+(samples[j+1]||0)*f;}
  let peak=0;for(const x of out)peak=Math.max(peak,Math.abs(x));
  const g=peak>0?0.72/peak:1;for(let i=0;i<outLen;i++)out[i]*=g;
  return {base64:wavBase64(out,outRate),presetDir:dir,sampleFile:file,rate:outRate,duration:outLen/outRate};
}

function detailParts(a,yBase=0.9){
  const dr=seeded(a.id+"-detail");
  const PAL=["#c96a2e","#37c8b4","#ffb15e","#7b5cff","#e23a6e","#3a6ea5","#57a773","#ffd23e"];
  const c1=PAL[Math.floor(dr()*PAL.length)],c2=PAL[Math.floor(dr()*PAL.length)];
  return [P("idBadge","disc",-0.34+dr()*0.16,yBase+dr()*0.55,0.42,0.12+dr()*0.08,0.12+dr()*0.08,0.035,c1,
      {metal:.6,emissive:.5,label:a.id.replace(/[0-9]/g,"")}),
    P("idPlate","plane",(dr()-0.5)*0.3,0.18+dr()*0.2,0.46,0.55+dr()*0.2,0.15,0.02,"#fff8e6",
      {label:a.ten.slice(0,20),labelColor:"#22304a"}),
    P("accentStripe","box",0.46+dr()*0.14,0.5+dr()*0.6,0.2,0.05,0.55+dr()*0.5,0.05,c2,{emissive:.35}),
    P("accentOrb","sphere",-0.48+dr()*0.16,0.4+dr()*0.7,0.3,0.08+dr()*0.05,0.08+dr()*0.05,0.07,c2,{emissive:.9})];
}
function buildAsset(a){
  const base={id:a.id,name:a.ten,group:a.nhom,dot:a.dot,description:a.mota,related:a.lien_quan||"",
    source:a.nguon,episodes:a.taps||[],version:"1.0.0",
    ...(a.bs?{supplement:{episodes:a.bs.tap_canh,purpose:a.bs.cong_dung,whyExistingInsufficient:a.bs.ly_do_mau_cu_khong_dap_ung}}:{})};
  const pfx=prefix(a.id);
  const bsGroup=a.bs?a.nhom:null;
  if(pfx==="NV"||pfx==="VT"||bsGroup==="Nhân vật/Vai"){
    let built;
    if(a.id==="NV13")built=bridgeActor();
    else if(a.id==="VT08")built=dinosaur();
    else if(CHAR[a.id])built=humanoid(a.id,CHAR[a.id]);
    else{ // BS character: derive spec from name hash
      const rnd=a.id.split("").reduce((s,c)=>s+c.charCodeAt(0),0);
      built=humanoid(a.id,[1.55+(rnd%40)/100,0.9+(rnd%30)/100,rnd%5,
        ["short","long","bun","ponytail","waves"][rnd%5],["#2a2018","#6b4226","#3a6ea5","#7b2a4a"][rnd%4],
        ["#37c8b4","#ffb15e","#7b5cff","#e23a6e","#3a6ea5"][rnd%5],["#ffd23e","#37c8b4","#ff8fab"][rnd%3],
        /nửa đêm|phản diện|quỷ|hắc|dạ|hỏa|lão/i.test(a.ten+" "+a.mota)?"Nửa Đêm":"Bình Minh",
        /phản diện|quỷ|ác/i.test(a.ten+" "+a.mota)?["villain","claws"]:["armor"]]);}
    return {...base,kind:"character",city:built.city,height:built.height,parts:[...built.parts,...detailParts(a,built.height*0.55)],
      rig:{joints:["root","spine","chest","neck","head","jaw","brow.L","brow.R","eyelid.L","eyelid.R",
        "shoulder.L","elbow.L","wrist.L","shoulder.R","elbow.R","wrist.R","hip.L","knee.L","ankle.L","hip.R","knee.R","ankle.R"],
        morphs:["browUp","browDown","eyelid","eyeWide","mouthSmile","mouthOpen","mouthFrown","cheek","noseWrinkle","headTilt"],
        visemes:["A","E","I","O","U","M_B_P","F_V","S_X","CH_TR","NH","NG_L","R_GI_D","QU_W"]},
      attach:{"hand.R":[0.42,0.95,0.1],"hand.L":[-0.42,0.95,0.1],head:[0,built.height,0],back:[0,1.25,-0.22],"hip.R":[0.24,0.92,0.12]},
      states:["idle","talk","blink","comedyPose"],extras:built.extras,
      views:["front","threeQuarter","side","back"],scale:"meters, origin at ground between feet, facing +Z"};
  }
  if(pfx==="BM"||pfx==="NĐ"||a.id==="C01"||bsGroup==="Bối cảnh"){
    const s=bsGroup==="Bối cảnh"?buildGenericSetting(a):buildSetting(a);
    return {...base,kind:"setting",city:s.city,parts:[...s.parts,...detailParts(a,1.6)],slots:s.slots,cameras:s.cameras,
      lights:s.lights,layers:s.layers,states:["day","night","action"],scale:"meters"};
  }
  if(pfx==="CD"||bsGroup==="Chuyển động")return {...base,kind:"motion",city:"Chung",...buildMotion(a)};
  if(pfx==="BC"||bsGroup==="Biểu cảm")return {...base,kind:"expression",city:"Chung",...buildExpression(a)};
  if(pfx==="FX"||bsGroup==="Kỹ xảo")return {...base,kind:"fx",city:"Chung",...buildFX(a)};
  if(pfx==="KD"||bsGroup==="Mẫu dựng")return {...base,kind:"overlay",city:"Chung",...buildOverlay(a)};
  if(pfx==="AT"||bsGroup==="Âm thanh"){const au=buildAudio(a);const samples=renderRecipe(au.recipe,au.sampleRate);
    return {...base,kind:"audio",city:"Chung",...au,wavBase64:wavBase64(samples,au.sampleRate)};}
  if(pfx==="GT"||bsGroup==="Giọng"){
    const h=a.id.split("").reduce((x,c)=>x+c.charCodeAt(0),0);
    const v=VOICE_MAP[a.id]||{preset:(h%25)+1,pitch:(h%13)-6,tempo:0.9+(h%5)*0.05,
      phrase:"Nghe tôi nói này, chuyện ở hai thành phố chưa xong đâu.",role:a.ten};
    if(bsGroup==="Giọng"&&!VOICE_MAP[a.id])VOICE_MAP[a.id]=v;
    const vw=voiceWav(a.id);
    return {...base,kind:"voice",city:"Chung",
      profile:{role:v.role,engine:"VieNeu-TTS v3 Turbo (Apache-2.0)",presetIndex:v.preset,
        pitchSemitone:v.pitch,tempo:v.tempo,pronunciation:"Giữ nguyên tên Claude/ChatGPT/Muse/Grok/Gemini và năm tên phản diện hư cấu; đọc rõ dấu tiếng Việt.",
        samplePhrase:v.phrase,syntheticLabel:"Giọng tổng hợp AI — gắn nhãn nội dung tổng hợp khi đăng",
        credit:"Giọng đọc: VieNeu-TTS (Apache-2.0)"},
      sampleRate:vw?.rate||16000,duration:vw?.duration||0,
      wavBase64:vw?.base64||"",sampleSource:vw?`${vw.presetDir}/${vw.sampleFile}`:"HOLD: no preset pool"};}
  // DC DK CT BS and any other visual prop / creature / story object
  const prop=buildProp(a);
  const city=/nửa đêm|hắc ước|quỷ bút|dạ hồn|hỏa nanh|lão nuốt|hợp đồng|khế ước|dấu sáp/i.test(a.ten+" "+(a.lien_quan||""))
    ?"Nửa Đêm":"Bình Minh";
  return {...base,kind:"visual",city,parts:prop.parts,states:prop.states,attach:prop.attach,
    interaction:{grip:"hand.R/hand.L attach points",pivot:[0,0.45,0],
      note:"states drive open/close/split/merge/move per story beat"},scale:"meters"};
}
let made=0;
for(const a of assets){
  const asset=buildAsset(a);
  const dir=path.join(ROOT,"assets",prefix(a.id));fs.mkdirSync(dir,{recursive:true});
  const file=path.join(dir,a.id+".js");
  const content=`// ${a.id} · ${a.ten} · ${a.nhom} · Hai Thành Phố AI (tài sản thật, nạp bằng engine/core.js + render.js)\n`
    +`// Nguồn: ${a.nguon} · Đợt: ${a.dot} · Tập dùng: ${(a.taps||[]).slice(0,12).join(",")}${(a.taps||[]).length>12?"…":""}\n`
    +`export default ${JSON.stringify(asset)};\n`;
  fs.writeFileSync(file,content);made++;
}
console.log(`generated ${made} asset files`);
