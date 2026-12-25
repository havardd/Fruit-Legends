import * as T from 'three';
import {block,mesh,rock} from './world.ts';
export function createHero(scene:T.Scene){const root=new T.Group();scene.add(root);const body=new T.Group();root.add(body);
 // Original, distinct island explorer: teal vest, coral scarf, amber boots, swept violet hair.
 const torso=mesh(new T.CapsuleGeometry(.42,.48,5,10),0x167e88,body,0,1.29,0);
 const belt=block(body,0x304c59,0,.95,0,.84,.18,.54);block(body,0xe7b34e,0,.95,.29,.21,.17,.09);
 const head=mesh(new T.SphereGeometry(.58,16,12),0xd9a575,body,0,2.16,0);head.scale.set(.92,1,.9);
 const hair=mesh(new T.SphereGeometry(.61,12,8,0,Math.PI*2,0,Math.PI*.56),0x433b67,body,0,2.26,0);hair.rotation.z=-.16;
 for(let j=0;j<4;j++){const h=mesh(new T.ConeGeometry(.22,.55,5),0x433b67,body,-.35+j*.22,2.64,.01);h.rotation.z=-.5;}
 for(const x of [-.19,.19]){const e=mesh(new T.SphereGeometry(.095,10,8),0xf9f6e8,body,x,2.16,.482);e.scale.y=1.2;mesh(new T.SphereGeometry(.052,8,6),0x273441,body,x,2.16,.55)}
 const smile=mesh(new T.TorusGeometry(.14,.025,5,12,Math.PI),0x713f37,body,0,2.03,.48);smile.rotation.z=Math.PI;
 block(body,0xf17357,0,1.76,0,.84,.19,.65);const scarf=block(body,0xf17357,-.35,1.54,-.36,.23,.56,.11);scarf.rotation.z=-.35;
 const arms:T.Group[]=[],legs:T.Group[]=[];
 for(const side of [-1,1]){const a=new T.Group();a.position.set(side*.54,1.58,0);body.add(a);mesh(new T.CapsuleGeometry(.15,.43,4,8),0xd9a575,a,0,-.35,0);mesh(new T.SphereGeometry(.19,10,8),0xf2ae76,a,0,-.73,0);arms.push(a);
 const l=new T.Group();l.position.set(side*.24,.86,0);body.add(l);mesh(new T.CapsuleGeometry(.17,.37,4,8),0x344f68,l,0,-.27,0);const b=block(l,0xf0a74b,0,-.66,.08,.37,.34,.51);legs.push(l)}
 const cloud=new T.Group();root.add(cloud);for(let j=0;j<7;j++){const a=j*6.28/7;const p=mesh(new T.SphereGeometry(.48,10,8),j%2?0xd2c2ff:0xf1edff,cloud,Math.cos(a)*.7,-.12,Math.sin(a)*.55);p.scale.set(1.15,.55,1)}cloud.visible=false;
 const shade=mesh(new T.CircleGeometry(.85,24),0x316f61,root);shade.rotation.x=-Math.PI/2;shade.position.y=.03;shade.material.color.setHex(0x183d39);shade.material.transparent=true;shade.material.opacity=.23;shade.material.depthWrite=false;
 return {root,body,arms,legs,cloud,shade,torso,belt};
}
