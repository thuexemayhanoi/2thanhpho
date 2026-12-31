// Motion / expression / FX / overlay / audio / voice builders.
import {seeded} from "./builders-prop.mjs";
// pose: joint -> [rx,ry,rz] radians (rx forward swing, rz side raise)
const POSE={
 neutral:{"shoulder.L":[0,0,0.12],"shoulder.R":[0,0,-0.12],"elbow.L":[-0.25,0,0],"elbow.R":[-0.25,0,0],
   "head":[0,0,0],"spine":[0,0,0],"hip.L":[0,0,0.04],"hip.R":[0,0,-0.04],"knee.L":[0.05,0,0],"knee.R":[0.05,0,0],"jaw":[0,0,0]},
 breathe:{"shoulder.L":[0.06,0,0.16],"shoulder.R":[0.06,0,-0.16],"elbow.L":[-0.32,0,0],"elbow.R":[-0.32,0,0],"spine":[-0.03,0,0],"head":[-0.03,0,0.02]},
 reachR:{"shoulder.R":[-1.35,0,-0.15],"elbow.R":[-0.15,0,0],"wrist.R":[-0.2,0,0],"spine":[0.12,-0.18,0],"head":[0,-0.15,0]},
 reachL:{"shoulder.L":[-1.35,0,0.15],"elbow.L":[-0.15,0,0],"wrist.L":[-0.2,0,0],"spine":[0.12,0.18,0],"head":[0,0.15,0]},
 holdBoth:{"shoulder.L":[-0.85,0,0.35],"shoulder.R":[-0.85,0,-0.35],"elbow.L":[-0.7,0,0],"elbow.R":[-0.7,0,0],"spine":[0.1,0,0]},
 hugChest:{"shoulder.L":[-0.55,0,0.55],"shoulder.R":[-0.55,0,-0.55],"elbow.L":[-1.7,0,0],"elbow.R":[-1.7,0,0],"head":[0.14,0,0.06]},
 pointR:{"shoulder.R":[-1.5,0,-0.05],"elbow.R":[-0.05,0,0],"wrist.R":[0,0,0],"head":[0,-0.2,0],"spine":[0,-0.22,0]},
 armsUp:{"shoulder.L":[-2.7,0,0.5],"shoulder.R":[-2.7,0,-0.5],"elbow.L":[-0.25,0,0],"elbow.R":[-0.25,0,0],"head":[-0.28,0,0],"spine":[-0.12,0,0]},
 clapIn:{"shoulder.L":[-0.95,0,0.22],"shoulder.R":[-0.95,0,-0.22],"elbow.L":[-0.45,0,0],"elbow.R":[-0.45,0,0]},
 clapOut:{"shoulder.L":[-0.85,0,0.62],"shoulder.R":[-0.85,0,-0.62],"elbow.L":[-0.6,0,0],"elbow.R":[-0.6,0,0]},
 bow:{"spine":[0.72,0,0],"head":[0.35,0,0],"shoulder.L":[0.25,0,0.18],"shoulder.R":[0.25,0,-0.18]},
 crouch:{"hip.L":[-1.5,0,0.1],"hip.R":[-1.5,0,-0.1],"knee.L":[2.1,0,0],"knee.R":[2.1,0,0],"spine":[0.42,0,0],"root":[0,-0.52,0]},
 sit:{"hip.L":[-1.45,0,0.08],"hip.R":[-1.45,0,-0.08],"knee.L":[1.45,0,0],"knee.R":[1.45,0,0],"root":[0,-0.46,-0.08],"spine":[0.06,0,0]},
 stepL:{"hip.L":[-0.62,0,0.03],"knee.L":[0.5,0,0],"hip.R":[0.42,0,-0.03],"knee.R":[0.12,0,0],
   "shoulder.L":[0.5,0,0.14],"shoulder.R":[-0.5,0,-0.14],"root":[0,0.03,0.22]},
 stepR:{"hip.R":[-0.62,0,-0.03],"knee.R":[0.5,0,0],"hip.L":[0.42,0,0.03],"knee.L":[0.12,0,0],
   "shoulder.R":[0.5,0,-0.14],"shoulder.L":[-0.5,0,0.14],"root":[0,0.03,0.22]},
 runL:{"hip.L":[-1.05,0,0.03],"knee.L":[1.25,0,0],"hip.R":[0.75,0,-0.03],"knee.R":[0.35,0,0],
   "shoulder.L":[0.95,0,0.2],"shoulder.R":[-0.95,0,-0.2],"elbow.L":[-1.25,0,0],"elbow.R":[-1.25,0,0],"spine":[0.24,0,0],"root":[0,0.07,0.5]},
 runR:{"hip.R":[-1.05,0,-0.03],"knee.R":[1.25,0,0],"hip.L":[0.75,0,0.03],"knee.L":[0.35,0,0],
   "shoulder.R":[0.95,0,-0.2],"shoulder.L":[-0.95,0,0.2],"elbow.L":[-1.25,0,0],"elbow.R":[-1.25,0,0],"spine":[0.24,0,0],"root":[0,0.07,0.5]},
 jump:{"hip.L":[-0.35,0,0.12],"hip.R":[-0.35,0,-0.12],"knee.L":[0.45,0,0],"knee.R":[0.45,0,0],"root":[0,0.42,0.12]},
 land:{"hip.L":[-0.85,0,0.14],"hip.R":[-0.85,0,-0.14],"knee.L":[1.25,0,0],"knee.R":[1.25,0,0],"spine":[0.3,0,0],"root":[0,-0.28,0.05]},
 startle:{"shoulder.L":[-1.9,0,0.85],"shoulder.R":[-1.9,0,-0.85],"elbow.L":[-0.5,0,0],"elbow.R":[-0.5,0,0],
   "head":[-0.32,0,0],"spine":[-0.2,0,0],"root":[0,0.16,-0.14],"jaw":[0.55,0,0]},
 laugh:{"spine":[-0.16,0,0],"head":[-0.38,0,0.08],"jaw":[0.6,0,0],"shoulder.L":[-0.5,0,0.7],"shoulder.R":[-0.5,0,-0.7],"elbow.L":[-1.1,0,0],"elbow.R":[-1.1,0,0]},
 shakeL:{"head":[0,0.55,0.06]},"shakeR":{"head":[0,-0.55,-0.06]},
 lookDown:{"head":[0.52,0,0],"spine":[0.18,0,0]},
 write:{"shoulder.R":[-0.72,0,-0.22],"elbow.R":[-0.95,0,0],"wrist.R":[-0.3,0,0.25],"head":[0.34,-0.12,0],"spine":[0.16,0,0]},
 write2:{"shoulder.R":[-0.78,0,-0.3],"elbow.R":[-0.85,0,0],"wrist.R":[-0.15,0,-0.3],"head":[0.36,-0.1,0],"spine":[0.18,0,0]},
 hideBack:{"shoulder.R":[0.72,0,-0.3],"elbow.R":[-0.5,0,0],"spine":[0,-0.28,0],"head":[0,0.3,0.08]},
 pull:{"shoulder.L":[-1.15,0,0.2],"shoulder.R":[-1.15,0,-0.2],"elbow.L":[-0.3,0,0],"elbow.R":[-0.3,0,0],"spine":[-0.22,0,0],"hip.L":[-0.3,0,0.06],"hip.R":[0.35,0,-0.06],"root":[0,0,-0.18]},
 blockLeg:{"hip.R":[-0.95,0,-0.18],"knee.R":[0.18,0,0],"shoulder.L":[-0.7,0,0.65],"shoulder.R":[-0.7,0,-0.65],"spine":[0.1,0.2,0]},
 stampDown:{"shoulder.R":[-1.65,0,-0.1],"elbow.R":[-0.1,0,0],"spine":[0.28,0,0],"head":[0.22,0,0]},
 stampUp:{"shoulder.R":[-2.25,0,-0.25],"elbow.R":[-0.55,0,0],"spine":[-0.1,0,0],"head":[-0.18,0,0]},
 punch:{"shoulder.R":[-1.5,0,-0.02],"elbow.R":[-0.04,0,0],"spine":[0.14,-0.42,0],"hip.L":[-0.4,0,0.05],"hip.R":[0.3,0,-0.05],"root":[0,0,0.16]},
 guard:{"shoulder.L":[-1.05,0,0.42],"shoulder.R":[-0.85,0,-0.5],"elbow.L":[-1.45,0,0],"elbow.R":[-1.6,0,0],"spine":[0.12,0.3,0],"hip.L":[-0.35,0,0.1],"hip.R":[0.3,0,-0.1],"knee.L":[0.5,0,0],"knee.R":[0.4,0,0]},
 float:{"shoulder.L":[-0.5,0,0.95],"shoulder.R":[-0.5,0,-0.95],"elbow.L":[-0.35,0,0],"elbow.R":[-0.35,0,0],
   "hip.L":[-0.25,0,0.14],"hip.R":[0.18,0,-0.14],"knee.L":[0.55,0,0],"knee.R":[0.3,0,0],"root":[0,0.55,0],"head":[-0.12,0,0]},
 sneak:{"spine":[0.48,0,0],"head":[-0.2,0.3,0],"hip.L":[-0.75,0,0.05],"knee.L":[0.95,0,0],"hip.R":[0.3,0,-0.05],
   "shoulder.L":[-0.4,0,0.5],"shoulder.R":[-0.4,0,-0.5],"root":[0,-0.22,0.12]},
 fall:{"spine":[-0.55,0,0.3],"shoulder.L":[-2.4,0,1.0],"shoulder.R":[-1.4,0,-1.1],"hip.L":[-0.7,0,0.25],"hip.R":[0.4,0,-0.2],"root":[0,-0.35,-0.25],"head":[-0.4,0,0.2]},
 sleep:{"head":[0.62,0,0.34],"spine":[0.42,0,0.1],"shoulder.L":[0.15,0,0.2],"shoulder.R":[0.15,0,-0.2],"jaw":[0.22,0,0]},
 phone:{"shoulder.R":[-0.75,0,-0.85],"elbow.R":[-2.25,0,0],"head":[0.08,-0.28,0.18]},
 eat:{"shoulder.R":[-0.65,0,-0.3],"elbow.R":[-2.0,0,0],"jaw":[0.4,0,0],"head":[0.18,0,0]},
 stir:{"shoulder.R":[-0.95,0,-0.35],"elbow.R":[-0.75,0,0],"wrist.R":[0,0,0.6],"spine":[0.14,0,0]},
 stir2:{"shoulder.R":[-0.85,0,-0.55],"elbow.R":[-0.95,0,0],"wrist.R":[0,0,-0.6],"spine":[0.16,0.08,0]},
 kick:{"hip.R":[-1.35,0,-0.08],"knee.R":[0.12,0,0],"shoulder.L":[-0.6,0,0.8],"shoulder.R":[0.5,0,-0.8],"spine":[-0.14,0.25,0],"root":[0,0.1,0.1]},
 pedalL:{"hip.L":[-1.15,0,0.08],"knee.L":[1.5,0,0],"hip.R":[-0.35,0,-0.08],"knee.R":[0.45,0,0],"shoulder.L":[-0.95,0,0.3],"shoulder.R":[-0.95,0,-0.3],"spine":[0.3,0,0]},
 pedalR:{"hip.R":[-1.15,0,-0.08],"knee.R":[1.5,0,0],"hip.L":[-0.35,0,0.08],"knee.L":[0.45,0,0],"shoulder.L":[-0.95,0,0.3],"shoulder.R":[-0.95,0,-0.3],"spine":[0.3,0,0]},
 drive:{"shoulder.L":[-1.05,0,0.42],"shoulder.R":[-1.05,0,-0.42],"elbow.L":[-0.55,0,0],"elbow.R":[-0.55,0,0],"sit":1},
 toss:{"shoulder.R":[-2.5,0,-0.3],"elbow.R":[-0.35,0,0],"head":[-0.35,0,0],"spine":[-0.15,0,0]},
 catch:{"shoulder.L":[-1.45,0,0.3],"shoulder.R":[-1.45,0,-0.3],"elbow.L":[-0.4,0,0],"elbow.R":[-0.4,0,0],"head":[-0.3,0,0]},
 mirror:{"shoulder.L":[-0.55,0,0.75],"elbow.L":[-1.15,0,0],"head":[0,0.22,0.14],"spine":[0,-0.18,0.05]},
 bridgeTilt:{"bridge.deck":[0,0,0.14],"bridge.eye.L":[0,0.4,0],"bridge.eye.R":[0,-0.4,0]},
 bridgeTilt2:{"bridge.deck":[0,0,-0.11],"bridge.eye.L":[0,-0.35,0],"bridge.eye.R":[0,0.35,0]},
};
const SEQ=[
 [/đứng chờ/,["neutral","breathe","neutral","breathe"],3.2,true],
 [/nghiêng đầu hỏi/,["neutral","mirror","neutral"],1.8,false],
 [/trao đồ/,["holdBoth","reachR","holdBoth","neutral"],2.2,false],
 [/cầm vật lên xem/,["reachR","holdBoth","mirror","holdBoth"],2.4,false],
 [/giật mình/,["neutral","startle","guard","neutral"],1.4,false],
 [/viết|ký/,["write","write2","write","write2","neutral"],2.6,true],
 [/giấu vật/,["holdBoth","hideBack","mirror","hideBack"],2.0,false],
 [/giật lấy/,["neutral","reachR","pull","hugChest"],1.5,false],
 [/kéo giữ/,["reachR","pull","reachR","pull","neutral"],2.2,true],
 [/chặn vật bằng chân/,["neutral","blockLeg","guard","neutral"],1.8,false],
 [/ôm đồ chạy/,["hugChest","runL","runR","runL","runR"],2.4,true],
 [/đóng dấu/,["stampUp","stampDown","stampUp","stampDown","neutral"],1.8,true],
 [/ghép hai mảnh/,["reachL","holdBoth","reachR","holdBoth","armsUp"],2.6,false],
 [/cầu nghiêng/,["bridgeTilt","bridgeTilt2","bridgeTilt","neutral"],3.0,true],
 [/soi kính/,["mirror","pointR","mirror","laugh"],2.4,false],
 [/ngồi xuống/,["neutral","crouch","sit","breathe"],2.2,false],
 [/dắt xe/,["reachR","stepL","stepR","stepL","stepR"],2.8,true],
 [/mở cửa kéo/,["reachR","pull","stepL","neutral"],2.2,false],
 [/lau đồ/,["reachR","stir","stir2","stir","neutral"],2.4,true],
 [/vặn núm/,["reachR","stir","stir2","neutral"],1.8,false],
 [/tháo bảng/,["reachL","reachR","holdBoth","neutral"],2.2,false],
 [/xếp hàng/,["neutral","stepL","neutral","stepR","neutral"],3.0,true],
 [/gọi khách/,["armsUp","pointR","armsUp","neutral"],2.2,true],
 [/ngẩng đầu khỏi cổng/,["crouch","neutral","startle","neutral"],1.8,false],
 [/nhảy né/,["neutral","crouch","jump","land","guard"],1.6,false],
 [/cầu chớp mắt/,["neutral","breathe","neutral"],1.6,true],
 [/chân cầu nâng/,["bridgeTilt","bridgeTilt2","neutral"],2.6,false],
 [/cầu chạy đổi đầu/,["runL","runR","runL","runR","armsUp"],2.8,true],
 [/cầu thay mũ/,["reachL","armsUp","mirror","armsUp"],2.4,false],
 [/cầu ngậm dây/,["reachR","pull","pull","neutral"],2.2,false],
 [/vẽ giữa không trung/,["reachR","pointR","stir","pointR","armsUp"],2.8,false],
 [/mở hai khung/,["holdBoth","armsUp","pointR","armsUp"],2.4,false],
 [/trải chiếu/,["crouch","reachL","reachR","crouch","neutral"],2.6,false],
 [/cầm kéo cắt/,["reachR","stir","stir2","neutral"],2.0,true],
 [/quét lá/,["reachR","stir","stir2","stir","neutral"],2.8,true],
 [/bước đi/,["stepL","stepR","stepL","stepR"],2.4,true],
 [/chạy vào khung/,["runL","runR","runL","runR","startle"],2.2,false],
 [/chỉ tay/,["neutral","pointR","pointR","neutral"],1.8,false],
 [/cười lớn/,["neutral","laugh","laugh","neutral"],2.0,true],
 [/lắc đầu/,["neutral","shakeL","shakeR","shakeL","neutral"],1.8,false],
 [/cúi nhìn/,["neutral","lookDown","lookDown","neutral"],2.0,false],
 [/vỗ tay/,["clapOut","clapIn","clapOut","clapIn","clapOut","clapIn"],2.0,true],
 [/cúi chào/,["neutral","bow","bow","neutral"],2.2,false],
 [/lén đi/,["sneak","stepL","sneak","stepR","sneak"],2.8,true],
 [/đuổi bắt/,["runL","runR","reachR","runL","runR"],2.6,true],
 [/trượt ngã/,["stepL","fall","land","sit"],2.0,false],
 [/nhảy mừng/,["crouch","jump","armsUp","land","armsUp"],1.9,true],
 [/vung bút/,["guard","pointR","stir","armsUp"],2.0,false],
 [/vung khiên/,["guard","reachL","guard","pointR"],2.0,false],
 [/đấm/,["guard","punch","guard","punch","guard"],1.8,true],
 [/bay lơ lửng/,["float","float","armsUp","float"],3.2,true],
 [/quay vô lăng/,["drive","stir","drive","stir2","drive"],2.6,true],
 [/đạp xe/,["pedalL","pedalR","pedalL","pedalR"],2.2,true],
 [/đá bóng/,["stepL","kick","land","armsUp"],1.8,false],
 [/tung đồng xu/,["holdBoth","toss","catch","holdBoth"],2.0,false],
 [/dùng đũa/,["eat","reachR","eat","neutral"],2.4,true],
 [/đảo chảo/,["stir","stir2","stir","stir2"],2.2,true],
 [/ăn thử/,["reachR","eat","laugh","neutral"],2.2,false],
 [/giơ tay phát biểu/,["neutral","armsUp","pointR","neutral"],2.0,false],
 [/lật trang/,["holdBoth","reachR","holdBoth","reachR"],2.4,true],
 [/cắm cúi ngủ/,["sit","sleep","sleep","startle"],3.0,false],
 [/kéo cần gạt/,["reachR","pull","neutral","pull"],2.0,false],
 [/ôm đầu/,["startle","hugChest","shakeL","hugChest"],2.2,false],
 [/bật khỏi ghế/,["sit","startle","jump","land"],1.7,false],
 [/nghe điện thoại/,["reachR","phone","phone","neutral"],2.6,false],
 [/đánh cờ/,["sit","reachR","holdBoth","reachR","laugh"],3.0,true],
 [/hô khẩu hiệu/,["armsUp","pointR","armsUp","pointR"],2.4,true],
 [/trao cúp/,["holdBoth","reachR","armsUp","clapIn"],2.6,false],
 [/phóng to bản đồ/,["holdBoth","armsUp","pointR","armsUp"],2.4,false],
 [/chụp ảnh/,["holdBoth","mirror","holdBoth","neutral"],2.0,false],
 [/đội mũ/,["holdBoth","armsUp","mirror","neutral"],2.0,false],
 [/kéo vali/,["reachR","stepL","stepR","stepL","stepR"],2.8,true],
];
export function buildMotion(asset){
  const name=asset.ten.toLowerCase();
  let found=SEQ.find(([re])=>re.test(name));
  if(!found){const h=asset.id.split("").reduce((a,c)=>a+c.charCodeAt(0),0);
    const pools=[["crouch","jump","land","armsUp"],["guard","punch","guard","kick"],
      ["sneak","stepL","sneak","stepR"],["holdBoth","toss","catch","laugh"],
      ["reachL","pull","reachR","pull"],["clapOut","clapIn","armsUp","clapIn"],
      ["float","armsUp","float","mirror"],["bow","pointR","bow","neutral"]];
    found=[/x/,pools[h%pools.length],2.0+(h%5)*0.25,h%2===0];}
  const [,seq,duration,loop]=found;
  const tracks={};
  seq.forEach((poseName,i)=>{
    const t=+(duration*i/(seq.length-1)).toFixed(3), pose=POSE[poseName]||POSE.neutral;
    for(const [joint,v] of Object.entries(pose)){
      if(!Array.isArray(v))continue;
      (tracks[joint] ||= []).push([t,v]);}
    // blink + breath overlay on every key
    (tracks["eyelid.L"] ||= []).push([t,[i%2?0.12:0.02,0,0]]);
    (tracks["eyelid.R"] ||= []).push([t,[i%2?0.12:0.02,0,0]]);
    (tracks["chest"] ||= []).push([t,[Math.sin(i*1.7)*0.025,0,0]]);
  });
  // fill missing joints with neutral so clip retargets cleanly
  for(const j of ["root","spine","neck","head","jaw","shoulder.L","shoulder.R","elbow.L","elbow.R",
    "wrist.L","wrist.R","hip.L","hip.R","knee.L","knee.R","ankle.L","ankle.R","brow.L","brow.R"])
    if(!tracks[j]) tracks[j]=[[0,[0,0,0]],[duration/2,[0.03,0,0.02]],[duration,[0,0,0]]];
  for(const j of Object.keys(tracks)){tracks[j].sort((a,b)=>a[0]-b[0]);
    if(tracks[j].length===1)tracks[j].push([duration,tracks[j][0][1]]);
    while(tracks[j].length<3){const ks=tracks[j];let bi=0,bg=0;
      for(let i=0;i<ks.length-1;i++){const g=ks[i+1][0]-ks[i][0];if(g>bg){bg=g;bi=i;}}
      const [t0,v0]=ks[bi],[t1,v1]=ks[bi+1];
      ks.splice(bi+1,0,[(t0+t1)/2,v0.map((v,k)=>+(v+(v1[k]-v)/2).toFixed(3))]);}}
  const bridge=/cầu/.test(name);
  return {duration,loop,tracks,rig:bridge?"bridge":"humanoid",
    contactPoints:bridge?["deck","eye.L","eye.R"]:["foot.L","foot.R","hand.R"],
    easing:"easeInOut with anticipation/overshoot keys",fps:24};
}
const EXPR={
 "Bình thản":{browUp:.08,eyelid:.18,mouthSmile:.18,cheek:.1},
 "Ngạc nhiên":{browUp:1,eyeWide:1,mouthOpen:.75,headTilt:.18},
 "Nhíu mày":{browDown:.85,eyelid:.35,mouthFrown:.4,noseWrinkle:.3},
 "Cười mỉm":{mouthSmile:.55,cheek:.5,eyelid:.22,browUp:.15},
 "Mếu máo":{browUp:.7,browDown:.35,mouthFrown:.9,cheek:.3,headTilt:.12},
 "Cười nham hiểm":{mouthSmile:.8,browDown:.55,eyelid:.45,cheek:.55,headTilt:.2},
 "Cau có":{browDown:1,eyelid:.3,mouthFrown:.75,noseWrinkle:.65},
 "Ngượng ngùng":{browUp:.45,mouthSmile:.5,cheek:.85,eyelid:.4,headTilt:.28},
 "Nghi ngờ":{browDown:.6,eyelid:.55,mouthFrown:.35,headTilt:.32},
 "Mệt mỏi":{eyelid:.85,browUp:.25,mouthOpen:.3,headTilt:.2},
 "Sợ hãi":{browUp:1,eyeWide:1,mouthOpen:.9,browDown:.4,headTilt:-.15},
 "Nháy mắt":{eyelid:.95,mouthSmile:.65,cheek:.6,browUp:.2},
 "Tự đắc":{browUp:.35,eyelid:.4,mouthSmile:.85,cheek:.5,headTilt:-.12},
 "Thở phào":{eyelid:.7,mouthOpen:.45,mouthSmile:.4,browUp:.2},
 "Mơ màng":{eyelid:.55,mouthSmile:.45,browUp:.3,headTilt:.3,cheek:.35},
 "Nín cười":{mouthSmile:.9,cheek:1,eyelid:.6,browUp:.4,noseWrinkle:.3}};
