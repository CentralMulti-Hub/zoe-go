import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BOUNCE, COINS, ENEMIES, FRAGMENTS, SUMMIT } from './level';
import type { Platform } from './level';

const palette = {
  grass: '#60b83d',
  grassTop: '#93d94d',
  grassDark: '#388e48',
  earth: '#cc8b4b',
  rock: '#ac663c',
  cream: '#fff3ce',
  teal: '#37786c',
  dark: '#244b3f',
  gold: '#ffd15f',
  red: '#e77d58',
  blue: '#4d9c9c',
};
const materials = new Map<string, THREE.MeshStandardMaterial>();
function material(color: string, metalness = 0): THREE.MeshStandardMaterial {
  const key = color + metalness;
  if (!materials.has(key))
    materials.set(
      key,
      new THREE.MeshStandardMaterial({ color, roughness: 0.58, metalness, flatShading: false }),
    );
  return materials.get(key)!;
}
function mesh(
  geometry: THREE.BufferGeometry,
  color: string,
  parent: THREE.Object3D,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const object = new THREE.Mesh(geometry, material(color));
  object.position.set(x, y, z);
  object.castShadow = object.receiveShadow = true;
  parent.add(object);
  return object;
}
function ball(
  parent: THREE.Object3D,
  color: string,
  x: number,
  y: number,
  z: number,
  radius: number,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.Mesh {
  const object = mesh(new THREE.SphereGeometry(radius,18,12), color, parent, x, y, z);
  object.scale.set(sx, sy, sz);
  return object;
}
function box(
  parent: THREE.Object3D,
  color: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  radius = 0.07,
): THREE.Mesh {
  return mesh(
    new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, w / 3, h / 3, d / 3)),
    color,
    parent,
    x,
    y,
    z,
  );
}
function cylinder(
  parent: THREE.Object3D,
  color: string,
  x: number,
  y: number,
  z: number,
  top: number,
  bottom: number,
  height: number,
  sides = 10,
): THREE.Mesh {
  return mesh(new THREE.CylinderGeometry(top, bottom, height, sides), color, parent, x, y, z);
}
function seeded(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function starGeometry(radius: number, points = 5): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points + Math.PI / 2,
      r = i % 2 ? radius * 0.46 : radius;
    const x = Math.cos(angle) * r,
      y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth: radius * 0.25,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: radius * 0.07,
    bevelThickness: radius * 0.07,
  });
}
export const HERO_NAMES = ['Zoe', 'Papai', 'Mamis', 'Juju'] as const;
export type HeroIndex = 0 | 1 | 2 | 3;
export interface HeroVisual {
  group: THREE.Group;
  model: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  shadow: THREE.Mesh;
}
export interface WorldVisuals {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  sun: THREE.DirectionalLight;
  hero: HeroVisual;
  heroes: HeroVisual[];
  z: THREE.Group;
  zTail: THREE.Group;
  waterfalls: THREE.Texture[];
  coins: THREE.Group[];
  fragments: THREE.Group[];
  star: THREE.Group;
  enemies: THREE.Group[];
  platforms: Map<string, THREE.Group>;
  bounce: THREE.Group;
  clouds: THREE.Group[];
  flag: THREE.Group;
  dustGeometry: THREE.IcosahedronGeometry;
}

