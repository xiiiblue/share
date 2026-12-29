import * as T from './vendor/three.module.min.js';
import {scene,shops,pi,group,box,ball,cyl,shadow,plant,sign,bake,block,texture,plane,wood,iron,oak,cream,leaf,pick,rnd} from './world.js';
const catalog=[
 ['MERCADO','安娜果蔬铺','market'],['PÃO DOURADO','金穗面包房','bread'],['CASA 03','三号公寓','home'],['LIVRARIA','灯塔书店','books'],
 ['CAFÉ LUZ','光影咖啡','cafe'],['FLORISTA','茉莉花店','bloom'],['CASA 07','七号公寓','home'],['ATELIER','画室','art'],
 ['CASA AZUL','蓝屋','home'],['PADARIA','海风烘焙','bread'],['GALERIA','小画廊','art'],['CASA 12','十二号公寓','home'],
 ['ROSAS','玫瑰花店','bloom'],['O LIVRO','白帆书屋','books'],['CASA 15','十五号公寓','home'],['TERRA','大地餐厅','cafe'],
 ['DO PORTO','港口餐厅','cafe'],['CASA 18','十八号公寓','home'],['POMAR','果园小铺','market'],['CASA 20','二十号公寓','home']
];
const paints=[0xf3a936,0xe38b75,0x84c8c1,0xffd592,0xfff0d0,0xeb8978,0x96cdce,0xf1c15f];
const trim=[0x126761,0x973f38,0x2f6279,0x397455,0x24607f,0x96374e,0xa85530,0x285d5a];
const glass=0x244755;
function paintTile(accent){
 const t=texture(128,128,c=>{
  c.fillStyle='#fff2db';c.fillRect(0,0,128,128);c.fillStyle='#'+accent.toString(16).padStart(6,'0');
  c.translate(64,64);
  for(let i=0;i<4;i++){
   c.rotate(pi/2);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-68,-12,-57,-57);c.quadraticCurveTo(-15,-63,0,0);c.fill();
   c.fillRect(-7,36,14,28)
  }
  c.fillStyle='#ffa743';c.beginPath();c.arc(0,0,11,0,pi*2);c.fill()
 });t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(8,2);return t
}
function building(x,z,s,id){
 const [title,name,kind]=catalog[id],color=paints[id%8],accent=trim[id%8];
 let g=group(scene,x,0,z,s===1?0:pi);
 const item={x,z,s,id,title,name,kind};shops.push(item);
 function solid(c,a,y,b,w,h,d){
  box(g,c,a,y,b,w,h,d);block(x+a*s,z+b*s,w,d)
 }
 // 房屋本地坐标：入口位于原点，内侧沿 -Z。
 const height=3.9+3.12*(2+(id*7%3));
 solid(cream,0,1.9,-7.95,11,3.8,.2);
 for(let side of [-1,1]){
  solid(cream,side*5.41,1.9,-4,.19,3.8,8);
  solid(color,side*3.225,1.9,-.12,4.55,3.8,.24);
  box(g,cream,side*5.22,2,.06,.32,4,.23);
  box(g,accent,side*.97,1.55,.07,.15,3.1,.26);
  box(g,cream,side*3.12,1.72,.03,3.87,2.37,.19);
  box(g,glass,side*3.12,1.72,.15,3.54,2.1,.1);
  box(g,0x426474,side*3.12,2.35,.202,3.54,.84,.01);
  for(let j=-1;j<=1;j++){
   box(g,wood,side*3.12+j*.91,.89,.221,.79,.054,.075);
   for(let q=0;q<4;q++){
    const col=kind==='books'?pick(paints):0xb98d5e;
    if(kind==='books')box(g,col,side*3.12+j*.91-.23+q*.15,1.154,.223,.115,.4,.065);
    else cyl(g,col,side*3.12+j*.91-.26+q*.17,1.036,.224,.058,.259,.041,7)
   }
  }
  for(let i=-1;i<=1;i++)box(g,accent,side*3.12+i*.9,1.72,.225,.07,2.1,.1);
  box(g,cream,side*3.12,2.23,.21,3.58,.075,.11);
  plane(g,paintTile(accent),side*3.1,.34,.256,4.1,.66);
  const canopy=group(g,side*3.13,2.92,.88);canopy.rotation.x=.29;
  for(let j=0;j<11;j++){
   const c=j%2?cream:accent;
   box(canopy,c,(j-5)*.37,0,0,.372,.073,1.61);
   box(canopy,c,(j-5)*.37,-.108,.8,.373,.25,.053)
  }
 }
 box(g,cream,0,3.4,0,2.02,1,.3);
 box(g,accent,0,3.44,.21,5.66,.94,.16);
 sign(g,title,0,3.44,.31,5.58,.88,'#'+accent.toString(16).padStart(6,'0'));
 box(g,0xe1b78d,0,.014,-4,10.9,.04,8);
 for(let i=0;i<13;i++)box(g,0xb97e56,0,.035,-.5-i*.59,10.8,.003,.013);
 box(g,cream,0,3.84,-4,11,.16,8);
 for(let k of [-1,1]){
  box(g,wood,5.2*k,.125,-4,.18,.25,7.84);
  box(g,wood,5.2*k,3.43,-4,.22,.36,7.84);
  box(g,wood,5.48*k,1.6,-4,.21,3.28,.18);
  for(let j of [-2,-6]){
   box(g,cream,5.54*k,1.86,j,.21,2.32,2.58);
   box(g,accent,5.67*k,1.86,j,.072,2.08,2.29);
   box(g,glass,5.71*k,1.86,j,.053,1.87,2.08);
   box(g,cream,5.75*k,1.86,j,.082,1.87,.073);
   box(g,cream,5.75*k,2.24,j,.082,.071,2.08)
  }
 }
 box(g,wood,0,.15,-7.72,10.5,.3,.13);
 box(g,color,0,(height+3.9)/2,-4,10.99,height-3.9,8);
 for(let h=3.9;h<height-.4;h+=3.12){
  box(g,cream,0,h,-4,11.18,.17,8.32);
  for(let j=0;j<4;j++){
   let a=j*2.61-3.915;
   box(g,cream,a,h+1.54,.11,1.52,2.29,.18);
   box(g,glass,a,h+1.52,.215,1.2,2.01,.065);
   box(g,0x4f7585,a,h+2.23,.25,1.2,.52,.018);
   box(g,cream,a,h+1.52,.26,.055,2,.08);box(g,cream,a,h+1.95,.27,1.23,.06,.08);
   for(let k of [-1,1]){
    box(g,accent,a+k*.94,h+1.55,.22,.48,2.15,.12);
    for(let l=0;l<6;l++)box(g,0x243f46,a+k*.94,h+.77+.29*l,.283,.39,.038,.04)
   }
   if((j+id)%3!==2){
    box(g,cream,a,h+.34,.44,2.17,.15,1.09);
    for(let l=0;l<9;l++)box(g,iron,a+(l-4)*.24,h+.85,.94,.038,.97,.045);
    box(g,iron,a,h+1.35,.94,2.04,.07,.07);
    for(let k of [-1,1])box(g,iron,a+k,h+1.35,.52,.065,.07,.86);
    if(rnd()<.56){
     box(g,0xb54f39,a,h+.68,1.05,1.28,.31,.3);
     for(let k=0;k<7;k++)ball(g,pick([0xf4426c,0xe92c64,0xf7a742,0x48803a]),a+(k-3)*.17,h+.91+rnd()*.1,1.05,.36,.38,.44)
    }
   }
  }
  for(let side of [-1,1])for(let j=0;j<3;j++){
   box(g,cream,side*5.54,h+1.5,-1.4-j*2.55,.17,2.02,1.35);
   box(g,glass,side*5.64,h+1.5,-1.4-j*2.55,.1,1.8,1.1);
   box(g,cream,side*5.71,h+1.5,-1.4-j*2.55,.09,1.88,.08)
  }
 }
 box(g,cream,0,height,-4,11.5,.34,8.55);
 for(let k of [-1,1])box(g,0xb74d2e,0,height+.74,-4+k*2.15,11.48,.23,4.6).rotation.x=k*.32;
 box(g,cream,-3.5,height+1.79,-4,1.03,1.7,.87);
 box(g,0x9d4533,-3.5,height+2.65,-4,1.25,.19,1.15);
 // 室内陈设独立合批，远离入口时可以整体隐藏。
 const facade=g;
 g=group(scene,x,0,z,s===1?0:pi);item.furniture=g;
 const fruit=(u,b,y)=>{
  for(let j=0;j<3;j++){
   let a=u+(j-1)*.94;
   const col=kind==='bread'?0xe4a346:[0xe64430,0xffa31b,0x7fac3e][j];
   box(g,oak,a,y,b,.92,.25,.81);
   for(let k=0;k<3;k++)box(g,wood,a,y-.1+.098*k,b+.412,.91,.026,.028);
   for(let k=0;k<12;k++)ball(g,col,a+(k%4-1.5)*.2,y+.18+rnd()*.09,b+(Math.floor(k/4)-1)*.21,.215,.23,kind==='bread'?.42:.21)
  }
 };
 const table=(a,b)=>{
  box(g,wood,a,.42,b,.19,.8,.19);
  shadow(g,a,b,4,2.4,.056);
  cyl(g,oak,a,.8,b,.82,.09,.82,16);block(x+a*s,z+b*s,1.45,1.45);
  cyl(g,cream,a,.94,b,.109,.2);ball(g,leaf,a,1.14,b,.3);
  for(let k of [-1,1]){
   solid(accent,a+k*1.07,.55,b,.55,.11,.61);
   for(let n of [-1,1])for(let m of [-1,1])box(g,wood,a+k*1.07+n*.22,.25,b+m*.24,.065,.5,.065);
   const u=a+k*.52;
   cyl(g,cream,u,.863,b,.21,.035);
   box(g,accent,a+k*1.33,.87,b,.12,.68,.58);
   if(id!==4){
    ball(g,id===15?0x9e4528:0x548691,u,.927,b,.31,.108,.147);
    if(id===16)cyl(g,0x427585,u+.168,.93,b,.075,.023,.075,3);
    for(let j=-1;j<=1;j++)ball(g,j?0x78a341:0xf36634,u+.085*j,.918,b+.103,.078);
    continue
   }
   cyl(g,0xf4e3c5,a+k*.52,.933,b,.077,.125,.09);
   cyl(g,0x844328,a+k*.52,.995,b,.077,.014);
  }
 };
 const painting=(a,b,y)=>{
  box(g,wood,a,y,b,2.23,1.64,.1);box(g,0x86cfde,a,y,b+.07,2,1.42,.055);
  ball(g,0xffdb7d,a+.52,y+.32,b+.121,.46,.46,.04,true);
  for(let j=0;j<3;j++)ball(g,[0x397f8e,0x42856c,0x6aae8b][j],a-.57+j*.55,y-.39,b+.14+j*.02,.95,.58+rnd()*.37,.08);
 };
 for(let l of [-3,0,3])painting(l,-7.73,2.28);
 if(kind==='cafe'||kind==='bread'||kind==='market'){
  solid(wood,0,.51,-6.28,7,1.02,1.09);
  box(g,oak,0,1.064,-6.29,7.22,.112,1.19);
  for(let i=-7;i<=7;i++)box(g,0x7c452f,i*.463,.5,-5.728,.057,.99,.064);
  for(let k of [-1,1]){
   for(let j=0;j<5;j++)cyl(g,j%2?0x477266:0xe7bb65,k*(1.1+j*.3),1.32,-6.4,.09,.41,.05);
   box(g,iron,2.7*k,1.43,-6.08,.52,.48,.29)
  }
  plant(g,0,1.12,-6,.88,true)
 }else{
  box(g,accent,0,.047,-4.7,2.89,.01,3.7);
  box(g,0xeaceab,0,.054,-4.7,2.66,.005,3.48);
  box(g,accent,0,.058,-4.7,2.54,.005,3.33)
 }
 for(let l of [-2.7,2.7]){
  cyl(g,iron,l,3.42,-4,.026,.65);cyl(g,0xeebe62,l,3.06,-4,.41,.28,.16);ball(g,0xfff8b0,l,2.92,-4,.29);
  if(kind==='cafe')table(l,-3.4);
  else if(kind==='home'){
   if(l<0){
    solid(0x448b8b,l,.4,-4.2,3,.68,1.24);
    box(g,0x34807d,l,1,-4.77,3,.87,.28);
    for(let k of [-1,1])box(g,k>0?cream:0xe39856,l+.84*k,1,-4.4,.59,.58,.21).rotation.y=k*.3;
    solid(oak,l,.3,-2.48,2,.57,.78)
   }else{
    solid(wood,l,.29,-5,2.4,.53,3);
    box(g,cream,l,.63,-5,2.4,.27,3);
    box(g,accent,l,.84,-4.46,2.43,.21,1.96);
    box(g,0xfffbed,l,.86,-5.96,1.7,.26,.67)
   }
  }else if(kind==='books'){
   for(let b of [-2,-5]){
    solid(wood,l,1.1,b,3.1,2.2,.46);
    for(let i=0;i<4;i++)for(let j=0;j<16;j++)box(g,pick(paints),l-1.35+j*.18,.35+.5*i,b+.25,.15,.32+.13*rnd(),.28)
   }
  }else if(kind==='art'){
   solid(cream,l,.82,-3,2.8,1.64,.52);painting(l,-2.76,1.63)
  }else{
   solid(wood,l,.49,-3.5,3,.93,1);
   if(kind==='bloom')for(let j=-1;j<2;j++)plant(g,l+j,.95,-3.5,1.25,true);
   else fruit(l,-3.5,1.04)
  }
 }
 bake(g);g=facade;
 const stand=kind==='market'||kind==='bread';
 if(stand){
  solid(wood,-3.1,.51,.85,3.46,.98,.98);fruit(-3.1,.86,1.06);
  for(let i=0;i<4;i++)box(g,oak,-3.1,.136+i*.156,1.35,3.49,.13,.035);
  shadow(g,-3.1,.88,5.42,2.87);
  if(kind==='market'){
   solid(wood,2.78,.4,.82,3,.8,.9);fruit(2.78,.83,.88);
   for(let i=0;i<4;i++){
    cyl(g,0xae6d35,-1.42,.365+i*.127,1.28,.25,.109,.296);
    ball(g,0x739d36,-1.42+.125*Math.sin(i*2),.88,1.28+.115*Math.cos(i*2),.22)
   }
  }
  for(let i=0;i<3;i++)sign(g,['2.50','1.80','3.00'][i],-4.05+i*.95,.81,1.36,.64,.26,'#1d363b')
 }
 if(kind==='cafe'){
  solid(oak,-3,.53,.9,1.41,1.04,.65);
  sign(g,id===4?'CAFÉ':'MENU',-3,.65,1.24,1.34,.58,'#203832')
 }
 for(let i of [-1,1]){
  const u=i*4.97;plant(g,u,.02,.74,1.34,kind==='bloom');block(x+u*s,z+.74*s,.5,.5);
  plant(g,u,0,-6.9,1.6,true)
 }
 box(g,accent,0,.052,-.76,1.79,.033,1.17);
 shadow(g,0,.23,3.36,1.2,.057);
 if(id%3===0){
  for(let j=0;j<7;j++){
   const a=4.89-.19*Math.sin(j);
   ball(g,0x498340,a,6.79-j*.61,.63,1.09,1.15,.84);
   for(let m=0;m<5;m++)ball(g,m%3?0xdc2462:0xff5594,a+rnd()-.6,6.82-j*.61+rnd()*.61,1,.46,.42,.49)
  }
 }
 bake(g)
}
export function buildings(){
 let i=0;
 for(let [x,z] of [[0,-16],[-36,-16],[36,-16],[-36,16],[36,16]]){
  for(const s of [1,-1])for(const k of [-1,1])building(x+k*5.55,z+s*8,s,i++)
 }
 // 街巷上方的节庆彩旗
 const g=group(scene);
 for(let x of [-42,-29,-9,7,28,43]){
  for(let j=0;j<21;j++){
   let y=6.3+(j-10)**2*.016;
   box(g,iron,x,y,j*.8-8,.02,.025,.86).rotation.x=-(j-10)*.04;
   cyl(g,pick([0xffe8a0,0xf45850,0x48b7b2,0xf3a241]),x,y-.24,j*.8-8,.01,.49,.29,4).rotation.y=pi/4
  }
 }
 bake(g)
}
