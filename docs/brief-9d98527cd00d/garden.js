const main=document.querySelector('main')
const world=document.querySelector('#world')
const key='zodiac-courtyard:v1'
const places=['生肖小院','桃花谷','月牙湖']
const paw='<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><ellipse cx="5" cy="13" rx="3.4" ry="4.6"/><ellipse cx="12" cy="7" rx="3.4" ry="5"/><ellipse cx="21" cy="7" rx="3.4" ry="5"/><ellipse cx="27" cy="13" rx="3.4" ry="4.6"/><path d="M6 24Q16 4 26 24Q29 33 16 29Q3 33 6 24"/></svg>'
function garden(place=0){
  const sky=['#b9e6ee','#ffd6c9','#7c8bc8'][place]
  const grass=['#b6d984','#f6c89d','#809fd1'][place]
  const tree=['#96ca79','#ffacb6','#526dac'][place]
  const w=Math.max(360,800*innerWidth/innerHeight)
  let art=oval(w*.74,144,64,64,place===2?'#fffcd2':'#fff6b4')
  for(let i=0;i<10;i++){
    const x=w*(i%5)/4+(i<5?15:-60), y=i<5?180+40*Math.cos(i*9):340+80*Math.sin(i*6)
    art+=oval(x,y,112,20,'#fffef2')+oval(x-25,y-22,53,40,'#fffef2')+oval(x+35,y-10,45,29,'#fffef2')
  }
  art+=oval(w*.19,710,w*.52,273,'#a6d8bc')+oval(w*.85,703,w*.52,308,'#94cdb0')
  art+=oval(w*.3,849,w,310,grass)+oval(w*.85,910,w,303,place===2?'#88d7e3':'#d6e994')
  art+=path('M'+w*.45+' 568q130 42 0 89t-132 160h420q-280-94-138-145t-150-104',place===2?'#bdeafa':'#ffedb8')
  for(const flip of [0,1]){
    art+='<g transform="'+(flip?'translate('+w+' 0) scale(-1 1)':'')+'">'
    const size=Math.min(1,w/1200)
    art+='<g transform="translate(0 620) scale('+size+')">'
    art+=path('M-30 0L14 -418L72 -418L68 -260L146 -324L154 -295L73 -205L102 0','#bd855d')
    for(let i=0;i<12;i++){
      const x=200*Math.cos(i*2), y=-410+Math.sin(i*2)*78
      art+=oval(x,y,104,91,tree)+oval(x-16,y-34,90,63,'#ffffae55')
    }
    art+='</g>'
    for(let i=0;i<12;i++)art+=oval(i*32*size,640+Math.sin(i*4)*20,63*size,90-i*5,i%2?tree:'#84bc79')
    for(let i=0;i<42;i++){
      const x=(i*157)%(w*.42), y=670+(i*31)%142
      art+=oval(x,y,9,3,'#82b86b')
      if(i%3)continue
      for(let j=0;j<5;j++)art+=oval(x+7*Math.sin(j*1.257),y-9+7*Math.cos(j*1.257),6,6,i%2?'#fffdf2':'#ff9a82')
      art+=oval(x,y-9,5,5,'#ffca42')
    }
    art+='</g>'
  }
  world.style.background='linear-gradient('+sky+', #fff8da 63%)'
  world.innerHTML='<svg width="100%" height="100%" viewBox="0 0 '+w+' 800" preserveAspectRatio="none">'+art+'</svg>'
}
let data={pets:{},active:null}, saved=true
try{
  const old=JSON.parse(localStorage.getItem(key))
  if(old?.pets)data=old
}catch{saved=false}
let selected=data.active??2, place=0, step=0
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{saved=false}
}
const nickname=()=> '小'+names[selected][1]
function choose(){
  place=0
  garden()
  main.innerHTML='<h1>生肖小院</h1><p>选一只生肖，陪它慢慢长大</p><div class="grid">'+
    names.map((name,i)=>'<button class="card" aria-pressed="'+(i===selected)+'">'+animal(i)+name+'</button>').join('')+
    '</div><button class="primary" id="adopt"></button>'
  const cards=main.querySelectorAll('.card')
  const adopt=document.querySelector('#adopt')
  function select(i){
    selected=i
    cards.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    adopt.innerHTML=paw+(data.pets[i]?'去看':'带')+nickname()+(data.pets[i]?'':'回家')
  }
  select(selected)
  cards.forEach((b,i)=>b.onclick=()=>select(i))
  adopt.onclick=()=>{
    data.active=selected
    data.pets[selected]??={food:0,well:false,love:0,trips:0}
    save()
    home()
  }
}
function home(message=''){
  place=0
  garden()
  const pet=data.pets[selected]
  const grown=pet.food===3 && pet.well
  const ready=grown && pet.love===2
  const hint=!pet.food?'肚子咕咕叫，喂我吃点东西吧！':
    !pet.well?'阿嚏！我着凉了，给我喝点药吧。':
    !grown?'还想再吃一口，我要快快长大！':
    !ready?'我长大啦，摸摸我的头好吗？':'我认得你的脚步声啦！跟我去撒欢吧！'
  main.innerHTML='<button class="back">‹ 换伙伴</button><h2>'+nickname()+' · '+(grown?'成年期':pet.food?'成长期':'幼年期')+'</h2>'+
    '<div class="stats">成长 '+pet.food+'/3　'+(pet.food&&!pet.well?'着凉了':'健康')+'　亲密 '+pet.love+'/2</div>'+
    '<p class="bubble" role="status">'+(message||hint)+'</p>'+
    '<button class="pet" aria-label="摸摸头" style="--scale:'+(.59+.125*pet.food)+'">'+animal(selected,grown)+'</button>'+
    '<div class="tools"><button>喂食</button><button>施药</button><button>摸摸头</button></div>'+
    '<button class="primary" id="go" '+(ready?'':'disabled')+'>'+paw+(ready?'跟它去撒欢':'长大并熟悉你后出门')+'</button>'+
    '<small>'+(saved?'已出游 '+pet.trips+' 次 · 自动保存到本机':'浏览器未允许保存，进度仅本次有效')+'</small>'
  const [food,med,pat]=main.querySelectorAll('.tools button')
  function change(action){
    if(action==='food'){
      if(pet.food===3)return home('吃饱啦！'+hint)
      if(pet.food&&!pet.well)return home('鼻子堵住了，先给我施药吧。')
      pet.food++
    }else if(action==='med'){
      if(!pet.food||pet.well)return home('我很健康，不用吃药哦。'+hint)
      pet.well=true
    }else{
      if(pet.love===2)return home('好舒服呀！'+hint)
      pet.love++
    }
    save()
    home(action==='med'?'好多了！再喂我两次就能长大啦。':'')
    main.querySelector('.pet').animate([{translate:'0 0'},{translate:'0 -18px'},{translate:'0 0'}],350)
    main.querySelectorAll('.tools button')[['food','med','pat'].indexOf(action)].focus({preventScroll:true})
  }
  food.onclick=()=>change('food')
  med.onclick=()=>change('med')
  pat.onclick=main.querySelector('.pet').onclick=()=>change('pat')
  main.querySelector('#go').onclick=()=>{
    place=1+pet.trips%2
    step=0
    walk()
  }
  main.querySelector('.back').onclick=()=>{data.active=null;save();choose()}
}
function walk(){
  garden(place)
  const done=step===3
  const flower=Array.from({length:5},(_,i)=>'<g transform="rotate('+i*72+' 20 20)">'+oval(20,11,7,10,'#ff8dac',1.5)+'</g>').join('')+oval(20,20,5,5,'#ffe686')
  const prize='<svg class="prize" viewBox="0 0 40 40" stroke="#9d5739">'+(place===1?flower:path('M20 1L26 13L39 16L29 25L31 38L20 32L9 38L11 25L1 16L14 13Z','#ffdf58',2))+'</svg>'
  const thing=place===1?'桃花':'星光'
  main.innerHTML='<button class="back">‹ 回小院</button><h2>'+places[place]+'</h2><p class="bubble">'+
    (done?nickname()+'把收集的'+thing+'送给了你！':'跟着'+nickname()+'，点它一起收集'+thing+'　'+step+'/3')+'</p>'+
    '<div class="trail"><button class="pet" aria-label="跟上它">'+animal(selected,true)+'</button></div>'+
    (done?'<button class="primary">一起回家</button>':'')
  const pet=main.querySelector('.pet')
  pet.insertAdjacentHTML('beforeend',prize.repeat(done?3:1))
  if(step && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const trail=pet.parentElement
    const dx=[0,-65,50,-17][step]*trail.clientWidth/100
    const dy=[0,-28,-18,30][step]*trail.clientHeight/100
    pet.animate([{translate:dx+'px '+dy+'px'},{translate:dx/2+'px '+(dy/2-45)+'px'},{translate:'0 0'}],360)
  }
  pet.style.left=[0,65,15,32][step]+'%'
  pet.style.top=[12,40,58,28][step]+'%'
  if(!done)pet.onclick=()=>{
    if(++step===3){data.pets[selected].trips++;save()}
    walk()
  }
  else {
    pet.disabled=true
    main.querySelector('.primary').onclick=()=>home()
  }
  main.querySelector('.back').onclick=()=>home()
  ;(done?main.querySelector('.primary'):pet).focus({preventScroll:true})
}
window.onresize=()=>garden(place)
if(data.active===null)choose()
else home()
