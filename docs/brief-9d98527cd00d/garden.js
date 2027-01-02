const main=document.querySelector('main')
const world=document.querySelector('#world')
const key='zodiac-courtyard:v1'
const places=['生肖小院','桃花谷','月牙湖']
const paw='<span aria-hidden="true">✦</span>'
const sound=document.querySelector('#sound')
const narrator=new Audio()
const effect=new Audio()
let enabled=true
function play(id){
  if(!enabled)return
  const player=typeof id==='number'?narrator:effect
  player.src='audio/'+id+'.mp3'
  player.play().catch(()=>{})
}
function toggle(){
  sound.textContent=enabled?'声音 · 开':'声音 · 关'
  sound.setAttribute('aria-pressed',enabled)
}
toggle()
sound.onclick=()=>{
  enabled=!enabled
  toggle()
  if(enabled)play(0)
  else {narrator.pause();effect.pause()}
}
function garden(place=0){
  world.className='scene'+place
  document.body.className=place?'trip':data.active===null?'choose':'home'
}
let data={pets:{},active:null}, saved=true
try{
  const old=JSON.parse(localStorage.getItem(key))
  if(old?.pets)data=old
}catch{saved=false}
let selected=data.active??5, place=0, step=0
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
  cards.forEach((b,i)=>b.onclick=()=>{select(i);play('bell')})
  adopt.onclick=()=>{
    data.active=selected
    data.pets[selected]??={food:0,well:false,love:0,trips:0}
    save();play(data.pets[selected].food?0:1)
    home()
  }
}
function home(message=''){
  place=0
  garden()
  const p=data.pets[selected]
  const adult=p.food===3, sick=p.food===1&&!p.well, ready=adult&&p.love===2
  const meal=foodNames[selected]
  const size=73+p.food*9
  const [x,y]=rigs[selected]
  const hint=sick?'它着凉了，给它喝一瓶药露吧。':!adult?'拖动'+meal+'到嘴边，或点一下送到它嘴里。':ready?'它认得你的脚步声了，正等你一起出门。':'它已经长大了，轻轻摸摸它的头。'
  main.innerHTML=`<button class="back">‹ 换伙伴</button><h2>${names[selected]} · ${adult?'成年期':p.food?'成长期':'幼年期'}</h2>
    <div class="stats">成长 ${p.food}/3　 ·　 ${sick?'着凉了':'健康'}　 ·　 亲密 ${p.love}/2</div>
    <div class="stage"><button class="pet" aria-label="摸摸头" style="width:${size}%">${animal(selected,true)}
      <span class="mouth" style="left:${x/2.25}%;top:${y/2.25}%"></span></button></div>
    <p class="bubble" role="status">${message||hint}</p>
    <div class="tools">
      <button id="feed" class="${!sick?'active':''}">${food(meal)}${meal}</button>
      <button id="med" class="${sick?'active':''}">${food('药露')}施药</button>
      <button id="pat">摸摸头</button>
      <button id="go" ${ready?'':'disabled'}>去撒欢</button>
    </div>
    <small>${saved?'出游 '+p.trips+' 次　 ·　 已自动保存':'当前浏览器未允许保存'}</small>`
  const pet=main.querySelector('.pet')
  const mouth=main.querySelector('.mouth')
  const bubble=main.querySelector('.bubble')
  let busy=false
  function interact(kind,button){
    let pointer=null,hand,start,moved=false
    function position(e){
      hand.style.left=e.clientX+'px'
      hand.style.top=e.clientY+'px'
    }
    function create(e){
      hand=document.createElement('div')
      hand.className='holding'
      hand.innerHTML=food(kind==='feed'?meal:'药露')+'<div class="hand"></div>'
      main.append(hand)
      position(e)
    }
    function cancel(){
      pointer=null
      hand?.remove()
      hand=null
      pet.classList.remove('reach')
      busy=false
    }
    function valid(){
      if(kind==='med'&&!sick){bubble.textContent='它现在很健康，先把药露收好吧。';return false}
      if(kind==='feed'&&sick){bubble.textContent='它着凉了，先给它喝药露。';play(2);return false}
      return true
    }
    function serve(){
      busy=true
      pet.classList.remove('reach')
      const target=mouth.getBoundingClientRect()
      hand.style.transition='top .4s ease,left .4s ease'
      hand.getBoundingClientRect()
      position({clientX:target.x-5,clientY:target.y+6})
      pet.classList.add('eating')
      bubble.textContent=kind==='med'?'它低头喝下了药露。':adult?'它凑过来，吃了一口'+meal+'。':'它探过头来，咬住了'+meal+'。'
      setTimeout(()=>{hand.classList.add('taken');play('bite')},430)
      setTimeout(()=>{
        let voice
        if(kind==='med'){p.well=true;voice=3}
        else if(!adult){p.food++;voice=[0,2,4,p.love===2?6:5][p.food]}
        save()
        home()
        if(voice)play(voice)
        main.querySelector('#'+(voice===2?'med':p.food===3?'pat':'feed')).focus({preventScroll:true})
      },1350)
    }
    button.onpointerdown=e=>{
      if(busy||!e.isPrimary||e.button!==0||!valid())return
      busy=true
      pointer=e.pointerId
      start=e
      moved=false
      button.setPointerCapture(pointer)
      window.addEventListener('blur',abort)
      create(e)
    }
    const distance=e=>{
      const r=mouth.getBoundingClientRect()
      return Math.hypot(e.clientX-r.x,e.clientY-r.y)
    }
    button.onpointermove=e=>{
      if(pointer!==e.pointerId)return
      moved ||= Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>10
      position(e)
      pet.classList.toggle('reach',distance(e)<100)
    }
    function abort(){
      window.removeEventListener('blur',abort)
      if(pointer!==null)cancel()
    }
    button.onpointercancel=button.onlostpointercapture=e=>{if(pointer===e.pointerId)abort()}
    button.onpointerup=e=>{
      if(pointer!==e.pointerId)return
      window.removeEventListener('blur',abort)
      pointer=null
      if(!moved||distance(e)<78)serve()
      else {cancel();bubble.textContent='靠近它的嘴巴再松手试试。'}
    }
    button.onclick=e=>{
      if(e.detail||busy||!valid())return
      busy=true
      const r=button.getBoundingClientRect()
      create({clientX:r.x+r.width/2,clientY:r.y})
      serve()
    }
  }
  interact('feed',main.querySelector('#feed'))
  interact('med',main.querySelector('#med'))
  main.querySelector('#pat').onclick=pet.onclick=()=>{
    if(busy)return
    p.love=Math.min(2,p.love+1)
    save()
    play(adult&&p.love===2?6:'bell')
    home(p.love===2&&adult?'它认得你啦，跟它出去撒欢吧。':'它轻轻蹭了蹭你的手。')
    main.querySelector('.head').animate([{rotate:'0deg'},{rotate:'-9deg'},{rotate:'0deg'}],650)
    main.querySelector('#pat').focus({preventScroll:true})
  }
  main.querySelector('#go').onclick=()=>{
    if(busy)return
    place=1+p.trips%2
    step=0
    walk()
  }
  main.querySelector('.back').onclick=()=>{if(!busy){data.active=null;save();choose()}}
}
const oval=(x,y,a,b,c,s)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${s}"/>`
const path=(d,c,s)=>`<path d="${d}" fill="${c}" stroke-width="${s}"/>`
function walk(){
  garden(place)
  const done=step===3
  play(done?9:step?"bell":place+6)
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
if(data.active===null)choose()
else home()
