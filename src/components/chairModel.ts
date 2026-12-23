// @ts-nocheck
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function buildChair(scene: THREE.Scene) {
const leatherMat = new THREE.MeshPhysicalMaterial({color:0x1d140e, roughness:0.42, metalness:0.05, clearcoat:0.7, clearcoatRoughness:0.35, sheen:0.3, sheenColor:0x333333});
const leatherLight = new THREE.MeshPhysicalMaterial({color:0x2b1e15, roughness:0.38, metalness:0.05, clearcoat:0.8, clearcoatRoughness:0.28});
const goldMat = new THREE.MeshStandardMaterial({color:0xd9d4cc, metalness:1, roughness:0.22, envMapIntensity:1.6});
const goldDark = new THREE.MeshStandardMaterial({color:0xb08a4a, metalness:1, roughness:0.38, envMapIntensity:1.2});
const steelMat = new THREE.MeshStandardMaterial({color:0xc9ccd1, metalness:1, roughness:0.28});

function diamondTexture(){
  const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d');
  g.fillStyle='#8f9296'; g.fillRect(0,0,256,256);
  g.fillStyle='#d7d9dc';
  for(let y=0;y<8;y++) for(let x=0;x<8;x++){ const px=32*x+16, py=32*y+16; g.save(); g.translate(px,py); g.rotate(Math.PI/4); g.fillRect(-7,-3,14,6); g.fillRect(-3,-7,6,14); g.restore(); }
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(2,1); return t;
}
const footMat = new THREE.MeshStandardMaterial({map:diamondTexture(), color:0xffffff, metalness:0.9, roughness:0.42});

const wood=new THREE.MeshPhysicalMaterial({color:0x5a2f16, roughness:0.3, clearcoat:0.8});
function RB(w,h,d,r,mat){ const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,r), mat); m.castShadow=true; m.receiveShadow=true; return m; }
function BOX(w,h,d,mat){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat); m.castShadow=true; return m; }
function CYL(rt,rb,h,mat,seg=32){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg), mat); m.castShadow=true; return m; }
function tube(points, radius, mat){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  const m=new THREE.Mesh(new THREE.TubeGeometry(curve,32,radius,12), mat); m.castShadow=true; return m;
}

const chair = new THREE.Group(); scene.add(chair);

// ---------- PEDESTAL / BASE (Lathe) ----------
const pts = [[0,0],[0.72,0],[0.76,0.03],[0.74,0.07],[0.60,0.11],[0.43,0.15],[0.33,0.21],[0.27,0.34],[0.25,0.52],[0.27,0.66],[0.33,0.76],[0.38,0.82],[0.36,0.86],[0.28,0.86],[0.24,0.80]]
  .map(p=>new THREE.Vector2(p[0],p[1]));
const pedestal = new THREE.Mesh(new THREE.LatheGeometry(pts,56), goldMat);
pedestal.castShadow=true; pedestal.receiveShadow=true; chair.add(pedestal);

const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.62,0.028,16,56), goldDark); ring1.rotation.x=Math.PI/2; ring1.position.y=0.12; chair.add(ring1);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.36,0.032,16,48), goldMat); ring2.rotation.x=Math.PI/2; ring2.position.y=0.84; chair.add(ring2);
// rivets around base
for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; const s=new THREE.Mesh(new THREE.SphereGeometry(0.028,12,12), goldMat); s.position.set(Math.cos(a)*0.72,0.055,Math.sin(a)*0.72); s.castShadow=true; chair.add(s); }
// fluting on column
for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; const f=BOX(0.03,0.32,0.03,goldDark); f.position.set(Math.cos(a)*0.26,0.45,Math.sin(a)*0.26); f.rotation.y=-a; chair.add(f); }

