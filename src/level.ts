/** Coordinates use Y-up. A platform's y is its walkable top surface. */
export interface Platform {
  id: string;
  x: number;
  y: number;
  z: number;
  width: number;
  depth: number;
  thickness: number;
  radius?: number;
  kind?: 'island' | 'grass' | 'moving' | 'block' | 'bridge';
}
export interface Point {
  x: number;
  y: number;
  z: number;
}

export const SPAWN: Point = { x: 0, y: 0, z: 5.7 };
export const SUMMIT: Point = { x: 8, y: 23.9, z: -195 };
// Authoring data: all heights are collision tops, in world units.
export const LONG_ROUTE: readonly Platform[] = [
  {
    "id": "canopy-bridge",
    "x": 8.7,
    "y": 8.4,
    "z": -54,
    "width": 2.8,
    "depth": 10.2,
    "thickness": 0.35,
    "kind": "bridge"
  },
  {
    "id": "canopy",
    "x": 8.7,
    "y": 8.4,
    "z": -65,
    "width": 9,
    "depth": 13,
    "thickness": 2.5,
    "kind": "grass"
  },
  {
    "id": "canopy-east",
    "x": 15,
    "y": 9.5,
    "z": -66,
    "width": 4,
    "depth": 4,
    "thickness": 2.4,
    "kind": "grass"
  },
  {
    "id": "canopy-lookout",
    "x": 20.2,
    "y": 10.5,
    "z": -66,
    "width": 5,
    "depth": 5,
    "thickness": 2.4,
    "kind": "grass"
  },
  {
    "id": "canopy-turn",
    "x": 20.2,
    "y": 10.5,
    "z": -72,
    "width": 3.5,
    "depth": 4,
    "thickness": 1.7,
    "kind": "grass"
  },
  {
    "id": "ravine-bridge",
    "x": 20.2,
    "y": 10.5,
    "z": -80,
    "width": 2.8,
    "depth": 13.2,
    "thickness": 0.35,
    "kind": "bridge"
  },
  {
    "id": "ravine",
    "x": 20.2,
    "y": 10.5,
    "z": -91,
    "width": 9,
    "depth": 10,
    "thickness": 3.1,
    "kind": "grass"
  },
  {
    "id": "ravine-west",
    "x": 13.7,
    "y": 11.5,
    "z": -91,
    "width": 3.8,
    "depth": 3.6,
    "thickness": 2.1,
    "kind": "grass"
  },
  {
    "id": "ravine-west-2",
    "x": 8.4,
    "y": 12.5,
    "z": -91,
    "width": 3.5,
    "depth": 3.5,
    "thickness": 2.5,
    "kind": "grass"
  },
  {
    "id": "ravine-lookout",
    "x": 2.7,
    "y": 13.5,
    "z": -91,
    "width": 5.4,
    "depth": 5.5,
    "thickness": 3,
    "kind": "grass"
  },
  {
    "id": "fern-bridge",
    "x": 2.7,
    "y": 13.5,
    "z": -99,
    "width": 2.8,
    "depth": 11.7,
    "thickness": 0.35,
    "kind": "bridge"
  },
  {
    "id": "fern-grove",
    "x": 2.7,
    "y": 13.5,
    "z": -112,
    "width": 10,
    "depth": 15.5,
    "thickness": 3.3,
    "kind": "grass"
  },
  {
    "id": "fern-step",
    "x": 2.7,
    "y": 14.5,
    "z": -123,
    "width": 3.2,
    "depth": 3.8,
    "thickness": 2.3,
    "kind": "grass"
  },
  {
    "id": "fern-step-2",
    "x": -1,
    "y": 15.5,
    "z": -128,
    "width": 3.2,
    "depth": 3.8,
    "thickness": 2.3,
    "kind": "grass"
  },
  {
    "id": "fern-step-3",
    "x": -5,
    "y": 16.5,
    "z": -132,
    "width": 3.6,
    "depth": 3.8,
    "thickness": 2.3,
    "kind": "grass"
  },
  {
    "id": "moon-garden",
    "x": -10.2,
    "y": 17.5,
    "z": -134,
    "width": 6,
    "depth": 6.5,
    "thickness": 3.1,
    "kind": "grass"
  },
  {
    "id": "moon-bridge",
    "x": -10.2,
    "y": 17.5,
    "z": -143,
    "width": 2.8,
    "depth": 12.7,
    "thickness": 0.35,
    "kind": "bridge"
  },
  {
    "id": "moon-meadow",
    "x": -10.2,
    "y": 17.5,
    "z": -155,
    "width": 10,
    "depth": 12.5,
    "thickness": 3.3,
    "kind": "grass"
  },
  {
    "id": "moon-east",
    "x": -3.4,
    "y": 18.5,
    "z": -155,
    "width": 3.8,
    "depth": 3.8,
    "thickness": 2.2,
    "kind": "grass"
  },
  {
    "id": "moon-east-2",
    "x": 2.1,
    "y": 19.5,
    "z": -155,
    "width": 3.8,
    "depth": 3.8,
    "thickness": 2.4,
    "kind": "grass"
  },
  {
    "id": "moon-tower",
    "x": 8,
    "y": 20.5,
    "z": -155,
    "width": 7.6,
    "depth": 7.2,
    "thickness": 3.5,
    "kind": "grass"
  },
  {
    "id": "final-bridge",
    "x": 8,
    "y": 20.5,
    "z": -165,
    "width": 2.8,
    "depth": 14.899999999999999,
    "thickness": 0.35,
    "kind": "bridge"
  },
  {
    "id": "star-garden",
    "x": 8,
    "y": 20.5,
    "z": -179,
    "width": 12,
    "depth": 14.6,
    "thickness": 3.5,
    "kind": "grass"
  },
  {
    "id": "star-steps",
    "x": 8,
    "y": 21.65,
    "z": -188.2,
    "width": 4,
    "depth": 4.2,
    "thickness": 2.8,
    "kind": "grass"
  },
  {
    "id": "star-gate",
    "x": 8,
    "y": 22.8,
    "z": -194,
    "width": 7.2,
    "depth": 6.8,
    "thickness": 4,
    "kind": "grass"
  }
];
export const LONG_FRAGMENT_PLATFORMS = ["canopy-bridge","canopy","canopy-east","canopy-lookout","canopy-turn","ravine-bridge","ravine","ravine-west","ravine-west-2","ravine-lookout","fern-bridge","fern-grove","fern-step","fern-step-2","fern-step-3","moon-garden","moon-bridge","moon-meadow","moon-east","moon-east-2","moon-tower","final-bridge","star-garden","star-steps","star-gate"] as const;
// The original garden is the opening area; the expedition continues north.
export const EXPEDITION: readonly Platform[] = [
  {id:'bridge-garden',x:0.3,y:5.55,z:-11.6,width:2.1,depth:6.1,thickness:0.35,kind:'bridge'},
  {id:'orchard',x:0.3,y:5.55,z:-18,width:8,depth:7,thickness:2.1,kind:'grass'},
  {id:'river-hop',x:0.3,y:6.4,z:-25,width:4.2,depth:4.3,thickness:1.8,kind:'grass'},
  {id:'bridge-river',x:0.3,y:6.4,z:-29.2,width:1.7,depth:5.1,thickness:0.35,kind:'bridge'},
  {id:'waterfall',x:0.3,y:6.4,z:-34,width:7,depth:5,thickness:3.1,kind:'grass'},
  {id:'cliff-step',x:4.5,y:7.4,z:-34,width:3,depth:3.7,thickness:2.4,kind:'grass'},
  {id:'cliff-top',x:8.7,y:8.4,z:-34,width:4.2,depth:5,thickness:3.1,kind:'grass'},
  {id:'bridge-sky',x:8.7,y:8.4,z:-39.5,width:1.9,depth:6.5,thickness:0.35,kind:'bridge'},
  {id:'sky-garden',x:8.7,y:8.4,z:-46,width:8,depth:7,thickness:3,kind:'grass'},
  {id:'secret-orchard',x:-6,y:6.4,z:-18,width:3.5,depth:4,thickness:1.7,kind:'grass'},
  {id:'secret-river',x:4.6,y:7.4,z:-25,width:2.6,depth:2.6,thickness:1.8,kind:'grass'},
  {id:'secret-sky',x:14.4,y:9.4,z:-46,width:3,depth:4,thickness:2,kind:'grass'},
  ...LONG_ROUTE,
];
export const PLATFORMS: readonly Platform[] = [
  {
    id: 'home',
    x: 0,
    y: 0,
    z: 0,
    width: 18.6,
    depth: 18.6,
    radius: 9.3,
    thickness: 3.8,
    kind: 'island',
  },
  {
    id: 'garden',
    x: -4.5,
    y: 1.15,
    z: -1.2,
    width: 4.2,
    depth: 4.2,
    thickness: 1.5,
    kind: 'grass',
  },
  { id: 'step', x: -0.9, y: 1.5, z: -2.3, width: 2.2, depth: 2.2, thickness: 1.8, kind: 'grass' },
  { id: 'middle', x: 1.5, y: 2.85, z: -4.2, width: 4, depth: 3.5, thickness: 3.15, kind: 'grass' },
  { id: 'upper', x: -1.9, y: 4.2, z: -6, width: 3.4, depth: 2.7, thickness: 4.5, kind: 'grass' },
  {
    id: 'summit',
    x: 0.3,
    y: 5.55,
    z: -7.4,
    width: 2.6,
    depth: 2.5,
    thickness: 5.85,
    kind: 'grass',
  },
  {
    id: 'little-island',
    x: 11,
    y: 1.4,
    z: -3.7,
    width: 3.2,
    depth: 3.2,
    radius: 1.6,
    thickness: 2.3,
    kind: 'island',
  },
  {
    id: 'ferry',
    x: 8.35,
    y: 0.65,
    z: -3.7,
    width: 1.9,
    depth: 1.9,
    thickness: 0.4,
    kind: 'moving',
  },
  { id: 'surprise', x: 2.5, y: 2.6, z: 1.4, width: 1, depth: 1, thickness: 1, kind: 'block' },
  ...EXPEDITION,
];
export const COINS: readonly Point[] = [
  { x: -1.9, y: 0.7, z: 4.8 },
  { x: -3.7, y: 0.7, z: 4 },
  { x: -5.5, y: 0.7, z: 2.5 },
  { x: -5.6, y: 1.85, z: -0.2 },
  { x: -3.7, y: 1.85, z: -2.2 },
  { x: -0.9, y: 2.2, z: -2.3 },
  { x: 1.1, y: 3.55, z: -3.5 },
  { x: 2.4, y: 3.55, z: -4.7 },
  { x: -1.5, y: 4.9, z: -5.8 },
  { x: 0.3, y: 6.25, z: -7.2 },
  { x: 4.7, y: 0.7, z: 3.6 },
  { x: 6.5, y: 0.7, z: 1.3 },
  { x: 7.1, y: 0.7, z: -2.8 },
  { x: 10.8, y: 2.1, z: -2.9 },
  { x: 2.5, y: 3.45, z: 1.4 },
  ...EXPEDITION.flatMap(p => p.kind==='bridge'
    ? [{x:p.x,y:p.y+.7,z:p.z+1.6},{x:p.x,y:p.y+.7,z:p.z},{x:p.x,y:p.y+.7,z:p.z-1.6}]
    : [{x:p.x-.6,y:p.y+.7,z:p.z},{x:p.x+.6,y:p.y+.7,z:p.z},{x:p.x,y:p.y+.7,z:p.z+.6},{x:p.x,y:p.y+.7,z:p.z-.6}]),
];
export const COIN_TOTAL=COINS.length;
export const FRAGMENTS: readonly Point[] = [
  { x: -5.3, y: 2.05, z: -1.7 },
  { x: 11.3, y: 2.3, z: -4.1 },
  { x: -2.4, y: 5.1, z: -6.1 },
  { x: .3, y: 6.45, z: -18 },
  { x: .3, y: 7.3, z: -25 },
  { x: .3, y: 7.3, z: -34 },
  { x: 8.7, y: 9.3, z: -46 },
  ...LONG_FRAGMENT_PLATFORMS.map(id=>{const p=LONG_ROUTE.find(p=>p.id===id)!;return {x:p.x,y:p.y+.9,z:p.z};}),
];
export const FRAGMENT_TOTAL = FRAGMENTS.length;
export const CHECKPOINTS: Readonly<Record<number,Point>> = {
  2:{x:-1.9,y:4.2,z:-5.7},
  3:{x:.3,y:5.55,z:-18},
  4:{x:.3,y:6.4,z:-25},
  5:{x:.3,y:6.4,z:-34},
  6:{x:8.7,y:8.4,z:-46},
  ...Object.fromEntries(LONG_FRAGMENT_PLATFORMS.map((id,i)=>{const p=LONG_ROUTE.find(p=>p.id===id)!;return [i+7,{x:p.x,y:p.y,z:p.z}];})),
};
export const BOUNCE: Point = { x: -5.9, y: 0.02, z: 1.5 };
export const ENEMIES = [
  { x: 3.8, y: 0, z: 2.3, axis: 'x' as const, distance: 1.3, speed: 0.8 },
  { x: -4.5, y: 1.15, z: -0.4, axis: 'x' as const, distance: 1.15, speed: 1 },
  {x:2.7,y:5.55,z:-18,axis:'z' as const,distance:1.6,speed:1.1},
  {x:-1.4,y:6.4,z:-34,axis:'z' as const,distance:1.4,speed:1.3},
  {x:11,y:8.4,z:-46,axis:'z' as const,distance:2,speed:1.4},
  {x:6.4,y:8.4,z:-47.5,axis:'z' as const,distance:1.1,speed:1.7},
  ...LONG_ROUTE.filter(p=>p.kind==='grass' && p.width>=6).map((p,i)=>({x:p.x+(p.id==='moon-tower'?1:i%2===0?1:-1)*p.width*.37,y:p.y,z:p.id==='moon-tower'?p.z-1:p.z,axis:'z' as const,distance:p.id==='moon-tower'?1:Math.min(2.8,p.depth*.25),speed:1.3+i*.11})),
];

