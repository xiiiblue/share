import * as T from './vendor/three.module.min.js';

export const scene=new T.Scene(), camera=new T.PerspectiveCamera(67,1,.045,340);
export const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
document.querySelector('#view').prepend(renderer.domElement);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
renderer.shadowMap.needsUpdate=true;
scene.fog=new T.FogExp2(0xffeedc,.0104);
scene.add(new T.HemisphereLight(0xfffaff,0xf3ded8,1.82));
const sun=new T.DirectionalLight(0xffecd0,2.16);
sun.position.set(-43,65,40);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-71,right:71,top:62,bottom:-62,near:1,far:186});
sun.shadow.mapSize.set(2048,2048);
sun.shadow.bias=-.00026;
sun.shadow.normalBias=.035;
scene.add(sun);
export const pi=Math.PI, rnd=(()=>{let seed=731;return ()=>((seed=seed*16807%2147483647)/2147483647)})();
export const pick=a=>a[Math.floor(rnd()*a.length)];
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const walls=[],shops=[];
export const block=(x,z,w,d)=>walls.push({x,z,w:w/2,d:d/2});
export function clear(x,z,r=.29){
 return Math.abs(x)<60.5-r&&z>-38+r&&z<40-r&&!walls.some(b=>Math.abs(x-b.x)<r+b.w&&Math.abs(z-b.z)<r+b.d)
}
export function group(parent,x=0,y=0,z=0,angle=0){
 const g=new T.Group();parent?.add(g);g.position.set(x,y,z);g.rotation.y=angle;return g
}
const cube=new T.BoxGeometry(), sphere=new T.DodecahedronGeometry(.5,0),smooth=new T.SphereGeometry(.5,12,8);
const cylinders=new Map();
const paint=new T.MeshLambertMaterial({vertexColors:true});
const matCache=new Map();
function part(g,geo,c,x,y,z,w,h,d){
 let mat=c;
 if(!mat.isMaterial){
  if(!matCache.has(c))matCache.set(c,new T.MeshLambertMaterial({color:c}));
  mat=matCache.get(c)
 }
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
}
export const box=(g,c,x,y,z,w,h,d)=>part(g,cube,c,x,y,z,w,h,d);
export const ball=(g,c,x,y,z,w,h=w,d=w,round=false)=>part(g,round?smooth:sphere,c,x,y,z,w,h,d);
export function cyl(g,c,x,y,z,r,h,top=r,n=12){
 const k=top/r+','+n;
 if(!cylinders.has(k))cylinders.set(k,new T.CylinderGeometry(top/r,1,1,n));
 return part(g,cylinders.get(k),c,x,y,z,r,h,r)
}
// 合并同一物体的纯色小零件，外层保留足够小的分区做视锥裁剪。
export function bake(g,shadow=true){
 const vertices=[],normals=[],colors=[],idx=[],parts=[];
 const m=new T.Matrix4(),normal=new T.Matrix3(),v=new T.Vector3();
 g.updateWorldMatrix(true,true);
 const inv=g.matrixWorld.clone().invert();
 g.traverse(o=>{
  if(!o.isMesh||o.material.map||o.material.vertexColors||o.material.isMeshBasicMaterial)return;
  m.multiplyMatrices(inv,o.matrixWorld);normal.getNormalMatrix(m);
  const {position,normal:n}=o.geometry.attributes,base=vertices.length/3,c=o.material.color;
  for(let i=0;i<position.count;i++){
   v.fromBufferAttribute(position,i).applyMatrix4(m);vertices.push(v.x,v.y,v.z);
   v.fromBufferAttribute(n,i).applyNormalMatrix(normal);normals.push(v.x,v.y,v.z);
   colors.push(c.r,c.g,c.b)
  }
  const a=o.geometry.index;
  for(let i=0;i<(a?a.count:position.count);i++)idx.push(base+(a?a.array[i]:i));
  parts.push(o)
 });
 for(const o of parts)o.removeFromParent();
 if(!vertices.length)return g;
 const geo=new T.BufferGeometry();
 for(const [k,a] of [['position',vertices],['normal',normals],['color',colors]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3));
 geo.setIndex(idx);
 const mesh=new T.Mesh(geo,paint);mesh.receiveShadow=mesh.castShadow=shadow;g.add(mesh);
 return g
}
export function texture(w,h,draw){
 const a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h);
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const flat=new T.PlaneGeometry();
export function plane(g,map,x,y,z,w,h,lit=true){
 const mat=lit?new T.MeshLambertMaterial({map}):new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
 const m=part(g,flat,mat,x,y,z,w,h,1);m.receiveShadow=lit;return m
}
const shade=texture(64,64,c=>{
 const grad=c.createRadialGradient(32,32,0,32,32,32);
 grad.addColorStop(0,'#281d29a6');grad.addColorStop(.53,'#301b2966');grad.addColorStop(1,'#371c2300');c.fillStyle=grad;c.fillRect(0,0,64,64)
});
export function shadow(g,x,z,w,d,y=.035){
 const m=plane(g,shade,x,y,z,w,d,false);m.rotation.x=-pi/2;return m
}
export function sign(g,name,x,y,z,w,h,bg,fg='#fff7da'){
 const map=texture(768,128,(c,W,H)=>{
  c.fillStyle=bg;c.fillRect(0,0,W,H);
  c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(10,9,W-20,H-18);
  c.font='bold 67px Georgia,serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=fg;c.fillText(name,W/2,67,690)
 });
 return plane(g,map,x,y,z,w,h)
}
export const iron=0x263e45, wood=0x97553b,oak=0xca8654,cream=0xffedc8,leaf=0x40834d;
export function plant(g,x,y,z,s=1,flowers=false){
 cyl(g,0xc36640,x,y+.2*s,z,.165*s,.4*s,.25*s);
 cyl(g,0xea865b,x,y+.38*s,z,.27*s,.08*s);
 for(let i=0;i<6;i++){
  const m=ball(g,pick([0x468c4a,0x276852,0x9caf49]),x+.14*s*Math.sin(i),y+.62*s,z+.13*s*Math.cos(i),.21*s,.65*s,.16*s);
  m.rotation.z=Math.sin(i)*.61;m.rotation.x=-Math.cos(i)*.5;
  if(flowers)ball(g,pick([0xff6172,0xf24574,0xffcc49]),m.position.x,y+.92*s,m.position.z,.19*s)
 }
}
function ground(g,x,z,w,d,color,tile){
 const map=texture(256,256,(c,W,H)=>{
  c.fillStyle=color;c.fillRect(0,0,W,H);
  if(tile){
   for(let y=0;y<8;y++)for(let x=-1;x<8;x++){
    c.fillStyle='rgba(105,71,47,'+(rnd()*.13)+')';c.fillRect(x*32+y%2*16,y*32,31,31)
   }
  }
  for(let i=0;i<9000;i++){
   c.fillStyle=rnd()<.5?'#16142313':'#fffdec17';c.fillRect(rnd()*W,rnd()*H,1.6,1.6)
  }
 });
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(w/4,d/4);
 const o=plane(g,map,x,tile?.015:-.075,z,w,d);o.rotation.x=-pi/2
}
function tree(g,x,z,h=4.9,palm=false){
 block(x,z,.52,.52);
 cyl(g,wood,x,h*.45,z,.18,h*.9,.105);
 shadow(g,x,z,3,2);
 if(palm){
  for(let i=0;i<12;i++){
   const a=group(g,x,h*.91,z,i*2.4);
   const l=ball(a,pick([0x37764b,0x769d37,0x528838]),0,.28,1,.72,.24,2.7);
   l.rotation.x=(i%3-1)*.38;
   ball(a,0x85533b,0,0,.17,.36)
  }
 }else{
  for(let i=0;i<9;i++){
   const x0=x+Math.cos(i*2.4)*1.05,z0=z+Math.sin(i*2.4);
   ball(g,pick([0x4a864a,0x658f3f,0x93ad48]),x0,h-i%3*.47,z0,2.5,2.4,2.2).rotation.y=i;
   if(i%3===0)cyl(g,wood,(x+x0)/2,h*.68,(z+z0)/2,.095,1.86,.055).rotation.z=(x-x0)*.55
  }
 }
}
function lamp(g,x,z){
 cyl(g,iron,x,1.85,z,.075,3.7,.048);cyl(g,iron,x,.4,z,.16,.8,.11);
 cyl(g,iron,x,3.57,z,.16,.16,.22,6);cyl(g,0xffedaf,x,3.88,z,.19,.5,.27,6);
 cyl(g,iron,x,4.25,z,.36,.29,.04,6);ball(g,iron,x,4.45,z,.12);block(x,z,.24,.24)
}
export function bench(g,x,z,angle=0){
 const seat=group(g,x,0,z,angle);
 for(let i=0;i<3;i++)box(seat,oak,0,.51,(i-1)*.19,1.9,.085,.17);
 for(let i=0;i<2;i++)box(seat,wood,0,.81+i*.17,-.27,1.9,.14,.075);
 for(let i of [-.74,.74]){
  box(seat,iron,i,.5,-.26,.08,1,.08);box(seat,iron,i,.24,.2,.08,.48,.08)
 }
 block(x,z,1.9,.6)
}
export function streets(){
 const g=group(scene);
 ground(g,0,0,124,82,'#69676b',false);
 for(const x of [-36,0,36])for(const z of [-16,16]){
  ground(g,x,z,27.4,23.4,'#edddc4',true);
  box(g,0xc3b7a0,x,-.08,z,27.45,.17,23.45);
  for(const a of [-1,1]){
   for(let j=-13;j<=13;j++)box(g,0xf8ecd3,x+j,.026,z+a*11.57,.983,.065,.28);
   for(let j=-11;j<=11;j++)box(g,0xf8ecd3,x+a*13.57,.026,z+j,.28,.065,.983);
   lamp(g,x+a*12.95,z+a*10.7);
   tree(g,x+a*12.8,z-a*8,4.6,z>0);
  }
 }
 for(let z of [-32,0,32]){
  for(let x=-60;x<=60;x+=4)if(Math.abs(x%36)!==16&&Math.abs(x%36)!==20)box(g,0xffedbd,x,-.065,z,1.85,.01,.087);
  for(let x of [-54,-18,18,54])for(let s of [-1,1])for(let j=-3;j<=3;j++){
   box(g,cream,x+j*.98,-.06,z+s*6,.53,.01,2.3);
   box(g,cream,x+s*6,-.06,z+j*.98,2.3,.01,.53)
  }
 }
 for(let x of [-54,-18,18,54])for(let z=-27;z<=27;z+=4)if(Math.abs(z)>6)box(g,cream,x,-.065,z,.085,.01,1.85);
 ground(g,0,38.9,124,5.2,'#edd6b6',true);
 for(const x of [-60,60])ground(g,x,0,3.6,73,'#f0dec9',true);
 ground(g,0,-37.6,124,2.6,'#f0dec9',true);
 for(let i=-56;i<=56;i+=8){
  tree(g,i,39.65,5+rnd()*2,true);lamp(g,i+3.8,39.8);
  bench(g,i+2,39.3,pi);
 }
 for(const x of [-48,-24,24,48])for(const z of [-37,37])lamp(g,x,z);
 for(const z of [-38.5,40.65])box(g,cream,0,.37,z,123,.85,.6);
 for(const x of [-61,61])box(g,cream,x,.35,1,.5,.85,79);
 // 花园的喷水池
 for(const k of [-1,1]){
  for(const j of [-1,1]){
   box(g,0x759450,k*7,.035,16+j*5,7,.05,6);
   tree(g,k*8,16+j*6,5.4,true);
   tree(g,k*5,16+j*4,4.6);
   for(let i=0;i<8;i++)ball(g,i%3?0x6c993f:0xe66999,k*(4+i*.72),.4,16+j*7.6,1.1,.81,.87);
   bench(g,k*7,16+j*1.45,j>0?pi:0)
  }
 }
 cyl(g,cream,0,.26,16,3,.52,3,32);
 cyl(g,0x30b9cd,0,.54,16,2.82,.06,2.82,32);
 cyl(g,cream,0,1.1,16,.44,1.2,.26);
 cyl(g,cream,0,1.8,16,.33,.5,1.28,24);cyl(g,0x89e7eb,0,2.07,16,1.2,.04);
 for(let i=0;i<12;i++)cyl(g,0xbaf3f7,1.15*Math.sin(i*pi/6),1.32,16+1.15*Math.cos(i*pi/6),.035,1.49);
 ball(g,0xffc269,0,2.53,16,.76);block(0,16,6,6);
 bake(g)
}
export function coast(){
 const sky=new T.Mesh(new T.SphereGeometry(270,32,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 v;void main(){
    vec3 n=normalize(v);float t=smoothstep(-.05,.52,n.y);
    vec3 c=mix(vec3(1.,.93,.78),vec3(.32,.72,.97),pow(t,.55));
    c=mix(c,vec3(.095,.39,.82),max(n.y-.46,0.));
    gl_FragColor=vec4(c,1.);}`
 }));sky.renderOrder=-20;scene.add(sky);
 const g=group(scene);
 box(g,0x249fb5,0,-1.3,0,480,.6,480);
 for(let j=0;j<500;j++)box(g,pick([0x94e9e0,0x4dcbd0,0x77d3cd]),rnd()*200-100,-.99,42+rnd()*49,rnd()*3,.03,.094);
 for(let i=0;i<16;i++){
  let x=rnd()*180-90,z=50+rnd()*42;
  cyl(g,cream,x,-.67,z,1.1,.98,1.7,8).scale.x*=2.5;
  box(g,wood,x,3.5,z,.12,8.9,.12);
  for(let j=0;j<15;j++)box(g,i%3?cream:0xf0734e,x+1.36-j*.088,j*.44+.51,z,2.76-j*.174,.47,.092)
 }
 for(let i=0;i<25;i++){
  const a=i*2.4,x=140*Math.cos(a),z=140*Math.sin(a),h=rnd()*29+14;
  ball(g,0x639b89,x,0,z,89,h,82);
  for(let j=0;j<4;j++)ball(g,0xfff8e9,x+j*6,h+14+j%2*2,z+j*4,18,5+j,18)
 }
 for(let i=0;i<125;i++){
  const x=rnd()*180-90,z=-49-rnd()*45,h=6+(-z-49)*.38+rnd()*9;
  box(g,pick([0xffe9c6,0xe3afa0,0xffd070,0xf9e6d2]),x,h/2,z,7,h,7);
  box(g,0xb45838,x,h,z,7.5,.85,7.5);
  for(let j=0;j<h/3;j++)for(let k of [-2,0,2])box(g,0x517080,x,h-1.8-j*3,z+3.54,1,1.6,.1)
 }
 for(let s of [-1,1])for(let i=0;i<10;i++){
  const h=4+rnd()*8;
  ball(g,0x5e905a,74*s,0,-40+i*6,18,h,12);
  box(g,pick([cream,0xe8be81,0xffd3aa]),74*s,7,-40+i*6,8,h,7);
  box(g,0xb86436,74*s,7+h/2,-40+i*6,8.2,.7,7.4);
  for(let j=0;j<3;j++)for(let k of [-1,1]){
   box(g,cream,69.95*s,7+h/2-2.5*j-1.4,-40+i*6+1.36*k,.14,1.99,1.56);
   box(g,0x436674,69.84*s,7+h/2-2.5*j-1.4,-40+i*6+1.36*k,.14,1.74,1.28)
  }
  for(let j=0;j<5;j++)ball(g,pick([0x59844a,0x87ac5a,0x527f60]),64*s,2+rnd()*2,-40+i*6+j,4.5,4,4)
 }
 for(let x of [-52,-34,31,51]){
  const s=x<0?-1:1;
  for(let k=0;k<5;k++)ball(g,0x759357,x+k*s,1.4,-41,4.6,5,4.6)
 }
 const x=43,z=68;
 ball(g,0x696860,x,-1,z,22,6,18);
 for(let i=0;i<5;i++)cyl(g,i%2?0xb73c35:cream,x,3.4+i*3,z,2.7-i*.23,3,2.47-i*.23);
 cyl(g,iron,x,17.1,z,2.6,.36);cyl(g,0xffe483,x,18.25,z,1.65,2);
 cyl(g,0xb33935,x,20,z,2.2,1.7,0);
 bake(g,false)
}
