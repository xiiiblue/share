// 一个渲染器贯穿小院、领养和出游，嘴部位置从三维空间投影到触控层。
const life=(()=>{
  const T=THREE, sin=Math.sin, cos=Math.cos, pi=Math.PI
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-2.4,2.4,2.4,-2.4,.1,40)
  camera.position.set(0,3.9,10)
  camera.lookAt(0,1.85,0)
  const hemi=new T.HemisphereLight(0xfff4df,0x978ca8,1.65)
  scene.add(hemi)
  function light(x,y,z,c,power){
    const l=new T.DirectionalLight(c,power)
    l.position.set(x,y,z)
    scene.add(l)
  }
  light(-3,6,4,0xffefd2,2)
  light(2,3,-3,0xffdf99,3)
  const gold=0xffb73a,black=0x1c1318,ivory=0xffe7bd,rose=0xde716a
  const poly=new T.IcosahedronGeometry(1,2)
  const smooth=new T.SphereGeometry(1,20,14)
  const spike=new T.ConeGeometry(1,1,8)
  const mats=new Map()
  const ramp=new T.DataTexture(new Uint8Array([55,118,168,218,252]),5,1,T.RedFormat)
  ramp.needsUpdate=true
  let motion=null
  function group(p,x=0,y=0,z=0){
    const g=new T.Group()
    p.add(g);g.position.set(x,y,z)
    return g
  }
  function piece(p,c,x,y,z,a,b=a,d=a,geo=poly){
    if(!mats.has(c))mats.set(c,c===gold||c===black?new T.MeshStandardMaterial({color:c,metalness:c===gold?.54:.1,roughness:.28}):new T.MeshToonMaterial({color:c,gradientMap:ramp}))
    const m=new T.Mesh(geo,mats.get(c))
    m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m)
    return m
  }
  function horn(p,c,x,y,z,w,h,tilt=0){
    const m=piece(p,c,x,y,z,w,h,w,spike)
    m.rotation.z=tilt
    return m
  }
  const both=fn=>[-1,1].forEach(fn)
  let rig,clock=0,last=0,host,begin=0,action='',at=0,look=0,route=false
  const body=group(scene)
  const flower=group(scene)
  for(let i=0;i<6;i++){
    const a=i*pi/3
    piece(flower,0xff6b8d,.138*cos(a),.138*sin(a),0,.107,.107,.069)
  }
  piece(flower,gold,0,0,.072,.108)
  const lantern=group(scene)
  piece(lantern,0xf07b39,0,0,0,.285,.36,.27)
  for(const y of [-.32,.32])piece(lantern,gold,0,y,0,.173,.047,.17)
  lantern.add(new T.PointLight(0xff9339,3.6,3))

  // 让连续的环形截面沿脊柱移动。平行传输侧向轴，避免脖子竖起时鳞纹翻转。
  function skin(parent,spine,colors,age){
    const sides=24, count=spine.length*sides
    const geometry=new T.BufferGeometry()
    const vertices=new T.BufferAttribute(new Float32Array(count*3),3)
    const rgb=[],indices=[]
    for(let j=0;j<spine.length;j++)for(let k=0;k<sides;k++){
      const a=j*sides+k,b=j*sides+(k+1)%sides
      if(j)indices.push(a-sides,b-sides,b,a-sides,b,a)
      const band=(j+Math.round(1.3*sin(k*pi/6)))%(10-age*2)
      const c=new T.Color(sin(k*pi/12)<-.58?ivory:band===1?colors[1]:band===2&&age===2?gold:colors[0])
      c.multiplyScalar(.85+.23*((j+k)%2))
      rgb.push(c.r,c.g,c.b)
    }
    geometry.setAttribute('position',vertices)
    geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geometry.setIndex(indices)
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.34,metalness:.19}))
    mesh.frustumCulled=false
    parent.add(mesh)
    const tangent=new T.Vector3(),side=new T.Vector3(),up=new T.Vector3(),v=new T.Vector3()
    function update(){
      side.set(1,0,0)
      spine.forEach(({position:o},j)=>{
        tangent.subVectors(spine[Math.min(j+1,84)].position,spine[Math.max(j-1,0)].position).normalize()
        up.crossVectors(tangent,side).normalize()
        side.crossVectors(up,tangent).normalize()
        const r=j<53?.018+.26*Math.min(j/16,1):.278-(j-53)*.0027
        for(let k=0;k<sides;k++){
          const a=k*pi/12
          v.copy(o).addScaledVector(up,r*sin(a)).addScaledVector(side,r*cos(a))
          vertices.setXYZ(j*sides+k,v.x,v.y,v.z)
        }
      })
      vertices.needsUpdate=true
      geometry.computeVertexNormals()
    }
    return {update,dispose(){geometry.dispose();mesh.material.dispose()}}
  }
  function build(n,age){
    rig?.surface?.dispose()
    body.clear()
    const baby=age===0, grown=age===2
    const long=n===4||n===5, dragon=n===4, bird=n===9
    const fur=[0x82797a,0xa35628,0xed8321,0xfff3da,0xe99523,0x118d8f,0x994125,0xffe9c4,0xc87932,0xb4341b,0xc07830,0xe7877a][n]
    const coat=new T.Color(fur).lerp(new T.Color(n===5?0x74efe4:0xffdaa2),[.36,.135,0][age]).getHex()
    const dark=new T.Color(fur).multiplyScalar(.32).getHex()
    const base=group(body), legs=[],ears=[],eyes=[],tail=[],spine=[]
    const height=[.61,1.16,.98,.72,1,1,1.48,1.02,.86,1,.97,.76][n]*(baby?.79:1)
    const length=[.87,1.26,1.22,.85,1,1,1.21,1,.72,.72,1.06,1.03][n]*(.8+age*.1)
    const back=group(base,0,height)
    const head=group(base)
    head.scale.setScalar(baby?1.49:grown?1.04:1.17)
    const jaw=group(head,0,-.13,.17)
    const reach=[.66,.69,.63,.53,.93,.83,.82,.58,.55,.7,.74,.67][n]
    const lip=group(head,0,-.16,reach)
    let surface
    if(long){
      for(let j=0;j<85;j++){
        const radius=j<53?.07+.21*Math.min(j/21,1):.27-(j-53)*.0023
        const g=group(base)
        if(dragon&&j%3===0)horn(g,0xad3923,0,radius+.07,0,.12,.29+age*.1).rotation.x=-.6
        spine.push(g)
      }
      surface=skin(base,spine,[coat,dark],age)
      piece(head,coat,0,0,.08,.52,baby?.418:.329,.55)
      piece(head,ivory,0,-.057,.435,.386,.178,.383)
      piece(jaw,ivory,0,-.029,.22,.392,.09,.425)
      both(s=>{
        if(!baby)piece(head,dark,.31*s,.201,.375,.14,.039,.234).rotation.z=.31*s
        if(!dragon){
          for(let i=0;i<(baby?2:4);i++){
            const fin=group(head,s*.38,.055-i*.057,-.075)
            fin.rotation.z=-s*(.66+i*.29)
            fin.rotation.x=-.77
            const h=(baby?.38:grown?.88:.59)-i*.072
            horn(fin,gold,0,h*.49,0,.114,h)
            horn(fin,i%2?ivory:0x2ecbc3,0,h*.44,.041,.104,h*.84)
          }
        }
        piece(head,black,.19*s,.024,.789,.036,.026,.031)
        if(dragon){
          horn(head,ivory,s*.35,.41,-.16,.1,.42+.29*age,-s*.36).rotation.x=-.55
          for(let j=0;j<5;j++)horn(head,0xed5323,s*.43,.18-j*.095,-.23,.14,.69,s*.4).rotation.x=-1.9
        }
      })
      piece(head,gold,0,baby?.327:.242,.391,.117,.116,.085)
      piece(head,0x129f96,0,baby?.344:.26,.45,.069,.082,.045)
      if(grown)both(s=>horn(head,gold,.191*s,.393,-.134,.073,.55,-s*.47).rotation.x=-.68)
    }else{
      piece(back,coat,0,0,0,.56,.63,length)
      piece(back,ivory,0,-.19,length*.49,.455,.47,length*.59)
      const neck=[.17,.42,.38,.38,0,0,.94,.46,.54,.74,.49,.22][n]
      head.position.set(0,height+neck,length*.8)
      piece(back,coat,0,neck*.49,length*.67,.45,neck*.78+.29,.47).rotation.x=.43
      if(n===6){
        for(let j=0;j<9;j++)piece(back,dark,0,1.17-j*.079,.68-j*.057,.169,.25,.18)
        head.scale.y*=1.24
        piece(head,ivory,0,.064,.44,.082,.25,.08)
        piece(head,dark,0,.405,.152,.29,.128,.242)
      }
      if(n===7)for(let j=0;j<24;j++)piece(back,ivory,.49*sin(j*2.4),.43*cos(j*2.4),.7-j*.066,.28)
      if(n===2)for(let j=-3;j<=3;j++)both(s=>{
        const z=j*.235,top=.574*Math.sqrt(1-(z/length)**2)
        for(let k=0;k<7;k++){
          const a=k*.26
          piece(back,black,s*top*.937*sin(a),top*1.1*cos(a),z+.034*sin(k),.064,.082,.069-.007*k)
        }
      })
      if(bird)both(s=>piece(back,0x844023,s*.44,.08,-.08,.24,.44,.71).rotation.x=.31)
      for(const end of bird?[0]:[-1,1])both(s=>{
        const leg=group(base,s*.316,height,length*.58*end)
        const knee=group(leg,0,-height*.5,0)
        const w=bird?.069:n===6?.136:.184
        piece(leg,bird?gold:coat,0,-height*.22,0,w*1.27,height*.4,w*1.35)
        piece(knee,bird?gold:coat,0,-height*.19,0,w*.8,height*.28,w*.86)
        piece(knee,[1,6,7].includes(n)?black:bird?gold:ivory,0,-height*.416,.062,w*1.12,.126,w*1.49)
        legs.push({leg,knee,sign:s*(end||1)})
      })
      let link=group(back,0,.15,-length*.83)
      for(let j=0;j<(n===3?1:bird?0:[1,7].includes(n)?6:9);j++){
        link=group(link,0,0,-.14)
        const r=n===3?.25:n===0||n===11?.044:n===6?.16:.107
        piece(link,n===2&&j%3===0?black:j===8?ivory:n===6?dark:coat,0,0,0,r,r,.18)
        tail.push(link)
      }
      if(bird)for(let j=-3;j<=3;j++)piece(back,0x115050,j*.089,.44,-.72,.117,.75,.19).rotation.x=-.68+j*.08
      piece(head,coat,0,.04,0,.485,.482,.48)
      if(n===8)both(s=>piece(head,ivory,s*.143,.04,.31,.226,.26,.14))
      if(bird){
        for(let j=0;j<4;j++)piece(head,0xec321d,0,.48,.22-j*.15,.09,.11+age*.064,.14)
        horn(head,gold,0,-.04,.48,.18,.49).rotation.x=pi/2
        piece(jaw,rose,0,-.24,.09,.1,.18,.12)
      }else{
        piece(head,[1,2,3,8,10].includes(n)?ivory:coat,0,-.089,.35,.319,.23,reach-.32)
        piece(head,[11,1,3,0].includes(n)?rose:black,0,-.055,reach-.019,[1,11].includes(n)?.246:.124,[1,11].includes(n)?.154:.08,.097)
        if(n===11||n===1)both(s=>piece(head,dark,.084*s,-.05,reach+.056,.034,.045,.026))
        both(s=>{
          const ear=group(head,.33*s,.32,-.077)
          ears.push({ear,s})
          if([2,0,8].includes(n)){
            piece(ear,coat,0,.063,0,.201,.21,.105)
            piece(ear,n===2?black:rose,0,.073,.054,.146,.15,.07)
          }else if(n===3){
            piece(ear,coat,0,.35,0,.162,.48,.114)
            piece(ear,rose,0,.37,.059,.106,.4,.07)
          }else{
            horn(ear,coat,0,.121,0,.172,.48)
            horn(ear,rose,0,.121,.066,.097,.32)
          }
          if(n===1&&age){
            horn(head,ivory,s*.622,.45,0,.148,.51*age,-s*.91)
            piece(head,coat,s*.37,.253,0,.211,.154,.168)
          }
          if(n===7&&age)for(let j=0;j<13;j++)piece(head,dark,s*.48,.18+.261*sin(j*.39),.27*cos(j*.39),.065*age)
          if(n===2)for(let j=0;j<=age;j++)piece(head,black,s*(.043+j*.107),.36-j*.05,.315,.035,.105,.046).rotation.x=-.67
        })
      }
      piece(jaw,ivory,0,-.077,.18,.242,.113,reach-.32)
      if(!grown){
        piece(back,baby?0xc52b35:0x139899,0,neck*.4,length*.8,.523,.136,.52).rotation.x=.36
        piece(back,gold,0,neck*.4-.225,length*.8+.49,.115)
      }
      if(grown){
        both(s=>{
          for(let i=0;i<4;i++){
            const blade=group(back,.43*s,.36-i*.09,.51-i*.16)
            blade.rotation.x=-1.00
            blade.rotation.z=-s*.48
            horn(blade,gold,0,.32,0,.151,.8)
            horn(blade,0x147974,0,.30,.04,.138,.71)
          }
          piece(back,gold,.5*s,.205,.38,.098,.19,.2)
          piece(back,0x009697,.563*s,.22,.4,.067,.135,.14)
        })
        const collar=piece(back,0x15706a,0,neck*.46,length*.8,.505,.116,.52)
        collar.rotation.x=.4
        piece(back,gold,0,neck*.46-.24,length*.8+.495,.095,.129,.067)
      }
    }
    both(s=>{
      const eye=group(head,s*(long?.31:.25),long?.079:.102,long?.523:.38)
      eye.rotation.y=s*(long?.66:.37)
      const r=baby?.133:grown?.095:.11
      piece(eye,black,0,0,0,r,r*.98,.074,smooth)
      piece(eye,n===5?0x0da598:0x935224,0,-.008,.039,r*.85,r*.86,.048,smooth)
      piece(eye,black,0,.01,.068,r*.64,r*.71,.028,smooth)
      piece(eye,0xffffff,-r*.32,r*.38,.092,r*.246)
      piece(eye,0xffe2bd,r*.31,-r*.4,.084,r*.12)
      if(baby)piece(head,0xff9487,s*.362,-.046,long?.399:.312,.071,.027,.043)
      if(grown)piece(eye,dark,0,.095,.036,.146,.03,.05).rotation.z=s*.32
      eyes.push(eye)
    })
    const tongue=group(head,0,-.14,.76)
    piece(tongue,rose,0,0,.186,.019,.017,.22)
    both(s=>piece(tongue,rose,s*.04,0,.48,.012,.012,.112).rotation.y=s*.37)
    const butterfly=group(body)
    const wings=[-1,1].map(s=>{
      const wing=group(butterfly)
      piece(wing,gold,s*.104,0,.02,.115,.025,.167)
      piece(wing,0xff7826,s*.08,0,-.125,.082,.017,.095)
      return wing
    })
    if(baby){
      const bud=group(head,.347,long?.287:.36,.172)
      for(let i=0;i<5;i++)piece(bud,0xffc2d3,.096*cos(i*1.257),.096*sin(i*1.257),0,.078)
      piece(bud,gold,0,0,.065,.067)
    }
    // 骑手与坐鞍一起挂在背部，蛇和龙的鞍座随身体中段移动。
    const rider=group(base)
    piece(rider,0x672235,0,0,0,.44,.12,.38)
    piece(rider,0x106774,0,.33,0,.226,.32,.181)
    piece(rider,0xffcd96,0,.739,.026,.245,.253,.239)
    piece(rider,black,0,.82,-.045,.267,.235,.24)
    piece(rider,black,0,1,-.097,.133,.14,.143)
    piece(rider,gold,0,.933,-.083,.172,.045,.175)
    both(s=>{
      piece(rider,black,s*.094,.714,.242,.023,.032,.024)
      piece(rider,0x117c86,s*.214,.33,.195,.091,.098,.26).rotation.x=.53
      piece(rider,0x36232e,s*.337,-.1,.1,.108,.25,.105).rotation.z=s*.48
    })
    const scarf=piece(rider,0xde4139,0,.53,-.29,.124,.058,.48)
    rig={rider,scarf,surface,n,age,base,head,jaw,eyes,lip,ears,tail,legs,spine,tongue,wings,butterfly,back,height,headY:head.position.y}
  }
  function pose(){
    const {n,age,base,head,jaw,eyes,lip,ears,tail,legs,spine,tongue,wings,butterfly,back,height,headY}=rig
    const t=clock,dt=t-at,elapsed=t-begin
    const eat=host.classList.contains('eating')
    if(eat&&action!=='bite')act('bite')
    const chew=eat?Math.abs(sin((t-at)*7)):0
    const pat=action==='pat'&&dt<1.35?sin(dt*2.33):0
    const sick=host.classList.contains('sick')
    const arrive=Math.min(1,elapsed/(route?.65:1.65))
    const chase=action==='chase'&&elapsed<4.6
    const sleeping=action==='sleep'
    const walk=motion?motion.speed:chase?.78:action==='enter'||action==='gift'?1-arrive:0
    const cinema=document.body.classList.contains('movie')
    lantern.visible=cinema&&['shelter','grow','sleep'].includes(action)
    lantern.position.set(-1.58,Math.max(.47,4-elapsed*2),.77)
    flower.visible=action==='gift'
    camera.zoom=cinema?1+.11*sin(Math.min(1,elapsed/4)*pi):1
    camera.updateProjectionMatrix()
    const grow=action==='grow'?Math.min(1,elapsed/1.38):1
    const follow=host.classList.contains('reach')
    const scale=(route?.96:action==="preview"?.95:[.75,.88,1][age])*(1-.22*(1-grow))
    base.scale.setScalar(scale)
    base.position.set(-walk*.78,walk*.104*Math.abs(sin(t*10)),0)
    base.rotation.y=-.67+.14*sin(t*1.7)+walk*1.84+look*.43
    if(chase){
      base.position.x=-.77*cos(elapsed*2.1)
      base.rotation.y=1.15*sin(elapsed*2.1)
      base.position.y+=.28*Math.max(0,sin(elapsed*4.2))**4
    }
    rig.rider.visible=!!motion?.ride
    if(motion){
      base.rotation.y=motion.facing
      base.position.x=0
      base.position.y+=motion.jump
      if(motion.ride){
        base.rotation.y=pi+motion.facing*.22
        rig.rider.position.set(0,spine.length?.821:height+.601,spine.length?.67:0)
        rig.rider.rotation.z=-motion.facing*.11
        rig.scarf.rotation.y=sin(t*8)*.51
        base.scale.setScalar(1.08)
      }
    }
    if(sleeping)base.scale.y*=.73
    const sway=.12*sin(t*1.75)
    if(spine.length){
      rig.slide=(rig.slide||0)*.85+(motion?.ride?1:motion?Math.min(.82,motion.speed*.85):0)*.15
      const glide=rig.slide
      const slide=.32*sin(6*t)
      if(motion?.ride)rig.rider.position.set(slide*glide,.76,-.13)
      const neck=1.55+age*.42
      let prev
      spine.forEach((g,j)=>{
        if(j<53){
          const a=(j-52)*.235
          const r=1.45-.64*j/52
          g.position.set(cos(a)*r,.13+.415*j/52+walk*.064*sin(a*2),sin(a)*r)
        }else{
          const f=(j-52)/32
          g.position.set(.81*(1-f)+sway*f,.55+f*(neck+.078*sin(t*2)-.32*chew-.31*pat-.48*sick),-.68*sin(f*5.3)+.18*f+sin(f*3)*sway)
        }
        if(glide>0){
          const f=j/84, rise=Math.max(0,(j-50)/34)
          const bend=.32*sin(t*6+(j-42)*.14)
          g.position.x+=(bend*(1-rise*.86)-g.position.x)*glide
          g.position.y+=(.18+Math.min(1,j/38)*.3+rise*1.63-g.position.y)*glide
          g.position.z+=((f-.5)*4.1-.13-g.position.z)*glide
        }
        if(prev&&n===4)g.lookAt(base.localToWorld(g.position.clone().multiplyScalar(2).sub(prev)))
        prev=g.position
      })
      rig.surface.update()
      head.position.copy(prev)
      head.position.z+=.17
      head.rotation.y=-.23+sway
    }else{
      back.position.y=height+.034*sin(t*2.5)
      head.position.y=headY+.042*sin(t*2.5)-.25*chew-.23*sick-.13*pat
      head.rotation.y=.16+sway
    }
    head.rotation.z=pat*.38+.04*cos(t*2)+(sick?.04*sin(33*t):0)
    head.rotation.x=(motion?.tilt||0)+(sleeping?.49:.04)+chew*.33+.31*sick-.34*pat+.18*follow-.26*sin(grow*pi)
    jaw.rotation.x=chew*.46
    tongue.visible=n===5&&!eat&&age>0
    tongue.scale.z=.01+Math.max(0,sin(t*2.9))**8
    tongue.rotation.x=.26+sin(t*21)*.082
    for(const eye of eyes)eye.scale.y=sleeping?.05:n===5?1:pat>.43?.09:1-.94*Math.max(0,cos(t*1.94))**180
    for(const {ear,s} of ears)ear.rotation.z=-s*(.43+.093*sin(t*3)+(n===1||n===7?.86:0))
    for(const {leg,knee,sign} of legs){
      const stride=sin(t*10)*sign*walk
      leg.rotation.x=stride*.86
      knee.rotation.x=Math.max(0,stride)*.8
    }
    tail.forEach((link,j)=>{
      link.rotation.x=n===11?.66:[1,7,6].includes(n)?(j===0?-1.12:-.04):n===10?.31:.137
      link.rotation.y=sin(4*t-j*.29)*(.105+pat*.17)
    })
    butterfly.visible=!motion&&!sick&&!eat&&!sleeping&&action!=='preview'&&action!=='gift'
    butterfly.position.set(1.37*cos(t*.92),2.82+.32*sin(t*2.3)-pat*.57,1+sin(t*.92))
    wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*sin(t*22))
    if(chase)butterfly.position.set(-1.48*cos(elapsed*2.1+.8),2.19+.27*sin(t*4),.44)
    if(flower.visible){
      flower.position.copy(lip.getWorldPosition(new T.Vector3()))
      flower.position.z+=.14
      flower.position.lerp(new T.Vector3(0,.41,1.78),Math.min(1,Math.max(0,(elapsed-1.6)*1.4)))
    }
    renderer.render(scene,camera)
    const marker=host.querySelector('.mouth')
    if(marker){
      const p=lip.getWorldPosition(new T.Vector3()).project(camera)
      marker.style.left=(50+p.x*50)+'%'
      marker.style.top=(50-p.y*50)+'%'
    }
  }
  function act(name){action=name;at=clock}
  function tick(now){
    requestAnimationFrame(tick)
    if(!host?.isConnected||!host.contains(renderer.domElement)||now-last<30)return
    clock+=Math.min((now-last)*.001,.07)
    last=now
    pose()
  }
  requestAnimationFrame(tick)
  const resize=new ResizeObserver(()=>{
    if(host?.clientWidth)renderer.setSize(host.clientWidth,host.clientWidth,false)
  })
  function mount(el,n,age,mode){
    resize.disconnect()
    motion=null
    host=el
    route=!!el.closest('.trail')
    el.prepend(renderer.domElement)
    resize.observe(el)
    build(n,age)
    act(mode)
    begin=clock
    look=0
    el.onpointermove=e=>{look=(e.clientX-el.getBoundingClientRect().left)/el.clientWidth*2-1}
    el.onpointerleave=()=>{look=0}
    pose()
  }
  return {mount,act,drive(state){motion=state}}
})()
