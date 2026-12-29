import * as T from './vendor/three.module.min.js';
import {scene,camera,renderer,group,box,ball,cyl,bake,pi,clamp,rnd} from './world.js';
import {people,hurt,alarm} from './citizens.js?v=2';

export const weapons=['空手','小刀','手枪','AK-47'];
export const actions=['出拳','挥刀','开火','连射'];
const delay=[.42,.51,.32,.127];
const view=new T.Scene(),eye=new T.PerspectiveCamera(65,1,.02,6);
view.add(new T.HemisphereLight(0xfff6e2,0xc7dfe5,2.1));
const sun=new T.DirectionalLight(0xffeace,2);
sun.position.set(-3,4,2);view.add(sun);
const steel=0x344052,black=0x202433,wood=0xb45d32,skin=0xe3a273,shirt=0x156967;
function hand(g,x,y,z){
 const wrist=group(g,x,y,z);
 cyl(wrist,shirt,0,-.144,.147,.084,.28,.068).rotation.x=-.83;
 cyl(wrist,0xfff2d3,0,-.073,.071,.073,.048).rotation.x=-.83;
 ball(wrist,skin,0,0,0,.152,.15,.179);
 for(let i=0;i<4;i++)ball(wrist,skin,(i-1.5)*.032,.044,-.038,.047,.081,.096);
 ball(wrist,skin,-.063,.021,.015,.051,.077,.119)
}
function weapon(id){
 const g=group(view);
 hand(g,0,0,0);
 if(id===1){
  const knife=group(g,0,.025,-.041);knife.rotation.x=-.67;knife.rotation.z=.22;
  cyl(knife,wood,0,0,0,.028,.254);
  box(knife,steel,0,.102,0,.122,.023,.046);
  box(knife,0xc3d5df,0,.213,0,.064,.207,.018);
  box(knife,0xfaffff,-.03,.214,0,.012,.21,.019);
  cyl(knife,0xe4eef3,0,.359,0,.037,.097,0,4).scale.z=.009
 }
 if(id===2){
  box(g,black,0,.044,-.035,.067,.207,.076).rotation.x=-.18;
  box(g,steel,0,.125,-.105,.078,.08,.286);
  box(g,black,0,.161,-.105,.06,.009,.273);
  for(let s of [-1,1]){
   box(g,black,.024*s,.172,.018,.019,.022,.028);
   for(let j=0;j<6;j++)box(g,black,.04*s,.123,.018-j*.012,.004,.051,.006)
  }
  box(g,0xffc45b,0,.175,-.224,.012,.021,.012)
 }
 if(id===3){
  box(g,wood,0,.048,.084,.071,.105,.205).rotation.x=.18;
  box(g,black,0,.095,-.087,.094,.112,.348);
  cyl(g,steel,0,.146,-.079,.046,.303).rotation.x=pi/2;
  box(g,black,0,.196,-.163,.063,.026,.07);
  box(g,black,0,.009,-.173,.068,.205,.112).rotation.x=.29;
  box(g,wood,0,.123,-.368,.098,.105,.216);
  for(let j=0;j<4;j++)box(g,black,0,.133,-.312-j*.038,.103,.016,.02);
  for(let y of [.112,.156])cyl(g,steel,0,y,-.536,.021,y>.14?.188:.362).rotation.x=pi/2;
  box(g,black,0,.152,-.621,.04,.101,.042);
  cyl(g,black,0,.113,-.73,.029,.073).rotation.x=pi/2;
  hand(g,-.047,.036,-.367)
 }
 bake(g,false);return g
}
const models=weapons.map((_,i)=>weapon(i));
const flash=group(view),glow=new T.MeshBasicMaterial({color:0xffb127}),core=new T.MeshBasicMaterial({color:0xfffee1});
ball(flash,glow,0,0,0,.102,.094,.175);
for(let i=0;i<5;i++)box(flash,i%2?glow:core,0,0,.022,.016,.18,.012).rotation.z=i*pi/5;
ball(flash,core,0,0,.044,.057);
const streak=box(view,core,0,0,0,.009,.009,1);
let next=0,fired=-10,side=1,lastWeapon=0;
export function drawWeapon(player,time,walk){
 const id=player.weapon,g=models[id],gun=id>=2,t=id===lastWeapon?time-fired:10;
 const recoil=clamp(1-t/.16,0,1),swing=Math.sin(pi*clamp(t/delay[id],0,1));
 eye.aspect=camera.aspect;eye.updateProjectionMatrix();
 const width=Math.min(1,eye.aspect*1.24);
 const size=Math.min(.82,.46+eye.aspect*.26);
 g.scale.setScalar(size);
 for(const m of models)m.visible=m===g;
 const x=(id===0?side*.215:.19)*width,y=-.247+Math.sin(walk)*.006+Math.sin(time*2)*.003;
 g.position.set(x,y,-.437);
 g.rotation.set(0,0,0);
 if(gun){
  g.position.y+=recoil*.014;g.position.z+=recoil*.041;
  g.rotation.set(recoil*.069,id===2?.23*width:.116*width,0);
 }else{
  g.position.x*=1-swing*.94;g.position.y+=.15*swing;g.position.z-=swing*.28;
  g.rotation.set(-swing*.81,.2*side*swing,id===1?swing*1.13:side*.17)
 }
 flash.visible=streak.visible=gun&&t<.086;
 if(flash.visible){
  flash.position.set(0,id===2?.128:.113,id===2?-.279:-.812).multiplyScalar(size).applyEuler(g.rotation).add(g.position);
  flash.rotation.z=t*40;flash.scale.setScalar(size);
  const end=new T.Vector3(0,0,-3.5);
  streak.position.lerpVectors(flash.position,end,.5);
  streak.scale.z=flash.position.distanceTo(end);streak.lookAt(end)
 }
 renderer.clearDepth();renderer.render(view,eye)
}
// 先投射到人物的竖直范围，再用场景几何体检测遮挡，准星和镜头共用一条射线。
const ray=new T.Raycaster(),aim=new T.Vector3();
export function attack(player,time,cover){
 if(time<next)return;
 const id=player.weapon,gun=id>=2;
 next=time+delay[id];fired=time;lastWeapon=id;side*=-1;
 const pos=camera.position;
 camera.getWorldDirection(aim);
 let best=gun?55:1.95,victim,height;
 for(const p of people){
  if(p.down||p.fall)continue;
  const dx=p.root.position.x-pos.x,dz=p.root.position.z-pos.z;
  const along=(dx*aim.x+dz*aim.z)/Math.max(.001,aim.x**2+aim.z**2);
  const y=pos.y+aim.y*along,miss=Math.hypot(dx-aim.x*along,dz-aim.z*along);
  const relative=(y-p.body.position.y)/p.scale;
  if(along<=0||along>best||miss>(gun?.315:.45+along*.22)||relative<-.1||relative>2.02)continue;
  best=along;victim=p;height=relative
 }
 if(gun)alarm(player,15);
 if(!victim)return '';
 ray.set(pos,aim);ray.far=best-.16;
 if(ray.intersectObjects(cover,true).length)return '';
 let damage=id===1?54:22;
 if(gun){
  const critical=height>1.48||(height>.82&&rnd()<.24);
  damage=critical?100:id===2?52:62
 }
 hurt(victim,damage,gun);
 return victim.name+' · '+(victim.hp?gun?'倒地':victim.fight?'准备还手':'逃跑':'身亡')
}
