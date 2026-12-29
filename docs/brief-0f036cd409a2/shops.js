// 商品依次为名称、价格、恢复体力、快走加成秒数。纪念品解锁对应地点的导航。
const stalls={
 0:['露西亚','早市刚到的货，尝尝本地的番茄吧。',['牛心番茄',3,10],['鲜橙汁',6,12,25]],
 1:['帕布罗','第一炉刚出，边走边吃吧。',['肉桂蛋挞',5,16],['黄油面包',8,28]],
 3:['艾琳','灯塔守望员的手稿里，夹着一张地图。',['灯塔手记',6,'灯塔海滨'],['喷泉往事',4,'喷泉广场']],
 4:['乔治','来杯咖啡提提神？今天的豆子有坚果香。',['浓缩咖啡',5,5,50],['牛奶咖啡',8,20,30]],
 5:['茉莉','带束花，去海边散散步吧。',['白茉莉',5,'灯塔海滨'],['金盏菊',6,'喷泉广场']],
 7:['马丁','这些小幅水彩，都是在街上画的。',['海风水彩',8,'灯塔海滨'],['广场速写',5,'喷泉广场']],
 9:['雷奥','招牌是包着烟熏火腿的热面包。',['火腿卷',8,30],['蜂蜜松饼',6,15,15]],
 10:['维拉','这套明信片是我们自己印的。',['帆船明信片',4,'灯塔海滨'],['喷泉明信片',4,'喷泉广场']],
 12:['朱莉','红玫瑰是今早剪下来的。',['红玫瑰',6,'喷泉广场'],['海石竹',5,'灯塔海滨']],
 13:['阿曼达','想读一首写给晴湾的诗吗？',['白帆诗集',6,'灯塔海滨'],['城南旧事',6,'喷泉广场']],
 15:['玛丽亚','坐吧！今天的炖牛肉煮了整整三个钟头。',['番茄冷汤',6,22],['香草炖牛肉',14,60],['田园套餐',22,100,40]],
 16:['卡洛斯','鱼是我弟弟今早出海捕的，想吃点什么？',['蛤蜊浓汤',7,25],['炭烤沙丁鱼',13,55],['海鲜饭',20,90,50]],
 18:['妮娜','果园里的桃子熟透了，特别甜。',['水蜜桃',4,14],['冰镇桃汁',7,16,28]]
};
export function staff(shop){
 const stall=stalls[shop.id];
 if(!stall)return;
 const [name,greeting,...goods]=stall;
 return {shop,name,greeting,goods,dining:shop.kind==='cafe'}
}
export function priceLabel([name,cost,value,boost]){
 const effect=typeof value==='string'?'收藏 · 导航至'+value:'体力 +'+value+(boost?' · 快走加速 '+boost+' 秒':'');
 return [name,effect,cost+' 金币']
}
export function buy(player,owner,[name,cost,value,boost],time){
 if(player.cash<cost)return;
 player.cash-=cost;
 let mark;
 if(typeof value==='string'){
  player.collection.add(name);
  mark={x:0,z:value==='灯塔海滨'?38:11,name:value}
 }else{
  player.hp=Math.min(100,player.hp+value);
  if(boost)player.boost=Math.max(time,player.boost)+boost
 }
 const first=!player.visited.has(owner.shop.id);
 player.visited.add(owner.shop.id);
 const bonus=first&&player.visited.size%3===0;
 if(bonus)player.cash+=30;
 return {mark,message:(mark?'已收藏 ':'已享用 ')+name+(bonus?' · 集齐 3 枚新印章，奖励 30 金币':first?' · 获得店铺印章':'')}
}
