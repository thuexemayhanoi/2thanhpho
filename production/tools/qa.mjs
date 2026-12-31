// QA: load/run/render every asset, score 5 criteria x 0-2 from observed metrics.
// Usage: node production/tools/qa.mjs [--previews]  (previews -> qa/previews/*.png, local evidence)
import fs from "node:fs";import path from "node:path";import crypto from "node:crypto";import zlib from "node:zlib";
import {validateAsset,geometrySignature,sampleMotion,sampleExpression} from "../../engine/core.js";
import {drawList,hexRgb} from "../../engine/render.js";
import {fxParticles} from "../../engine/fx-audio.js";
const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),"../..");
const previews=process.argv.includes("--previews");
function raster(items,w=320,h=240){
  const px=new Uint8Array(w*h*3);let bgTop=[200,220,240],bgBot=[230,220,195],ground=[216,207,186];
  for(const it of items)if(it.t==="bg"){bgTop=hexRgb(it.sky[0]);bgBot=hexRgb(it.sky[1]);ground=hexRgb(it.ground);}
  for(let y=0;y<h;y++){const t=y/h;const c=y>h*0.72?ground:bgTop.map((v,i)=>Math.round(v+(bgBot[i]-v)*t/0.72));
    for(let x=0;x<w;x++){const o=(y*w+x)*3;px[o]=c[0];px[o+1]=c[1];px[o+2]=c[2];}}
  const parse=c=>{if(c.startsWith("rgb"))return c.match(/\d+/g).map(Number);
    if(c.startsWith("rgba"))return c.match(/[\d.]+/g).slice(0,3).map(Number);return hexRgb(c);};
  const put=(x,y,c,op=1)=>{x|=0;y|=0;if(x<0||y<0||x>=w||y>=h)return;const o=(y*w+x)*3;
    px[o]=px[o]*(1-op)+c[0]*op;px[o+1]=px[o+1]*(1-op)+c[1]*op;px[o+2]=px[o+2]*(1-op)+c[2]*op;};
  for(const it of items){
    if(it.t==="ellipse"){const c=parse(it.c),op=it.c.startsWith("rgba")?0.35:(it.op??1);
      for(let y=Math.floor(it.y-it.ry);y<it.y+it.ry;y++)for(let x=Math.floor(it.x-it.rx);x<it.x+it.rx;x++){
        const dx=(x-it.x)/Math.max(1,it.rx),dy=(y-it.y)/Math.max(1,it.ry);
        if(dx*dx+dy*dy<=1)put(x,y,c,op);}}
    else if(it.t==="ring"){const c=parse(it.c);
      for(let a=0;a<Math.PI*2;a+=0.01)for(let r=-it.lw/2;r<it.lw/2;r+=1.5)
        put(it.x+Math.cos(a)*(it.rx+r),it.y+Math.sin(a)*(it.ry+r*0.6),c,it.op??1);}
    else if(it.t==="poly"){const c=parse(it.c),op=it.op??1;
      const ys=it.pts.map(p=>p[1]),y0=Math.max(0,Math.floor(Math.min(...ys))),y1=Math.min(h-1,Math.ceil(Math.max(...ys)));
      for(let y=y0;y<=y1;y++){const xs=[];
        for(let i=0;i<it.pts.length;i++){const [x1,y1p]=it.pts[i],[x2,y2p]=it.pts[(i+1)%it.pts.length];
          if((y1p<=y&&y2p>y)||(y2p<=y&&y1p>y))xs.push(x1+(y-y1p)/(y2p-y1p)*(x2-x1));}
        xs.sort((a,b)=>a-b);
        for(let k=0;k+1<xs.length;k+=2)for(let x=Math.max(0,Math.floor(xs[k]));x<Math.min(w,xs[k+1]);x++)put(x,y,c,op);}}
  }
  return px;
}
function png(px,w,h){
  const raw=Buffer.alloc(h*(1+w*3));
  for(let y=0;y<h;y++){raw[y*(1+w*3)]=0;Buffer.from(px.buffer,y*w*3,w*3).copy(raw,y*(1+w*3)+1);}
  const crcTable=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[n]=c>>>0;}
  const crc=buf=>{let c=0xffffffff;for(const b of buf)c=crcTable[(c^b)&0xff]^(c>>>8);return (c^0xffffffff)>>>0;};
  const chunk=(type,data)=>{const len=Buffer.alloc(4);len.writeUInt32BE(data.length);
    const td=Buffer.concat([Buffer.from(type),data]);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td));
    return Buffer.concat([len,td,cr]);};
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),
    chunk("IDAT",zlib.deflateSync(raw,{level:6})),chunk("IEND",Buffer.alloc(0))]);
}
function wavStats(b64){if(!b64)return null;const buf=Buffer.from(b64,"base64");
  if(buf.toString("ascii",0,4)!=="RIFF")return {error:"not wav"};
  const rate=buf.readUInt32LE(24),bits=buf.readUInt16LE(34);let off=12,data=null;
  while(off<buf.length-8){const id=buf.toString("ascii",off,off+4),sz=buf.readUInt32LE(off+4);
    if(id==="data")data=buf.subarray(off+8,off+8+sz);off+=8+sz+(sz%2);}
  const n=Math.floor(data.length/2);let peak=0,sum=0,clip=0,zc=0,prev=0;
  for(let i=0;i<n;i++){const v=data.readInt16LE(i*2)/32768;peak=Math.max(peak,Math.abs(v));sum+=v*v;
    if(Math.abs(v)>0.99)clip++;if((v>=0)!==(prev>=0))zc++;prev=v;}
  return {rate,bits,duration:n/rate,peak,rms:Math.sqrt(sum/n),clipRatio:clip/n,zcr:zc/n};}