// ---------- SEAT ----------
const seatGroup = new THREE.Group(); chair.add(seatGroup);
const seat = RB(1.15,0.28,1.05,0.09, leatherMat); seat.position.set(0,0.98,0.02); seatGroup.add(seat);
// seat channels
for(let i=0;i<6;i++){ const rib=RB(0.055,0.055,0.92,0.025, leatherLight); rib.position.set(-0.38+i*0.152, 1.13, 0.02); rib.rotation.x=0.03; seatGroup.add(rib); }
// gold seat frame
const frameTop = BOX(1.18,0.09,0.08,goldMat); frameTop.position.set(0,0.82,0.52); seatGroup.add(frameTop);
const frameBot = BOX(1.18,0.09,0.08,goldMat); frameBot.position.set(0,0.82,-0.48); seatGroup.add(frameBot);
[-0.56,0.56].forEach(x=>{ const s=BOX(0.08,0.09,1.08,goldMat); s.position.set(x,0.82,0.02); seatGroup.add(s); });
// lift piston
const piston = CYL(0.13,0.15,0.16,goldDark); piston.position.set(0,0.86,0); seatGroup.add(piston);

// Front ornate panel
const frontPanel = new THREE.Group(); frontPanel.position.set(0,0.82,0.53); seatGroup.add(frontPanel);
frontPanel.add(BOX(0.95,0.46,0.05,goldMat));
const inset = RB(0.78,0.32,0.06,0.03, leatherMat); inset.position.z=0.02; frontPanel.add(inset);
[-0.32,0,0.32].forEach(x=>{ const t=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.012,10,24), goldDark); t.position.set(x,0,0.055); frontPanel.add(t); });
const frontBar = CYL(0.025,0.025,0.78,goldMat); frontBar.rotation.z=Math.PI/2; frontBar.position.set(0,-0.16,0.04); frontPanel.add(frontBar);

// ---------- BACKREST (pivot) ----------
const backPivot = new THREE.Group(); backPivot.position.set(0,0.98,-0.44); chair.add(backPivot);

const slab=RB(1.0,1.12,0.18,0.06,leatherMat); slab.position.set(0,0.56,-0.03); slab.rotation.x=-0.14; backPivot.add(slab);
const tuft=new THREE.Group(); tuft.position.set(0,0.56,-0.03); tuft.rotation.x=-0.14; backPivot.add(tuft);
for(let r=0;r<6;r++){ const n=r%2?4:5; for(let i=0;i<n;i++){ const h=new THREE.Mesh(new THREE.SphereGeometry(0.11,6,8), leatherLight); h.scale.set(1,1,0.55); h.rotation.z=Math.PI/6; h.position.set((i-(n-1)/2)*0.185, -0.41+r*0.165, 0.09); h.castShadow=true; tuft.add(h); } }
for(let i=0;i<22;i++) for(const x of [-0.475,0.475]){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.014,8,8), goldDark); s.position.set(x,-0.5+i*0.048,0.095); tuft.add(s); }
for(let i=0;i<26;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(0.015,8,8), goldDark); s.position.set(-0.55+i*0.044,0.92,0.57); chair.add(s); }
// gold side trims
[-0.53,0.53].forEach(x=>{ const t=CYL(0.032,0.032,1.12,goldMat); t.position.set(x,0.54,-0.02); t.rotation.x=-0.14; backPivot.add(t); });
const topBar = BOX(1.08,0.06,0.06,goldMat); topBar.position.set(0,1.10,-0.22); topBar.rotation.x=-0.14; backPivot.add(topBar);

// Headrest (inside backPivot)
const headGroup = new THREE.Group(); headGroup.position.set(0,1.08,-0.24); backPivot.add(headGroup);
[-0.22,0.22].forEach(x=>{ const p=CYL(0.025,0.025,0.26,goldMat); p.position.set(x,0.11,0); headGroup.add(p); });
const headPad = RB(0.62,0.30,0.16,0.07, leatherMat); headPad.position.set(0,0.32,0); headPad.rotation.x=-0.08; headGroup.add(headPad);
[-0.16,0,0.16].forEach(x=>{ const r=RB(0.05,0.26,0.04,0.015, leatherLight); r.position.set(x,0.32,0.085); r.rotation.x=-0.08; headGroup.add(r); });
const headTrim = BOX(0.66,0.035,0.035,goldMat); headTrim.position.set(0,0.48,-0.02); headGroup.add(headTrim);

