import * as T from 'three';
export const islands = [
 {name:'Hovedøya',x:0,z:0,r:35,c:0x8cb75a,high:6},
 {name:'Fruktøya',x:-67,z:-40,r:19,c:0x53b75b,high:4},
 {name:'Isøya',x:58,z:-84,r:17,c:0xb9e6e8,high:7},
 {name:'Himmeløya',x:-3,z:-92,r:17,c:0x9ebf7f,high:5},
 {name:'Skatteøya',x:70,z:-9,r:20,c:0x96b061,high:4},
 {name:'Mørkeøya',x:-72,z:42,r:17,c:0x346d62,high:5},
 {name:'Monsterøya',x:60,z:63,r:22,c:0x91715f,high:13},
 {name:'Tempeløya',x:-22,z:78,r:20,c:0x92b36d,high:5}
];
export function rng(seed:number){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
export function height(x:number,z:number){let h=-1.1; for(const i of islands){const dx=x-i.x,dz=z-i.z,d=Math.hypot(dx,dz)/i.r;if(d<1){const f=1-d*d;const relief=(Math.sin(dx*.15)*Math.cos(dz*.17)+1)*.5;let a=.4+f*(1.15+i.high*relief*.52); if(i.name==='Himmeløya')a+=10; h=Math.max(h,a)}}return h}
export const material=(c:number)=>new T.MeshStandardMaterial({color:c,roughness:0.87});
const mats=new Map<number,T.MeshStandardMaterial>();
export function mat(c:number){if(!mats.has(c))mats.set(c,material(c));return mats.get(c)!}
export function mesh(g:T.BufferGeometry,c:number,parent:T.Object3D,x=0,y=0,z=0){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);parent.add(m);return m}
const box=new T.BoxGeometry(1,1,1),sphere=new T.IcosahedronGeometry(1,1),cyl=new T.CylinderGeometry(.75,1,1,8),cone=new T.ConeGeometry(1,1,7);
export function block(p:T.Object3D,c:number,x:number,y:number,z:number,sx:number,sy:number,sz:number){const m=mesh(box,c,p,x,y,z);m.scale.set(sx,sy,sz);return m}
export function rock(p:T.Object3D,x:number,y:number,z:number,s:number,c=0x87938a){const m=mesh(sphere,c,p,x,y,z);m.scale.set(s,s*.72,s*.8);m.rotation.y=x;return m}
export function palm(p:T.Object3D,x:number,z:number,scale=1,dark=false){const y=height(x,z),g=new T.Group();p.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);const trunk=mesh(cyl,0x927050,g,0,2.05,0);trunk.scale.set(.32,4.1,.32);trunk.rotation.z=.12;for(let j=0;j<7;j++){const a=j*Math.PI*2/7;const leaf=mesh(sphere,dark?0x245e50:0x339a63,g,Math.cos(a)*1.16,4.15,Math.sin(a)*1.16);leaf.scale.set(1.65,.22,.53);leaf.rotation.y=-a;leaf.rotation.z=-.18;}rock(g,-.2,3.78,0,.34,0x795138);return g}
export function hut(p:T.Object3D,x:number,z:number,variant=0){const g=new T.Group();g.position.set(x,height(x,z),z);p.add(g);block(g,0xb77741,0,1.15,0,3.35,2.3,3.1);block(g,0x563f2b,0,.8,1.57,.72,1.6,.08);block(g,0x8de4e3,1.03,1.48,1.58,.67,.65,.09);const roof=mesh(new T.ConeGeometry(2.7,1.8,4),variant?0xd78b42:0xac5136,g,0,2.95,0);roof.rotation.y=Math.PI/4;block(g,0xe3b77c,0,.12,0,4.1,.25,3.9);return g}
export function chest(p:T.Object3D,x:number,z:number){const g=new T.Group();g.position.set(x,height(x,z),z);p.add(g);block(g,0x7b4629,0,.38,0,1.3,.75,.9);block(g,0xa76532,0,.85,0,1.35,.26,.94);for(const a of [-.48,.48])block(g,0xe8c254,a,.49,.47,.13,.85,.06);block(g,0xffdc69,0,.48,.49,.24,.27,.12);return g}
export function fruit(p:T.Object3D,x:number,z:number,c:number){const g=new T.Group();g.position.set(x,height(x,z)+.8,z);p.add(g);const body=mesh(sphere,c,g);body.scale.set(.58,.67,.58);const ring=mesh(new T.TorusGeometry(.47,.035,5,16),0xffe7ab,g,0,0,0);ring.rotation.x=Math.PI/2;const stem=mesh(cyl,0x6a7134,g,0,.64,0);stem.scale.set(.08,.32,.08);const leaf=mesh(sphere,0x6ec65a,g,.25,.69,0);leaf.scale.set(.33,.08,.15);return g}
function terrain(i:typeof islands[number],scene:T.Scene){const n=40,segments=64,verts:number[]=[],colors:number[]=[],idx:number[]=[];const greens=new T.Color(i.c),sand=new T.Color(i.name==='Isøya'?0xe8faff:0xe8c78c);for(let j=0;j<=n;j++){const d=j/n;for(let k=0;k<=segments;k++){const a=k/segments*2*Math.PI;const x=i.x+Math.cos(a)*i.r*d,z=i.z+Math.sin(a)*i.r*d;const y=d===1?(i.name==='Himmeløya'?10:0.05):height(x,z);verts.push(x,y,z);const color=greens.clone().lerp(sand,T.MathUtils.smoothstep(d,.76,.98));color.multiplyScalar(.95+.05*Math.sin(x*1.1+z));colors.push(color.r,color.g,color.b);if(j<n&&k<segments){const q=j*(segments+1)+k;idx.push(q,q+segments+1,q+1,q+1,q+segments+1,q+segments+2)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));scene.add(m);if(i.name==='Himmeløya'){const b=mesh(new T.ConeGeometry(i.r*.95,15,12),0x847b65,scene,i.x,3,i.z);b.rotation.z=Math.PI;}else{let rim=mesh(new T.CircleGeometry(i.r+2,64),0x77d9cf,scene,i.x,.035,i.z);rim.rotation.x=-Math.PI/2;}}
export function createWorld(scene:T.Scene){const rand=rng(12);const sea=mesh(new T.PlaneGeometry(850,850),0x2baebf,scene,0,0,0);sea.rotation.x=-Math.PI/2;sea.material=new T.MeshStandardMaterial({color:0x2797a7,roughness:.37,metalness:.15});for(const i of islands){terrain(i,scene);for(let j=0;j<(i.r>25?34:15);j++){const a=rand()*6.28,d=Math.sqrt(rand())*i.r*.83,x=i.x+Math.cos(a)*d,z=i.z+Math.sin(a)*d;if(i.name==='Hovedøya'&&Math.abs(x)<14&&Math.abs(z)<15)continue;if(i.name==='Isøya')rock(scene,x,height(x,z)+.7,z,1+rand()*2,0xe0f4ff);else if(i.name==='Monsterøya')rock(scene,x,height(x,z)+.7,z,1+rand()*2,0x70595b);else palm(scene,x,z,.75+rand()*.5,i.name==='Mørkeøya');}for(let j=0;j<9;j++){const a=rand()*6.28,d=i.r*(.58+rand()*.29);const x=i.x+Math.cos(a)*d,z=i.z+Math.sin(a)*d;rock(scene,x,height(x,z)+.25,z,.45+rand()*.8)}}
 // Village and landmarks
 hut(scene,-7,-8);hut(scene,-12,-5,1);for(let j=0;j<8;j++){const x=4+j*.9,z=9;block(scene,0xb99462,x,height(x,z)+.2,z,.8,.4,.5)}
 const temple=islands[7];for(let j=0;j<4;j++)for(let k=0;k<3;k++){const x=temple.x-5+j*3,z=temple.z-3+k*3;if(k===1&&j!==0&&j!==3)continue;block(scene,0xaaa38a,x,height(x,z)+2,z,.8,4,.8)}block(scene,0xc3b99a,temple.x, height(temple.x,temple.z)+4,temple.z,11,1,8);
 const v=islands[6];mesh(new T.ConeGeometry(6,10,9),0x654653,scene,v.x,height(v.x,v.z)+3,v.z);mesh(new T.SphereGeometry(1.8,12,8),0xff6a33,scene,v.x,height(v.x,v.z)+7.3,v.z);
 const t=islands[4];for(let j=0;j<8;j++){const a=j*Math.PI/7;rock(scene,t.x+Math.cos(a)*4,height(t.x,t.z)+Math.sin(a)*4,t.z-4,1.8,0x6d8987)}
 // Handcrafted settlement details: a beach landing, stone path, crates and cloth pennants.
 for(let i=0;i<9;i++){const x=0,z=12+i*1.75;const slab=block(scene,0xdbba78,x,height(x,z)+.06,z,2.65,.16,1.48);slab.rotation.y=Math.sin(i)*.07;}
 for(let i=0;i<7;i++){const z=28+i*1.65;block(scene,0xb9804a,0,.56,z,3.9,.28,1.54);if(i%2===0)for(const x of [-1.7,1.7])block(scene,0x795435,x,-.25,z,.36,1.6,.36);}
 for(const [x,z] of [[-5,10],[8,10],[-10,-2],[5,-11]]){block(scene,0xbb824c,x,height(x,z)+.45,z,.9,.9,.9);block(scene,0x7e5739,x,height(x,z)+.85,z,1,.13,1)}
 for(const [x,z] of [[-3,15],[3,15]]){const y=height(x,z);block(scene,0x8a613c,x,y+1.65,z,.15,3.3,.15);block(scene,0x327c85,x+.45,y+2.75,z,.9,.7,.07)}
 // Small ocean glints, batched.
 const waves=new T.InstancedMesh(new T.PlaneGeometry(.2,2.6),new T.MeshBasicMaterial({color:0xb4e6dc,transparent:true,opacity:.32,side:T.DoubleSide}),150);const dummy=new T.Object3D();for(let j=0;j<150;j++){const x=(rand()-.5)*275,z=(rand()-.5)*275;dummy.position.set(x,.06,z);dummy.rotation.set(-Math.PI/2,0,rand()*6.28);dummy.updateMatrix();waves.setMatrixAt(j,dummy.matrix)}scene.add(waves);
}
