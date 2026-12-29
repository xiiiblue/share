import * as T from './vendor/three.module.min.js';
import {scene,camera,renderer,streets,coast,shops,clear,pi,clamp} from './world.js';
import {buildings} from './buildings.js?v=2';
import {residents,people,live,eject,alarm,sight} from './citizens.js?v=2';
import {garage,cars,inCar,drive,traffic,collisions,cockpit} from './cars.js?v=2';
import {actions,drawWeapon,attack} from './combat.js?v=2';
import {priceLabel,buy} from './shops.js?v=2';

const $=id=>document.getElementById(id);
coast();streets();buildings();garage();
const cover=scene.children.slice();
residents();
const cockpitScene=new T.Scene(),cabCamera=camera.clone();
cockpitScene.add(new T.HemisphereLight(0xfff9e0,0x8aa4ad,2.28));
const wheel=cockpit(cockpitScene);
const origin={x:-12.42,z:-3.92,yaw:1.13,pitch:.013};
const player={...origin,weapon:0,hp:100,cash:80,boost:0,visited:new Set(),collection:new Set()};
let trigger=null,pressing=false,queued=false,hitUntil=0,shake=0,damage=0;
const kit=[...$('kit').children];
function selectWeapon(i){
 player.weapon=i;
 kit.forEach((button,k)=>button.setAttribute('aria-pressed',k===i));
 $('fire').lastChild.textContent=actions[i]
}
kit.forEach((button,i)=>button.onclick=()=>selectWeapon(i));
selectWeapon(0);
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
function door(car){
 const si=Math.sin(car.angle),co=Math.cos(car.angle);
 for(let offset of [0,1,-1,2.72,-2.72])for(let side of [-1.64,1.64,-2.35,2.35]){
  const x=car.x+co*side+si*offset,z=car.z+si*side-co*offset;
  if(!walkable(x,z)||people.some(p=>!p.down&&Math.hypot(p.root.position.x-x,p.root.position.z-z)<.46))continue;
  return {x,z}
 }
}
function dismount(){
 const point=door(car);
 if(point){
  Object.assign(player,point,{pitch:-.08,yaw:car.angle});
  car.root.visible=true;car.vx=car.vz=car.speed=0;car=null;look=0;toast('已下车',1.35);return
 }
 toast('这里空间不足，换个位置停车')
}
function trade(owner){
 $('clerk').textContent=owner.name+' · '+(owner.dining?'今日菜单':'本店精选');
 $('store').textContent=owner.shop.name;
 $('cash').textContent=player.cash+' 金币';
 $('greeting').textContent='“'+owner.greeting+'”';
 $('items').replaceChildren();
 for(const goods of owner.goods){
  const [label,detail,price]=priceLabel(goods);
  const button=document.createElement('button');
  const collected=player.collection.has(label);
  button.disabled=player.cash<goods[1]||collected;
  button.innerHTML='<span>'+label+'<small>'+detail+'</small></span><b>'+(collected?'已收藏':price)+'</b>';
  button.onclick=()=>{
   const result=buy(player,owner,goods,time);
   if(!result)return;
   if(result.mark)mark=result.mark;
   closeMenu();toast(result.message)
  };
  $('items').append(button)
 }
 openMenu('shop')
}
function interact(){
 if(paused)return;
 if(car){dismount();return}
 sense();
 if(!target)return;
 if(target.wheels){
  if(Math.abs(target.speed)>1){toast('等车停稳再上车');return}
  const driver=target.driver;
  if(driver){
   const exit=door(target);
   if(!exit){toast('车门被挡住了');return}
   driver.seat.visible=false;target.driver=null;eject(driver,exit.x,exit.z);
   alarm(player,7)
  }
  car=target;car.route=null;car.speed=car.vx=car.vz=0;car.root.visible=false;
  player.yaw=car.angle;player.pitch=-.055;look=0;talking=null;
  if(driver){toast('抢车成功 · '+driver.name+' 下车逃跑了');return}
  toast(touch?'上推加速 · 下拉倒车 · 左右转向':gamepad?'R2 加速 · L2 倒车 · 左摇杆转向':'W 加速 · S 倒车 · A / D 转向',4)
 }else{
  if(target.panic||target.fight||player.weapon>=2){
   toast(target.fight?'小心还击！':target.name+'　别过来！快把武器收起来。');return
  }
  if(target.shop){trade(target);return}
  talking=target;conversation=time+4;
  const phrases={'挑选蔬菜':'今天的番茄真好，正好做一锅汤。','看海':'看，灯塔旁边那艘红帆船！','在广场休息':'走累了就在喷泉边坐坐吧。','等车通过':'等这辆车过去再走吧。','挑选面包':'面包刚出炉，要不要尝一个？','挑选鲜花':'带一束花回去，窗台就亮了。','看咖啡单':'一杯浓咖啡，再来一个蛋挞。','看书店橱窗':'我在找一本老航海图集。','回家休息':'欢迎来晴湾做客！','逛店':'这边的小店都有自己的故事。','等朋友':'约好了在这里碰面。','欣赏画作':'这幅画里的海湾就在街角。'};
  const plan=shops[talking.destination];
  const next=phrases[talking.act]||('我正要去'+plan.name+'。');
  toast(talking.name+'　'+(talking.chats++%2?next:talking.line),4)
 }
}
function sense(){
 document.body.classList.toggle('driving',!!car);
 document.body.classList.toggle('armed',!car&&player.weapon>=2);
 $('health').textContent=player.hp;
 $('money').textContent=player.cash;
 $('boost').textContent=player.boost>time?'加速 '+Math.ceil(player.boost-time)+'s':'';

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
   if(score<best&&sight(player.x,player.z,x,z)){best=score;target=o}
  }
  for(const v of cars)test(v,v.x,v.z,3.45);
  for(const p of people)if(!p.down&&!p.fall)test(p,p.root.position.x,p.root.position.z,2.55)
 }
 const action=car?'下车':target?.wheels?(target.driver?'抢车 · 有司机':'上车驾驶'):
  target?.shop&&!target.panic&&!target.fight?target.name+(target.dining?' · 点餐':' · 购物'):target?target.name+' · '+(target===talking?'交谈中':target.act):'';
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
  rect(a.x,a.z-4*a.s,10.55,7.6,a.kind==='home'?'#ad8564':a.kind==='cafe'?'#177866':'#ce7860');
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
 keys.clear();aim=trigger=null;running=pressing=queued=pad.fire=false;axis.x=axis.y=0;
 $('fire').classList.remove('held');$('stick').firstChild.style.transform='';$('run').classList.remove('held')
}
function openMenu(id='menu'){
 if(paused)return;
 stopInput();paused=true;
 $('stamps').textContent='集章 '+player.visited.size+'/13 · 收藏 '+player.collection.size;
 $('controls').innerHTML=gamepad?'方向键选装备 · × 确认 · R2 攻击 · □ 快走或刹车<br>左摇杆移动 · 右摇杆环顾 · × 互动 · R2 / L2 驾驶':
  touch?'点选装备后继续游戏。按住攻击键滑动，边打边瞄。<br>左侧移动，滑动环顾。靠近人或车可互动。驾驶时上推前进，下拉倒车。':
  '数字 1–4 选装备 · Q / Esc 暂停 · F 或单击攻击<br>WASD 移动 · 拖动环顾 · Shift 快走 · M 地图<br>E 互动 / 上下车 · S 倒车 · 空格刹车';
 $('controls').innerHTML+='<br>收起枪再进店，每在 3 家新店消费，获赠 30 金币。';
 if(id==='atlas')map(atlas,true);
 $(id).showModal();
 if(id==='menu')kit[player.weapon].focus({preventScroll:true})
}
function closeMenu(){
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 paused=false;stopInput();refresh=-1
}
$('resume').onclick=$('close').onclick=$('leave').onclick=closeMenu;
$('reset').onclick=()=>{
 if(car){car.vx=car.vz=car.speed=0;car.root.visible=true;car=null}
 Object.assign(player,origin);talking=mark=null;selectWeapon(0);closeMenu()
};
$('pause').onclick=()=>openMenu();
$('mini').onclick=$('openMap').onclick=()=>openMenu('atlas');
for(const d of document.querySelectorAll('dialog'))d.oncancel=e=>{e.preventDefault();closeMenu()};
$('act').onclick=interact;
window.onkeydown=e=>{
 if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyQ'){e.preventDefault();paused?closeMenu():openMenu();return}
 if(e.code==='KeyM'){paused?closeMenu():openMenu('atlas');return}
 if($('menu').open&&/^Digit[1-4]$/.test(e.code)){selectWeapon(Number(e.code.at(-1))-1);kit[player.weapon].focus()}
 if(paused)return;
 if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault();
 if(e.code==='KeyE'){interact();return}
 if(!car&&(e.code==='KeyF'||e.code==='Space'))queued=true;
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
 if(aim||paused||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);aim={moved:0,id:e.pointerId,x:e.clientX,y:e.clientY}
};
function dragView(e,point){
 if(point?.id!==e.pointerId||paused)return;
 point.moved+=Math.hypot(e.clientX-point.x,e.clientY-point.y);
 const k=2.58/Math.min(innerWidth,innerHeight);
 turn((e.clientX-point.x)*k,(e.clientY-point.y)*k);point.x=e.clientX;point.y=e.clientY
}
canvas.onpointermove=e=>dragView(e,aim);
canvas.onpointerup=e=>{
 if(!car&&e.pointerType==='mouse'&&aim?.id===e.pointerId&&aim.moved<5)queued=true
};
canvas.onlostpointercapture=e=>{if(aim?.id===e.pointerId)aim=null};
$('fire').onpointerdown=e=>{
 if(car||paused||trigger)return;
 trigger={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0};
 e.currentTarget.setPointerCapture(e.pointerId);pressing=queued=true;e.currentTarget.classList.add('held')
};
$('fire').onpointermove=e=>dragView(e,trigger);
$('fire').onlostpointercapture=e=>{
 if(trigger?.id!==e.pointerId)return;
 trigger=null;pressing=false;$('fire').classList.remove('held')};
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
  if(gamepad){openMenu();gamepad=false;prev=0;pad.x=pad.y=0;pad.fire=pad.run=false}
  return
 }
 const value=i=>p.buttons[i]?.value||0,ax=i=>Math.abs(p.axes[i])>.17?p.axes[i]:0;
 const mask=[0,9,1,12,13,14,15].reduce((n,i,k)=>n|(value(i)>.5?1<<k:0),0);
 const edge=mask&~prev;prev=mask;gamepad=true;
 if(paused){
  if(edge&6){closeMenu();return}
  const delta=edge&(8|32)?-1:edge&(16|64)?1:0;
  if($('menu').open){
   if(delta){selectWeapon((player.weapon+delta+4)%4);kit[player.weapon].focus()}
   if(edge&1)closeMenu()
  }else if($('shop').open){
   const list=[...$('shop').querySelectorAll('button:enabled')];
   if(delta)list[(list.indexOf(document.activeElement)+delta+list.length)%list.length].focus();
   if(edge&1)document.activeElement.click()
  }else if(edge&1)closeMenu();
  return
 }
 if(edge&2){openMenu();return}
 if(edge&1){interact();return}
 pad.fire=!car&&value(7)>.4;
 pad.x=ax(0);pad.y=car?value(6)-value(7):ax(1);pad.run=value(2)>.5;
 pad.looking=!!ax(2);turn(ax(2)*dt*2.39,ax(3)*dt*1.87)
}
const key=(a,b)=>Number(keys.has(a)||keys.has(b));
function injure(amount,reason){
 player.hp=Math.max(0,player.hp-amount);damage=.46;
 toast(reason+' · 体力 −'+amount,1.4)
}
function impact(message,speed){
 shake=Math.min(.115,speed*.012);toast(message,1.6)
}
function step(dt){
 time+=dt;
 shake=Math.max(0,shake-dt*.42);damage=Math.max(0,damage-dt);
 player.driving=!!car;player.armed=!car&&player.weapon>=2;
 if(time>to&&$('toast').textContent)$('toast').textContent='';
 if(talking&&(time>conversation||talking.root.position.distanceTo(camera.position)>4))talking=null;
 const right=clamp(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')+axis.x+pad.x,-1,1);
 const forward=clamp(key('KeyW','ArrowUp')-key('KeyS','ArrowDown')-axis.y-pad.y,-1,1);
 const fast=running||pad.run||keys.has('ShiftLeft')||(car&&keys.has('Space'));
 if(car){
  drive(car,forward,right,fast,dt);
  if(!aim&&Math.abs(car.speed)>.5&&!pad.looking)look*=Math.exp(-dt*2);
  player.yaw=car.angle+look;
  wheel.rotation.z=-right*.81
 }else{
  const f=Math.sin(player.yaw),b=Math.cos(player.yaw);
  const length=Math.hypot(right,forward);
  let v=(fast?(player.boost>time?8.3:6):3.25)*dt/Math.max(1,length),dx=v*(right*b+forward*f),dz=v*(right*f-forward*b);
  // 靠近交谈对象时沿身体边缘滑动，避免相机穿过人物的脸。
  for(const {root,down} of people){
   if(down)continue;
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
 traffic(dt,player,people);collisions(dt,car,people,impact);
 if(car){player.x=car.x-.28*Math.cos(car.angle);player.z=car.z-.28*Math.sin(car.angle)}
 camera.position.set(player.x,car?1.31:1.64+Math.sin(walk)*.027,player.z);
 camera.rotation.set(player.pitch+shake*Math.sin(time*54),-player.yaw,0,'YXZ');
 if(!car&&(queued||pressing||pad.fire||keys.has('KeyF')||keys.has('Space'))){
  const message=attack(player,time,cover);
  if(message!==undefined)talking=null;
  if(message){toast(message,1.35);hitUntil=time+.15}
 }
 queued=false;
 live(dt,time,player,cars,talking,injure);
 if(!player.hp){
  Object.assign(player,origin,{hp:100});selectWeapon(0);stopInput();talking=null;
  for(const a of people)if(a.fight){a.fight=0;a.panic=3}
  toast('体力耗尽 · 已在市集休养恢复')
 }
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
  $('reticle').classList.toggle('hit',hitUntil>time);
  $('damage').style.opacity=damage;
  renderer.clear();renderer.render(scene,camera);
  if(car){renderer.clearDepth();cabCamera.rotation.set(player.pitch,-look,0,'YXZ');renderer.render(cockpitScene,cabCamera)}
  else drawWeapon(player,time,walk)
 }
 requestAnimationFrame(frame)
}
toast(touch?'左侧移动 · 滑动环顾 · 右上暂停选装备':'WASD 移动　·　拖动环顾　·　E 互动 · Q 选装备',6);
frame(previous);$('loading').remove()