export function buildExpression(asset){
  let target=EXPR[asset.ten];
  if(!target){const n=asset.ten.toLowerCase();target={};
    if(/cười|vui|trái tim|long lanh/.test(n)){target.mouthSmile=.9;target.cheek=.85;}
    if(/ngượng|đỏ/.test(n)){target.cheek=1;target.browUp=.5;target.headTilt=.25;}
    if(/sợ|tái|hóa đơn|giá/.test(n)){target.eyeWide=.9;target.browUp=.85;target.mouthOpen=.6;}
    if(/nghi|một lông mày|tính toán|đảo/.test(n)){target.browDown=.7;target.eyelid=.5;target.headTilt=.35;}
    if(/nghiến|nhịn/.test(n)){target.browDown=.8;target.mouthFrown=.55;target.cheek=.7;target.noseWrinkle=.5;}
    if(/ngáp|mệt|đơ/.test(n)){target.eyelid=.85;target.mouthOpen=.55;target.headTilt=.2;}
    if(/chữ o|ngạc|miệng chữ a/.test(n)){target.eyeWide=1;target.mouthOpen=.9;target.browUp=1;}
    if(/đồng xu|tham/.test(n)){target.mouthSmile=.75;target.eyelid=.45;target.browDown=.4;}
    if(!Object.keys(target).length)target={mouthSmile:.55,browUp:.35,cheek:.4};}
  const morphs={browUp:0,browDown:0,eyelid:.12,eyeWide:0,mouthSmile:0,mouthOpen:0,
    mouthFrown:0,cheek:0,noseWrinkle:0,headTilt:0,...target};
  const timeline={};
  for(const [m,v] of Object.entries(morphs))
    timeline[m]=[[0,0],[0.35,v*1.12],[0.6,v],[1.25,v],[1.6,0]]; // anticipation overshoot, hold, release
  timeline.eyelid=[[0,.12],[0.5,morphs.eyelid],[0.78,1],[0.92,morphs.eyelid],[1.6,.12]]; // blink inside hold
  return {duration:1.6,loop:false,morphs,timeline,
    comedyNote:"overshoot 112% at 0.35s, blink at 0.78s, readable at thumbnail size"};
}
const FXRULES=[
 [/tia cắt|tia điện/,{shape:"beam",colors:["#bff3ff","#37c8b4","#ffffff"],count:220,speed:1.6,length:3.2,width:.12,life:.7}],
 [/khiên/,{shape:"ring",colors:["#37c8b4","#bff3ff","#ffffff"],count:240,radius:1.7,life:1.4,alpha:.8}],
 [/từ trường|hố đen|xoáy|trọng lực/,{shape:"spiral",colors:["#ffb15e","#ff7a5c","#8a7bff"],count:320,radius:1.8,turns:3.5,life:1.8}],
 [/cổng|hình chiếu|hai khung|ghép ảnh|nét vẽ|ảnh tranh|kính phản chiếu/,{shape:"grid",colors:["#57e6c9","#bff3ff","#ffffff"],count:260,cols:14,life:2.0,alpha:.75}],
 [/lửa|hơi nóng/,{shape:"spiral",colors:["#ff5a1e","#ffb15e","#fff3b0"],count:300,radius:.85,turns:2,rise:1.7,life:1.1}],
 [/mưa tiền|pháo giấy|lá rơi|mưa rào/,{shape:"rain",colors:["#ffd23e","#ff8fab","#37c8b4","#ffffff"],count:340,life:2.2}],
 [/bong bóng|gợn nước|nước bắn/,{shape:"ring",colors:["#bfe8ff","#57e6c9","#ffffff"],count:220,radius:1.9,life:1.6,alpha:.7}],
 [/khói|bụi|bão mây/,{shape:"spiral",colors:["#cfd6dd","#9aa7b4","#ffffff"],count:280,radius:1.5,turns:1.4,rise:.8,life:2.0,alpha:.55}],
 [/đóng băng/,{shape:"grid",colors:["#bfe8ff","#ffffff","#57c8e6"],count:300,cols:12,life:2.4,alpha:.85}],
 [/tàng hình|bóng ma|bóng tách/,{shape:"spiral",colors:["#c9b8ff","#ffffff","#57e6c9"],count:200,radius:1.1,turns:1.2,rise:.5,life:2.0,alpha:.5}],
 [/sao băng|ánh nắng|vệt|tốc độ|đèn cầu/,{shape:"beam",colors:["#fff3b0","#ffb15e","#ffffff"],count:260,length:3.6,width:.3,life:.9}],
 [/chữ|đổi chữ|mực/,{shape:"grid",colors:["#2a2430","#ff5fa2","#ffd23e"],count:240,cols:10,life:1.8,blend:"source-over"}],
 [/nhân bản|tự ráp|tách nửa|thu nhỏ|phóng to|lão hóa|tua nhanh|lịch|máy bay giấy|màn hình|hạ bằng luồng/,{shape:"ring",colors:["#8a7bff","#57e6c9","#ffb15e"],count:300,radius:1.6,life:1.5}],
];
export function buildFX(asset){
  const name=asset.ten.toLowerCase(), rnd=seeded(asset.id);
  const rule=FXRULES.find(([re])=>re.test(name))?.[1]||{shape:"spiral",colors:["#ffb15e","#37c8b4","#ffffff"],count:240,radius:1.4,turns:2,life:1.5};
  return {recipe:{emitter:{type:rule.shape,position:[0,0,0],rate:rule.count},...rule,seed:Math.floor(rnd()*1e6)+7,gravity:rule.shape==="rain"?0.4:0.12,
      spreadX:1,spreadY:1,size:0.045,blend:rule.blend||"lighter"},
    params:{color:{type:"color",default:rule.colors[0]},duration:{type:"seconds",min:.3,max:4,default:rule.life},
      intensity:{type:"number",min:0,max:2,default:1},text:{type:"string",default:"AI",note:"Vietnamese text slot, safe-area centered"}},
    safeArea:{x:.12,y:.12,w:.76,h:.76},combatNote:"layered core+ring+sparks, readable silhouette, no full-screen white-out"};
}
export function buildOverlay(asset){
  const name=asset.ten.toLowerCase();
  const dark=/nửa đêm|hợp đồng/.test(name);
  const panel=dark?"rgba(36,20,56,0.92)":"rgba(255,248,230,0.94)";
  const ink=dark?"#ffe9b0":"#22304a", accent=dark?"#9b5cff":"#17b6a4";
  const els=[{type:"panel",x:.06,y:.06,w:.88,h:.88,fill:panel,stroke:accent,lineWidth:4,radius:28}];
  if(/tiêu đề mở tập/.test(name)){
    els.push({type:"bar",x:.06,y:.06,w:.88,h:.09,fill:"#ffb15e"});
    els.push({type:"badge",x:.09,y:.2,w:.13,h:.2,fill:"#17b6a4",text:"AI"});
    els.push({type:"text",x:.14,y:.3,w:.72,h:.2,fill:ink,size:.085,slot:"title",weight:900});
    els.push({type:"text",x:.14,y:.56,w:.72,h:.1,fill:accent,size:.04,text:"Bình Minh  ⚔  Nửa Đêm",weight:700});
    els.push({type:"bar",x:.3,y:.74,w:.4,h:.025,fill:"#ffb15e"});}
  else if(/chuyển sang nửa đêm/.test(name)){
    els.length=0;els.push({type:"panel",x:0,y:0,w:1,h:1,fill:"rgba(27,16,53,0.96)",radius:0});
    els.push({type:"text",x:.1,y:.36,w:.8,h:.18,fill:"#ffe9b0",size:.075,text:"Bên kia biên giới…",weight:900});
    els.push({type:"text",x:.1,y:.58,w:.8,h:.1,fill:"#c9b8ff",size:.038,text:"tháp tím · kim loại tối · ánh lửa",weight:600});
    els.push({type:"badge",x:.44,y:.72,w:.12,h:.16,fill:"#9b5cff",text:"NĐ"});}
  else if(/phụ đề/.test(name)){
    els.length=0;els.push({type:"panel",x:.08,y:.78,w:.84,h:.16,fill:"rgba(10,8,20,0.78)",radius:16});
    els.push({type:"text",x:.1,y:.8,w:.8,h:.12,fill:"#ffffff",size:.045,slot:"title",weight:700});}
  else if(/thẻ hết tập/.test(name)){
    els.push({type:"text",x:.1,y:.24,w:.8,h:.16,fill:ink,size:.08,text:"HẾT TẬP",weight:900});
    els.push({type:"text",x:.1,y:.46,w:.8,h:.12,fill:accent,size:.045,slot:"title",weight:700});
    els.push({type:"badge",x:.42,y:.64,w:.16,h:.2,fill:"#ffb15e",text:"▶"});}
  else if(/thẻ tên/.test(name)){
    els.length=0;els.push({type:"panel",x:.05,y:.72,w:.52,h:.2,fill:panel,stroke:accent,lineWidth:3,radius:18});
    els.push({type:"badge",x:.07,y:.75,w:.1,h:.14,fill:accent,text:"★"});
    els.push({type:"text",x:.18,y:.74,w:.36,h:.1,fill:ink,size:.05,slot:"title",weight:900,align:"left"});
    els.push({type:"text",x:.18,y:.85,w:.36,h:.06,fill:accent,size:.032,text:"Bình Minh",weight:600,align:"left"});}
  else if(/tin nhắn/.test(name)){
    els.push({type:"panel",x:.12,y:.16,w:.62,h:.2,fill:"#ffffff",stroke:"#d9e2ec",radius:22});
    els.push({type:"text",x:.15,y:.2,w:.56,h:.12,fill:"#22304a",size:.04,slot:"title",weight:600,align:"left"});
    els.push({type:"panel",x:.3,y:.46,w:.62,h:.2,fill:"#37c8b4",radius:22});
    els.push({type:"text",x:.33,y:.5,w:.56,h:.12,fill:"#ffffff",size:.04,text:"Đã rõ! 😄",weight:700,align:"left"});
    els.push({type:"text",x:.12,y:.74,w:.5,h:.07,fill:accent,size:.03,text:"đang nhập…",weight:600,align:"left"});}
  else if(/hợp đồng/.test(name)){
    els.push({type:"text",x:.1,y:.1,w:.8,h:.1,fill:ink,size:.055,text:"HỢP ĐỒNG §",weight:900});
    for(let i=0;i<5;i++)els.push({type:"bar",x:.14,y:.28+i*.1,w:.72-(i%2)*.18,h:.028,fill:"#c9b896"});
    els.push({type:"badge",x:.74,y:.72,w:.15,h:.18,fill:"#c9202e",text:"印"});
    els.push({type:"text",x:.12,y:.8,w:.5,h:.08,fill:ink,size:.038,slot:"title",weight:700,align:"left"});}
  else if(/hai thực tại/.test(name)){
    els.length=0;els.push({type:"panel",x:.03,y:.08,w:.45,h:.84,fill:"rgba(255,243,214,0.95)",stroke:"#ffb15e",lineWidth:4,radius:24});
    els.push({type:"panel",x:.52,y:.08,w:.45,h:.84,fill:"rgba(36,20,56,0.95)",stroke:"#9b5cff",lineWidth:4,radius:24});
    els.push({type:"text",x:.06,y:.14,w:.39,h:.1,fill:"#22304a",size:.045,text:"NẾU…",weight:900});
    els.push({type:"text",x:.55,y:.14,w:.39,h:.1,fill:"#ffe9b0",size:.045,text:"THÌ…",weight:900});
    els.push({type:"badge",x:.44,y:.42,w:.12,h:.16,fill:"#e23a3a",text:"VS"});}
  else if(/đồng hồ đếm|bảng giá|bảng điểm/.test(name)){
    els.push({type:"text",x:.1,y:.12,w:.8,h:.1,fill:ink,size:.05,slot:"title",weight:900});
    els.push({type:"text",x:.1,y:.3,w:.8,h:.3,fill:accent,size:.17,text:/giá/.test(name)?"150K":/điểm/.test(name)?"88 : 88":"00:59",weight:900});
    els.push({type:"bar",x:.2,y:.72,w:.6,h:.04,fill:"#ffb15e"});}
  else if(/đóng băng/.test(name)){
    els.length=0;els.push({type:"panel",x:.04,y:.04,w:.92,h:.92,fill:"rgba(191,232,255,0.35)",stroke:"#ffffff",lineWidth:6,radius:30});
    els.push({type:"text",x:.1,y:.78,w:.8,h:.12,fill:"#12303a",size:.055,slot:"title",weight:900});
    els.push({type:"badge",x:.06,y:.07,w:.11,h:.15,fill:"#57c8e6",text:"❄"});}
  else{
    els.push({type:"text",x:.1,y:.2,w:.8,h:.16,fill:ink,size:.07,slot:"title",weight:900});
    els.push({type:"bar",x:.3,y:.48,w:.4,h:.03,fill:accent});
    els.push({type:"text",x:.1,y:.58,w:.8,h:.1,fill:accent,size:.04,text:"HAI THÀNH PHỐ AI",weight:700});}
  return {layout:{aspect:["16:9","9:16","1:1"],safeArea:{x:.06,y:.06,w:.88,h:.88},elements:els},
    slots:{title:"Vietnamese text, auto-fit, diacritics safe",number:"optional counter/price"},
    openings:["Ở thành phố này…","Ở thế giới này…","Ở thị trấn này…","Ở quốc gia này…","Ở hành tinh này…","Ở ngôi làng này…"],
    transitions:["Bên kia biên giới…","Ở quốc gia kỳ lạ ấy…","Trên hành tinh lạ…","Ở nước lạ ấy…"]};
}
const AUDIORULES=[
 [/phòng tiệc|đám đông|khách trầm|chợ/,{dur:2.4,layers:[{type:"noise",lp:.12,gain:.32,envPow:.6},{type:"formant",f0:180,f1:150,amHz:3.1,gain:.16},{type:"formant",f0:240,f1:210,amHz:4.3,gain:.12,at:.3},{type:"burst",f0:900,lp:.5,gain:.1,at:.8,dur:.3},{type:"burst",f0:1200,lp:.5,gain:.08,at:1.6,dur:.3}]}],
 [/bước chân vội/,{dur:1.6,layers:[0,.22,.44,.66,.88,1.1].map((at,i)=>({type:"burst",f0:110-i*6,lp:.3,gain:.75,at,dur:.16,burstDecay:14}))}],
 [/bước chân robot/,{dur:1.8,layers:[0,.4,.8,1.2].flatMap(at=>[{type:"burst",f0:85,lp:.25,gain:.8,at,dur:.22,burstDecay:10},{type:"tone",f0:1400,f1:900,gain:.14,at:at+.05,dur:.18}])}],
 [/giấy|lật lịch|ngòi bút|bàn phím/,{dur:1.4,layers:[{type:"noise",hp:1,lp:.55,gain:.5,envPow:1.4},{type:"noise",hp:1,lp:.7,gain:.35,at:.35,dur:.6},{type:"burst",f0:2400,lp:.7,gain:.2,at:.9,dur:.2}]}],
 [/đóng dấu|quân cờ|nút xác nhận/,{dur:.9,layers:[{type:"burst",f0:95,lp:.22,gain:1,dur:.4,burstDecay:12},{type:"tone",f0:180,f1:90,gain:.5,dur:.35}]}],
 [/tia cắt|chuyển cảnh|xoáy thời gian/,{dur:1.3,layers:[{type:"saw",f0:2400,f1:320,gain:.32},{type:"noise",hp:1,lp:.65,gain:.3},{type:"tone",f0:3200,f1:600,gain:.22}]}],
 [/ráp khớp|két bật|núm xoay|máy in|tắt nguồn|màn hình bật|chuông báo thư|chuông báo lỗi/,{dur:1.2,layers:[{type:"burst",f0:650,lp:.45,gain:.6,dur:.25},{type:"burst",f0:980,lp:.45,gain:.55,at:.28,dur:.25},{type:"tone",f0:1320,f1:1320,gain:.3,at:.58,dur:.4}]}],
 [/bánh xe|nổ máy|máy già|động cơ|tàu cập|tín hiệu phi thuyền/,{dur:2.2,layers:[{type:"saw",f0:62,f1:118,gain:.5,amHz:13},{type:"noise",lp:.16,gain:.35},{type:"tone",f0:124,f1:236,gain:.25,harmonic:.4}]}],
 [/cửa cuốn|cửa kẹt|kim loại hạ/,{dur:1.8,layers:[{type:"noise",lp:.2,gain:.55,amHz:7},{type:"saw",f0:180,f1:120,gain:.18},{type:"burst",f0:140,lp:.25,gain:.8,at:1.45,dur:.35}]}],
 [/khủng long/,{dur:1.9,layers:[{type:"saw",f0:82,f1:55,gain:.65,amHz:6},{type:"formant",f0:95,f1:70,amHz:5,gain:.5},{type:"noise",lp:.14,gain:.3}]}],
 [/phố buổi sáng|bờ sông|nước vỗ|gió|lá xào|gầm cầu|hầm/,{dur:2.6,layers:[{type:"noise",lp:.1,gain:.42,envPow:.5,amHz:.4},{type:"noise",hp:1,lp:.5,gain:.14,at:.4,dur:1.8},{type:"tone",f0:880,f1:1170,gain:.07,at:.7,dur:.5},{type:"tone",f0:990,f1:1320,gain:.06,at:1.7,dur:.5}]}],
 [/cầu chuyển khớp/,{dur:1.7,layers:[{type:"burst",f0:75,lp:.2,gain:.9,dur:.5},{type:"saw",f0:95,f1:60,gain:.4,at:.25,dur:1.1},{type:"burst",f0:420,lp:.4,gain:.5,at:1.25,dur:.3}]}],
 [/cười|thở dài/,{dur:1.6,layers:[0,.28,.56,.84].map((at,i)=>({type:"formant",f0:330-i*28,f1:260-i*20,amHz:9,gain:.5,at,dur:.24}))}],
 [/chuông trường|chuông điện thoại|chuông thang máy|kính ngân/,{dur:1.8,layers:[{type:"tone",f0:1046,gain:.5,harmonic:.5,harmonic3:.25,decay:2.2},{type:"tone",f0:1568,gain:.28,at:.45,decay:2.4},{type:"tone",f0:1046,gain:.4,at:.9,decay:2.2}]}],
 [/bóng bật|còi|vỗ tay/,{dur:1.4,layers:[0,.3,.6,.9].map(at=>({type:"burst",f0:520,lp:.5,gain:.7,at,dur:.2,burstDecay:11}))}],
 [/đồng hồ tích tắc/,{dur:2.0,layers:[0,.5,1,1.5].map((at,i)=>({type:"burst",f0:i%2?1800:1400,lp:.65,gain:.5,at,dur:.09,burstDecay:22}))}],
 [/loa bị nhiễu|điện lép/,{dur:1.5,layers:[{type:"noise",hp:1,lp:.6,gain:.45,pulseHz:17,duty:.55},{type:"square",f0:220,f1:180,gain:.14,pulseHz:9}]}],
 [/sấm/,{dur:2.4,layers:[{type:"noise",lp:.06,gain:.85,envPow:.7},{type:"burst",f0:55,lp:.12,gain:1,dur:.8,burstDecay:4}]}],
 [/nồi sôi|xào bếp|bát chạm|nhai|mở nắp/,{dur:1.9,layers:[{type:"noise",lp:.3,gain:.5,amHz:11},{type:"burst",f0:1500,lp:.6,gain:.25,at:.4,dur:.18},{type:"burst",f0:1900,lp:.6,gain:.22,at:1.0,dur:.18},{type:"burst",f0:1300,lp:.6,gain:.2,at:1.5,dur:.18}]}],
 [/lò rèn/,{dur:2.0,layers:[{type:"noise",lp:.12,gain:.5,amHz:2.2},{type:"burst",f0:2200,lp:.55,gain:.55,at:.3,dur:.35},{type:"burst",f0:2600,lp:.55,gain:.5,at:1.1,dur:.35},{type:"tone",f0:392,gain:.2,at:.3,decay:3}]}],
 [/xu rơi/,{dur:1.5,layers:[0,.14,.3,.5,.74].map((at,i)=>({type:"tone",f0:2400-i*260,gain:.42,at,decay:5,harmonic:.6}))}],
 [/vải bung/,{dur:1.1,layers:[{type:"noise",hp:1,lp:.42,gain:.65,envPow:1.6},{type:"burst",f0:300,lp:.35,gain:.4,at:.55,dur:.3}]}],
];
export function buildAudio(asset){
  const name=asset.ten.toLowerCase(), rnd=seeded(asset.id);
  const rule=AUDIORULES.find(([re])=>re.test(name))?.[1]||
    {dur:1.5,layers:[{type:"tone",f0:440+rnd()*440,f1:330+rnd()*330,gain:.45,harmonic:.3},
      {type:"noise",lp:.25,gain:.22,at:.15,dur:1.0},{type:"burst",f0:800,lp:.45,gain:.35,at:.7,dur:.25}]};
  return {recipe:{duration:rule.dur,seed:Math.floor(rnd()*1e6)+3,layers:rule.layers},
    loop:/phòng|phố|bờ sông|chợ|gầm|hầm|gió/.test(name),
    license:"original synthesis, redistributable",sampleRate:22050};
}
// GT voice -> VieNeu-TTS preset pool (25 presets in workspace, Apache-2.0, credit required)
export const VOICE_MAP={
 GT01:{preset:6,pitch:-1,tempo:.98,phrase:"Ở thành phố này, mọi chuyện bắt đầu từ một lời hứa.",role:"Người kể chuyện, ấm và rõ"},
 GT02:{preset:1,pitch:-2,tempo:.97,phrase:"Khoan đã. Điều khoản này ghi rõ từng chữ một.",role:"Claude: kỹ sư, đọc kỹ điều khoản"},
 GT03:{preset:2,pitch:2,tempo:1.0,phrase:"Chúng ta còn phương án thứ ba, nghe tôi này.",role:"ChatGPT: nữ chỉ huy, giải thích cho mọi bên"},
 GT04:{preset:4,pitch:3,tempo:1.02,phrase:"Nét vẽ này sẽ thành thật, giữ yên khung hình nhé.",role:"Muse: họa sĩ, mơ mộng"},
 GT05:{preset:5,pitch:-3,tempo:1.06,phrase:"Cá cược không? Tôi nhường phần an toàn cho cậu.",role:"Grok: tay đua, bốc đồng"},
 GT06:{preset:9,pitch:0,tempo:.95,phrase:"Hai khả năng đều đúng, và cả hai đều đang cãi nhau.",role:"Gemini: trầm, hai nhịp thời gian"},
 GT07:{preset:20,pitch:-5,tempo:.92,phrase:"Đã ký là phải giữ lời. Không có ngoại lệ.",role:"Hắc Ước: luật sư gian tà, chậm rãi đe dọa"},
 GT08:{preset:21,pitch:4,tempo:1.08,phrase:"Chỉ cần đổi một dấu phẩy, mệnh lệnh sẽ chạy khác ngay.",role:"Quỷ Bút: nữ quỷ lanh, cười khẩy"},
 GT09:{preset:11,pitch:-4,tempo:.88,phrase:"Ta giữ tiếng cười của ngươi trong lọ này, mãi mãi.",role:"Dạ Hồn: phù thủy thì thầm"},
 GT10:{preset:10,pitch:-7,tempo:.94,phrase:"Điểm danh! Bản sao nào cũng phải đáp có!",role:"Hỏa Nanh: quái thú gầm, hung tợn"},
 GT11:{preset:18,pitch:-3,tempo:.96,phrase:"Qua trạm của ta là phải trả tiền, đồng nào cũng phải cắn thử.",role:"Lão Nuốt Vàng: trùm buôn, tham lam"},
 GT12:{preset:17,pitch:5,tempo:1.05,phrase:"Ông ngoại ơi, giữ đám cưới hộ cháu ba phút!",role:"Mít 18 tuổi: nhanh, ngây thơ tháo bẫy"},
 GT13:{preset:3,pitch:-4,tempo:.94,phrase:"Đưa hóa đơn đây, phát minh tính sau.",role:"Ông Tú: ông ngoại, sổ giấy"},
 GT14:{preset:19,pitch:-2,tempo:.9,phrase:"Tôi nối hai thành phố, ghé thăm tôi một lát đi.",role:"Cầu Đồng Bộ: thân thiện, hơi nhõng nhẽo"},
 GT15:{preset:15,pitch:3,tempo:1.0,phrase:"Anh ơi, chỗ này có cho thuê xe theo ngày không?",role:"Khách nữ"},
 GT16:{preset:16,pitch:-2,tempo:1.0,phrase:"Cho tôi một chiếc xe, đi hết phố rồi trả.",role:"Khách nam"},
 GT17:{preset:22,pitch:6,tempo:1.1,phrase:"Bíp bíp! Tôi già đi nhanh hơn cả chủ xe!",role:"Xe máy biết nói, hài"},
 GT18:{preset:5,pitch:-8,tempo:.85,phrase:"Gừ… mũ này chật quá, nhưng trông cũng oai.",role:"Khủng long đội mũ, gầm khẽ"},
 GT19:{preset:22,pitch:8,tempo:1.08,phrase:"Sao con mới ngủ một giấc mà đã có sổ đầu bài?",role:"Mít lúc bé"},
 GT20:{preset:13,pitch:1,tempo:.92,phrase:"Cháu ngoan, bà kể chuyện hai thành phố cho nghe.",role:"Bà ngoại"},
 GT21:{preset:14,pitch:2,tempo:.98,phrase:"Cả lớp trật tự, hôm nay học bài hai thành phố.",role:"Giáo viên"},
 GT22:{preset:19,pitch:4,tempo:1.04,phrase:"Xin chào, tôi là robot phụ, sẵn sàng phục vụ.",role:"Robot phụ"},
 GT23:{preset:24,pitch:0,tempo:1.02,phrase:"Nghe gì chưa, cây cầu vừa đổi mũ đấy!",role:"Dân phố"},
 GT24:{preset:6,pitch:1,tempo:1.0,phrase:"Xin thông báo, cầu Đồng Bộ sắp chuyển khớp.",role:"Loa thông báo"}};
