import {group,scene,pi,box,cyl,ball,bake,clear,shadow,clamp,iron,cream} from './world.js';
import * as T from './vendor/three.module.min.js';
import {hurt} from './citizens.js?v=2';
export const cars=[];
const dark=0x202c35,glass=new T.MeshBasicMaterial({color:0x346481,transparent:true,opacity:.28,depthWrite:false}),chrome=0xd8d9cd;
function create(x,z,angle,color,style=0){
 const root=group(scene),car=group(root),wheels=[];
 const long=style===1,back=long?1.46:.88,roof=long?1.56:1.44;
 box(car,color,0,.62,0,1.83,.58,4.06);
 box(car,color,0,.74,0,1.9,.36,3.81);
 box(car,color,0,.92,0,1.76,.15,3.96);
 box(car,glass,0,1.18,(back-.78)/2,1.69,.55,back+.78);
 box(car,glass,0,1.2,-.962,1.64,.67,.11).rotation.x=.625;
 box(car,glass,0,1.21,back+.118,1.64,.61,.13).rotation.x=-.446;
 const id=cars.length,occupied=id>=11||id%3===1;
 const driver=occupied?{id,name:['洛伦','佩德罗','赛琳','里卡多'][id%4],seat:group(root,-.424,0,-.33)}:null;
 if(driver){
  const seat=driver.seat,skin=id%2?0xffbd89:0xdc9661;
  box(seat,id%2?0xf1bc48:0x5ab49c,0,1.02,0,.49,.25,.27);
  ball(seat,skin,0,1.23,0,.34,.36,.34);
  ball(seat,0x3e2623,0,1.34,.026,.38,.19,.37);
  for(let k of [-1,1]){
   ball(seat,0x211f2a,.067*k,1.24,-.15,.04);
   ball(seat,skin,.173*k,1.055,-.266,.115)
  }
  bake(seat,false)
 }
 for(let k of [-1,1])box(car,dark,.42*k,1.1,.03,.56,.4,.17);
 box(car,style===2?cream:color,0,roof,(back-.77)/2,1.69,.115,back+.89);
 if(long)box(car,color,0,1.46,.29,1.66,.18,2.31);
 for(let s of [-1,1]){
  box(car,color,s*.81,1.2,-.96,.088,.69,.107).rotation.x=.625;
  box(car,color,s*.81,1.21,back+.118,.107,.64,.12).rotation.x=-.446;
  box(car,dark,s*.85,1.18,.07,.049,.56,.095);
  box(car,0x436273,s*.85,1.365,.05,.01,.132,1.63);
  box(car,0x394c53,s*.96,.64,.085,.008,.478,.015);
  box(car,chrome,s*.913,.935,0,.048,.042,3.69);
  box(car,dark,s*.944,.413,0,.04,.077,3.74);
  box(car,chrome,s*.955,.84,-.054,.036,.044,.23);
  box(car,color,s*.951,1.08,-.76,.26,.145,.21);
  box(car,chrome,s*1.01,1.08,-.65,.151,.105,.02);
  box(car,0xea3632,s*.61,.783,2.039,.49,.219,.043);
  box(car,0xffbe38,s*.8,.788,2.066,.087,.17,.026);
  if(style===2){
   cyl(car,chrome,s*.601,.784,-2.04,.185,.1,.185,16).rotation.x=pi/2;
   cyl(car,0xffedbb,s*.601,.784,-2.102,.145,.043,.145,16).rotation.x=pi/2
  }else box(car,0xfff1ba,s*.637,.806,-2.035,.442,.186,.048);
  for(let k of [-1,1]){
   const wheel=group(root,s*.884,.355,k*1.27);
   cyl(wheel,0x21252b,0,0,0,.351,.229,.351,20).rotation.z=pi/2;
   cyl(wheel,chrome,s*.128,0,0,.227,.022,.227,16).rotation.z=pi/2;
   cyl(wheel,iron,s*.151,0,0,.165,.028).rotation.z=pi/2;
   for(let i=0;i<3;i++)box(wheel,chrome,s*.169,0,0,.033,.408,.049).rotation.x=i*pi/3;
   bake(wheel,false);wheels.push(wheel)
  }
  box(car,chrome,0,.469,s*2.038,1.871,.114,.113);
  box(car,cream,0,.59,s*2.109,.47,.124,.021)
 }
 box(car,0x486674,0,1.352,-.927,1.632,.149,.013).rotation.x=.625;
 box(car,0x466371,0,1.37,back+.118,1.638,.164,.019).rotation.x=-.446;
 box(car,dark,0,.751,-2.043,.843,.25,.042);
 for(let i=0;i<4;i++)box(car,chrome,0,.687+.05*i,-2.069,.751,.016,.03);
 box(car,cream,0,.807,-2.094,.112,.103,.028);
 shadow(root,0,0,3.6,6.65,.022);
 bake(car,false);
 const v={driver,vx:0,vz:0,root,wheels,color,x,z,angle,speed:0,style,route:null};
 update(v,0);cars.push(v);return v
}
function update(v,dt){
 v.root.position.set(v.x,-.064,v.z);v.root.rotation.y=-v.angle;
 for(const w of v.wheels)w.rotation.x-=v.speed*dt/.35
}
export function garage(){
 const c=[0x159aaa,0xe6553c,0xfab533,0x5278a6,0x65855c,0xecddbf];
 const slots=[[1,-3.18,-1],[-10,3.18,1],[-32,-3.18,-1],[41,3.18,1],[26,-3.18,1],
 [-37,28.85,-1],[5,35.15,1],[31,28.85,-1],[-7,-28.85,1],[-39,-35.15,-1],[29,-28.85,1]];
 slots.forEach(([x,z,a],i)=>create(x,z,a*pi/2,c[i%6],(i+2)%3));
 for(let i=0;i<4;i++){
  const route=[];
  for(const [x,z] of [[-54,-32],[54,-32],[54,32],[-54,32]]){
   const a=route.length/4*pi/2+pi;
   for(let j=0;j<4;j++){
    const theta=a+j*pi/6;
    route.push([x-Math.sign(x)*2+2*Math.cos(theta),z-Math.sign(z)*2+2*Math.sin(theta)])
   }
  }
  const [x,z]=route[i*4+3],n=route[(i*4+4)%16],angle=Math.atan2(n[0]-x,z-n[1]);
  const car=create((x+n[0])/2,(z+n[1])/2,angle,c[i+1],i%3);
  car.route=route;car.index=(i*4+4)%16
 }
}
const road=(x,z)=>Math.abs(x)<57.9&&Math.abs(z)<35.9&&
 ([-54,-18,18,54].some(a=>Math.abs(x-a)<5.85)||[-32,0,32].some(a=>Math.abs(z-a)<5.85));