function makeHero(scene: THREE.Scene, id: HeroIndex): HeroVisual {
  const outfit = [
    { shirt:'#ff438e', pants:'#2584e2', shoes:'#307adf', skin:'#c78b61', hair:'#38252b', accent:'#ffdb55' },
    { shirt:'#247bd8', pants:'#c89a5c', shoes:'#254e8d', skin:'#b97b50', hair:'#2a2024', accent:'#edb94b' },
    { shirt:'#ffd337', pants:'#668743', shoes:'#f2f0de', skin:'#c68c63', hair:'#342329', accent:'#ef74ba' },
    { shirt:'#9854df', pants:'#5947ac', shoes:'#7e43ce', skin:'#c88b60', hair:'#37232d', accent:'#ffcf43' },
  ][id];
  const group = new THREE.Group(),
    model = new THREE.Group();
  group.add(model);
  scene.add(group);
  const leg = (x: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.42, 0);
    model.add(pivot);
    ball(pivot,outfit.pants,0,-.115,0,.125,.86,1.45,.91);
    ball(pivot,outfit.shoes,0,-.302,.076,.145,.94,.63,1.34);
    box(pivot,'#fff6eb',0,-.28,.17,.16,.038,.1,.015);
    box(pivot, '#fff6eb', 0, -0.375, 0.07, 0.27, 0.055, 0.38, 0.025);
    return pivot;
  };
  const leftLeg = leg(-0.14),
    rightLeg = leg(0.14);
  if(id===0){leftLeg.scale.set(.93,1,.93);rightLeg.scale.set(.93,1,.93);}
  ball(model, outfit.shirt, 0, 0.65, 0, 0.34, id === 1 ? 1.1 : 0.95, 1, 0.76);
  ball(model,outfit.pants,0,.485,.02,.22,1.03,.45,.86);
  box(model, id === 0 ? '#2889e8' : outfit.accent, 0, 0.67, -0.25, 0.43, 0.44, 0.23, 0.09);
  for (const x of [-0.19, 0.19]) box(model, outfit.accent, x, 0.71, 0.216, 0.064, 0.26, 0.06, 0.02);
  const emblem = mesh(starGeometry(0.095), outfit.accent, model, 0, 0.67, 0.266);
  emblem.scale.z = 0.5;
  const arm = (x: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.78, 0);
    model.add(pivot);
    ball(pivot, outfit.shirt, 0, -0.10, 0, 0.13, 0.85, 1.25, 0.85);
    ball(pivot, outfit.skin, 0, -0.25, 0.015, 0.115, 0.84, 1.45, 0.84);
    box(pivot, outfit.accent, 0, -0.31, 0, 0.19, 0.055, 0.19, 0.025);
    ball(pivot, outfit.skin, 0, -0.35, 0.02, 0.105);
    return pivot;
  };
  const leftArm = arm(-0.31),
    rightArm = arm(0.31);
  ball(model,outfit.skin,0,.88,0,.115,.9,1.2,.87);
  ball(model, outfit.skin, 0, 1.075, 0.04, 0.31, 1, 1.09, 0.98);
  ball(model, outfit.skin, -0.29, 1.05, 0.01, 0.069);
  ball(model, outfit.skin, 0.29, 1.05, 0.01, 0.069);
  // Eyes are built as shallow, layered surfaces on the face (not buried inside the head).
  for(const x of [-.112,.112]){
    ball(model,'#fffaf2',x,1.104,.312,.087,.86,1.12,.26);
    ball(model,'#75432f',x,1.102,.333,.056,.91,1.14,.20);
    ball(model,'#231a20',x,1.102,.345,.031,.94,1.19,.22);
    ball(model,'#fffdf5',x-.016,1.124,.354,.014);
    ball(model,'#fffdf5',x+.013,1.087,.353,.0065);
    const brow=ball(model,outfit.hair,x,1.206,.300,.071,1.0,.16,.28);brow.rotation.z=x<0?.12:-.12;
  }
  ball(model, outfit.skin, 0, 1.015, 0.31, 0.073, 1, 0.8, 0.8);
  // Individual hair, face and accessories on the original articulated body.
  if(id===0){const skirt=mesh(new THREE.CylinderGeometry(.21,.32,.24,24),'#ff438e',model,0,.43,0);skirt.scale.z=.82;box(model,'#57b5ff',0,.55,.04,.43,.07,.36,.035);}
  ball(model, outfit.hair, 0, 1.22, -0.105, 0.315, 1, 0.73, 0.94);
  for(const side of [-1,1]){ball(model,'#d99077',side*.195,1.012,.237,.052,1.2,.7,.28);}
  if (id === 0) {
    // Straight fringe, side locks and a long ponytail, following the supplied hairstyle reference.
    for(let n=0;n<9;n++){const x=(n-4)*.060;const strand=ball(model,outfit.hair,x,1.277-Math.abs(n-4)*.009,.262,.064,.74,1.14,.67);strand.rotation.z=-x*.55;}
    for(const side of [-1,1]){ball(model,outfit.hair,side*.27,1.14,.005,.09,.8,1.65,.9);ball(model,'#493036',side*.18,1.345,-.03,.10,1.2,.30,1.5);}
    ball(model,outfit.hair,0,1.15,-.34,.19,.91,1.6,.95);
    ball(model,'#423039',0,.92,-.36,.15,.91,1.33,.95);
    ball(model, '#ff4b9e', 0, 1.37, -0.23, 0.115, 1.3, 0.6, 0.8);
    mesh(starGeometry(0.075), '#ffdf55', model, -0.23, 1.29, 0.23);
  } else if (id === 1) {
    for (let n=0;n<5;n++) ball(model,outfit.hair,(n-2)*0.095,1.31+Math.cos(n)*0.035,0.085,0.13,0.88,0.92,1.3);
    ball(model,outfit.hair,0,0.933,0.195,0.24,1.08,0.56,0.65);
    ball(model,outfit.skin,0,0.991,0.326,0.104,1,0.57,0.2);
    for (const x of [-0.115,0.115]) {
      const rim=mesh(new THREE.TorusGeometry(0.097,0.014,8,24),'#273449',model,x,1.085,0.326);
      rim.scale.y=0.82; rim.position.z=.365;
    }
    box(model,'#273449',0,1.085,0.37,0.064,0.022,0.022,0.006);
  } else if (id === 2) {
    for (const x of [-1,1]) for(let n=0;n<5;n++) ball(model,outfit.hair,x*(0.23+0.02*Math.sin(n)),1.2-n*0.115,-0.13-n*0.035,0.145,0.83,1.2,1);
    for (const x of [-0.3,0.3]) mesh(new THREE.TorusGeometry(0.052,0.012,8,18),'#ffd34d',model,x,1.0,0.065);
  } else {
    for(let n=0;n<13;n++) {const a=n*Math.PI*2/13; ball(model,outfit.hair,Math.cos(a)*0.28,1.18+Math.sin(a)*0.235,-0.075,0.12);}
    for(let n=0;n<5;n++) ball(model,outfit.hair,(n-2)*0.11,1.27,0.19,0.108);
    for(const x of [-0.3,0.3]) {ball(model,'#8847dd',x,1.08,-0.015,0.115,0.65,1.1,1);ball(model,'#ffda4a',x*1.11,1.08,-0.015,0.059,0.35,1,1);}
    const band=mesh(new THREE.TorusGeometry(0.32,0.035,8,32,Math.PI),'#b77af1',model,0,1.13,-0.02); band.rotation.z=0;
  }
  // A shallow curved smile and cheek highlights, with no duplicated eyes.
  const smile=mesh(new THREE.TorusGeometry(.056,.009,8,24,Math.PI),'#8e4a43',model,0,.990,.338);smile.rotation.z=Math.PI;
  for(const side of [-1,1])ball(model,'#e7a085',side*.18,1.035,.292,.041,1.3,.55,.22);
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 24),
    new THREE.MeshBasicMaterial({
      color: '#264a35',
      transparent: true,
      opacity: 0.23,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  return { group, model, leftLeg, rightLeg, leftArm, rightArm, shadow };
}
function tree(parent: THREE.Object3D, x: number, y: number, z: number, scale = 1): void {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.scale.setScalar(scale);
  parent.add(group);
  cylinder(group, '#9b592f', 0, .82, 0, .19, .30, 1.65, 14);
  const random=seeded(Math.floor(x*193+z*71));
  for(let i=0;i<4;i++){const a=i*1.57;const branch=cylinder(group,'#aa6338',Math.cos(a)*.28,1.3,Math.sin(a)*.28,.08,.13,.85,10);branch.rotation.z=Math.cos(a)*-.65;branch.rotation.x=Math.sin(a)*.65;}
  for(let i=0;i<9;i++){const a=i*2.399;const r=i===0?0:.48+random()*.35;ball(group,['#238f38','#43b640','#71d54a','#99df4e'][i%4],Math.cos(a)*r,1.85+random()*.65,Math.sin(a)*r,.64+random()*.16,1.15,.82,1);}
  for(let i=0;i<7;i++){const a=i*2.4;ball(group,'#b2e85a',Math.cos(a)*.55,2.22+random()*.35,Math.sin(a)*.55,.20,1.3,.6,1);}

}
function flower(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  color: string,
  size: number,
): void {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  cylinder(group, palette.grassDark, 0, size * 0.8, 0, 0.018, 0.025, size * 1.6, 5);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ball(
      group,
      color,
      Math.cos(a) * size * 0.5,
      size * 1.7,
      Math.sin(a) * size * 0.5,
      size * 0.45,
      1,
      0.5,
      1,
    );
  }
  ball(group, palette.gold, 0, size * 1.8, 0, size * 0.3);
}
// Hand-painted procedural surface textures, shared across the real 3D meshes.
const terrainMaterials = new Map<string, THREE.MeshStandardMaterial>();
function terrainMaterial(type:'grass'|'stone'|'wood'):THREE.MeshStandardMaterial {
  const cached=terrainMaterials.get(type);if(cached)return cached;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d')!;const random=seeded(type==='grass'?928:320);
  const gradient=ctx.createLinearGradient(0,0,256,256);
  gradient.addColorStop(0,type==='grass'?'#b5ed39':type==='wood'?'#cf8b49':'#e8a15c');
  gradient.addColorStop(1,type==='grass'?'#3c9b24':type==='wood'?'#86502a':'#995328');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
  if(type==='stone'){for(let row=0;row<5;row++)for(let col=-1;col<5;col++){const x=col*63+(row%2)*31,y=row*52;ctx.fillStyle='#673619';ctx.beginPath();ctx.roundRect(x,y,62,51,11);ctx.fill();const g=ctx.createLinearGradient(x,y,x+48,y+48);g.addColorStop(0,'#efad6a');g.addColorStop(1,['#b76532','#c78143','#a55c30'][Math.floor(random()*3)]);ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x+3,y+3,56,45,10);ctx.fill();}}
  else if(type==='wood'){for(let i=0;i<22;i++){ctx.strokeStyle=i%2?'#663a2266':'#f6c77888';ctx.lineWidth=1+random()*3;ctx.beginPath();ctx.moveTo(0,i*12);ctx.bezierCurveTo(90,i*12+random()*14,165,i*12-7,256,i*12);ctx.stroke();}}
  else {for(let i=0;i<1200;i++){ctx.strokeStyle=['#ddff6260','#358f3445','#75c73270'][i%3];const x=random()*256,y=random()*256;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+random()*4-2,y-2-random()*5);ctx.stroke();}}
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.83});terrainMaterials.set(type,mat);return mat;
}
function makePlatform(parent: THREE.Scene, platform: Platform): THREE.Group {
  const group = new THREE.Group();
  group.position.set(platform.x, platform.y, platform.z);
  parent.add(group);
  const { width: w, depth: d, thickness: h } = platform;
  if(platform.kind==='bridge') {
    const n=Math.ceil(d/.44);
    for(let i=0;i<n;i++){const plank=box(group,'#b47b42',0,-.12,-d/2+(i+.5)*d/n,w,.24,d/n-.025,.045);plank.material=terrainMaterial('wood');}
    for(const side of [-1,1]){const rope=box(group,'#e7b779',side*w*.47,.40,0,.065,.065,d,.024);rope.castShadow=false;for(let i=0;i<=Math.ceil(d/1.5);i++){const z=-d/2+i*d/Math.ceil(d/1.5);cylinder(group,'#955b30',side*w*.47,.19,z,.055,.07,.58,8);}}
    return group;
  }
  if (platform.radius) {
    const r = platform.radius;
    cylinder(group, palette.earth, 0, -h * 0.48, 0, r * 0.98, r * 0.75, h * 0.9, 14);
    cylinder(group, palette.rock, 0, -h * 0.89, 0, r * 0.75, r * 0.22, h * 0.5, 14);
    cylinder(group, palette.grassDark, 0, -0.18, 0, r, r * 0.98, 0.3, 48);
    cylinder(group, palette.grassTop, 0, -0.025, 0, r * 0.997, r, 0.05, 64).material=terrainMaterial('grass');
    const random = seeded(r * 100);
    for (let i = 0; i < (r > 3 ? 50 : 5); i++) {
      const angle = random() * Math.PI * 2,
        radius = Math.sqrt(random()) * r * 0.92;
      const patch = mesh(
        new THREE.CircleGeometry(0.3 + random() * 0.7, 6),
        i % 2 ? '#80c43b' : '#92d54b',
        group,
        Math.cos(angle) * radius,
        0.006,
        Math.sin(angle) * radius,
      );
      patch.rotation.x = -Math.PI / 2;
      patch.rotation.z = angle;
      patch.receiveShadow = true;
    }
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      ball(
        group,
        i % 2 ? '#bb8b64' : '#e3bd8d',
        Math.cos(a) * r * 0.9,
        -0.7 - random() * (h * 0.45),
        Math.sin(a) * r * 0.9,
        r > 3 ? 0.3 : 0.12,
        1.4,
        0.5,
        0.7,
      );
    }
  } else if (platform.kind === 'block') {
    box(group, '#dda54b', 0, -h / 2, 0, w, h, d, 0.08);
    for (const axis of ['z', 'x'])
      for (const sign of [-1, 1]) {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 128;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#ecc166';
        ctx.fillRect(0, 0, 128, 128);
        ctx.fillStyle = '#fff0ba';
        ctx.font = 'bold 100px Trebuchet MS';
        ctx.textAlign = 'center';
        ctx.fillText('?', 64, 101);
        const face = new THREE.Mesh(
          new THREE.PlaneGeometry(0.83, 0.83),
          new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(canvas), roughness: 1 }),
        );
        face.position.set(axis === 'x' ? sign * 0.506 : 0, -0.5, axis === 'z' ? sign * 0.506 : 0);
        face.rotation.y = axis === 'x' ? (sign * Math.PI) / 2 : sign === 1 ? 0 : Math.PI;
        group.add(face);
      }
  } else {
    const cliff=box(
      group,
      platform.kind === 'moving' ? '#b6a06a' : palette.earth,
      0,
      -h / 2 - 0.08,
      0,
      w,
      h,
      d,
      0.12,
    );
    if(platform.kind!=='moving')cliff.material=terrainMaterial('stone');
    box(group, palette.grassDark, 0, -0.17, 0, w + 0.05, 0.28, d + 0.05, 0.1);
    const turf=box(
      group,
      platform.kind === 'moving' ? '#c4d98a' : palette.grassTop,
      0,
      -0.015,
      0,
      w + 0.04,
      0.03,
      d + 0.04,
      0.01,
    );
    if(platform.kind!=='moving')turf.material=terrainMaterial('grass');
    if (platform.kind !== 'moving') {
      for(const side of [-1,1])for(let i=0;i<Math.ceil(w/.55);i++){const x=-w/2+(i+.5)*w/Math.ceil(w/.55);ball(group,i%2?'#6bc332':'#8edb44',x,-.13,side*d/2,.23,1.1,.82,.55);}
      for (let i = 0; i < 4; i++)
        box(
          group,
          i % 2 ? '#e3ba8a' : '#bd8e64',
          -w / 2 + 0.45 + (i * (w - 0.9)) / 3,
          -0.5 - (i % 2) * 0.35,
          d / 2 + 0.005,
          0.42,
          0.16,
          0.025,
          0.01,
        );
    }
  }
  return group;
}