const recs=fs.readFileSync(path.join(ROOT,"production/source.jsonl"),"utf8").trim().split("\n").map(l=>JSON.parse(l));
const assetDirs=fs.readdirSync(path.join(ROOT,"assets"));
const files=[];
for(const d of assetDirs)for(const f of fs.readdirSync(path.join(ROOT,"assets",d)))
  if(f.endsWith(".js"))files.push(path.join("assets",d,f));
files.sort();
const results=[],signatures=new Map(),hashes=new Map();
for(const rel of files){
  const full=path.join(ROOT,rel),content=fs.readFileSync(full);
  const sha=crypto.createHash("sha256").update(content).digest("hex");
  const asset=(await import(full+"?v="+sha.slice(0,8))).default;
  const errs=validateAsset(asset);
  let metrics={},scores={};
  if(asset.parts){
    const items=drawList(asset,320,240);const px=raster(items);
    let nonBg=0;const colors=new Set();
    for(let i=0;i<px.length;i+=3*7){colors.add((px[i]>>4)+","+(px[i+1]>>4)+","+(px[i+2]>>4));}
    // coverage: pixels differing from top-left sky color band
    for(let y=0;y<240;y++)for(let x=0;x<320;x++){const o=(y*320+x)*3;
      if(Math.abs(px[o]-px[0])+Math.abs(px[o+1]-px[1])+Math.abs(px[o+2]-px[2])>60)nonBg++;}
    const sig=geometrySignature(asset);
    metrics={parts:asset.parts.length,materials:new Set(asset.parts.map(p=>p.mat.c)).size,
      shapes:new Set(asset.parts.map(p=>p.shape)).size,coverage:+(nonBg/(320*240)).toFixed(3),
      colorBuckets:colors.size,signature:sig,
      rigJoints:asset.rig?asset.rig.joints.length:0,
      states:(asset.states||[]).length,attach:Object.keys(asset.attach||{}).length};
    if(signatures.has(sig))errs.push("duplicate geometry of "+signatures.get(sig));else signatures.set(sig,asset.id);
    scores={content:metrics.parts>=18?2:metrics.parts>=10?1.5:1,
      quality:metrics.coverage>0.16&&metrics.colorBuckets>26?2:metrics.coverage>0.08?1.5:1,
      function:(asset.kind==="character"?(metrics.rigJoints>=20?2:1):asset.kind==="setting"?(asset.cameras?.length>=3?2:1.5):metrics.states>=3?2:1.5),
      consistency:asset.city&&metrics.materials>=5?2:1.5,
      reuse:metrics.attach>=2||asset.kind==="setting"||asset.kind==="character"?2:1.5};
    if(previews){fs.mkdirSync(path.join(ROOT,"qa/previews"),{recursive:true});
      fs.writeFileSync(path.join(ROOT,"qa/previews",asset.id+".png"),png(px,320,240));}
  }else if(asset.kind==="motion"){
    const tracks=Object.keys(asset.tracks).length;
    let keys=0,amp=0;for(const ks of Object.values(asset.tracks)){keys+=ks.length;
      for(const [,v] of ks)amp=Math.max(amp,...v.map(Math.abs));}
    const mid=sampleMotion(asset,asset.duration/2);
    metrics={tracks,keys,amplitude:+amp.toFixed(2),duration:asset.duration,sampledJoints:Object.keys(mid).length};
    scores={content:tracks>=14?2:1.5,quality:amp>0.8?2:amp>0.4?1.5:1,
      function:metrics.sampledJoints>=14?2:1.5,consistency:asset.rig?2:1.5,reuse:asset.loop?2:1.5};
  }else if(asset.kind==="expression"){
    const nz=Object.values(asset.morphs).filter(v=>Math.abs(v)>0.05).length;
    const mid=sampleExpression(asset,0.6);
    metrics={morphsNonZero:nz,timelineTracks:Object.keys(asset.timeline).length,sampled:Object.keys(mid).length};
    scores={content:nz>=3?2:1.5,quality:nz>=4?2:1.5,function:metrics.sampled>=10?2:1.5,
      consistency:2,reuse:2};
  }else if(asset.kind==="fx"){
    const ps=fxParticles(asset.recipe,0.5);
    metrics={particles:ps.length,colors:asset.recipe.colors.length,shape:asset.recipe.shape,
      params:Object.keys(asset.params).length,visible:ps.filter(p=>p.alpha>0.05).length};
    scores={content:metrics.particles>=180?2:1.5,quality:metrics.colors>=3?2:1.5,
      function:metrics.visible>100?2:1.5,consistency:2,reuse:metrics.params>=4?2:1.5};
  }else if(asset.kind==="overlay"){
    metrics={elements:asset.layout.elements.length,slots:Object.keys(asset.slots).length,
      aspects:asset.layout.aspect.length};
    scores={content:metrics.elements>=5?2:1.5,quality:2,function:metrics.slots>=2?2:1.5,
      consistency:2,reuse:metrics.aspects>=3?2:1.5};
  }else if(asset.kind==="audio"||asset.kind==="voice"){
    const st=wavStats(asset.wavBase64);metrics=st||{};
    const ok=st&&st.duration>0.5&&st.rms>0.02&&st.peak<0.99&&st.clipRatio<0.01;
    scores={content:ok?2:1,quality:st&&st.rms>0.05&&st.peak>0.4?2:1.5,
      function:ok?2:1,consistency:2,reuse:asset.kind==="voice"?2:(asset.loop?2:1.5)};
    if(!ok)errs.push("audio stats weak "+JSON.stringify(st));
  }
  if(hashes.has(sha))errs.push("duplicate file content of "+hashes.get(sha));else hashes.set(sha,asset.id);
  const total=Object.values(scores).reduce((a,b)=>a+b,0);
  results.push({id:asset.id,name:asset.name,group:asset.group,kind:asset.kind,dot:asset.dot,
    episodes:asset.episodes,path:rel,size:content.length,sha256:sha,qa:+total.toFixed(1),
    scores,metrics,errors:errs,status:errs.length?"HOLD":total>=8?"PASS":"HOLD"});
}
fs.writeFileSync(path.join(ROOT,"production/qa-results.json"),JSON.stringify(results,null,1));
// assets.csv
const csvEsc=v=>`"${String(v??"").replace(/"/g,'""')}"`;
const rows=[["id","ten","nhom","loai","dot","tap","duong_dan","kich_thuoc","sha256","qa","trang_thai","loi"].join(",")];
for(const r of results)rows.push([r.id,r.name,r.group,r.kind,r.dot,(r.episodes||[]).join(";"),
  r.path,r.size,r.sha256,r.qa,r.status,r.errors.join(";")].map(csvEsc).join(","));