export function inCar(x,z,v,margin=0){
 let dx=x-v.x,dz=z-v.z,co=Math.cos(v.angle),si=Math.sin(v.angle);
 return Math.abs(dx*co+dz*si)<1.01+margin&&Math.abs(dz*co-dx*si)<2.11+margin
}
function move(v,x,z){
 const si=Math.sin(v.angle),co=Math.cos(v.angle);
 for(const d of [-1.08,0,1.08]){
  const a=x+si*d,b=z-co*d;
  if(!road(a,b)||!clear(a,b,.96))return false
 }
 v.x=x;v.z=z;return true
}
export function drive(v,throttle,steer,brake,dt){
 const old=v.angle;
 v.speed=clamp(v.speed+throttle*dt*6.1,-5,14);
 v.speed=Math.sign(v.speed)*Math.max(0,Math.abs(v.speed)-dt*(brake?17:throttle?.7:3));
 v.angle+=steer*dt*clamp(v.speed*.31,-1.44,1.44);
 if(!move(v,v.x+Math.sin(v.angle)*v.speed*dt,v.z-Math.cos(v.angle)*v.speed*dt)){
  v.speed*=-.16;v.angle=old
 }
}
// 用车体的四条分离轴找最小穿透方向，分开两车，并按接近速度交换法向冲量。
function contact(a,b){
 const dx=b.x-a.x,dz=b.z-a.z;
 if(dx*dx+dz*dz>22)return;
 const axes=v=>[[Math.cos(v.angle),Math.sin(v.angle)],[Math.sin(v.angle),-Math.cos(v.angle)]];
 const A=axes(a),B=axes(b);
 let depth=Infinity,nx,nz;
 for(const [x,z] of [...A,...B]){
  const radius=([r,f])=>.96*Math.abs(x*r[0]+z*r[1])+2.09*Math.abs(x*f[0]+z*f[1]);
  const dot=dx*x+dz*z,overlap=radius(A)+radius(B)-Math.abs(dot);
  if(overlap<=0)return;
  if(overlap<depth){depth=overlap;nx=dot<0?-x:x;nz=dot<0?-z:z}
 }
 const project=v=>nx*Math.sin(v.angle)-nz*Math.cos(v.angle);
 const normal=v=>project(v)*v.speed+nx*v.vx+nz*v.vz;
 const impact=normal(a)-normal(b);
 const separate=(v,d)=>move(v,v.x+d*nx,v.z+d*nz);
 const shifted=separate(b,depth*.5);
 if(!separate(a,shifted?-depth*.5:-depth))separate(b,depth*.5);
 if(impact<=0)return;
 function impulse(v,f){
  if(v.route&&impact>1)v.route=null;
  const along=f*project(v);
  v.speed+=along;
  v.vx+=nx*f-along*Math.sin(v.angle);
  v.vz+=nz*f+along*Math.cos(v.angle)
 }
 impulse(a,-.64*impact);impulse(b,.64*impact);
 return impact
}
export function collisions(dt,active,people,notify){
 for(const v of cars){
  if(!v.route){
   // 未驾驶的车受撞后继续滑行，逐渐停下。
   const roll=v===active?0:v.speed;
   if(roll||v.vx||v.vz){
    if(!move(v,v.x+(v.vx+roll*Math.sin(v.angle))*dt,v.z+(v.vz-roll*Math.cos(v.angle))*dt)){
     v.vx=v.vz=0;if(roll)v.speed=0
    }
    const drag=n=>Math.sign(n)*Math.max(0,Math.abs(n)-dt*4.8);
    v.vx=drag(v.vx);v.vz=drag(v.vz);
    if(roll)v.speed=drag(roll)
   }
  }
  const speed=Math.hypot(v.speed,v.vx,v.vz);
  if(!v.route&&speed>.35)for(const p of people){
   const {x,z}=p.root.position;
   if(p.down||p.fall||!inCar(x,z,v,.24))continue;
   hurt(p,Math.ceil(speed*14),true);v.speed*=.83;
   if(v===active)notify(p.hp?'行人倒地':'行人身亡',speed)
  }
 }
 for(let i=0;i<cars.length;i++)for(let j=0;j<i;j++){
  const a=cars[i],b=cars[j],impact=contact(a,b);
  if(impact>1.25&&(a===active||b===active))notify('车辆碰撞',impact)
 }
 for(const v of cars)update(v,dt)
}
export function traffic(dt,player,people){
 for(const v of cars){
  if(!v.route)continue;
  const [x,z]=v.route[v.index],dist=Math.hypot(x-v.x,z-v.z);
  if(dist<.3){v.index=(v.index+1)%v.route.length;continue}
  const a=Math.atan2(x-v.x,v.z-z),step=Math.min(4.75*dt,dist);
  let dx=Math.sin(a),dz=-Math.cos(a);
  const hazard=(px,pz)=>{
   const nx=px-v.x,nz=pz-v.z;
   return Math.abs(nx*dz-nz*dx)<1.5&&nx*dx+nz*dz>0&&nx*dx+nz*dz<4.7
  };
  if(hazard(player.x,player.z)||people.some(p=>!p.down&&hazard(p.root.position.x,p.root.position.z))||
    cars.some(o=>o!==v&&inCar(v.x+dx*3,v.z+dz*3,o,.79))){v.speed=0;continue}
  v.angle+=Math.atan2(Math.sin(a-v.angle),Math.cos(a-v.angle))*Math.min(1,dt*5);
  v.speed=4.75;v.x+=dx*step;v.z+=dz*step
 }
}
// 座舱在独立场景绘制，不受建筑近平面和太阳阴影影响。
export function cockpit(view){
 const dash=group(view);
 box(dash,0x243741,0,-.52,-.735,2.26,.4,.42);
 box(dash,0x172632,0,-.35,-.72,2.23,.1,.41);
 box(dash,0xb8835d,0,-.387,-.501,2.14,.05,.027);
 box(dash,0x152431,0,-.31,-.544,.54,.15,.14);
 for(let s of [-1,1]){
  box(dash,iron,s*.925,.02,-.713,.071,.97,.12).rotation.z=s*.22;
  cyl(dash,0x88a7a0,s*.115,-.309,-.46,.078,.021,.078,28).rotation.x=pi/2;
  cyl(dash,0x142434,s*.115,-.309,-.441,.072,.021,.072,28).rotation.x=pi/2;
  box(dash,0xff7744,s*.115,-.291,-.424,.005,.061,.007).rotation.z=-s*.52
 }
 bake(dash,false);
 const wheel=group(view,0,-.386,-.485);
 for(let i=0;i<32;i++){
  let a=i*pi/16;box(wheel,0x243943,Math.sin(a)*.201,Math.cos(a)*.201,0,.044,.028,.027).rotation.z=-a
 }
 for(const s of [-1,1])box(wheel,0x354653,s*.1,0,0,.184,.033,.02);
 ball(wheel,iron,0,0,0,.165,.132,.074);bake(wheel,false);return wheel
}
