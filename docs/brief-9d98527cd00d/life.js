// 每一帧都选用当前生肖、当前年龄的原画。动作只切换姿势，不拉伸原画。
const life=(()=>{
  const assets={
    child:'child.webp',
    youth:'youth.webp',
    guardian:'guardian.webp',
    low0:'low0.webp',
    low1:'low1.webp',
    low2:'low2.webp',
    run0:'run0.webp',
    run1:'run1.webp',
    run2:'run2.webp',
    leap0:'leap0.webp',
    leap1:'leap1.webp',
    leap2:'leap2.webp',
    ride2:'ride2.webp'
  }
  // 动作图各行的分隔位置略有不同，坐标单位为格宽的百分之一。
  const cuts={
    leap0:[[100,198,300],[100,199,300],[97,200,300],[98,198]],
    leap1:[[100,200,300],[100,199,303],[100,200,300],[97,194]],
    leap2:[[100,200,300],[100,199,300],[99,199,299],[98,199]],
    low0:[[97,200,300],[101,197,300],[100,199,297]],
    low1:[[],[101,198,300],[]],
    low2:[[99,199,300],[100,198,300],[98,199,299]],
    ride2:[[100,199,300],[100,199,303],[100,201,301]],
    run0:[[95,197,298],[100,198,303],[97,201,299],[100,197]],
    run1:[[],[101,200,301],[101,200,300]],
    run2:[[101,200,301],[101,201,301],[100,199,300]]
  }
  const sheets=new Map()
  const rest=['child','youth','guardian']
  const mouth=[
    [[.27,.43],[.34,.43],[.34,.46],[.24,.44],[.21,.34],[.27,.4],[.26,.43],[.25,.43],[.29,.46],[.22,.39],[.35,.46],[.26,.43]],
    [[.3,.4],[.32,.41],[.27,.4],[.24,.37],[.21,.33],[.25,.4],[.28,.41],[.24,.41],[.22,.37],[.19,.37],[.26,.4],[.25,.4]],
    [[.23,.34],[.31,.34],[.25,.33],[.23,.31],[.2,.31],[.25,.33],[.26,.32],[.25,.37],[.22,.34],[.18,.31],[.28,.34],[.23,.37]]
  ]
  function get(name){
    if(!sheets.has(name)){
      const img=new Image()
      img.src=assets[name]
      sheets.set(name,img)
    }
    return sheets.get(name)
  }
  function warm(age){
    for(const id of [rest[age],'low'+age,'run'+age,'leap'+age])get(id)
    if(age===2)get('ride2')
  }
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=560
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingQuality='high'
  let host,n,age,mode,drive,t=0,last=0,anim=0,action,prevJump=0,land=-1,face=-1
  const pi=Math.PI
  const clamp=v=>Math.min(1,Math.max(0,v))
  const arc=v=>4*clamp(v)*(1-clamp(v))
  function render(dt){
    t+=dt
    anim+=dt
    const food=host.classList.contains('eating')
    if(food&&action!=='bite')act('bite')
    const pat=action==='pat'&&anim<1.24
    const chase=mode==='chase'&&action==='chase'&&t<4.6
    const intro=mode==='enter'&&t<1.5
    const sick=host.classList.contains('sick')
    const movie=document.body.classList.contains('movie')
    const riding=drive?.ride
    let speed=drive?.speed??(chase||intro?1:0)
    let moving=speed>.13
    const stride=(t*1.7)%1
    let jump=drive?.jump||0
    let dx=0,dy=0
    const demo=action==='leap'&&anim<1.25&&!food
    if(demo)jump=arc((anim-.16)/.9)
    else if(chase){
      dx=-.196*Math.cos(t*2.12)
      face=Math.sin(t*2.12)>0?1:-1
      jump=arc(((t+.2)%1.55-.55)/.87)
    }else if(intro){
      dx=.2*(1-t/1.5)
    }else if(drive&&Math.abs(drive.facing)>.14)face=Math.sign(drive.facing)
    if(drive?.prep)face=drive.prep
    if(!drive&&!chase)face=-1
    if(riding)face=-1
    if(prevJump>0&&!jump)land=t
    prevJump=jump
    let pose=rest[age]
    if(riding)pose='ride2'
    else if(jump>.01)pose='leap'+age
    else if(demo||drive?.prep||t-land<.18||sick||mode==='sleep'||(pat&&anim<.83)||host.classList.contains('reach'))pose='low'+age
    else if(food&&anim<1.22)pose=(anim<.24?'run':'low')+age
    else if(moving)pose=(stride<.78?'run':'leap')+age
    else if(mode==='gift'&&t<1.9)pose=(t<1.1?'run':'low')+age
    else if(mode==='grow'&&t<.83)pose=(t<.28?'low':'leap')+age
    const img=get(pose)
    const source=img.naturalWidth?img:get(rest[age])
    if(!source.naturalWidth)return
    if(!drive&&!movie&&anim>5&&action!=='bite'&&!host.classList.contains('reach')&&!sick&&canvas.dataset.pose===rest[age])return
    const size=riding ? .89 : drive ? .79 : movie||chase ? .59 : demo ? .89 : .99
    const h=jump*(movie ? .18 : drive ? .29 : .137)
    canvas.style.translate='0 '+(-100*h)+'%'
    canvas.dataset.pose=source===img?pose:rest[age]
    if(moving&&!jump)dy-=(riding?.027:.038)*arc(stride)
    if(pat)dy-=.038*arc(anim/1.24)
    if(food)dy+=.022*Math.abs(Math.sin(anim*10))
    if(sick)dx+=.005*Math.sin(t*32)
    if(mode==='grow')dy-=movie ? .12*arc((t-.27)/.6) : .035*arc((t-.27)/.6)
    const x=.5+dx,y=(drive||movie ? .91 : .99)+dy
    ctx.setTransform(560,0,0,560,0,0)
    ctx.clearRect(0,0,1,1)
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(-face,1)
    const col=n%4,row=Math.floor(n/4)
    const grid=cuts[canvas.dataset.pose]
    const borders=grid?.[row],rows=grid?.[3]
    const left=borders?.[col-1]??100*col,right=borders?.[col]??100*(col+1)
    const top=rows?.[row-1]??100*row,bottom=rows?.[row]??100*(row+1)
    const u=source.width/400,v=source.height/300
    const w=right-left-1,b=bottom-top-1,scale=size/Math.max(99,w,b)
    ctx.drawImage(source,(left+.5)*u,(top+.5)*v,w*u,b*v,-w*scale/2,-b*scale,w*scale,b*scale)
    ctx.restore()
    if(jump>.01||moving||t-land<.4||mode==='grow'&&t<1.7||pat){
      for(let i=0;i<14;i++){
        const phase=(t*1.4+i*.618)%1
        const px=x+Math.sin(i*32.8)*(.2+phase*.21)
        const py=y-.05-phase*(.13+jump*.38)
        sparkle(px,py,(1-phase)*.022,pat?'#ff9a94':'#ffdc75')
      }
    }
    if(chase){
      const fx=.5-.33*Math.cos(t*2.12+.75),fy=.3+.092*Math.cos(t*3.7)
      for(const s of [-1,1]){
        ctx.fillStyle='#ffcc42'
        ctx.beginPath()
        ctx.ellipse(fx+s*.023,fy,.012+.014*Math.abs(Math.cos(t*16)),.044,s*.58,0,pi*2)
        ctx.fill()
      }
      sparkle(fx,fy,.018,'#fff3cb')
    }
    if(mode==='gift'){
      const f=clamp((t-1.28)/.56)
      const px=.33+.18*f,py=.53+.37*f
      for(let i=0;i<5;i++){
        ctx.fillStyle='#ff94ab'
        ctx.beginPath()
        ctx.arc(px+.032*Math.cos(i*1.257),py+.032*Math.sin(i*1.257),.026,0,pi*2)
        ctx.fill()
      }
      sparkle(px,py,.028,'#ffec7e')
    }
    const point=host.querySelector('.mouth')
    if(point){
      const [mx,my]=mouth[age][n]
      point.style.left=(x+(mx-.5)*size)*100+'%'
      point.style.top=(y+(my-1)*size)*100+'%'
    }
  }
  function sparkle(x,y,r,color){
    ctx.fillStyle=color
    ctx.beginPath()
    for(let i=0;i<8;i++){
      const a=i*pi/4,l=i%2?r*.31:r
      ctx.lineTo(x+Math.sin(a)*l,y+Math.cos(a)*l)
    }
    ctx.fill()
  }
  function frame(now){
    requestAnimationFrame(frame)
    if(!host?.isConnected||canvas.parentElement!==host||now-last<20)return
    render(Math.min(.06,(now-last)/1000))
    last=now
  }
  function act(name){action=name;anim=0}
  function mount(el,index,stage,scene){
    host=el;n=index;age=stage;mode=scene;drive=null
    t=prevJump=0;land=-1;face=-1
    act(scene)
    warm(age)
    ctx.resetTransform()
    ctx.clearRect(0,0,560,560)
    host.prepend(canvas)
    render(0)
  }
  requestAnimationFrame(frame)
  return {mount,act,warm,drive(state){drive=state}}
})()