/** Bake static scenery by material, keeping actors and interactive objects separate. */
function batchScenery(scene: THREE.Scene, excluded: Set<THREE.Object3D>): void {
  scene.updateMatrixWorld(true);
  const batches = new Map<
    string,
    {
      material: THREE.Material;
      geometries: THREE.BufferGeometry[];
      cast: boolean;
      receive: boolean;
    }
  >();
  const originals: THREE.Mesh[] = [];
  const collect = (object: THREE.Object3D) => {
    if (excluded.has(object)) return;
    if (object instanceof THREE.Mesh && !Array.isArray(object.material) && !object.material.transparent) {
      const pos=object.getWorldPosition(new THREE.Vector3());
      // Regional batching keeps distant terrain out of the camera and shadow render passes.
      const key = `${object.material.id}-${object.castShadow}-${object.receiveShadow}-${Math.floor(pos.x/26)}-${Math.floor(pos.z/26)}`;
      if (!batches.has(key))
        batches.set(key, {
          material: object.material,
          geometries: [],
          cast: object.castShadow,
          receive: object.receiveShadow,
        });
      const geometry = object.geometry.index
        ? object.geometry.toNonIndexed()
        : object.geometry.clone();
      geometry.applyMatrix4(object.matrixWorld);
      batches.get(key)!.geometries.push(geometry);
      originals.push(object);
    }
    for (const child of object.children) collect(child);
  };
  collect(scene);
  for (const object of originals) object.removeFromParent();
  for (const batch of batches.values()) {
    const geometry = mergeGeometries(batch.geometries, false);
    if (!geometry) throw new Error('Could not batch scenery geometry');
    const combined = new THREE.Mesh(geometry, batch.material);
    combined.castShadow = batch.cast;
    combined.receiveShadow = batch.receive;
    scene.add(combined);
    for (const source of batch.geometries) source.dispose();
  }
}

