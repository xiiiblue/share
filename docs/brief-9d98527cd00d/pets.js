// 十二只小兽共用身体骨架，耳朵、花纹和五官按生肖绘制。
const names = '子鼠 丑牛 寅虎 卯兔 辰龙 巳蛇 午马 未羊 申猴 酉鸡 戌狗 亥猪'.split(' ')
const ink='#57392b', cream='#fff5d9', pink='#ff998c'
const oval=(x,y,a,b,c,s=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${s}"/>`
const path=(d,c='none',s=0)=>`<path d="${d}" fill="${c}" stroke-width="${s}"/>`
const pair=p=>p+'<g transform="translate(120 0) scale(-1 1)">'+p+'</g>'
function animal(n,adult=false){
  const fur=['#b1b5cc','#ca8650','#ffa735','#fffdf4','#70cdb3','#99d96d','#da8a52','#fff5dd','#bd7746','#fff2bd','#eda54f','#ffb6af'][n]
  const dark=['#8685ad','#915030','#b35025','#ebbfab','#309988','#62ac51','#86432e','#e2bb88','#8b492f','#ed952e','#b9602c','#ef827e'][n]
  const ear=(x,y,r)=>oval(x,y,r,r,fur,3)+oval(x,y,r*.64,r*.64,pink)
  const horn=path('M36 40Q14 38 22 15Q25 26 41 26Z',cream,3)
  const ears=[
    ear(29,33,19),horn+oval(21,45,12,8,fur,3),
    oval(31,32,14,14,fur,3)+oval(31,32,8,8,'#78422c'),
    '<g transform="rotate(-14 41 27)">'+oval(41,27,11,25,fur,3)+oval(41,27,6,18,'#ffb2b0')+'</g>',
    path('M39 33L31 22Q22 18 26 13Q29 11 34 15L34 9Q38 3 41 10L41 19L49 29Z','#ffcb61',3)+path('M32 34L11 30Q15 48 30 47Z',fur,3),
    '',path('M27 40Q16 0 36 19L49 31Z',fur,3),
    oval(24,47,12,9,'#dc9e69',3)+oval(31,32,15,15,'#ce9151',3)+path('M21 33C20 17 43 22 35 34Q30 39 29 32','none',2),
    ear(21,53,13),'',path('M22 48Q17 0 38 21L51 32Z',fur,3)+path('M27 36L28 23L40 31Z',pink),
    path('M22 44Q6 16 26 22L46 28Z',pink,3)
  ]
  let body=oval(60,110,42,5,'#67432426')
  if(n===5){
    body+=path('M47 69Q28 84 41 92Q12 100 15 74Q0 113 53 109Q108 113 83 91L74 68Z',fur,3)+oval(62,92,14,14,cream)
    body+=path('M52 94H72M53 100H71','none',1.6)
  }else{
    body+=oval(60,87,27,23,fur,3)+oval(60,93,16,15,cream)
    body+=pair(oval(38,102,11,9,n===9?'#ffab36':fur,3)+oval(38,86,8,11,fur,2.5))
  }
  if(adult)body+=path('M32 76L61 98L88 76Z','#ed6651',3)+oval(60,93,6,6,'#ffd34d',2)
  body+=pair(ears[n])
  body+=path('M19 60C19 32 38 25 60 25S101 32 101 60C101 92 19 92 19 60Z',fur,3)
  body+=path('M21 62Q60 91 99 62C95 89 25 89 21 62',dark).replace('<path','<path opacity=".4"')
  if([2,4,10].includes(n))body+=pair(oval(42,69,19,10,cream))+oval(60,70,20,12,cream)
  if(n===1 || n===6)body+=oval(60,45,9,18,cream)
  if(n===2)body+=pair(path('M22 46L36 51L21 54ZM21 60L33 62L24 67ZM40 29L49 41L49 27Z',ink))+path('M55 26L60 45L65 26Z',ink)
  if(n===4)body+=path('M45 32L48 15L56 24L67 10L68 23L79 22L73 34Z','#ffac44',2.5)
  if(n===5)body+=path('M60 31L68 39L60 46L52 39Z','#fcf6a4')+path('M60 69V79L56 82M60 79L64 82','none',2.5)
  if(n===6)body+=path('M36 34Q49 6 82 24Q70 24 68 41L61 35L49 45L49 34Z',dark,3)
  if(n===7)body+=oval(60,60,32,22,'#eab879')+path('M31 42Q20 31 36 25Q38 13 51 19Q62 7 72 20Q87 16 87 30Q101 39 85 46Q75 52 69 44Q57 56 49 44Q39 53 31 42Z',fur,2.6)
  if(n===8)body+=oval(60,68,31,14,'#ffe1ae')+pair(oval(46,55,19,16,'#ffe1ae'))
  if(n===9)body+=path('M46 29C38 15 50 12 54 19C53 1 69 5 66 19C79 7 84 25 72 30Z','#ff6251',3)
  if(n===10)body+=pair(oval(41,46,6,3,cream))
  body+=pair(oval(42,57,4.4,5.6,'#412d26')+oval(41,55,1.5,1.5,'white')+oval(33,65,6.5,3.5,pink))
  if([1,6,11].includes(n)) body+=oval(60,68,17,10,n===6?cream:'#ff9f95',2.6)+pair(oval(54,67,2,3,ink))
  else if(n===9) body+=path('M49 64Q60 52 71 64L60 72Z','#ffb42f',2.5)
  else body+=pair(path('M60 64Q57 72 52 66','none',2.3))+oval(60,62,4,2.8,n===3?pink:ink)
  return '<svg viewBox="0 0 120 120" aria-hidden="true" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
}
