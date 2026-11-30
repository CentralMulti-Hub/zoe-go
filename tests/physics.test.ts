import { describe, expect, it } from 'vitest';
import { createBody, MOTION, stepPlayer } from '../src/physics';
import type { MoveInput } from '../src/physics';
import { createPlatforms, SPAWN, EXPEDITION, FRAGMENTS, FRAGMENT_TOTAL, COINS, COIN_TOTAL, LONG_ROUTE, longRouteWaypoints } from '../src/level';
import type { Platform } from '../src/level';

const idle: MoveInput = { x: 0, z: 0, jumpPressed: false, jumpHeld: false, run: false };
const floor: Platform[] = [{ id: 'home', x: 0, y: 0, z: 0, width: 100, depth: 100, thickness: 4 }];
const tick = (
  body: ReturnType<typeof createBody>,
  input: Partial<MoveInput> = {},
  n = 1,
  platforms = floor,
) => {
  for (let i = 0; i < n; i++)
    stepPlayer(
      body,
      { ...idle, ...input, jumpPressed: i === 0 && !!input.jumpPressed },
      platforms,
      1 / 120,
    );
};

describe('player movement', () => {
  it('rests on the surface without sinking or drifting', () => {
    const body = createBody(SPAWN);
    tick(body, {}, 1200);
    expect(body.position).toEqual(SPAWN);
    expect(body.grounded).toBe(true);
  });
  it('normalizes diagonals and reaches the same speed as cardinal movement', () => {
    const straight = createBody(SPAWN),
      diagonal = createBody(SPAWN);
    tick(straight, { x: 1 }, 120);
    tick(diagonal, { x: 1, z: 1 }, 120);
    expect(Math.hypot(diagonal.velocity.x, diagonal.velocity.z)).toBeCloseTo(MOTION.walk, 3);
    expect(Math.hypot(straight.velocity.x, straight.velocity.z)).toBeCloseTo(
      Math.hypot(diagonal.velocity.x, diagonal.velocity.z),
      6,
    );
  });
  it('supports variable jump height, a second jump, and no third jump', () => {
    const short = createBody(SPAWN),
      held = createBody(SPAWN);
    tick(short, { jumpPressed: true });
    tick(held, { jumpPressed: true, jumpHeld: true });
    tick(short, {}, 24);
    tick(held, { jumpHeld: true }, 24);
    expect(held.position.y).toBeGreaterThan(short.position.y + 0.4);
    tick(held, { jumpPressed: true, jumpHeld: true });
    expect(held.jumps).toBe(2);
    tick(held, { jumpHeld: true }, 5);
    const velocity = held.velocity.y;
    tick(held, { jumpPressed: true, jumpHeld: true });
    expect(held.velocity.y).toBeLessThan(velocity);
    tick(held, {}, 180);
    expect(held.position.y).toBe(0);
    expect(held.jumps).toBe(0);
  });
  it('allows a coyote jump shortly after leaving a ledge', () => {
    const body = createBody({ x: 0, y: 2, z: 0 });
    body.grounded = false;
    body.coyote = 0.09;
    tick(body, { jumpPressed: true, jumpHeld: true });
    expect(body.jumps).toBe(1);
    expect(body.velocity.y).toBeGreaterThan(10);
  });
  it('lands on a raised platform and blocks its side below the top', () => {
    const ledge: Platform = { id: 'ledge', x: 2, y: 1.5, z: 0, width: 2, depth: 3, thickness: 1.5 };
    const body = createBody({ x: 0, y: 0, z: 0 });
    tick(body, { x: 1 }, 120, [...floor, ledge]);
    expect(body.position.x).toBeLessThan(0.7);
    body.position.x = 2;
    body.position.y = 3;
    body.velocity.y = -2;
    body.grounded = false;
    tick(body, {}, 60, [...floor, ledge]);
    expect(body.position.y).toBe(1.5);
    expect(body.platformId).toBe('ledge');
  });
  it('reports a question block hit from below', () => {
    const platforms = createPlatforms(),
      block = platforms.find((p) => p.id === 'surprise')!;
    const body = createBody({ x: block.x, y: 0, z: block.z });
    let bumped = false;
    for (let i = 0; i < 60; i++) {
      const event = stepPlayer(
        body,
        { ...idle, jumpPressed: i === 0, jumpHeld: true },
        platforms,
        1 / 120,
      );
      if (event.bumped === 'surprise') bumped = true;
    }
    expect(bumped).toBe(true);
    expect(body.position.y).toBe(0);
  });
  it('can jump all the way up the authored staircase', () => {
    // Simulate the same controls as gameplay, including landing between hops.
    const platforms = createPlatforms();
    const body = createBody({ x: -0.9, y: 0, z: 0.3 });
    const route = [
      { x: -0.9, y: 1.5, z: -2.3 },
      { x: 1.5, y: 2.85, z: -4.2 },
      { x: -1.9, y: 4.2, z: -6 },
      { x: 0.3, y: 5.55, z: -7.4 },
    ];
    for (const target of route) {
      let arrived = false;
      for (let i = 0; i < 360; i++) {
        const dx = target.x - body.position.x,
          dz = target.z - body.position.z,
          length = Math.hypot(dx, dz);
        stepPlayer(
          body,
          {
            x: length > 0.12 ? dx / Math.max(1, length) : 0,
            z: length > 0.12 ? dz / Math.max(1, length) : 0,
            jumpPressed: i === 0 || i === 38,
            jumpHeld: i < 80,
            run: false,
          },
          platforms,
          1 / 120,
        );
        if (body.grounded && Math.abs(body.position.y - target.y) < 0.01 && length < 0.5) {
          arrived = true;
          break;
        }
      }
      expect(
        arrived,
        `unreachable platform at ${JSON.stringify(target)}; player ${JSON.stringify(body.position)}`,
      ).toBe(true);
    }
  });
});