export function createWorld(canvas: HTMLCanvasElement, platforms: Platform[]): WorldVisuals {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  const scene = new THREE.Scene();
  const skyCanvas=document.createElement('canvas');skyCanvas.width=256;skyCanvas.height=512;
  const sky=skyCanvas.getContext('2d')!;const skyGradient=sky.createLinearGradient(0,0,0,512);skyGradient.addColorStop(0,'#1677d1');skyGradient.addColorStop(.48,'#70d7ff');skyGradient.addColorStop(1,'#b4f2fa');sky.fillStyle=skyGradient;sky.fillRect(0,0,256,512);
  scene.background=new THREE.CanvasTexture(skyCanvas);scene.background.colorSpace=THREE.SRGBColorSpace;
  scene.fog = new THREE.Fog('#83d8ff', 28, 72);
  const camera = new THREE.PerspectiveCamera(43, innerWidth / innerHeight, 0.1, 160);
  scene.add(new THREE.HemisphereLight('#fff8db', '#5c9ad1', 2.4));
  const sun = new THREE.DirectionalLight('#fff2cf', 2.7);
  sun.position.set(-10, 22, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -19,
    right: 19,
    top: 19,
    bottom: -19,
    near: 1,
    far: 60,
  });
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.00015;
  sun.shadow.radius = 3;
  scene.add(sun,sun.target);
  const platformMeshes = new Map<string, THREE.Group>();
  for (const platform of platforms) platformMeshes.set(platform.id, makePlatform(scene, platform));

  tree(scene, -6.9, 0, -3.4, 1.15);
  tree(scene, 5.3, 0, -4.4, 0.95);
  tree(scene, -3.4, 1.15, -2.5, 0.75);
  tree(scene, -7.2, 0, 0.3, 0.65);
  tree(scene, 4.5, 0, 5.6, 0.8);
  tree(scene, 11.7, 1.4, -3.1, 0.47);
  const random = seeded(42);
  for (let i = 0; i < 62; i++) {
    const angle = random() * Math.PI * 2,
      radius = 3.6 + random() * 5;
    const x = Math.cos(angle) * radius,
      z = Math.sin(angle) * radius;
    if ((z < -0.6 && Math.abs(x) < 5.8) || Math.hypot(x + 5.9, z - 1.5) < 1) continue;
    flower(scene, x, 0.04, z, ['#fff3ce', '#ff72a7', '#ffd84a'][i % 3], 0.09 + random() * 0.07);
  }
  for (let i = 0; i < 24; i++) {
    const angle = random() * Math.PI * 2,
      radius = 6 + random() * 2.6;
    const x = Math.cos(angle) * radius,
      z = Math.sin(angle) * radius;
    if (z < -1 && Math.abs(x) < 5.5) continue;
    for (let j = 0; j < 3; j++) {
      const grass = mesh(
        new THREE.ConeGeometry(0.035, 0.22 + random() * 0.15, 3),
        '#739e5d',
        scene,
        x + j * 0.06,
        0.13,
        z,
      );
      grass.rotation.z = (j - 1) * 0.35;
    }
  }
  // A winding line of stepping stones hints at the first climb.
  for (const [x, z, angle] of [
    [-0.3, 4.1, 0.1],
    [-1, 3.3, -0.3],
    [-1.8, 2.4, 0.2],
    [-2.7, 1.5, -0.2],
  ]) {
    const stone = cylinder(scene, '#e1d3a6', x, 0.045, z, 0.33, 0.35, 0.09, 7);
    stone.scale.z = 0.7;
    stone.rotation.y = angle;
  }
  // Welcome sign: purely decorative and out of the player's path.
  const sign = new THREE.Group();
  sign.position.set(1.4, 0, 5.3);
  sign.rotation.y = 0.35;
  scene.add(sign);
  cylinder(sign, '#9d7950', 0, 0.45, 0, 0.055, 0.07, 0.9, 6);
  box(sign, '#f3dbaa', 0, 0.93, 0, 1.1, 0.55, 0.1, 0.04);
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(-0.3, -0.06);
  arrowShape.lineTo(0.05, -0.06);
  arrowShape.lineTo(0.05, -0.17);
  arrowShape.lineTo(0.32, 0);
  arrowShape.lineTo(0.05, 0.17);
  arrowShape.lineTo(0.05, 0.06);
  arrowShape.lineTo(-0.3, 0.06);
  arrowShape.closePath();
  mesh(new THREE.ShapeGeometry(arrowShape), palette.teal, sign, 0, 0.93, 0.06).rotation.z = Math.PI;
  // Landscape details follow the authored collision surfaces, not a background image.
  const waterfalls:THREE.Texture[]=[];
  for(const p of platforms.filter(p=>['orchard','waterfall','sky-garden','canopy','ravine','fern-grove','moon-meadow','star-garden'].includes(p.id))){
    for(const side of [-1,1]){tree(scene,p.x+side*(p.width*.33),p.y,p.z-p.depth*.29,.8);for(let i=0;i<4;i++)flower(scene,p.x+side*(p.width*.38),p.y,p.z-p.depth*.32+i*p.depth*.2,['#ff68a7','#ffe356','#fff7dd','#8edfff'][i],.15);}
    const c=document.createElement('canvas');c.width=128;c.height=256;const ctx=c.getContext('2d')!;
    const water=ctx.createLinearGradient(0,0,128,0);water.addColorStop(0,'#176fb800');water.addColorStop(.14,'#44caffda');water.addColorStop(.5,'#d7faff');water.addColorStop(.8,'#43c7f9');water.addColorStop(1,'#176fb800');ctx.fillStyle=water;ctx.fillRect(0,0,128,256);
    const r=seeded(951);for(let i=0;i<40;i++){ctx.fillStyle=i%2?'#ffffff77':'#0874d744';ctx.fillRect(r()*128,r()*256,1+r()*5,20+r()*95);}
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(1,2);waterfalls.push(tex);
    const fall=new THREE.Mesh(new THREE.PlaneGeometry(1.8,5),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false}));fall.position.set(p.x+p.width/2-.3,p.y-2.52,p.z);fall.rotation.y=Math.PI/2;scene.add(fall);
    for(let i=0;i<5;i++)ball(scene,'#c6f5ff',p.x+p.width/2-.3,p.y-4.9,p.z+(i-2)*.3,.24,1,.6,1);
  }
  // Distinct landmarks along the route, with clear walkable centers and decorative edges.
  for(const p of platforms.filter(p=>p.id==='canopy'||p.id==='fern-grove'||p.id==='moon-meadow'||p.id==='star-garden')){
    const random=seeded(p.id.length*1327);
    for(const side of [-1,1])for(let i=0;i<4;i++){const x=p.x+side*(p.width*.37),z=p.z-p.depth*.34+i*p.depth*.2;tree(scene,x,p.y,z,.65+random()*.48);for(let k=0;k<3;k++)flower(scene,x+side*.25,p.y,z+k*.26,['#ff5a9f','#ffdd55','#fff4ee'][k],.15+random()*.07);}
    for(let i=0;i<9;i++){const x=p.x+(random()-.5)*p.width*.65,z=p.z+(random()-.5)*p.depth*.75;const stone=ball(scene,'#e0c69b',x,p.y+.025,z,.15+random()*.16,1.5,.16,.8);stone.castShadow=false;}
  }
  for(const p of platforms.filter(p=>['ravine-lookout','moon-garden','moon-tower','star-gate'].includes(p.id))){
    for(const side of [-1,1]){const x=p.x+side*p.width*.34;for(let i=0;i<3;i++){const crystal=mesh(new THREE.OctahedronGeometry(.29+i*.11),['#65dfff','#bb8bff','#fff4a3'][i],scene,x,p.y+.42+i*.22,p.z-p.depth*.26);crystal.scale.y=1.65;crystal.rotation.z=side*.12;}}
  }
  // Distant forested ridges form a backdrop, outside the walkable course.
  for(let i=0;i<10;i++)for(const side of [-1,1]){
    const z=-i*22-8,x=side*(30+(i%3)*5),y=i*2.0-5;
    const ridge=ball(scene,['#56a9bd','#77c5be','#61a4c3'][i%3],x,y,z,5.4,1.1,2.0,1.05);ridge.castShadow=false;ridge.receiveShadow=false;
    const cap=ball(scene,'#79c891',x,y+6.4,z,4.15,1.0,.50,1.0);cap.castShadow=false;cap.receiveShadow=false;
  }
  const flag = new THREE.Group();
  flag.position.set(SUMMIT.x - 0.8, SUMMIT.y-1.1, SUMMIT.z + 0.3);
  scene.add(flag);
  cylinder(flag, palette.cream, 0, 1.15, 0, 0.035, 0.045, 2.3, 8);
  ball(flag, palette.gold, 0, 2.33, 0, 0.09);
  const flagMesh = mesh(new THREE.PlaneGeometry(0.7, 0.4), palette.red, flag, 0.36, 1.98, 0);
  (flagMesh.material as THREE.Material).side = THREE.DoubleSide;
  const bounce = new THREE.Group();
  bounce.position.set(BOUNCE.x, BOUNCE.y, BOUNCE.z);
  scene.add(bounce);
  cylinder(bounce, palette.cream, 0, 0.08, 0, 0.7, 0.78, 0.16, 16);
  const cap = ball(bounce, palette.red, 0, 0.22, 0, 0.65, 1, 0.35, 1);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ball(bounce, palette.cream, Math.cos(a) * 0.38, 0.4, Math.sin(a) * 0.38, 0.11, 1, 0.3, 1);
  }
  cap.name = 'bounce-cap';

  const coins = COINS.map((point) => {
    const group = new THREE.Group();
    group.position.set(point.x, point.y, point.z);
    scene.add(group);
    const coin = cylinder(group, palette.gold, 0, 0, 0, 0.24, 0.24, 0.09, 24);
    coin.rotation.x = Math.PI / 2;
    const inset = cylinder(group, '#e4a440', 0, 0, 0.051, 0.17, 0.17, 0.012, 24);
    inset.rotation.x = Math.PI / 2;
    box(group, '#ffe9a0', 0, 0, 0.065, 0.045, 0.2, 0.015, 0.006);
    return group;
  });
  const fragments = FRAGMENTS.map((point) => {
    const group = new THREE.Group();
    group.position.set(point.x, point.y, point.z);
    scene.add(group);
    mesh(starGeometry(0.38, 4), palette.gold, group);
    const ring = mesh(new THREE.TorusGeometry(0.58, 0.018, 5, 32), '#fff2bc', group);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.35;
    return group;
  });
  const star = new THREE.Group();
  star.position.set(SUMMIT.x, SUMMIT.y, SUMMIT.z);
  scene.add(star);
  mesh(starGeometry(0.65), palette.gold, star);
  for (const x of [-0.16, 0.16]) ball(star, palette.dark, x, 0.04, 0.2, 0.06, 0.7, 1.6, 0.4);
  const starRing = mesh(new THREE.TorusGeometry(1, 0.025, 6, 64), '#fff5cd', star);
  starRing.rotation.x = Math.PI / 2;
  starRing.position.y = -0.75;
  star.visible = false;
  const enemies = ENEMIES.map((enemy) => {
    const group = new THREE.Group();
    group.position.set(enemy.x, enemy.y, enemy.z);
    scene.add(group);
    ball(group, '#e59138', 0, 0.34, 0, 0.48, 1, 0.77, 0.86);
    ball(group, '#e0a268', 0, 0.6, -0.05, 0.32, 1.1, 0.5, 1);
    cylinder(group, '#65925f', 0, 0.79, -0.05, 0.05, 0.07, 0.19, 5);
    for (const x of [-0.18, 0.18]) {
      box(group, '#7e5a40', x, 0.08, 0.1, 0.25, 0.15, 0.33);
      ball(group, '#fff2cd', x * 0.8, 0.43, 0.34, 0.1, 1, 1, 0.3);
      ball(group, palette.dark, x * 0.8, 0.42, 0.37, 0.045, 0.8, 1.2, 0.4);
      const brow = box(group, '#7e5a40', x * 0.8, 0.54, 0.36, 0.17, 0.04, 0.04, 0.01);
      brow.rotation.z = x > 0 ? 0.25 : -0.25;
    }
    return group;
  });
  const clouds: THREE.Group[] = [];
  for (let i = 0; i < 15; i++) {
    const group = new THREE.Group();
    const angle = (i / 15) * Math.PI * 2;
    group.position.set(
      Math.cos(angle) * (18 + random() * 11),
      -5 + random() * 5,
      Math.sin(angle) * (18 + random() * 11),
    );
    group.scale.setScalar(1.3 + random() * 1.3);
    scene.add(group);
    clouds.push(group);
    for (let j = 0; j < 4; j++) {
      const cloud = ball(
        group,
        '#f0f3df',
        j * 0.9 - 1.3,
        Math.sin(j) * 0.3,
        0,
        0.95,
        1.1,
        0.65,
        0.8,
      );
      cloud.castShadow = false;
      cloud.receiveShadow = false;
    }
  }
  // Floating pebbles make the whole world feel like a miniature diorama.
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4;
    const pebble = ball(
      scene,
      '#cda879',
      Math.sin(a) * 8,
      -4.8 - random() * 2,
      Math.cos(a) * 7,
      0.18 + random() * 0.25,
      1,
      1.4,
      1,
    );
    pebble.rotation.z = a;
  }
  const heroes = ([0,1,2,3] as const).map(id => makeHero(scene,id));
  const hero = heroes[0];
  heroes.slice(1).forEach(h => { h.group.visible=false; h.shadow.visible=false; });
  const z = new THREE.Group(); scene.add(z);
  const zTail = new THREE.Group(); zTail.position.set(0,0,-0.20); z.add(zTail);
  ball(zTail,'#f47bac',0,0,-0.18,0.18,0.62,0.65,1.8);
  ball(z,'#ff9bca',0,0,0,0.24,1,0.73,1.15);
  ball(z,'#ffc3df',0,0.09,0.21,0.25,1.2,0.9,0.95);
  for(const side of [-1,1]) {
    for(let n=0;n<3;n++) {
      const gill=ball(z,'#f04996',side*(0.27+n*0.035),0.24-n*0.13,0.16,0.10,1.45,0.52,0.65);
      gill.rotation.z=side*(0.5-n*0.6);
    }
    ball(z,'#33233f',side*0.105,0.12,0.421,0.066,0.88,1.15,0.4);
    ball(z,'#ffffff',side*0.105-0.018,0.145,0.444,0.019);
    ball(z,'#ff82b8',side*0.16,0.028,0.408,0.05,1,0.53,0.25);
    for(const zz of [-0.09,0.10]) ball(z,'#ffacd1',side*0.18,-0.16,zz,0.073,1.35,0.65,0.9);
  }
  const mouth=mesh(new THREE.TorusGeometry(0.055,0.012,8,20,Math.PI),'#9e3b68',z,0,0.035,0.444); mouth.rotation.z=Math.PI;
  ball(z,'#2587eb',0,0.29,0.16,0.19,1.22,0.53,1);
  box(z,'#2587eb',0,0.263,0.32,0.31,0.047,0.22,0.022);
  mesh(starGeometry(0.056),'#ffd54f',z,0,0.32,0.335);
  batchScenery(
    scene,
    new Set<THREE.Object3D>([
      ...heroes.flatMap(h=>[h.group,h.shadow]),
      z,
      ...coins,
      ...fragments,
      star,
      ...enemies,
      bounce,
      ...clouds,
      platformMeshes.get('ferry')!,
      platformMeshes.get('surprise')!,
    ]),
  );
  return {
    renderer,
    scene,
    camera,
    sun,
    hero,
    heroes,
    z,
    zTail,
    waterfalls,
    coins,
    fragments,
    star,
    enemies,
    platforms: platformMeshes,
    bounce,
    clouds,
    flag,
    dustGeometry: new THREE.IcosahedronGeometry(0.07, 0),
  };
}

