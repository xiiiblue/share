const main = document.querySelector('main')
const field = document.querySelector('section')
const menu = document.querySelector('#menu')
const play = document.querySelector('#play')
const star = document.querySelector('#star')
const hud = document.querySelector('#hud')
const score = document.querySelector('#score')
const time = document.querySelector('#time')
const sound = document.querySelector('#sound')
const expand = document.querySelector('#expand')
let count, started, frame, audio
let position = -1

function ping(hz) {
  if (sound.ariaPressed !== 'true' || !window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
  const oscillator = audio.createOscillator()
  const volume = audio.createGain()
  oscillator.frequency.value = hz
  volume.gain.setValueAtTime(.08, audio.currentTime)
  volume.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .19)
  oscillator.connect(volume).connect(audio.destination)
  oscillator.start()
  oscillator.stop(audio.currentTime + .2)
}

sound.onclick = () => {
  sound.ariaPressed = String(sound.ariaPressed !== 'true')
  ping(700)
}
function updateExpand() {
  expand.ariaPressed = String(!!document.fullscreenElement || main.classList.contains('wide'))
}
expand.onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else if (document.fullscreenEnabled) await main.requestFullscreen()
  else main.classList.toggle('wide')
  updateExpand()
}
document.addEventListener('fullscreenchange', updateExpand)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    main.classList.remove('wide')
    updateExpand()
  }
  if (event.repeat && ['Space','Enter'].includes(event.code)) event.preventDefault()
})

function elapsed() {
  return ((performance.now() - started) / 1000).toFixed(2)
}
function tick() {
  time.textContent = elapsed() + ' s'
  frame = requestAnimationFrame(tick)
}
function moveStar() {
  // 九宫格内随机选取下一个位置，避开上一格和顶部计分区。
  position = (position + 1 + Math.floor(Math.random()*8)) % 9
  star.style.left = (20 + (position % 3)*30) + '%'
  star.style.top = 'calc(66px + (100% - 66px) * ' + (.18 + Math.floor(position/3)*.32) + ')'
}
function sparkle() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (let i=0; i<10; i++) {
    const spark = document.createElement('span')
    spark.className = 'spark'
    spark.style.left = star.style.left
    spark.style.top = star.style.top
    field.append(spark)
    spark.animate([
      { transform: 'rotate('+36*i+'deg) translateY(15px)' },
      { transform: 'rotate('+36*i+'deg) translateY(80px) scale(0)' }
    ], 370).onfinish = () => spark.remove()
  }
}

play.onclick = () => {
  count = 0
  score.textContent = '0 / 5'
  menu.hidden = true
  star.hidden = hud.hidden = false
  moveStar()
  star.focus({preventScroll:true})
  started = performance.now()
  tick()
  ping(490)
}
star.onclick = () => {
  if (star.hidden) return
  count++
  sparkle()
  score.textContent = count + ' / 5'
  if (count < 5) moveStar()
  else {
    cancelAnimationFrame(frame)
    document.querySelector('#message').textContent = '集齐 5 颗星！用时 ' + elapsed() + ' 秒'
    star.hidden = hud.hidden = true
    play.querySelector('span').textContent = '再玩一次'
    menu.hidden = false
    play.focus({preventScroll:true})
  }
  ping(550 + count*100)
}
