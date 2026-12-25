import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three';
import {createWorld,islands,height,fruit,chest,hut} from '../src/world.ts';
import {createHero} from '../src/hero.ts';
test('eight distinct islands, centers above ocean and all inside game bounds',()=>{assert.equal(islands.length,8);assert.equal(new Set(islands.map(x=>x.name)).size,8);for(const i of islands){assert.ok(height(i.x,i.z)>0);assert.ok(i.x>-106&&i.x<106&&i.z>-117&&i.z<105)}assert.ok(height(100,100)<0);assert.ok(height(0,-92)>10)});
test('world generates valid Three.js mesh geometry',()=>{const s=new T.Scene();createWorld(s);let count=0;s.traverse(o=>{if(o instanceof T.Mesh){count++;const a=o.geometry.getAttribute('position');assert.ok(a.count>0);assert.ok(Array.from(a.array).every(Number.isFinite))}});assert.ok(count>100)});
test('initial collectibles, building and character renderable hierarchy',()=>{const s=new T.Scene();const hero=createHero(s);assert.equal(hero.arms.length,2);assert.equal(hero.legs.length,2);assert.equal(hero.cloud.visible,false);for(const p of [[0,4],[8,1],[-67,-40],[70,-14]])assert.ok(height(...p)>0);assert.ok(fruit(s,0,4,0xff0000).children.length>0);assert.ok(chest(s,70,-14).children.length>0);assert.ok(hut(s,4,9).children.length>0)});