export function animateHero(
  hero: HeroVisual,
  speed: number,
  time: number,
  grounded: boolean,
  vertical: number,
): void {
  const stride = Math.sin(time * Math.min(20, speed * 3.3));
  hero.leftLeg.rotation.x = grounded ? stride * Math.min(0.8, speed * 0.12) : -0.35;
  hero.rightLeg.rotation.x = grounded ? -stride * Math.min(0.8, speed * 0.12) : 0.35;
  hero.leftArm.rotation.x = grounded ? -hero.leftLeg.rotation.x * 0.8 : -1.6;
  hero.rightArm.rotation.x = grounded ? -hero.rightLeg.rotation.x * 0.8 : -1.6;
  hero.leftArm.rotation.z = grounded ? -0.08 : -0.45;
  hero.rightArm.rotation.z = grounded ? 0.08 : 0.45;
  hero.model.position.y = grounded ? Math.abs(stride) * speed * 0.008 : 0;
  hero.model.rotation.x = grounded
    ? speed * 0.018
    : Math.max(-0.15, Math.min(0.15, vertical * 0.012));
}

/** Render the actual selectable models and the world diorama at native canvas resolution.
 * The same renderer is reused; portraits are not cropped photographs. */
export function renderMenuArt(world:WorldVisuals):void {
  const renderer=world.renderer;
  const priorSize=renderer.getSize(new THREE.Vector2());
  const ratio=renderer.getPixelRatio();
  const shadows=renderer.shadowMap.enabled;
  renderer.setPixelRatio(1);renderer.shadowMap.enabled=false;
  const studio=new THREE.Scene();
  const backdrop=document.createElement('canvas');backdrop.width=384;backdrop.height=448;const bc=backdrop.getContext('2d')!;const gradient=bc.createRadialGradient(192,165,14,192,200,270);gradient.addColorStop(0,'#91d9ff');gradient.addColorStop(.62,'#4088d6');gradient.addColorStop(1,'#1c356d');bc.fillStyle=gradient;bc.fillRect(0,0,384,448);studio.background=new THREE.CanvasTexture(backdrop);studio.background.colorSpace=THREE.SRGBColorSpace;
  studio.add(new THREE.HemisphereLight('#fff5df','#83b7ed',2.4));
  const key=new THREE.DirectionalLight('#fff1cf',3.1);key.position.set(-3,5,4);studio.add(key);
  const rim=new THREE.DirectionalLight('#e2b5ff',2);rim.position.set(3,2,-2);studio.add(rim);
  const camera=new THREE.PerspectiveCamera(32,384/448,.1,20);camera.position.set(.72,1.12,3.1);camera.lookAt(0,.73,0);
  renderer.setSize(384,448,false);
  document.querySelectorAll<HTMLCanvasElement>('.hero-portrait').forEach((canvas,i)=>{
    const model=world.heroes[i].model.clone(true);studio.add(model);
    canvas.width=384;canvas.height=448;
    model.rotation.y=-.15;
    renderer.render(studio,camera);canvas.getContext('2d')!.drawImage(renderer.domElement,0,0,384,448);studio.remove(model);
  });
  const mapCanvas=document.querySelector<HTMLCanvasElement>('#map-preview')!;
  const map=new THREE.Scene();map.background=new THREE.Color('#58c8ff');
  map.add(new THREE.HemisphereLight('#fff9de','#88bdff',2.5));
  const light=new THREE.DirectionalLight('#fff1bf',3);light.position.set(-5,14,8);map.add(light);
  const positions=[[-8,4],[-8,-3],[-2.65,-3],[2.65,-3],[8,-3],[7.7,4],[.3,4]];
  const colors=['#8edc39','#ad7cf1','#ffc95a','#31c7d8','#fd69b3','#65d1a1','#c4d9ff'];
  positions.forEach(([x,z],i)=>{
    const island=new THREE.Group();island.position.set(x,0,z);map.add(island);
    cylinder(island,'#a9683b',0,-.65,0,2.35,1.35,1.25,32);
    cylinder(island,colors[i],0,-.03,0,2.4,2.32,.16,48);
    for(let j=0;j<5;j++){const a=j*2.4;ball(island,colors[i],Math.cos(a)*1.8,-.12,Math.sin(a)*1.8,.48,1,.65,1);}
    if(i===0){tree(island,-.9,.05,-.6,.55);tree(island,1,.05,-.45,.46);box(island,'#f4b95e',0,.38,.25,1.1,.7,.9,.12);const roof=mesh(new THREE.ConeGeometry(.85,.65,4),'#e84b43',island,0,1.0,.25);roof.rotation.y=Math.PI/4;}
    if(i===1){for(let j=0;j<6;j++){const gem=mesh(new THREE.OctahedronGeometry(.35+j*.06),'#b893ff',island,Math.sin(j*2)*.9,.6,Math.cos(j*2)*.9);gem.scale.y=2.2;}}
    if(i===2||i===6){for(const dx of [-.75,.75]){cylinder(island,i===2?'#d8873b':'#f5e6ff',dx,.7,-.3,.29,.4,1.4,16);mesh(new THREE.ConeGeometry(.43,.55,16),i===2?'#e34d30':'#ec67af',island,dx,1.65,-.3);}box(island,'#e6c19b',0,.55,-.3,1.2,1.1,.7,.07);}
    if(i===3){for(let j=0;j<7;j++)ball(island,['#ff94c9','#76e4f8','#faca75'][j%3],Math.cos(j)*1.3,.45,Math.sin(j)*1.3,.22,1,2.4,1);ball(island,'#ffc1df',0,.35,0,.56,1.3,.8,1);}
    if(i===4){for(let j=0;j<5;j++)cylinder(island,['#ffdf4a','#b07bff','#ff6eaa'][j%3],(j-2)*.48,.25+j*.10,-.25,.25,.3,.5+j*.2,18);}
    if(i===5){for(const dx of [-1,1])cylinder(island,'#e5a049',dx,.8,-.3,.07,.1,1.6,12);box(island,'#f3bc6e',0,1.6,-.3,2.1,.12,.12,.05);cylinder(island,'#d99242',0,.8,-.3,.04,.04,1.6,10);box(island,'#f8d090',0,.2,.6,2.8,.22,.3,.06);}
    for(let j=0;j<5;j++)flower(island,Math.cos(j*2.1)*1.7,.05,Math.sin(j*2.1)*1.7,'#fff1b2',.11);
  });
  for(let i=1;i<positions.length;i++){const a=positions[i-1],b=positions[i];for(let j=1;j<9;j++){const t=j/9;ball(map,'#ffe79b',a[0]+(b[0]-a[0])*t,.10,a[1]+(b[1]-a[1])*t,.115);}}
  const mapCamera=new THREE.OrthographicCamera(-11.6,11.6,6.45,-6.45,.1,100);mapCamera.position.set(0,23,16);mapCamera.lookAt(0,0,0);mapCamera.updateMatrixWorld(true);
  positions.forEach(([x,z],i)=>{const anchor=new THREE.Vector3(x,0,z+1.65).project(mapCamera);const node=document.querySelector<HTMLElement>('.node-'+i);if(node){node.style.setProperty('--map-x',THREE.MathUtils.clamp((anchor.x+1)*50,13,87)+'%');node.style.setProperty('--map-y',THREE.MathUtils.clamp((1-anchor.y)*50,12,76)+'%');}});
  renderer.setSize(1440,800,false);renderer.render(map,mapCamera);mapCanvas.getContext('2d')!.drawImage(renderer.domElement,0,0,1440,800);
  map.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose();});
  renderer.shadowMap.enabled=shadows;renderer.setPixelRatio(ratio);renderer.setSize(priorSize.x,priorSize.y,false);
}
