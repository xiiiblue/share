const main=document.querySelector('main')
const world=document.querySelector('#world')
const key='zodiac-courtyard:v1'
const places=['生肖小院','桃花谷','月牙湖','珊瑚湾','极光雪原','金枫岭','云上天宫']
const paw='<span aria-hidden="true">✦</span>'
const sound=document.querySelector('#sound')
const music=new Audio('audio/garden.mp3')
music.loop=true
music.volume=.48
const effect=new Audio()
effect.volume=.32
let enabled=true,started=false
function resume(){
  started=true
  if(enabled&&music.paused)music.play().catch(()=>{})
}
document.addEventListener('click',e=>{if(e.target!==sound)resume()},true)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)music.pause()
  else if(started)resume()
})
function play(id){
  if(!enabled)return
  effect.src='audio/'+id+'.mp3'
  effect.play().catch(()=>{})
}
function toggle(){
  sound.textContent=enabled?'音乐 · 开':'音乐 · 关'
  sound.setAttribute('aria-pressed',enabled)
}
toggle()
sound.onclick=()=>{
  enabled=!enabled
  toggle()
  if(enabled)resume()
  else {music.pause();effect.pause()}
}
function garden(place=0){
  world.style.backgroundPosition=''
  world.innerHTML=''
  world.className='scene'+place
  document.body.className=place?'trip':data.active===null?'choose':'home'
}
let data={pets:{},active:null}, saved=true
try{
  const old=JSON.parse(localStorage.getItem(key))
  if(old?.pets)data=old
}catch{saved=false}
let selected=data.active??5, place=0, live=false
const ages=['幼年','成长','成年']
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{saved=false}
}
const nickname=()=> '小'+names[selected][1]
function choose(){
  place=0
  garden()
  let showAge=0
  main.innerHTML='<h1>生肖小院</h1><p>选一只灵兽，陪它慢慢长大</p><div id="preview" class="pet"></div><div id="ages">'+ages.map(a=>'<button>'+a+'</button>').join('')+'</div><div class="grid">'+
    names.map((name,i)=>'<button class="card" aria-pressed="'+(i===selected)+'">'+portrait(i)+name+'</button>').join('')+
    '</div><button class="primary" id="adopt"></button>'
  const cards=main.querySelectorAll('.card')
  const adopt=document.querySelector('#adopt')
  function select(i){
    selected=i
    main.querySelector("#preview").innerHTML=portrait(i,showAge)
    main.querySelectorAll('#ages button').forEach((b,j)=>{
      b.setAttribute('aria-pressed',j===showAge)
      b.onclick=()=>{showAge=j;select(i)}
    })
    cards.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    adopt.innerHTML=paw+(data.pets[i]?'去看':'带')+nickname()+(data.pets[i]?'':'回家')
  }
  select(selected)
  cards.forEach((b,i)=>b.onclick=()=>{select(i);play('bell')})
  adopt.onclick=()=>{
    live=false
    data.active=selected
    data.pets[selected]??={food:0,well:false,love:0,trips:0}
    save()
    home('', 'rest')
  }
}
function home(message='', mode='rest'){
  place=0
  garden()
  const p=data.pets[selected]
  const adult=p.food===3, sick=p.food===1&&!p.well, ready=adult&&p.love===2
  const meal=foodNames[selected]
  const age=adult?2:p.well?1:0
  const chapter=ready?'结伴同行':adult?'认主':sick?'风雨夜':p.food===2?'初次追蝶':p.well?'雨过天晴':'林间初遇'
  weather(sick?'storm':age===1?'dawn':adult?'autumn':'spring')
  const hint=sick?'山雨突至，它蜷缩着发抖。快给它喝药露。':!p.food?'一只幼兽循着香味走近。把'+meal+'送到它嘴边。':!adult?p.food===1?'雨停了，它又有了精神。喂它吃点东西吧。':'它追着金蝶跑了一圈，等你再喂一口。':ready?'它听出了你的脚步声，回头等你一起出门。':'它长大了。摸摸它的头，让它熟悉你的气息。'
  main.innerHTML=`<button class="back">‹ 换伙伴</button><h2>${chapter}</h2>
    <div class="stats">${names[selected]} · ${['幼年期','成长期','成年期'][age]}　 ·　 ${sick?'着凉了':'健康'}　 ·　 亲密 ${p.love}/2</div>
    <div class="stage"><button class="pet ${sick?'sick':''}" aria-label="摸摸头">
      <span class="mouth"></span></button></div>
    <p class="bubble" role="status">${message||hint}</p>
    <div class="tools">
      <button id="feed" class="${!sick?'active':''}">${food(meal)}${meal}</button>
      <button id="med" class="${sick?'active':''}">${food('药露')}施药</button>
      <button id="pat">摸摸头</button>
      <button id="go" ${ready?'':'disabled'}>去撒欢</button>
    </div>
    <div class="extra"><button id="toys">玩具箱</button><button id="ride" ${ready?'':'disabled'}>骑乘</button><button id="film">成长小剧场</button><button id="switch">${live?'看立绘':'看动作'}</button></div><small>${saved?'出游 '+p.trips+' 次　 ·　 已自动保存':'当前浏览器未允许保存'}</small>`
  const pet=main.querySelector('.pet')
  const showModel=()=>{
    if(!pet.querySelector('canvas')){
      pet.querySelector('.portrait')?.remove()
      life.mount(pet,selected,age,mode)
    }
  }
  if(live)showModel()
  else pet.insertAdjacentHTML('beforeend',portrait(selected,age))
  const mouth=main.querySelector('.mouth')
  const bubble=main.querySelector('.bubble')
  let busy=false
  main.querySelector('#switch').onclick=()=>{if(!busy){live=!live;home()}}
  main.querySelector('#toys').onclick=()=>{if(!busy)activities(0,'ball')}
  main.querySelector('#ride').onclick=()=>{if(!busy)activities(1+p.trips%6,'ride')}
  main.querySelector("#film").onclick=()=>{if(!busy)movie()}
  function interact(kind,button){
    let pointer=null,hand,start,moved=false
    function position(e){
      hand.style.left=e.clientX+'px'
      hand.style.top=e.clientY+'px'
    }
    function create(e){
      showModel()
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
      if(!live){pet.querySelector('canvas')?.remove();pet.insertAdjacentHTML('beforeend',portrait(selected,age))}
      busy=false
    }
    function valid(){
      if(kind==='med'&&!sick){bubble.textContent='它现在很健康，先把药露收好吧。';return false}
      if(kind==='feed'&&sick){bubble.textContent='它着凉了，先给它喝药露。';return false}
      return true
    }
    function serve(){
      resume()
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
        if(kind==='med')p.well=true
        else if(!adult)p.food++
        save()
        home('',kind==='med'||(!adult&&p.food===3)?'grow':p.food===2?'chase':'rest')
        main.querySelector('#'+(p.food===1&&!p.well?'med':p.food===3?'pat':'feed')).focus({preventScroll:true})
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
      if(!moved||distance(e)<Math.max(83,pet.clientWidth*.31))serve()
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
    play('bell')
    home(p.love===2&&adult?'它认得你啦，跟它出去撒欢吧。':'它轻轻蹭了蹭你的手。')
    const actor=main.querySelector('.pet')
    if(!live){
      actor.querySelector('.portrait').remove()
      life.mount(actor,selected,age,'pat')
      setTimeout(()=>{if(actor.isConnected&&!actor.querySelector(".portrait")&&!actor.classList.contains('eating')&&!main.querySelector('.holding')){actor.querySelector('canvas')?.remove();actor.insertAdjacentHTML('beforeend',portrait(selected,age))}},1400)
    }
    life.act('pat')
    main.querySelector('#pat').focus({preventScroll:true})
  }
  main.querySelector('#go').onclick=()=>{
    if(busy)return
    mapScreen()
  }
  main.querySelector('.back').onclick=()=>{if(!busy){data.active=null;save();choose()}}
}
if(data.active===null)choose()
else home()
// 小剧场只读取已选生肖，不触碰养成记录。镜头时间在后台暂停。
function movie(){
  const cuts=[
    [3.8,0,'enter','spring'],
    [3.5,0,'shelter','storm'],
    [3.8,1,'grow','dawn'],
    [4.6,1,'chase','summer'],
    [3.2,1,'sleep','snow'],
    [4.4,2,'grow','autumn'],
    [4.6,2,'gift','spring']
  ]
  main.innerHTML='<button class="back">‹ 回小院</button><div class="stage"><div class="pet"></div></div><progress max="27.9" value="0" aria-label="剧情进度"></progress>'
  document.body.className='movie'
  const actor=main.querySelector('.pet')
  let index=-1, elapsed=0,total=0,last=performance.now()
  const back=()=>home()
  main.querySelector('.back').onclick=back
  function frame(now){
    if(!actor.isConnected)return
    const delta=document.hidden?0:Math.min((now-last)/1000,.15)
    last=now
    elapsed+=delta
    total+=delta
    if(index===-1||elapsed>=cuts[index][0]){
      if(++index===cuts.length){back();return}
      elapsed=0
      const [,age,mode,season]=cuts[index]
      weather(season)
      actor.className='pet '+(mode==='shelter'?'sick':'')
      life.mount(actor,selected,age,mode)
      if(mode==='grow')play('bell')
    }
    main.querySelector('progress').value=total
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
function weather(season){
  world.className=season
  const fall=['storm','snow','autumn'].includes(season)
  world.innerHTML=fall?Array.from({length:season==='storm'?70:30},(_,i)=>
    '<i style="left:'+((i*37)%101)+'%;animation-delay:-'+i*.363+'s"></i>').join(''):''
}
