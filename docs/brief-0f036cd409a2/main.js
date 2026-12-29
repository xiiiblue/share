import * as T from './vendor/three.module.min.js';
import {scene,camera,renderer,streets,coast,shops,clear,pi,clamp} from './world.js';
import {buildings} from './buildings.js';
import {residents,people,live} from './citizens.js';
import {garage,cars,inCar,drive,traffic,cockpit} from './cars.js';

const $=id=>document.getElementById(id);
coast();streets();buildings();garage();residents();
const cockpitScene=new T.Scene(),cabCamera=camera.clone();
cockpitScene.add(new T.HemisphereLight(0xfff9e0,0x8aa4ad,2.28));
const wheel=cockpit(cockpitScene);
const origin={x:-12.42,z:-3.92,yaw:1.13,pitch:.013};
const player={...origin};
let car=null,look=0,target=null,interior=null,mark=null,talking=null,conversation=0,running=false;
let time=0,walk=0,to=0,gamepad=false,prev=0,paused=false,aim=null;
let touch=matchMedia('(pointer:coarse)').matches;
const keys=new Set(),axis={x:0,y:0},pad={x:0,y:0,run:false};
const mini=$('mini').firstChild,atlas=$('atlas').querySelector('canvas');
document.body.classList.toggle('touch',touch);
renderer.autoClear=false;
function resize(){
 const w=innerWidth,h=innerHeight;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt((touch?1300000:1950000)/(w*h))));
 renderer.setSize(w,h,false);
 for(const c of [camera,cabCamera]){
  c.aspect=w/h;c.fov=w<h?85:68;c.updateProjectionMatrix()
 }
}
resize();window.addEventListener('resize',resize);
function toast(s,n=3){$('toast').textContent=s;to=time+n}
function walkable(x,z){
 return clear(x,z)&&!cars.some(v=>inCar(x,z,v,.23))
}
function dismount(){
 const si=Math.sin(car.angle),co=Math.cos(car.angle);
 for(let offset of [0,1,-1,2.72,-2.72])for(let side of [-1.64,1.64,-2.35,2.35]){
  const x=car.x+co*side+si*offset,z=car.z+si*side-co*offset;
  if(!walkable(x,z)||people.some(p=>Math.hypot(p.root.position.x-x,p.root.position.z-z)<.46))continue;
  Object.assign(player,{x,z,pitch:-.08,yaw:car.angle});
  car.root.visible=true;car.speed=0;car=null;look=0;toast('已下车',1.35);return
 }
 toast('这里空间不足，换个位置停车')
}
function interact(){
 if(paused)return;
 if(car){dismount();return}
 if(!target)return;
 if(target.wheels){
  car=target;car.route=null;car.speed=0;car.root.visible=false;
  player.yaw=car.angle;player.pitch=-.055;look=0;talking=null;
  toast(touch?'上推加速 · 下拉倒车 · 左右转向':gamepad?'R2 加速 · L2 倒车 · 左摇杆转向':'W 加速 · S 倒车 · A / D 转向',4)
 }else{
  talking=target;conversation=time+4;
  const phrases={'挑选蔬菜':'今天的番茄真好，正好做一锅汤。','看海':'看，灯塔旁边那艘红帆船！','在广场休息':'走累了就在喷泉边坐坐吧。','等车通过':'等这辆车过去再走吧。','挑选面包':'面包刚出炉，要不要尝一个？','挑选鲜花':'带一束花回去，窗台就亮了。','看咖啡单':'一杯浓咖啡，再来一个蛋挞。','看书店橱窗':'我在找一本老航海图集。','回家休息':'欢迎来晴湾做客！','逛店':'这边的小店都有自己的故事。','等朋友':'约好了在这里碰面。','欣赏画作':'这幅画里的海湾就在街角。'};
  const plan=shops[talking.destination];
  const next=phrases[talking.act]||('我正要去'+plan.name+'。');
  toast(talking.name+'　'+(talking.chats++%2?next:talking.line),4)
 }
}
function sense(){
 interior=shops.find(h=>Math.abs(h.x-player.x)<5.5&&(player.z-h.z)*h.s<0&&(player.z-h.z)*h.s>-8);
 let label=interior?.name||(player.z>36?'灯塔海滨':Math.abs(player.x)<14&&player.z>4&&player.z<28?'喷泉广场':player.z>20?'棕榈大道':player.z< -22?'山坡路':Math.abs(player.x)>49?'海风路':'市集街');
 if($('street').textContent!==label)$('street').textContent=label;
 let best=3.55;
 target=null;
 if(!car){
  const f=Math.sin(player.yaw),b=-Math.cos(player.yaw);
  function test(o,x,z,max){
   const dx=x-player.x,dz=z-player.z,d=Math.hypot(dx,dz),dot=(dx*f+dz*b)/(d||1);
   if(d>max||dot<-.32)return;
   const score=d-dot*1.8;
   if(score<best&&clear((x+player.x)/2,(z+player.z)/2,.04)){best=score;target=o}
  }
  for(const v of cars)test(v,v.x,v.z,3.45);
  for(const p of people)test(p,p.root.position.x,p.root.position.z,2.55)
 }
 const action=car?'下车':target?.wheels?'上车驾驶':target?target.name+' · '+(target===talking?'交谈中':target.act):'';
 const el=$('act');el.classList.toggle('idle',!action);
 el.classList.toggle('chat',!!target?.act);
 if(el.lastChild.textContent!==action)el.lastChild.textContent=action;
 el.firstChild.textContent=gamepad?'×':'E';
 $('run').lastChild.textContent=car?'刹车':'快走';
 $('speed').textContent=car?(car.speed<0?'R   ':'')+Math.round(Math.abs(car.speed)*3.6)+' km/h':'';
 const minutes=550+Math.floor(time/5)%480;
 $('clock').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
 if(mark){
  const dx=mark.x-player.x,dz=mark.z-player.z,dist=Math.hypot(dx,dz);
  const bearing=Math.atan2(dx,-dz)-player.yaw,angle=Math.atan2(Math.sin(bearing),Math.cos(bearing));
  $('waypoint').textContent=(angle<-.22?'◀ ':angle>.22?'▶ ':'↑ ')+mark.name+'　'+Math.round(dist)+' m';
  if(dist<2){toast('抵达 '+mark.name);mark=null}
 }else $('waypoint').textContent=''
}
function map(canvas,large=false){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,k=large?w/130:5.3;
 const cx=large?0:player.x,cz=large?1:player.z;
 const x=a=>w/2+(a-cx)*k,z=a=>h/2+(a-cz)*k;
 function rect(a,b,m,n,c){
  g.fillStyle=c;g.fillRect(x(a-m/2),z(b-n/2),m*k,n*k)
 }
 g.fillStyle='#64b9bf';g.fillRect(0,0,w,h);
 rect(0,1,122,80,'#f2e7d1');
 for(let i of [-54,-18,18,54])rect(i,0,8.6,74,'#c5bda9');
 for(let j of [-32,0,32])rect(0,j,118,8.6,'#c5bda9');
 rect(0,16,23,20,'#9cc589');
 function dot(a,b,r,c){g.fillStyle=c;g.beginPath();g.arc(x(a),z(b),r,0,2*pi);g.fill()}
 dot(0,16,3.3*k,'#5db3cc');
 for(const a of shops){
  rect(a.x,a.z-4*a.s,10.55,7.6,a.kind==='home'?'#ad8564':'#ce7860');
  rect(a.x,a.z,2.2,.86,'#694b3a');
  if(large){
   g.textAlign='center';g.font='bold 14px sans-serif';g.fillStyle='white';
   g.fillText(a.name,x(a.x),z(a.z-4*a.s)+5,74)
  }
 }
 for(const v of cars)if(v!==car)rect(v.x,v.z,Math.abs(Math.sin(v.angle))*2+1.7,Math.abs(Math.cos(v.angle))*2+1.7,'#324b53');
 if(large){
  g.fillStyle='#1a594a';g.font='bold 18px sans-serif';g.textAlign='center';
  g.fillText('喷泉广场',x(0),z(16)+6);g.fillText('灯 塔 海 滨',x(0),z(39));
 }
 if(mark){dot(mark.x,mark.z,12,'#fff');dot(mark.x,mark.z,9,'#f65c32')}
 g.save();g.translate(x(player.x),z(player.z));g.rotate(player.yaw);
 g.fillStyle='#05645e';g.strokeStyle='white';g.lineWidth=4;
 g.beginPath();g.moveTo(0,-21);g.lineTo(14,15);g.lineTo(0,10);g.lineTo(-14,15);g.closePath();g.stroke();g.fill();g.restore();
 g.fillStyle='#183944';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText('N',large?27:w/2,32)
}
atlas.onclick=e=>{
 const r=atlas.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*130/r.width,z=(e.clientY-r.top-r.height/2)*130*atlas.height/(r.height*atlas.width)+1;
 const h=shops.find(a=>Math.abs(x-a.x)<5.6&&Math.abs(z-a.z+a.s*4)<4.5);
 mark=h?{x:h.x,z:h.z+h.s,name:h.name}:Math.abs(x)<12&&z>5&&z<27?{x:0,z:11,name:'喷泉广场'}:z>35?{x:clamp(x,-56,56),z:38,name:'灯塔海滨'}:null;
 closeMenu()
};
function stopInput(){
 keys.clear();aim=null;running=false;axis.x=axis.y=0;
 $('stick').firstChild.style.transform='';$('run').classList.remove('held')
}
function openMenu(id='menu'){
 if(paused)return;
 stopInput();paused=true;
 $('controls').innerHTML=touch?'左侧摇杆移动，右侧滑动转头。<br>靠近汽车或行人，点亮起的操作按钮。<br>开车时上推前进，下拉倒车，左右转向。':gamepad?'左摇杆移动，右摇杆环顾，× 互动。<br>开车时 R2 加速，L2 倒车，□ 刹车。':'WASD 移动 · 按住 Shift 快走<br>鼠标拖动环顾 · E 驾驶 / 下车 / 交谈<br>开车时 S 倒车 · 空格刹车<br>M 查看地图 · Esc 暂停';
 if(id==='atlas')map(atlas,true);
 $(id).showModal()
}
function closeMenu(){
 $('menu').close();$('atlas').close();paused=false;stopInput();refresh=-1
}
$('resume').onclick=$('close').onclick=closeMenu;
$('reset').onclick=()=>{
 if(car){car.speed=0;car.root.visible=true;car=null}
 Object.assign(player,origin);talking=mark=null;closeMenu()
};
$('pause').onclick=()=>openMenu();
$('mini').onclick=$('openMap').onclick=()=>openMenu('atlas');
for(const d of document.querySelectorAll('dialog'))d.oncancel=e=>{e.preventDefault();closeMenu()};
$('act').onclick=interact;
window.onkeydown=e=>{
 if(e.repeat)return;
 if(e.code==='Escape'){e.preventDefault();paused?closeMenu():openMenu();return}
 if(e.code==='KeyM'){paused?closeMenu():openMenu('atlas');return}
 if(paused)return;
 if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault();
 if(e.code==='KeyE')interact();
 keys.add(e.code)
};
window.onkeyup=e=>keys.delete(e.code);
window.onblur=()=>{stopInput();openMenu()};
document.onvisibilitychange=()=>{if(document.hidden)openMenu()};
const canvas=renderer.domElement;
function turn(dx,dy){
 if(car)look=clamp(look+dx,-1.55,1.55);
 else player.yaw+=dx;
 player.pitch=clamp(player.pitch-dy,car?-.42:-1.3,car?.55:1.37)
}
canvas.onpointerdown=e=>{
 if(aim||paused)return;
 canvas.setPointerCapture(e.pointerId);aim={id:e.pointerId,x:e.clientX,y:e.clientY}
};
canvas.onpointermove=e=>{
 if(aim?.id!==e.pointerId)return;
 const k=2.58/Math.min(innerWidth,innerHeight);
 turn((e.clientX-aim.x)*k,(e.clientY-aim.y)*k);aim.x=e.clientX;aim.y=e.clientY
};
canvas.onlostpointercapture=()=>aim=null;
const stick=$('stick');
function joy(e){
 const r=stick.getBoundingClientRect(),a=e.clientX-r.x-r.width/2,b=e.clientY-r.y-r.height/2;
 const k=Math.max(r.width*.34,Math.hypot(a,b));
 axis.x=a/k;axis.y=b/k;
 stick.firstChild.style.transform='translate('+axis.x*r.width*.29+'px,'+axis.y*r.width*.29+'px)'
}
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);joy(e)};
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))joy(e)};
stick.onlostpointercapture=()=>{axis.x=axis.y=0;stick.firstChild.style.transform=''};
$('run').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);running=true;$('run').classList.add('held')};
$('run').onlostpointercapture=()=>{running=false;$('run').classList.remove('held')};
function poll(dt){
 let p;
 try{p=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected)}catch{}
 if(!p){
  if(gamepad){openMenu();gamepad=false;prev=0;pad.x=pad.y=0;pad.run=false}
  return
 }
 const value=i=>p.buttons[i]?.value||0,ax=i=>Math.abs(p.axes[i])>.17?p.axes[i]:0;
 const mask=(value(0)>.5?1:0)|(value(9)>.5?2:0)|(value(1)>.5?4:0);
 const edge=mask&~prev;prev=mask;gamepad=true;
 if(paused){if(edge)closeMenu();return}
 if(edge&2){openMenu();return}
 if(edge&1)interact();
 pad.x=ax(0);pad.y=car?value(6)-value(7):ax(1);pad.run=value(2)>.5;
 pad.looking=!!ax(2);turn(ax(2)*dt*2.39,ax(3)*dt*1.87)
}
const key=(a,b)=>Number(keys.has(a)||keys.has(b));
function step(dt){
 time+=dt;
 if(time>to&&$('toast').textContent)$('toast').textContent='';
 if(talking&&(time>conversation||talking.root.position.distanceTo(camera.position)>4))talking=null;
 const right=clamp(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')+axis.x+pad.x,-1,1);
 const forward=clamp(key('KeyW','ArrowUp')-key('KeyS','ArrowDown')-axis.y-pad.y,-1,1);
 const fast=running||pad.run||keys.has('ShiftLeft')||keys.has('Space');
 if(car){
  drive(car,forward,right,fast,dt,people);
  if(!aim&&Math.abs(car.speed)>.5&&!pad.looking)look*=Math.exp(-dt*2);
  player.yaw=car.angle+look;player.x=car.x-.28*Math.cos(car.angle);player.z=car.z-.28*Math.sin(car.angle);
  wheel.rotation.z=-right*.81
 }else{
  const f=Math.sin(player.yaw),b=Math.cos(player.yaw);
  const length=Math.hypot(right,forward);
  let v=(fast?6:3.25)*dt/Math.max(1,length),dx=v*(right*b+forward*f),dz=v*(right*f-forward*b);
  // 靠近交谈对象时沿身体边缘滑动，避免相机穿过人物的脸。
  for(const {root} of people){
   const x=root.position.x-player.x,z=root.position.z-player.z;
   const d=x*x+z*z,approach=x*dx+z*dz;
   if(d<.42&&d>.0001&&approach>0){
    dx-=x*approach/d;dz-=z*approach/d
   }
  }
  if(walkable(player.x+dx,player.z))player.x+=dx;
  if(walkable(player.x,player.z+dz))player.z+=dz;
  walk+=length*v*3.45
 }
 traffic(dt,player,people);live(dt,time,player,cars,talking);
 camera.position.set(player.x,car?1.31:1.64+Math.sin(walk)*.027,player.z);
 camera.rotation.set(player.pitch,-player.yaw,0,'YXZ')
}
let previous=performance.now(),refresh=-1;
function frame(now){
 const dt=Math.min(.088,(now-previous)*.001);previous=now;
 poll(dt);
 if(!paused){
  const count=Math.max(1,Math.ceil(dt/.021));
  for(let i=0;i<count;i++)step(dt/count);
  if(time>refresh){
   refresh=time+.083;sense();if(!touch)map(mini);
   for(const h of shops)h.furniture.visible=Math.hypot(player.x-h.x,player.z-h.z)<24
  }
  renderer.clear();renderer.render(scene,camera);
  if(car){renderer.clearDepth();cabCamera.rotation.set(player.pitch,-look,0,'YXZ');renderer.render(cockpitScene,cabCamera)}
 }
 requestAnimationFrame(frame)
}
toast(touch?'左侧移动 · 滑动环顾 · 走近车辆可驾驶':'WASD 移动　·　拖动环顾　·　靠近后按 E 互动',6);
frame(previous);$('loading').remove()
