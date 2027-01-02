const souvenirs=['','桃花','月光石','贝壳','雪晶','银杏叶','彩羽']
const games={ball:'抛球',wand:'逗猫棒',disc:'飞盘',ride:'骑乘',find:'寻宝'}
const instructions={
  ball:'点空地抛球，等它把球叼回来',
  wand:'按住拖动羽毛，逗它跳起来扑',
  disc:'点向远处，和它玩空中接盘',
  ride:'左右移动，穿过金环',
  find:'点亮藏在风景里的宝物，带它去收集'
}
function mapScreen(){
  garden(1)
  document.body.className='explore'
  const p=data.pets[selected]
  const first=p.trips%6
  const order=Array.from({length:6},(_,i)=>(first+i)%6+1)
  main.innerHTML=`<button class="back">‹ 回小院</button><h2>今天去哪儿？</h2>
  <p>带上玩具出发，收集各地的纪念物</p>
  <div class="atlas">${order.map(i=>`<button class="view${i}" data-place="${i}"><strong>${places[i]}</strong><span>${souvenirs[i]} × ${p.bag?.[i]||0}</span></button>`).join('')}</div>`
  main.querySelector('.back').onclick=()=>home()
  for(const button of main.querySelectorAll('[data-place]')){
    button.onclick=()=>activities(+button.dataset.place,'find')
  }
}
function activities(location,game){
  const p=data.pets[selected]
  const ready=p.food===3&&p.love===2
  const age=p.food===3?2:p.well?1:0
  place=location
  garden(location)
  document.body.className='play'
  const target={ball:5,wand:6,disc:4,ride:8,find:6}[game]
  const available=Object.keys(games).filter(k=>ready||!['ride','find'].includes(k))
  main.innerHTML=`<button class="back">‹ 回小院</button>
  <h2>${places[location]}</h2>
  <p class="tip">${instructions[game]} <b id="points">0 / ${target}</b></p>
  <div id="field" tabindex="0" role="application" aria-label="${games[game]}，方向键移动，空格操作">
    <div class="pet runner"></div><div id="toy" class="${game}"></div>
  </div>
  <nav class="games">${available.map(k=>`<button data-game="${k}" aria-pressed="${k===game}">${games[k]}</button>`).join('')}
  ${ready?'<button id="atlas">地图</button>':''}</nav>`
  const field=main.querySelector('#field'), actor=field.querySelector('.runner'), toy=field.querySelector('#toy')
  const ride=game==='ride',wand=game==='wand',find=game==='find',disc=game==='disc'
  if(wand)field.prepend(toy)
  life.mount(actor,selected,age,'play')
  const state={speed:0,jump:0,tilt:0,facing:0,ride}
  life.drive(state)
  main.querySelector('.back').onclick=()=>home()
  if(ready)main.querySelector('#atlas').onclick=mapScreen
  for(const b of main.querySelectorAll('[data-game]')){
    b.onclick=()=>activities(location||(['ride','find'].includes(b.dataset.game)?p.trips%6+1:0),b.dataset.game)
  }
  let score=0,ended=false,prev=performance.now(),time=0,phase=0,elapsed=0,x=.5,y=.81,tx=.73,ty=.61
  let sx=.5,sy=.79,cooldown=0,held=null,aim=.5,ringX=.5,ringZ=0
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
  const put=(e,u,v)=>{e.style.left=u*100+'%';e.style.top=v*100+'%'}
  const keys=new Set()
  const motionKeys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Enter']
  const getPoint=e=>{
    const r=field.getBoundingClientRect()
    return [clamp((e.clientX-r.x)/r.width,.09,.91),clamp((e.clientY-r.y)/r.height,.14,.88)]
  }
  function launch(u,v){
    if(ended)return
    if(ride){aim=u;return}
    if(find||(!wand&&phase))return
    if(wand&&cooldown)return
    const reach=actor.offsetWidth/field.clientHeight
    tx=u
    ty=wand ? clamp(v,.16,.89-reach*.82) : clamp(v,disc ? Math.max(.48,reach*1.06) : .48,.87)
    sx=x;sy=y;elapsed=0;phase=1
  }
  field.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||ended||find)return
    resume()
    field.focus({preventScroll:true})
    held=e.pointerId
    field.setPointerCapture(held)
    launch(...getPoint(e))
  }
  field.onpointermove=e=>{
    if(held===e.pointerId&&(ride||wand))launch(...getPoint(e))
  }
  field.onpointerup=field.onlostpointercapture=field.onpointercancel=()=>{held=null}
  field.onkeydown=e=>{
    if(!motionKeys.includes(e.code))return
    e.preventDefault()
    if(e.repeat||ended)return
    keys.add(e.code)
    if(e.code==='Space'||e.code==='Enter')launch(x>.5?.18:.82,.55)
  }
  field.onkeyup=e=>keys.delete(e.code)
  field.onblur=()=>{keys.clear();held=null}
  const controller=new AbortController()
  window.addEventListener('blur',field.onblur,{signal:controller.signal})
  field.focus({preventScroll:true})
  function win(){
    if(ended)return
    score++
    play('bell')
    main.querySelector('#points').textContent=score+' / '+target
    if(score!==target)return
    ended=true
    p.love=Math.min(2,p.love+1)
    p.games=(p.games||0)+1
    if(location){
      p.trips++
      p.bag??={}
      p.bag[location]=(p.bag[location]||0)+(find?target:1)
    }
    save()
    state.speed=state.jump=state.tilt=0
    state.facing=-.32;state.ride=false
    toy.hidden=true
    const reward=location?'带回了 '+(find?target:1)+' 份'+souvenirs[location]:'亲密度 '+p.love+' / 2'
    const result=document.createElement('div')
    result.className='result'
    result.innerHTML=`<strong>${games[game]}成功</strong><p>${reward}</p><button id="again">再玩一次</button> <button id="next">${location?'下一站 · '+places[location%6+1]:'回小院'}</button>`
    field.after(result)
    result.querySelector('#again').onclick=()=>activities(location,game)
    result.querySelector('#next').onclick=()=>location?activities(location%6+1,game):home()
    result.querySelector('button').focus()
  }
  let item=null
  if(find){
    toy.hidden=true
    const shapes=['','M20 10C6 -8 0 14 11 17C-9 23 10 42 17 29Q22 46 29 29Q46 22 30 15Q34 -2 20 10','M20 2L35 14L29 32L11 36L4 15Z','M11 35L2 13Q20 -7 38 13L29 35Z','M20 0L24 13L38 10L29 21L37 32L23 28L20 40L16 28L3 32L11 20L2 10L16 13Z','M20 37L18 26Q2 22 2 7L18 3L20 12L23 3L38 7Q32 24 21 26Z','M4 37Q11 5 38 3L34 15L25 19L32 19Q26 30 11 31Z']
    for(let i=0;i<target;i++){
      const b=document.createElement('button')
      b.className='treasure'
      b.setAttribute('aria-label',souvenirs[location]+(i+1))
      b.innerHTML=`<svg viewBox="0 0 40 40" stroke="#fff7cd" stroke-width="1.75" fill="${['','#ff7ca1','#71bafa','#f19d76','#b1f2ff','#ffb127','#bc8bff'][location]}"><path d="${shapes[location]}"/><circle cx="20" cy="19" r="4" fill="white"/></svg>`
      const u=.14+(i%3)*.36+(Math.random()-.5)*.1,v=.25+Math.floor(i/3)*.43+Math.random()*.15
      put(b,u,v)
      field.append(b)
      b.onclick=()=>{
        if(item||ended)return
        item=b;tx=u;ty=v;phase=1;b.classList.add('marked')
      }
    }
  }
  if(ride){
    actor.classList.add('mounted')
    for(let i=0;i<14;i++){
      const spark=document.createElement('i')
      spark.style.setProperty('--lane',(i%2?1:-1)*(20+Math.random()*45)+'vw')
      spark.style.animationDelay=-i*.19+'s'
      field.append(spark)
    }
  }
  function approach(u,v,dt,speed){
    const dx=u-x,dy=v-y,dist=Math.hypot(dx,dy)
    const f=Math.min(1,speed*dt/(dist||1))
    x+=dx*f;y+=dy*f
    state.speed=Math.min(1,dist*10)
    state.facing+=(Math.atan2(dx,Math.max(.11,dy)) - state.facing)*Math.min(1,dt*10)
    return dist<.037
  }
  function frame(now){
    if(!field.isConnected||ended){controller.abort();return}
    const dt=clamp((now-prev)*.001,0,.08)
    prev=now;time+=dt;elapsed+=dt
    const horizontal=Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'))
    const vertical=Number(keys.has('ArrowDown'))-Number(keys.has('ArrowUp'))
    if(ride){
      world.style.backgroundPosition=(50+(x-.5)*15)+'% center'
      aim=clamp(aim+horizontal*dt,.09,.91)
      x+=(aim-x)*Math.min(1,dt*8)
      state.facing=(x-aim)*4;state.speed=1
      ringZ+=dt*(.51+score*.022)
      const depth=ringZ*ringZ
      put(toy,.5+(ringX-.5)*ringZ,.12+.67*depth)
      toy.style.scale=.31+depth*1.3
      if(ringZ>=1){
        if(Math.abs(x-ringX)<.15)win()
        else field.classList.toggle('miss',true)
        ringZ=0
        ringX=[.22,.77,.5,.18,.68,.36,.81,.5][Math.floor(time*1.33)%8]
        if(Math.abs(ringX-x)<.1)ringX=x<.5?.79:.21
      }
      if(ringZ>.17)field.classList.remove('miss')
    }else if(find){
      if(item&&approach(tx,ty,dt,1.09)){
        item.remove();item=null;state.speed=0;win()
      }
    }else if(wand){
      if(horizontal||vertical)launch(clamp(tx+horizontal*dt,.1,.9),clamp(ty+vertical*dt,.17,.82))
      put(toy,tx,ty+sinus(time)*.032)
      cooldown=Math.max(0,cooldown-dt)
      // 用角色实际宽度算出吻端与羽毛的距离，窄屏也能完整看到腾空。
      const dir=tx>=.5?1:-1
      const reach=actor.offsetWidth
      const u=tx-dir*.405*reach/field.clientWidth
      const v=clamp(ty+.82*reach/field.clientHeight,1.05*reach/field.clientHeight,.89)
      if(phase===1&&!cooldown&&approach(u,v,dt,.76)){
        cooldown=1.1
        phase=0
        state.speed=0
        state.prep=dir
        state.facing=dir
      }
      if(cooldown<.94)state.prep=0
      const f=clamp((.94-cooldown)/.84,0,1)
      state.jump=4*f*(1-f)
      if(cooldown&&f>=.5&&phase===0){
        phase=2
        win()
      }
      if(!cooldown&&phase===2){
        phase=0
        tx=x>.5?.19:.81;ty=.29+Math.random()*.3
      }
    }else if(phase===1){
      const f=Math.min(elapsed/(disc?1.17:.94),1)
      const arc=disc?.32*Math.sin(f*Math.PI):.32*Math.abs(Math.sin(f*Math.PI*2))*(1-f*.77)
      put(toy,sx+(tx-sx)*f,sy+(ty-sy)*f-arc-(disc?.22:.06))
      toy.style.rotate=(f*620)+'deg'
      if(f>.1)approach(tx,ty,dt,1.35)
      state.jump=disc&&f>.58?Math.sin((f-.58)*3.74):0
      if(f===1){phase=2;elapsed=0;play('bite')}
    }else if(phase===2){
      state.jump=Math.max(0,state.jump-dt*2.4)
      put(toy,x,y-.15)
      if(!state.jump&&approach(.5,.81,dt,.82)){phase=0;state.speed=0;win()}
    }else{
      put(toy,.5,.88);state.facing=-.22
    }
    put(actor,x,y)
    requestAnimationFrame(frame)
  }
  function sinus(t){return Math.sin(t*7)}
  requestAnimationFrame(frame)
}
