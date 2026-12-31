// FX particle recipes + overlay (KD) drawing + audio synth recipes.
// Audio assets embed a real rendered WAV (base64) AND this recipe so they can be re-rendered.
export function fxParticles(recipe,t=0.5,count=null){
  const n=count||recipe.count||160, out=[]; let seed=recipe.seed||7;
  const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
  for(let i=0;i<n;i++){const a=rnd()*Math.PI*2, sp=(recipe.speed||1)*(0.3+rnd()*0.9);
    const life=(recipe.life||1.2)*(0.5+rnd()*0.8), age=((t+rnd()*life)%life)/life;
    let x=Math.cos(a)*sp*age*(recipe.spreadX||1), y=Math.sin(a)*sp*age*(recipe.spreadY||1)
      -(recipe.gravity||0)*age*age+(recipe.rise||0)*age;
    if(recipe.shape==="ring"){const r=age*(recipe.radius||1.6);x=Math.cos(a)*r;y=Math.sin(a)*r*0.42;}
    if(recipe.shape==="beam"){x=(rnd()-0.5)*(recipe.width||0.14);y=-age*(recipe.length||2.4);}
    if(recipe.shape==="rain"){x=(rnd()-0.5)*4;y=2.2-age*4.4;}
    if(recipe.shape==="spiral"){const r=0.15+age*(recipe.radius||1.4),th=a+age*(recipe.turns||4)*Math.PI;
      x=Math.cos(th)*r;y=Math.sin(th)*r*0.6+age*(recipe.rise||0.6);}
    if(recipe.shape==="grid"){const cols=recipe.cols||8;x=((i%cols)/(cols-1)-0.5)*3.2;
      y=(Math.floor(i/cols)/Math.ceil(n/cols)-0.5)*1.8+Math.sin(t*3+i)*0.03;}
    out.push({x,y,size:(recipe.size||0.05)*(1-age*0.6)*(0.6+rnd()*0.8),
      alpha:Math.max(0,(1-age))*(recipe.alpha||0.95),
      color:(recipe.colors||["#ffffff"])[i%(recipe.colors||["#ffffff"]).length]});}
  return out;
}
export function paintFX(ctx,recipe,w,h,t=0.5){
  ctx.save();ctx.globalCompositeOperation=recipe.blend||"lighter";
  for(const p of fxParticles(recipe,t)){ctx.globalAlpha=p.alpha;ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(w/2+p.x*h*0.28,h*0.58-p.y*h*0.28,Math.max(1,p.size*h),0,7);ctx.fill();}
  ctx.restore();
}
export function paintOverlay(ctx,asset,w,h,text="HAI THÀNH PHỐ AI"){
  const L=asset.layout; ctx.save();
  for(const e of L.elements){
    const x=e.x*w,y=e.y*h,ew=e.w*w,eh=e.h*h;
    if(e.type==="panel"){ctx.fillStyle=e.fill;ctx.strokeStyle=e.stroke||"transparent";ctx.lineWidth=e.lineWidth||2;
      ctx.beginPath();ctx.roundRect(x,y,ew,eh,e.radius||14);ctx.fill();if(e.stroke)ctx.stroke();}
    else if(e.type==="bar"){ctx.fillStyle=e.fill;ctx.fillRect(x,y,ew,eh);}
    else if(e.type==="text"){ctx.fillStyle=e.fill;ctx.font=`${e.weight||700} ${Math.round(e.size*h)}px system-ui,sans-serif`;
      ctx.textAlign=e.align||"center";ctx.textBaseline="middle";
      ctx.fillText(e.slot==="title"?text:(e.text||""),x+ew/2,y+eh/2);}
    else if(e.type==="badge"){ctx.fillStyle=e.fill;ctx.beginPath();ctx.arc(x+ew/2,y+eh/2,Math.min(ew,eh)/2,0,7);ctx.fill();
      ctx.fillStyle=e.textFill||"#fff";ctx.font=`800 ${Math.round(eh*0.42)}px system-ui`;ctx.textAlign="center";
      ctx.textBaseline="middle";ctx.fillText(e.text||"AI",x+ew/2,y+eh/2);}
  }
  ctx.restore();
}
// --- audio recipe rendering (Node + browser): layers of tone/noise/formant/burst ---
export function renderRecipe(recipe,sampleRate=22050){
  const dur=recipe.duration||1.2, N=Math.floor(dur*sampleRate), out=new Float32Array(N);
  let seed=recipe.seed||11; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff*2-1;};
  for(const layer of recipe.layers||[]){
    const t0=layer.at||0, ld=layer.dur||dur, n0=Math.floor(t0*sampleRate), n1=Math.min(N,Math.floor((t0+ld)*sampleRate));
    let lp=0, phase=0;
    for(let i=n0;i<n1;i++){const t=(i-n0)/sampleRate, u=t/ld;
      const env=Math.pow(Math.sin(Math.PI*Math.min(1,u)),layer.envPow||1)*(layer.decay?Math.exp(-u*layer.decay):1);
      let v=0; const f=(layer.f0||440)*Math.pow((layer.f1||layer.f0||440)/(layer.f0||440),u);
      phase+=2*Math.PI*f/sampleRate;
      if(layer.type==="tone") v=Math.sin(phase)+(layer.harmonic||0)*Math.sin(2*phase)+(layer.harmonic3||0)*Math.sin(3*phase);
      else if(layer.type==="square") v=Math.sign(Math.sin(phase))*0.6;
      else if(layer.type==="saw") v=((phase/(2*Math.PI))%1)*2-1;
      else if(layer.type==="noise"){const wht=rnd();lp+= (layer.lp||0.25)*(wht-lp);v=layer.hp?wht-lp:lp*2.2;}
      else if(layer.type==="burst"){const wht=rnd();lp+=(layer.lp||0.4)*(wht-lp);
        v=(lp*2+Math.sin(phase)*0.5)*Math.exp(-u*(layer.burstDecay||9));}
      else if(layer.type==="formant"){v=Math.sin(phase)+0.6*Math.sin(phase*(layer.f2ratio||2.7))
        +0.35*Math.sin(phase*(layer.f3ratio||4.1));v*=0.55+0.45*Math.sin(2*Math.PI*(layer.amHz||5)*t);}
      if(layer.amHz&&layer.type!=="formant") v*=0.6+0.4*Math.sin(2*Math.PI*layer.amHz*t);
      if(layer.pulseHz) v*=((t*layer.pulseHz)%1< (layer.duty||0.5))?1:0.08;
      out[i]+=v*env*(layer.gain||0.5);
    }
  }
  // normalize to -3 dBFS, soft clip
  let peak=0; for(const v of out) peak=Math.max(peak,Math.abs(v));
  const g=peak>0?0.7/peak:1; for(let i=0;i<N;i++) out[i]=Math.tanh(out[i]*g*1.15)*0.82;
  return out;
}
export function wavBase64(samples,sampleRate=22050){
  const N=samples.length, buf=new Uint8Array(44+N*2), dv=new DataView(buf.buffer);
  const wstr=(o,s)=>{for(let i=0;i<s.length;i++)buf[o+i]=s.charCodeAt(i);};
  wstr(0,"RIFF");dv.setUint32(4,36+N*2,true);wstr(8,"WAVEfmt ");dv.setUint32(16,16,true);
  dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,sampleRate,true);
  dv.setUint32(28,sampleRate*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);
  wstr(36,"data");dv.setUint32(40,N*2,true);
  for(let i=0;i<N;i++) dv.setInt16(44+i*2,Math.max(-32768,Math.min(32767,Math.round(samples[i]*32767))),true);
  let bin=""; for(let i=0;i<buf.length;i+=8192) bin+=String.fromCharCode(...buf.subarray(i,i+8192));
  return typeof btoa!=="undefined"?btoa(bin):Buffer.from(buf).toString("base64");
}
