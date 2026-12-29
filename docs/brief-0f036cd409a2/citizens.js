import {scene,pi,group,box,cyl,ball,bake,shadow,pick,rnd,shops,cream,clamp} from './world.js';
export const people=[];
const names='安娜 米格尔 罗莎 保罗 莱昂诺 玛雅 奥利维拉 迪奥戈 苏菲亚 托马斯 诺拉 安德烈 卡拉 西蒙 伊内斯 卢卡斯 朱莉娅 鲁伊 贝拉 费尔南多 米娅 布鲁诺 艾娃 拉斐尔 露娜 马特乌斯 萨拉 雨果'.split(' ');
const lines=[
 '鱼汤还差两颗熟番茄，我挑红一点的。','面包要趁热吃，我给楼上的邻居也买了一份。','新家就差一盆绿植，想找一盆不怕晒的。','今天进了一本旧航海日志，你要来翻翻吗？',
 '我每天来这儿喝一小杯浓咖啡。','我在挑一束和窗台颜色一样的花。','这附近的阳台都是我父亲修的。','我喜欢上午的光，画出来的海最蓝。',
 '我小时候住蓝屋，窗外以前有棵柠檬树。','刚刚烤了第一盘蛋挞，闻到肉桂香了吗？','我在收集港口的老照片。','晚点我要去码头接我姐姐。',
 '今天是奶奶的生日，她最喜欢粉色玫瑰。','我家小孩只肯听海盗故事。','想去海边吹吹风，一起走走吗？','餐厅今天做炭烤沙丁鱼。',
 '我刚收工，想找张长椅坐一会儿。','老房子的蓝花砖是我妈妈自己铺的。','我喜欢挑小个头的橙子，挤汁很甜。','我在等远航的朋友回来。',
 '想做一篮野餐三明治，还差生菜。','喷泉附近很安静，我常在那里读书。','每次经过集市我都得买点水果。','今天轮到我给同事们带早餐。',
 '我在找一本送给朋友的诗集。','海风大，带回家的花得包好。','听说海边有一座红白相间的灯塔。','我要去画室借一盒水彩。'
];
const outfits=[0xe14c37,0x41689c,0xffb942,0x35665d,0x8b4c68,0xc9e4ce,0xe38073,0x537980];
const skins=[0xf4b88b,0xa76140,0xe69368,0xf8c298,0xc47e51];
function model(id){
 const root=group(scene),body=group(root),torso=group(body),head=group(body,0,1.42,0);
 const hair=pick([0x522e20,0x382727,0xbc753a,0xe7dad1,0x281c22]),skin=pick(skins),shirt=outfits[id%8],pants=pick([0x303a51,0x315479,0xb57854,0x4b4549]);
 const skirt=id%4===2, arms=[],legs=[];
 cyl(torso,shirt,0,1.09,0,.219,.56,.245,10).scale.z*=.68;
 ball(torso,shirt,0,1.33,0,.47,.155,.334);
 cyl(torso,skin,0,1.43,0,.081,.158);
 if(skirt)cyl(torso,pants,0,.77,0,.327,.44,.207);
 else box(torso,pants,0,.83,0,.39,.15,.25);
 ball(head,skin,0,.18,0,.35,.412,.363,true);
 ball(head,hair,0,.29,-.03,.388,.27,.399,true);
 ball(head,skin,0,.144,.18,.056,.061,.054);
 box(head,0x994d41,0,.093,.158,.082,.014,.019);
 if(id%2===0)ball(head,hair,0,.16,-.112,.417,.53,.248);
 if(id%5===2)ball(head,hair,0,.43,-.11,.21);
 if(id%5===0){
  cyl(head,cream,0,.326,0,.285,.036);cyl(head,cream,0,.38,0,.191,.14,.16);
  cyl(head,shirt,0,.362,0,.194,.038)
 }
 for(let k of [-1,1]){
  ball(head,0x292331,k*.074,.18,.169,.026,.041,.019);
  ball(head,skin,k*.168,.154,0,.06,.10,.065);
  const leg=group(body,k*.102,.86,0);
  cyl(leg,pants,0,-.21,0,.079,.428,.098);
  const shin=group(leg,0,-.42,0);
  cyl(shin,pants,0,-.18,0,.06,.379,.079);
  box(shin,id%3?cream:0x4d3429,0,-.376,.041,.15,.115,.243);
  box(shin,0x3e3c3b,0,-.428,.041,.15,.027,.25);
  bake(shin,false);bake(leg,false);legs.push({leg,shin,k});
  const arm=group(body,k*.242,1.31,0);
  cyl(arm,shirt,0,-.106,0,.081,.253,.079);ball(arm,shirt,0,0,0,.16);
  cyl(arm,skin,0,-.369,.01,.055,.305,.067);
  ball(arm,skin,0,-.56,.019,.125,.17,.127);
  if(k===1&&id%3===0){
   box(arm,0xd49b4d,.03,-.785,.042,.22,.34,.32);
   for(let k of [-1,1])box(arm,0x976733,.03,-.6,k*.09,.03,.17,.032);
   ball(arm,0x66a143,.03,-.61,.115,.156)
  }
  bake(arm,false);arms.push({arm,k})
 }
 if(id%4===1){
  box(torso,0x924329,0,1.122,-.209,.384,.42,.206);
  box(torso,0xd89b51,0,1.07,-.326,.296,.208,.043);
  for(let k of [-1,1])box(torso,0x794631,k*.15,1.175,.104,.047,.409,.059)
 }
 bake(torso,false);bake(head,false);
 const scale=.89+rnd()*.126;body.scale.setScalar(scale);
 shadow(root,0,0,1.07,.82,.061);
 return {root,body,head,arms,legs,scale}
}
// 每条路线由行走节点、目的地、朝向和停留时间构成。
function route(s,t,variant,id){
 const side=s.s,z=s.z+side*(2.16+variant*.29);
 const row=Math.round((s.x)/36)*36;
 const right=t.x>s.x?1:-1,edge=row+right*12;
 const path=[];
 const add=(x,z,act='',wait=0,face=0)=>path.push({x,z,act,wait,face});
 const browse={market:'挑选蔬菜',cafe:'看咖啡单',bread:'挑选面包',books:'看书店橱窗',home:'等朋友',art:'欣赏画作',bloom:'挑选鲜花'};
 const visit=shop=>{
  let f=shop.s>0?pi:0;
  const lane=shop===s?(id<20?0:-1):1;
  add(shop.x+(-3.1+lane*.98)*shop.s,z,browse[shop.kind],6+rnd()*9,f);
  add(shop.x,z);
  add(shop.x,shop.z-shop.s*1.65,shop.kind==='home'?'回家休息':'逛店',5+rnd()*6,f+.7);
  add(shop.x,z)
 };
 visit(s);
 if(t.x!==s.x){
  if(Math.abs(t.x-s.x)>21){add(edge,z);add(edge+right*12,z)}
  visit(t)
 }
 if(variant===0&&s.z===-8){
  add(row+12,z);add(row+12,5.55);
  if(!row){
   add(12,14);add(7,14);
   add(7,14.64,'在广场休息',12,0);add(7,14);add(12,14)
  }else add(row+9,5.5,'等朋友',7,0);
  add(row+12,5.55);add(row+12,z)
 }
 if(s.z===24){
  add(row+12,z);add(row+12,37.55);
  const bx=Math.round((row+12)/8)*8+2;
  add(bx,37.55);add(bx,38.1,'看海',10,0);add(bx,37.55);add(row+12,37.55);add(row+12,z)
 }

 return path
}
export function residents(){
 for(let id=0;id<names.length;id++){
  const start=id<20?id:[0,4,8,1,13,16,2,6][id-20],s=shops[start];
  const dest=id===20?shops[5]:id===22?shops[1]:shops[start^1];
  const path=route(s,dest,id>=20?2:id%2,id);
  const modelData=model(id),index=id===0?0:id===1?4:id===20?5:id===24?path.findIndex(p=>p.act==='看海'):Math.floor(rnd()*path.length);
  const p=path[index],person={...modelData,name:names[id],line:lines[id],destination:dest.id,chats:0,id,path,index,timer:0,phase:rnd()*6,speed:.87+rnd()*.54,act:'散步'};
  person.root.position.set(p.x,.05,p.z);person.root.rotation.y=p.face;
  people.push(person)
 }
}
export function live(dt,time,player,cars,talking){
 for(const a of people){
  const {root,body,head,arms,legs,path}=a,loc=root.position;
  let t=path[a.index],dx=t.x-loc.x,dz=t.z-loc.z,d=Math.hypot(dx,dz),walking=false;
  const distance=Math.hypot(player.x-loc.x,player.z-loc.z);
  const chatting=talking===a;
  if(!chatting&&a.timer<=0&&d<.06){
   a.act=t.act||'散步';a.timer=t.wait;a.index=(a.index+1)%path.length;a.facing=t.face
  }
  if(chatting)a.facing=Math.atan2(player.x-loc.x,player.z-loc.z);
  else if(a.timer>0)a.timer-=dt;
  else if(d>.06){
   const stop=cars.some(car=>Math.abs(car.x-loc.x)<2.55&&Math.abs(car.z-loc.z)<2.55&&Math.abs(car.speed)>1);
   walking=!stop;
   a.act=stop?'等车通过':'散步';
   if(walking){
    let v=Math.min(a.speed*dt,d);
    loc.x+=v*dx/d;loc.z+=v*dz/d;a.phase+=dt*a.speed*6.1;
    a.facing=Math.atan2(dx,dz)
   }
  }
  root.visible=distance<61;if(!root.visible)continue;
  const diff=(a.facing??0)-root.rotation.y;
  root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*7);
  let sit=a.act==='在广场休息',browse=/挑|看书|咖啡/.test(a.act),swing=walking?Math.sin(a.phase)*.49:0;
  body.position.y=sit?-.28:Math.abs(swing)*.067;
  head.rotation.y=chatting?0:Math.sin(time*1.48+a.id)*(walking?.11:.37);
  head.rotation.x=browse?.31+.09*Math.sin(time*1.8):.035*Math.sin(time*2);
  for(const {leg,shin,k} of legs){
   leg.rotation.x=sit?-1.48:swing*k;
   shin.rotation.x=sit?1.46:walking?.06+Math.max(0,k*Math.cos(a.phase))*.53:0
  }
  for(const {arm,k} of arms){
   arm.rotation.x=walking?-swing*k*.77:sit?-.9:browse&&k===-1?-.75+.51*Math.sin(time*2):-.08;
   arm.rotation.z=k*(chatting?.27+.18*Math.sin(time*3):.098)
  }
 }
}
