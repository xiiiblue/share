// 标题每行用二进制表示一个字母的像素。
function drawTitle() {
  const glyphs = {
    H: [51,51,51,63,63,51,51,51], E: [63,63,48,62,62,48,63,63],
    L: [48,48,48,48,48,48,63,63], O: [30,63,51,51,51,51,63,30],
    W: [195,195,195,219,219,255,126,102], R: [62,63,51,63,62,54,51,51],
    D: [62,63,51,51,51,51,63,62], '!': [48,48,48,48,48,0,48,48]
  }
  const canvas = document.querySelector('#titleArt')
  const ctx = canvas.getContext('2d')
  const pixels = []
  let left = 1
  for (const letter of 'HELLO WORLD!') {
    if (letter === ' ') { left += 3; continue }
    const width = letter === "W" ? 8 : 6
    glyphs[letter].forEach((row, y) => {
      for (let x = 0; x < width; x++) {
        if (row & (1 << (width - x - 1))) pixels.push([left + x, y + 1, left > 35])
      }
    })
    left += width + 1
  }
  ctx.fillStyle = '#1c2b55'
  for (const [x,y] of pixels) ctx.fillRect(x - 1, y - 1, 3, 4)
  for (const [x,y,gold] of pixels) {
    ctx.fillStyle = gold ? (y < 7 ? '#ffdb38' : '#ffab26') : (y < 7 ? '#fff' : '#bedfff')
    ctx.fillRect(x, y, 1, 1)
  }
}
drawTitle()

// 在低分辨率画布上逐层绘制远山、湖面和草地，缩放时保持像素比例。
function landscape() {
  const canvas = document.querySelector('#sky')
  const scale = Math.max(2, Math.min(5, Math.round(canvas.clientHeight / 164)))
  const w = canvas.width = Math.round(canvas.clientWidth / scale)
  const h = canvas.height = Math.round(canvas.clientHeight / scale)
  const ctx = canvas.getContext('2d')
  let seed = 87
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  function rect(color, x, y, width, height) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
  }
  const sky = ctx.createLinearGradient(0, 0, 0, h * .8)
  sky.addColorStop(0, '#69beff')
  sky.addColorStop(.76, '#c6f2ff')
  sky.addColorStop(1, '#fffbd5')
  rect(sky, 0, 0, w, h)
  function cloud(x, y, s) {
    const tiers = [[0,0,34],[2,-2,30],[5,-4,21],[9,-6,12],[11,-8,8],[22,-5,5]]
    for (const [dx,dy,width] of tiers) {
      rect('#d6f1ff', x + dx*s, y + dy*s, width*s, 3*s)
      rect('#fff', x + dx*s, y + dy*s, width*s, 2.8*s)
    }
    rect('#fff', x - 5*s, y+s, 3*s, s)
    rect('#fff', x + 35*s, y, 4*s, s)
  }
  const s = Math.max(.78, Math.min(1.7, w/170))
  cloud(-5*s, h*.24, s)
  cloud(w-27*s, h*.31, s*1.14)
  cloud(w*.73, h*.115, s*.55)
  cloud(w*.23, h*.12, s*.37)
  cloud(-13*s, h*.6, s*1.38)
  cloud(w-37*s, h*.64, s*1.36)
  cloud(w*.21, h*.69, s*.5)
  const lake = Math.round(h*.84)
  for (let x = 0; x < w; x++) {
    const t = x / w
    const side = Math.abs(t*2-1)
    const y = (.81 - .12*side + .031*Math.sin(29*t) + .012*Math.sin(75*t))*h
    rect('#97d9df', x, y, 1, lake-y+1)
    const ridge = (.84 - .12*side + .022*Math.cos(33*t))*h
    rect('#60bdbe', x, ridge, 1, lake-ridge+1)
    rect('#80d6bc', x, ridge, 1, 2)
  }
  rect('#68c9f4', 0, lake, w, h-lake)
  rect('#e5ffff', 0, lake, w, 1)
  for (let i=0; i<w/3; i++) rect('#b5efff', random()*w, lake+random()*h*.1, 2+5*random(), 1)
  function bush(x, y, r) {
    for (let dx=-r; dx<=r; dx++) {
      const top = y - Math.sqrt(r*r-dx*dx)
      rect('#278f76', x+dx, top, 1, y-top+2)
      rect('#52bc68', x+dx, top, 1, (y-top)*.68)
      rect('#9bdf59', x+dx, top, 1, random()*2+1)
    }
  }
  for (let x=0; x<w; x+=5) {
    const side = Math.abs(2*x/w-1)
    if (side>.45) bush(x, h*(.93-side*.065), Math.round((.025+random()*.065)*h*side))
  }
  for (let x=0; x<w; x++) {
    const side = Math.abs(2*x/w-1)
    const y = h*(.946-.091*side*side+.009*Math.sin(x*.14))
    rect('#45b962', x, y, 1, h-y+1)
    rect('#85d949', x, y, 1, h*.035+random()*3)
    rect('#d3ef62', x, y, 1, 1+random()*2)
    if (random()<.35) rect('#279e61', x, h-2-random()*4, 2, 1)
    if (side>.32 && random()<.11) {
      const top = y-2-random()*4
      rect('#19855c', x, top, 1, y-top+2)
      const petal = random()<.56 ? '#fff' : '#ff8290'
      rect(petal, x-1, top, 3, 1)
      rect(petal, x, top-1, 1, 3)
      rect('#ffc221', x, top, 1, 1)
    }
  }
}
new ResizeObserver(landscape).observe(document.querySelector('section'))
