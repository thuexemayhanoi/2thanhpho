// Minimal QA scene tests (NOT film/video production): load the 24 sample scenes,
// sample motion/expression tracks, verify every referenced asset exists and animates.
import fs from "node:fs";import path from "node:path";
import {sampleMotion,sampleExpression} from "../../engine/core.js";
const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),"../..");
const recs=fs.readFileSync(path.join(ROOT,"production/source.jsonl"),"utf8").trim().split("\n").map(l=>JSON.parse(l));
const scenes=recs.filter(r=>r.type==="scene");
const cache=new Map();
async function load(id){
  if(cache.has(id))return cache.get(id);
  const pfx=id.match(/^[A-ZĐ]+/)[0];
  const p=path.join(ROOT,"assets",pfx,id+".js");
  const a=fs.existsSync(p)?(await import(p)).default:null;cache.set(id,a);return a;
}
const focus=[["AI001",5],["AI001",6],["AI026",6],["AI026",7],["AI026",8],
  ["AI225",4],["AI225",5],["AI225",6],["AI225",7]];
const report={note:"QA scene tests only - no video/film rendered",date:"2026-12-31",scenes:[],focus:[]};
for(const sc of scenes){
  let missing=[],animated=0,visual=0,audio=0;
  for(const id of sc.ids){const a=await load(id);
    if(!a){missing.push(id);continue;}
    if(a.kind==="motion"){const m=sampleMotion(a,(a.duration||2)/2);
      if(Object.keys(m).length>=10)animated++;}
    if(a.kind==="expression"){const e=sampleExpression(a,0.6);
      if(Object.keys(e).length>=8)animated++;}
    if(a.parts)visual++;
    if(a.wavBase64)audio++;}
  const row={tap:sc.tap,canh:sc.canh,moc:sc.moc,ids:sc.ids.length,missing,animated,visual,audio,
    status:missing.length?"HOLD":"PASS"};
  report.scenes.push(row);
  if(focus.some(([t,c])=>t===sc.tap&&c===sc.canh))report.focus.push({...row,dien_xuat:sc.dien_xuat});
}
report.summary={scenes:report.scenes.length,pass:report.scenes.filter(s=>s.status==="PASS").length,
  focusScenes:report.focus.length,focusPass:report.focus.filter(s=>s.status==="PASS").length};
fs.writeFileSync(path.join(ROOT,"production/qa-scenes.json"),JSON.stringify(report,null,1));
console.log(JSON.stringify(report.summary));
for(const f of report.focus)console.log(f.tap,"cảnh",f.canh,f.status,"ids",f.ids,"animated",f.animated,"visual",f.visual,"audio",f.audio);
