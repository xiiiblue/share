const names = '子鼠 丑牛 寅虎 卯兔 辰龙 巳蛇 午马 未羊 申猴 酉鸡 戌狗 亥猪'.split(' ')
const foodNames=["松果","苹果","鲜肉","胡萝卜","鲜鱼","鲜肉","胡萝卜","苹果","香蕉","玉米","鲜肉","苹果"]
function food(name){
  const i=['苹果','胡萝卜','鲜肉','鲜鱼','松果','香蕉','玉米','药露'].indexOf(name)
  return `<span class="meal" style="background-position:${i%2?100:200/3}% ${Math.floor(i/2)*100/3}%"></span>`
}
function portrait(i,age=0){
  return `<span class="portrait age${age}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`
}
