import * as T from 'three';
import {block,mesh,rock,hut,height} from './world.ts';
export type Piece={x:number,z:number,type:number,rotation?:number};
export const pieces=[
 {name:'Hus',icon:'🏠',wood:5,stone:0,radius:2},
 {name:'Bod',icon:'🏪',wood:4,stone:0,radius:2},
 {name:'Gjerde',icon:'🪵',wood:2,stone:0,radius:1.7},
 {name:'Mur',icon:'🧱',wood:1,stone:3,radius:1.7},
 {name:'Port',icon:'🚪',wood:4,stone:2,radius:1.7},
 {name:'Vakttårn',icon:'🏰',wood:7,stone:5,radius:2},
 {name:'Flagg',icon:'🚩',wood:3,stone:1,radius:1},
 {name:'Plattform',icon:'🔲',wood:3,stone:0,radius:1.7}
];
export function snap(value:number){return Math.round(value/4)*4}
export function candidate(x:number,z:number,facing:number,type:number,rotation:number):Piece{return {x:snap(x+Math.sin(facing)*6),z:snap(z+Math.cos(facing)*6),type,rotation}}
export function invalid(p:Piece,existing:Piece[],wood:number,stone:number):string|null{const spec=pieces[p.type];if(!spec)return 'Ukjent byggedel';if(wood<spec.wood||stone<spec.stone)return 'Du trenger mer ressurser';if(Math.hypot(p.x,p.z)>27)return 'Bygg på hovedøya';if(existing.some(e=>Math.hypot(e.x-p.x,e.z-p.z)<3.6)||Math.hypot(p.x+7,p.z+8)<4||Math.hypot(p.x+12,p.z+5)<4||Math.hypot(p.x-12,p.z-12)<3||Math.hypot(p.x+4,p.z+5)<2.5)return 'Plassen er opptatt';return null}
export function createPiece(parent:T.Object3D,p:Piece){const g=new T.Group();g.position.set(p.x,height(p.x,p.z),p.z);g.rotation.y=p.rotation||0;parent.add(g);const timber=0xab6940,light=0xe0ad65,stone=0x96a7a1,dark=0x6a6a63;
 if(p.type===0){const m=hut(g,0,0);m.position.y=0;m.rotation.y=0;}
 else if(p.type===1){block(g,timber,0,.35,0,3.2,.7,3);for(const a of [-1.3,1.3])for(const b of [-1.1,1.1])block(g,light,a,1.5,b,.24,3,.24);block(g,0x287b85,0,3,0,3.6,.35,3.4);block(g,dark,0,1,1,2.7,.6,.8)}
 else if(p.type===2||p.type===3){const masonry=p.type===3;for(let i=0;i<4;i++){const x=-1.5+i;block(g,masonry?stone:timber,x,masonry?.8:.95,0,.91,masonry?1.6:1.9,.75);block(g,masonry?dark:light,x,masonry?1.7:1.98,0,.87,.2,.85)}if(masonry){block(g,dark,0,.25,0,4,.22,.9);block(g,dark,0,1.08,0,4,.09,.8)}else block(g,light,0,.8,.43,4,.18,.12)}
 else if(p.type===4){for(const x of [-1.55,1.55]){block(g,stone,x,1.25,0,.8,2.5,.9);block(g,dark,x,2.55,0,1,.23,1.1)}block(g,timber,0,2.45,0,2.5,.5,.58);for(const x of [-.75,.75])block(g,light,x,1.05,.12,1.37,1.8,.24)}
 else if(p.type===5){for(const x of [-1.25,1.25])for(const z of [-1.25,1.25]){block(g,stone,x,.45,z,.7,.9,.7);block(g,timber,x,2.7,z,.36,5.4,.36)}block(g,light,0,4.12,0,3.5,.45,3.5);for(const x of [-1.55,1.55])block(g,stone,x,4.75,0,.3,1.2,3.6);for(const z of [-1.55,1.55])block(g,stone,0,4.75,z,3.6,1.2,.3);const roof=mesh(new T.ConeGeometry(2.55,1.35,4),0x286f75,g,0,6.1,0);roof.rotation.y=Math.PI/4;for(let i=0;i<7;i++)block(g,light,0,.45+i*.53,1.6,1.3,.16,.19);}
 else if(p.type===6){block(g,stone,0,.18,0,1.7,.36,1.7);block(g,timber,0,1.9,0,.19,3.8,.19);block(g,0xdd9d46,.75,3.25,0,1.5,1,.08);block(g,0xf9d780,.75,3.25,.06,.24,.24,.08)}
 else if(p.type===7){block(g,timber,0,.35,0,4,.7,4);for(let i=0;i<5;i++)block(g,light,0,.73,-1.6+i*.8,3.8,.15,.7)}
 return g;
}
export const nodes=[[-9,10,'wood'],[12,5,'wood'],[-17,-12,'wood'],[18,-9,'wood'],[-20,4,'stone'],[17,13,'stone'],[7,-19,'stone'],[-12,19,'stone'],[-65,-46,'wood'],[-75,-35,'stone'],[65,-16,'wood'],[77,-3,'stone']] as const;
export function createNode(parent:T.Object3D,x:number,z:number,kind:'wood'|'stone'){const g=new T.Group();g.position.set(x,height(x,z),z);parent.add(g);if(kind==='wood'){const t=mesh(new T.CylinderGeometry(.45,.7,3.1,7),0x875633,g,0,1.55,0);for(const [a,b,c] of [[0,3.2,0],[-.7,2.95,.1],[.6,3.1,-.3]]){const crown=mesh(new T.IcosahedronGeometry(1.3,0),0x539f56,g,a,b,c);crown.scale.set(1.3,.9,1.1)}block(g,0xffd88a,0,.55,.53,.5,.21,.09)}else{rock(g,0,.65,0,1.18,0x748c95);rock(g,.7,.4,.2,.7,0xa3b5b2);rock(g,-.55,.34,.5,.58,0x869e9d);const c=mesh(new T.OctahedronGeometry(.36),0x67cad4,g,.3,.92,.47);c.rotation.z=.4}return g}
export function createGuard(parent:T.Object3D){const g=new T.Group();parent.add(g);block(g,0x965c42,0,.8,0,1.15,1.25,.8);block(g,0xddb37b,0,1.72,0,.95,.68,.76);block(g,0x624753,0,2.1,0,1.06,.24,.9);for(const x of [-.2,.2])block(g,0xfaf0c4,x,1.77,.39,.13,.14,.05);for(const x of [-.72,.72])block(g,0xb87546,x,.85,0,.4,.7,.44);block(g,0x56858a,0,.9,.44,.65,.65,.15);return g}
// Solid player-built walls, towers and houses; gates and platforms are passable.
export function blockedByPiece(x:number,z:number,p:Piece){if(![0,1,2,3,5].includes(p.type))return false;const dx=x-p.x,dz=z-p.z,a=p.rotation||0,localX=dx*Math.cos(a)-dz*Math.sin(a),localZ=dx*Math.sin(a)+dz*Math.cos(a);return Math.abs(localX)<2.25&&Math.abs(localZ)<([2,3].includes(p.type)?.82:1.95)}
