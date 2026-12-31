// Painter renderer: asset parts -> sorted 2D draw list (polygons/ellipses/lines).
// Used by viewer.html (canvas) and production/tools/qa.mjs (software raster + PNG).
import {CITY} from "./core.js";
export function hexRgb(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
export function shade(hex,f){const [r,g,b]=hexRgb(hex);const c=v=>Math.max(0,Math.min(255,Math.round(v*f)));
  return `rgb(${c(r)},${c(g)},${c(b)})`;}
export function drawList(asset,w=640,h=480,view={yaw:-0.42,pitch:0.32}){
  const city=CITY[asset.city]||CITY["Chung"]; const items=[];
  items.push({t:"bg",sky:city.sky,ground:city.ground});
  const parts=[...(asset.parts||[])].sort((a,b)=>(a.p[2]-b.p[2])||(a.p[1]-b.p[1]));
  // fit bounds
  let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
  const proj=(x,y,z)=>{const cy=Math.cos(view.yaw),sy=Math.sin(view.yaw);
    const rx=x*cy-z*sy, rz=x*sy+z*cy; return [rx, y - rz*view.pitch, rz];};
  for(const p of parts){const [x,y]=proj(p.p[0],p.p[1],p.p[2]);
    minX=Math.min(minX,x-p.s[0]/2);maxX=Math.max(maxX,x+p.s[0]/2);
    minY=Math.min(minY,y-p.s[1]/2);maxY=Math.max(maxY,y+p.s[1]/2);}
  if(!parts.length){minX=-1;maxX=1;minY=0;maxY=2;}
  const sc=Math.min(w*0.86/Math.max(.1,maxX-minX),h*0.82/Math.max(.1,maxY-minY));
  const ox=w/2-(minX+maxX)/2*sc, oy=h*0.92+minY*sc; // ground-ish baseline
  const P=(x,y,z)=>{const [rx,ry,rz]=proj(x,y,z);return [ox+rx*sc, oy-ry*sc, rz];};
  // contact shadow
  const [shx,shy]=P((minX+maxX)/2,0,0);
  items.push({t:"ellipse",x:shx,y:Math.min(h-14,shy+6),rx:(maxX-minX)*sc*0.42,ry:14,c:"rgba(20,16,30,0.28)"});
  for(const p of parts){
    const [cx,cy2]=P(p.p[0],p.p[1],p.p[2]); const sx=p.s[0]*sc, sy=p.s[1]*sc, sz=(p.s[2]||p.s[0])*sc;
    const c=p.mat?.c||"#cccccc", op=p.mat?.opacity??1, em=p.mat?.emissive||0;
    const rot=(p.r?.[2]||0);
    if(p.shape==="sphere"||p.shape==="capsule"||p.shape==="disc"){
      items.push({t:"ellipse",x:cx,y:cy2,rx:sx/2,ry:sy/2,c:shade(c,1+em*.4),op,rot,hi:true});
    }else if(p.shape==="cylinder"){
      items.push({t:"poly",pts:[[cx-sx/2,cy2-sy/2],[cx+sx/2,cy2-sy/2],[cx+sx/2,cy2+sy/2],[cx-sx/2,cy2+sy/2]],c:shade(c,.92),op,rot,cx,cy:cy2});
      items.push({t:"ellipse",x:cx,y:cy2-sy/2,rx:sx/2,ry:Math.max(2,sz*.16),c:shade(c,1.14),op});
    }else if(p.shape==="cone"||p.shape==="prism"){
      items.push({t:"poly",pts:[[cx,cy2-sy/2],[cx+sx/2,cy2+sy/2],[cx-sx/2,cy2+sy/2]],c:shade(c,1.02),op,rot,cx,cy:cy2});
      items.push({t:"poly",pts:[[cx,cy2-sy/2],[cx+sx/2,cy2+sy/2],[cx,cy2+sy/2]],c:shade(c,.78),op,rot,cx,cy:cy2});
    }else if(p.shape==="torus"||p.shape==="ring"){
      items.push({t:"ring",x:cx,y:cy2,rx:sx/2,ry:sy/2,lw:Math.max(3,sz*.34),c:shade(c,1.05),op,rot});
    }else if(p.shape==="plane"){
      const d=sz*.28; items.push({t:"poly",pts:[[cx-sx/2+d,cy2-sy/2],[cx+sx/2+d,cy2-sy/2],[cx+sx/2-d,cy2+sy/2],[cx-sx/2-d,cy2+sy/2]],c,op,rot,cx,cy:cy2});
    }else{ // box and others: front + top + side
      const d=Math.min(sz*.32,sx*.45), dy=d*.45;
      items.push({t:"poly",pts:[[cx+sx/2,cy2-sy/2],[cx+sx/2+d,cy2-sy/2-dy],[cx+sx/2+d,cy2+sy/2-dy],[cx+sx/2,cy2+sy/2]],c:shade(c,.72),op,rot,cx,cy:cy2});
      items.push({t:"poly",pts:[[cx-sx/2,cy2-sy/2],[cx-sx/2+d,cy2-sy/2-dy],[cx+sx/2+d,cy2-sy/2-dy],[cx+sx/2,cy2-sy/2]],c:shade(c,1.18),op,rot,cx,cy:cy2});
      items.push({t:"poly",pts:[[cx-sx/2,cy2-sy/2],[cx+sx/2,cy2-sy/2],[cx+sx/2,cy2+sy/2],[cx-sx/2,cy2+sy/2]],c:shade(c,.98+em*.3),op,rot,cx,cy:cy2});
    }
    if(p.label) items.push({t:"text",x:cx,y:cy2,text:p.label,c:p.labelColor||"#1c2430",size:Math.max(9,Math.min(22,sy*.34))});
  }
  return items;
}
export function paintCanvas(ctx,items,w,h){
  for(const it of items){
    ctx.save(); if(it.op!==undefined) ctx.globalAlpha=it.op;
    if(it.t==="bg"){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,it.sky[0]);g.addColorStop(.72,it.sky[1]);
      g.addColorStop(.721,it.ground);g.addColorStop(1,it.ground);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
    else if(it.t==="ellipse"){ctx.fillStyle=it.c;ctx.beginPath();ctx.ellipse(it.x,it.y,Math.max(1,it.rx),Math.max(1,it.ry),it.rot||0,0,7);ctx.fill();
      if(it.hi){ctx.fillStyle="rgba(255,255,255,.35)";ctx.beginPath();ctx.ellipse(it.x-it.rx*.35,it.y-it.ry*.4,Math.max(1,it.rx*.28),Math.max(1,it.ry*.22),-.5,0,7);ctx.fill();}}
    else if(it.t==="ring"){ctx.strokeStyle=it.c;ctx.lineWidth=it.lw;ctx.beginPath();ctx.ellipse(it.x,it.y,Math.max(1,it.rx),Math.max(1,it.ry),it.rot||0,0,7);ctx.stroke();}
    else if(it.t==="poly"){ctx.fillStyle=it.c;ctx.beginPath();
      it.pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();
      ctx.strokeStyle="rgba(20,16,30,.18)";ctx.lineWidth=1;ctx.stroke();}
    else if(it.t==="text"){ctx.fillStyle=it.c;ctx.font=`700 ${it.size}px system-ui,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(it.text,it.x,it.y);}
    ctx.restore();
  }
}
