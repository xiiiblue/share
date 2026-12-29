import {group,scene,pi,box,cyl,ball,bake,clear,shadow,clamp,iron,cream} from './world.js';
export const cars=[];
const dark=0x202c35,glass=0x264958,chrome=0xd8d9cd;
function create(x,z,angle,color,style=0){
 const root=group(scene),car=group(root),wheels=[];
 const long=style===1,back=long?1.46:.88,roof=long?1.56:1.44;
 box(car,color,0,.62,0,1.83,.58,4.06);
 box(car,color,0,.74,0,1.9,.36,3.81);
 box(car,color,0,.92,0,1.76,.15,3.96);
 box(car,glass,0,1.18,(back-.78)/2,1.69,.55,back+.78);
 box(car,glass,0,1.2,-.962,1.64,.67,.11).rotation.x=.625;
 box(car,glass,0,1.21,back+.118,1.64,.61,.13).rotation.x=-.446;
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
 const v={root,wheels,color,x,z,angle,speed:0,style,route:null};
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
 ([-54,-18,18,54].some(a=>Math.abs(x-a)<3.65)||[-32,0,32].some(a=>Math.abs(z-a)<3.65));
export function inCar(x,z,v,margin=0){
 let dx=x-v.x,dz=z-v.z,co=Math.cos(v.angle),si=Math.sin(v.angle);
 return Math.abs(dx*co+dz*si)<1.01+margin&&Math.abs(dz*co-dx*si)<2.11+margin
}
export function drive(v,throttle,steer,brake,dt,people){
 const old=v.angle;
 v.speed+=throttle*dt*6.1;
 v.speed=clamp(v.speed,-5,14);
 v.speed=Math.sign(v.speed)*Math.max(0,Math.abs(v.speed)-dt*(brake?17:throttle?.7:3));
 v.angle+=steer*dt*clamp(v.speed*.31,-1.44,1.44);
 let si=Math.sin(v.angle),co=Math.cos(v.angle),x=v.x+si*v.speed*dt,z=v.z-co*v.speed*dt;
 for(let d of [-1.08,0,1.08]){
  const a=x+si*d,b=z-co*d;
  if(!road(a,b)||!clear(a,b,.93)||cars.some(o=>o!==v&&inCar(a,b,o,.89))||
     people.some(p=>Math.hypot(p.root.position.x-a,p.root.position.z-b)<1.26)){
   v.speed=0;v.angle=old;return
  }
 }
 v.x=x;v.z=z;update(v,dt)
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
  if(hazard(player.x,player.z)||people.some(p=>hazard(p.root.position.x,p.root.position.z))||
    cars.some(o=>o!==v&&inCar(v.x+dx*3,v.z+dz*3,o,.79))){v.speed=0;continue}
  v.angle+=Math.atan2(Math.sin(a-v.angle),Math.cos(a-v.angle))*Math.min(1,dt*5);
  v.speed=4.75;v.x+=dx*step;v.z+=dz*step;update(v,dt)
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