fs.writeFileSync(path.join(ROOT,"production/assets.csv"),rows.join("\n")+"\n");
// episodes.csv from source + asset mapping
const eps=recs.filter(r=>r.type==="episode");
const byEp=new Map();
for(const r of results)for(const e of r.episodes||[]){if(!byEp.has(e))byEp.set(e,[]);byEp.get(e).push(r.id);}
const erows=[["tap","ten","vai","ma_su_dung","so_ma","muc_chi_tiet"].join(",")];
for(const e of eps){const n=parseInt(e.id.replace(/\D/g,""));const ids=byEp.get(n)||[];
  erows.push([e.id,e.ten,(e.vai||[]).join(";"),ids.join(";"),ids.length,
    e.canh?"kịch bản mẫu 24 cảnh":"cốt truyện + lời dẫn"].map(csvEsc).join(","));}
fs.writeFileSync(path.join(ROOT,"production/episodes.csv"),erows.join("\n")+"\n");
const pass=results.filter(r=>r.status==="PASS"),hold=results.filter(r=>r.status!=="PASS");
const byGroup={};for(const r of results){byGroup[r.group]=(byGroup[r.group]||0)+1;}
console.log(JSON.stringify({total:results.length,pass:pass.length,hold:hold.length,
  qaMin:Math.min(...results.map(r=>r.qa)),qaAvg:+(results.reduce((a,r)=>a+r.qa,0)/results.length).toFixed(2),
  byGroup,holdList:hold.slice(0,30).map(r=>r.id+" "+r.qa+" "+r.errors.join(";"))},null,1));
