// 每一帧都选用当前生肖、当前年龄的原画。动作只切换姿势，不拉伸原画。
const life=(()=>{
  const assets={
    front0:'front0.webp',
    front1:'front1.webp',
    front2:'front2.webp',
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
    front0:[[],[],[],[99,198.5]],
    front1:[[],[],[],[98,198]],
    front2:[[],[],[],[99,198.5]],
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
  const muzzleY=[
    [.5,.44,.47,.51,.43,.4,.45,.43,.46,.42,.41,.42],
    [.45,.42,.43,.47,.38,.34,.36,.34,.4,.38,.38,.42],
    [.37,.36,.39,.38,.31,.3,.36,.32,.34,.33,.33,.4]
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
    for(const id of ['front'+age,rest[age],'low'+age,'run'+age,'leap'+age])get(id)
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
    const rising=jump>prevJump
    if(!prevJump&&jump>0)jumpSound('soar')
    if(prevJump>0&&!jump){
      land=t
      jumpSound('land')
    }
    prevJump=jump
    const front=!movie&&!drive&&!chase
    const idle=front?'front'+age:rest[age]
    let pose=idle
    if(riding)pose='ride2'
    else if(jump>0)pose=(jump<(rising ? .28 : .38)?'run':'leap')+age
    else if(demo||drive?.prep||t-land<.18||sick||mode==='sleep'||(pat&&anim<.83))pose='low'+age
    else if(food&&anim>.58&&anim<1.12)pose='low'+age
    else if(moving)pose=(stride<.78?'run':'leap')+age
    else if(mode==='gift'&&t<1.9)pose=(t<1.1?'run':'low')+age
    else if(mode==='grow'&&t<.83)pose=(t<.28?'low':'leap')+age
    const img=get(pose)
    const source=img.naturalWidth?img:get(rest[age])
    if(!source.naturalWidth)return
    if(!drive&&!movie&&anim>5&&action!=='bite'&&!host.classList.contains('reach')&&!sick&&canvas.dataset.pose===idle)return
    const size=riding ? .89 : drive ? .79 : movie||chase ? .59 : demo ? .89 : .99
    const h=jump*(movie ? .18 : drive ? .29 : .137)
    host.style.setProperty('--lift',jump)
    canvas.style.translate='0 '+(-100*h)+'%'
    canvas.dataset.pose=source===img?pose:rest[age]
    if(moving&&!jump)dy-=(riding?.027:.038)*arc(stride)
    if(pat)dy-=.038*arc(anim/1.24)
    if(food)dy+=.022*Math.abs(Math.sin(anim*10))
    if(front&&!demo&&!sick&&!chase&&t-land<.48)dy-=.028*arc((t-land-.18)/.3)
    if(sick)dx+=.005*Math.sin(t*32)
    if(mode==='grow')dy-=movie ? .12*arc((t-.27)/.6) : .035*arc((t-.27)/.6)
    const x=.5+dx,y=(drive||movie ? .91 : .99)+dy
    ctx.setTransform(560,0,0,560,0,0)
    ctx.clearRect(0,0,1,1)
    if(jump>0)wind(x,y,jump,rising)
    if(t-land<.55)scatter(x,y,t-land)
    if(pat||food)affection(x,anim,food)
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
      const [mx,my]=front?[.5,muzzleY[age][n]]:[.26,.42]
      point.style.left=(x+(mx-.5)*size)*100+'%'
      point.style.top=(y+(my-1)*size)*100+'%'
    }
  }
  // 两道风轨在起跳时展开，下落时从身后收拢。
  function wind(x,y,height,rising){
    ctx.save()
    ctx.globalAlpha=Math.sqrt(height)
    ctx.lineCap='round'
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const reach=side*(.29+.048*j)
        const start=y-.04-.08*j
        const length=.24+height*.43
        ctx.beginPath()
        ctx.moveTo(x+reach*.4,start)
        ctx.quadraticCurveTo(x+reach*1.53,start-.22,x+reach*.84,start-length)
        const tint=ctx.createLinearGradient(x,start,x,start-length)
        tint.addColorStop(0,'#ffdc6200')
        tint.addColorStop(rising ? .68 : .32,j===1?'#fff5c9':'#80fff5b0')
        tint.addColorStop(1,'#fffad300')
        ctx.strokeStyle=tint
        ctx.lineWidth=j===1 ? .009 : .005
        ctx.stroke()
        const phase=(t*1.8+j/3)%1
        const f=rising?phase:1-phase
        sparkle(x+reach*(.4+2.26*f-1.82*f*f),start-.44*f*(1-f)-length*f*f,.022*Math.sin(pi*f),'#fffbd1')
      }
    }
    ctx.restore()
  }
  function scatter(x,y,elapsed){
    const f=elapsed/.55
    ctx.save()
    ctx.globalAlpha=1-f*f
    ctx.strokeStyle='#ffedab'
    ctx.lineWidth=.012*(1-f)
    ctx.beginPath()
    ctx.ellipse(x,y-.06,.12+.37*Math.sqrt(f),.016+.046*f,0,0,pi*2)
    ctx.stroke()
    for(let i=0;i<24;i++){
      const a=i*2.4
      const radius=.09+f*(.25+.14*Math.sin(5*a))
      const px=x+Math.cos(a)*radius
      const py=y-.065+.045*Math.sin(a)-arc(f)*(.18+.13*Math.sin(3*a))
      ctx.fillStyle=['#ff88a9','#ffde83','#fff3dd'][i%3]
      ctx.beginPath()
      ctx.ellipse(px,py,.017,.004+.005*Math.abs(Math.cos(a+f*8)),a+f*6,0,pi*2)
      ctx.fill()
    }
    ctx.restore()
  }
  function affection(x,elapsed,eating){
    for(let i=0;i<5;i++){
      const f=clamp((elapsed-i*.09-.12)/.76)
      if(!f||f===1)continue
      ctx.save()
      ctx.translate(x+(i%2?1:-1)*(.28+.09*Math.sin(i+f*3)),.44-.36*f)
      const size=Math.sin(f*pi)*.035
      ctx.scale(size,size)
      if(eating)sparkle(0,0,1,'#ffdb60')
      else{
        ctx.fillStyle='#ff7894'
        ctx.beginPath()
        ctx.moveTo(0,1)
        ctx.bezierCurveTo(-2,-.5,-.6,-1.4,0,-.5)
        ctx.bezierCurveTo(.6,-1.4,2,-.5,0,1)
        ctx.fill()
      }
      ctx.restore()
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