describe('Vale da Vovó expansion',()=>{
 it('has consistent collectibles and safe landing surfaces for every fragment',()=>{
  expect(FRAGMENTS.length).toBe(FRAGMENT_TOTAL);expect(COINS.length).toBe(COIN_TOTAL);
  expect(EXPEDITION.filter(p=>p.kind==='bridge').length).toBeGreaterThanOrEqual(7);
  expect(LONG_ROUTE.filter(p=>p.kind==='bridge').every(p=>p.width>=2.8)).toBe(true);
  const platforms=createPlatforms();
  for(const fragment of FRAGMENTS)expect(platforms.some(p=>Math.abs(p.x-fragment.x)<=p.width/2&&Math.abs(p.z-fragment.z)<=p.depth/2&&fragment.y>p.y&&fragment.y-p.y<1.3)).toBe(true);
 });
});

it('can walk and double-jump through every new expedition landing using real fixed-step physics',()=>{
 const platforms=createPlatforms();
 const body=createBody({x:8.7,y:8.4,z:-46});
 for(const [index,route] of longRouteWaypoints().entries()){
  for(const target of route){
   let arrived=false;
   for(let i=0;i<1200;i++){
    const dx=target.x-body.position.x,dz=target.z-body.position.z,d=Math.hypot(dx,dz);
    if(d<.32&&body.grounded&&Math.abs(body.position.y-target.y)<.08){arrived=true;break;}
    stepPlayer(body,{x:d>.12?dx/Math.max(.6,d):0,z:d>.12?dz/Math.max(.6,d):0,jumpPressed:target.jump&&(i===0||i===38),jumpHeld:target.jump&&i<100,run:false},platforms,1/120);
   }
   expect(arrived,`route ${LONG_ROUTE[index].id}: ${JSON.stringify(target)} -> ${JSON.stringify(body.position)}`).toBe(true);
  }
 }
});

it('Moon Tower keeps its one-unit climb and a reachable wide landing from the eastern steps',()=>{
 const platforms=createPlatforms();
 const from=platforms.find(p=>p.id==='moon-east-2')!;
 const tower=platforms.find(p=>p.id==='moon-tower')!;
 expect(tower.y-from.y).toBeCloseTo(1);
 expect(tower.x-tower.width/2-(from.x+from.width/2)).toBeLessThan(.25);
 for(const offset of [-.5,0,.5]){
  const body=createBody({x:from.x+from.width/2-.85,y:from.y,z:from.z+offset});
  let landed=false;
  for(let i=0;i<360;i++){
   const dx=tower.x-body.position.x,dz=tower.z-body.position.z,d=Math.hypot(dx,dz);
   stepPlayer(body,{x:d>.12?dx/Math.max(.6,d):0,z:d>.12?dz/Math.max(.6,d):0,jumpPressed:i===0||i===38,jumpHeld:i<108,run:false},platforms,1/120);
   if(body.grounded&&body.platformId==='moon-tower'&&d<.5){landed=true;break;}
  }
  expect(landed,JSON.stringify(body.position)).toBe(true);
 }
});