export function createPlatforms(): Platform[] {
  return PLATFORMS.map((p) => ({ ...p }));
}
export function animatePlatforms(platforms: Platform[], time: number): void {
  const ferry = platforms.find((p) => p.id === 'ferry');
  if (ferry) ferry.x = 8.45 + Math.sin(time * 0.8) * 0.65;
}

export interface RouteWaypoint extends Point { jump: boolean }
/** Test route mirrors a player walking to the edge and jumping to a safe landing area.
 * Does not change the level, grant items, or bypass player physics. */
export function longRouteWaypoints(): RouteWaypoint[][] {
  let prior: Platform = PLATFORMS.find(p=>p.id==='sky-garden')!;
  return LONG_ROUTE.map(p=>{
    const dx=p.x-prior.x,dz=p.z-prior.z,dist=Math.hypot(dx,dz);
    const ux=dx/dist,uz=dz/dist;
    const exit=Math.min(Math.abs(ux)>1e-6?prior.width/2/Math.abs(ux):Infinity,Math.abs(uz)>1e-6?prior.depth/2/Math.abs(uz):Infinity);
    const entry=Math.min(Math.abs(ux)>1e-6?p.width/2/Math.abs(ux):Infinity,Math.abs(uz)>1e-6?p.depth/2/Math.abs(uz):Infinity);
    const needsJump=p.y>prior.y+.06 || dist>exit+entry+.06;
    const route:RouteWaypoint[]=[];
    if(needsJump){
      const a=Math.max(0,exit-.85),b=Math.max(0,entry-.85);
      if(a>.25)route.push({x:prior.x+ux*a,y:prior.y,z:prior.z+uz*a,jump:false});
      route.push({x:p.x-ux*b,y:p.y,z:p.z-uz*b,jump:true});
    }
    if(!needsJump&&dist>12)route.push({x:(p.x+prior.x)/2,y:p.y,z:(p.z+prior.z)/2,jump:false});
    route.push({x:p.x,y:p.y,z:p.z,jump:false});
    prior=p;
    return route;
  });
}
