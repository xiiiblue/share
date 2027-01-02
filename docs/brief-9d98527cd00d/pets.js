const names = '子鼠 丑牛 寅虎 卯兔 辰龙 巳蛇 午马 未羊 申猴 酉鸡 戌狗 亥猪'.split(' ')
// 嘴部、下颌转轴及头部活动范围，坐标以单格 225 为单位。
const rigs = [
 [35,95,60,106,100,111],[30,94,59,101,100,108],[46,62,74,76,109,90],[39,105,60,113,98,124],
 [43,64,69,62,92,83],[47,48,96,53,134,61],[24,62,43,59,58,71],[34,67,62,66,98,77],
 [38,52,57,60,85,76],[27,42,47,44,64,55],[31,57,49,57,79,72],[32,89,59,93,91,109]
]
const foodNames=['松果','苹果','鲜肉','胡萝卜','鲜鱼','鲜肉','胡萝卜','苹果','香蕉','玉米','鲜肉','苹果']
function food(name){
  const i=['苹果','胡萝卜','鲜肉','鲜鱼','松果','香蕉','玉米','药露'].indexOf(name)
  return `<span class="meal" style="background-position:${i%2?100:200/3}% ${Math.floor(i/2)*100/3}%"></span>`
}
function animal(i,live=false){
  const [x,y,h,k,w,b]=rigs[i]
  const id='pet'+i
  const tile='<image href="zodiac.webp" width="900" height="675" x="'+(-225*(i%4))+'" y="'+(-225*Math.floor(i/4))+'"/>'
  const head='M0 0H'+w+'Q'+w+' '+b+' '+h+' '+b+'H0Z'
  const jaw=`M${x-6} ${y}L${h} ${k-6}L${h} ${b}H${x-6}Z`
  return `<svg class="beast" viewBox="0 0 225 225" aria-hidden="true" style="--jaw:${h}px ${k-6}px;--neck:${w-10}px ${b-8}px">
  <defs><clipPath id="${id}head"><path d="${head}"/></clipPath>
  <clipPath id="${id}body"><path clip-rule="evenodd" d="M0 0H225V225H0Z${head}"/></clipPath>
  <clipPath id="${id}chin"><path d="${jaw}"/></clipPath>
  <clipPath id="${id}face"><path clip-rule="evenodd" d="M0 0H225V225H0Z${jaw}"/></clipPath></defs>
  ${live?`<g clip-path="url(#${id}body)">${tile}</g>
  <g class="head" clip-path="url(#${id}head)">
    <g clip-path="url(#${id}face)">${tile}</g>
    <path class="gape" d="M${x} ${y}L${h} ${k-6}L${x+5} ${y+11}Z" fill="#58181b"/>
    <g class="chin" clip-path="url(#${id}chin)">${tile}</g>
  </g>
  ${i===5?'<path class="tongue" d="M49 47Q35 57 26 70L16 74M26 70L23 80" fill="none" stroke="#a83434" stroke-width="1.6"/>':''}`:tile}</svg>`
}