// ---------- ARMRESTS ----------
function makeArm(sign){
  const g=new THREE.Group(); chair.add(g);
  // curved gold support
  g.add(tube([[sign*0.52,0.80,0.48],[sign*0.59,1.04,0.38],[sign*0.62,1.20,0.12],[sign*0.62,1.21,-0.32]],0.036,goldMat));
  g.add(tube([[sign*0.52,0.80,-0.48],[sign*0.58,1.05,-0.42],[sign*0.62,1.21,-0.38]],0.032,goldMat));
  const under=CYL(0.04,0.04,0.88,goldMat); under.rotation.x=Math.PI/2; under.position.set(sign*0.62,1.22,0); g.add(under);
  const pad=RB(0.18,0.10,0.90,0.05, wood); pad.position.set(sign*0.62,1.31,0); g.add(pad);
  const padRib=RB(0.16,0.03,0.84,0.015, leatherLight); padRib.position.set(sign*0.62,1.38,0); 
  // scrolls
  const frontScroll=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.02,12,28), goldMat); frontScroll.position.set(sign*0.62,1.12,0.48); frontScroll.castShadow=true; g.add(frontScroll);
  const backScroll=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.02,12,28), goldDark); backScroll.position.set(sign*0.62,1.12,-0.48); g.add(backScroll);
  const finial=new THREE.Mesh(new THREE.SphereGeometry(0.045,16,16), goldMat); finial.position.set(sign*0.62,1.30,0.47); g.add(finial);
  return g;
}
makeArm(-1); makeArm(1);

// Lever (right side)
const leverArm=CYL(0.022,0.022,0.34,goldMat); leverArm.position.set(0.68,0.78,0.18); leverArm.rotation.z=0.9; leverArm.rotation.x=0.5; chair.add(leverArm);
const knob=new THREE.Mesh(new THREE.SphereGeometry(0.045,16,16), goldDark); knob.position.set(0.78,0.74,0.28); chair.add(knob);

// ---------- FOOTREST (pivot) ----------
const footPivot=new THREE.Group(); footPivot.position.set(0,0.70,0.52); chair.add(footPivot);
const footFrame = tube([[0,0,0],[0,-0.06,0.28],[0,-0.04,0.52]],0.035,goldMat); footPivot.add(footFrame);
const step = BOX(0.62,0.045,0.36, footMat); step.position.set(0,-0.08,0.34); footPivot.add(step);
BOX(0.66,0.035,0.04,goldMat).position.set(0,-0.08,0.18); footPivot.add(footPivot.children[footPivot.children.length-1]);
const stepFrameT=BOX(0.66,0.04,0.04,goldMat); stepFrameT.position.set(0,-0.08,0.52); footPivot.add(stepFrameT);
[-0.31,0.31].forEach(x=>{ const s=BOX(0.04,0.04,0.36,goldMat); s.position.set(x,-0.08,0.35); footPivot.add(s); });
// foot pad angled
const footPadGroup=new THREE.Group(); footPadGroup.position.set(0,-0.08,0.52); footPadGroup.rotation.x=-0.65; footPivot.add(footPadGroup);
const footPad=RB(0.64,0.07,0.36,0.03, leatherMat); footPadGroup.add(footPad);
const footPadGold=BOX(0.68,0.03,0.38,goldMat); footPadGold.position.y=-0.05; footPadGroup.add(footPadGold);
[-0.31,0.31].forEach(x=>{ const leg=CYL(0.025,0.025,0.18,goldMat); leg.position.set(x,-0.12,0); leg.rotation.x=0.4; footPadGroup.add(leg); });

chair.traverse(o=>{ if(o.isMesh){ o.castShadow=true; } });

return chair
}
