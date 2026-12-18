'use strict'
const $=s=>document.querySelector(s), arr=(s,x=document)=>Array.from(x.querySelectorAll(s))
const {chap,parts}=book,{sk,pa,rules,roles,repos,topics,examples}=inventory
const title='蜂巢照明业务体系梳理与重构', number=n=>String(n).padStart(2,'0'), url=n=>'#ch'+number(n)
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(s,u)=>'<a href="'+escapeText(u)+'" '+(u.startsWith('#')?'':'target="_blank" rel="noopener noreferrer"')+'>'+escapeText(s)+'</a>'
const origin=k=>repos['hive-'+k].origin
const git=(k,file)=>origin(k)+'/-/blob/main/'+file
const dev='http://10.10.51.8/', roleTips=['核对供电证据、组织排查和交接','核对整体趋势、报表和工单闭环','核查设备、历史报警和现场读数','限本人任务，补记现场事实','按授权范围查询、统计与整理','核查数据质量、资产关系和变化原因']
const allowed=(x,k)=>x.skills.includes(k)&&!x.disabled.includes(k)
const list=(f,k)=>roles.filter(x=>f==='skills'?allowed(x,k):x[f].includes(k)).map(x=>x.name).join('、')
const table=([head,...rows],cls='')=>'<div class="scroll '+cls+'" tabindex="0"><table><thead><tr>'+head.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const h=s=>'<h2>'+s+'</h2>',pre=s=>'<pre>'+escapeText(s)+'</pre>',items=(a,f)=>a.map(f).join('')
function filter(body,prompt='输入关键词筛选',options=[]){
 return '<section class="filter"><div class="filters"><input type="search" aria-label="'+prompt+'" placeholder="'+prompt+'">'+(options.length?'<select aria-label="分类筛选"><option value="">全部</option>'+items(options,s=>'<option>'+s+'</option>')+'</select>':'')+'<small aria-live="polite"></small></div>'+body+'</section>'
}
const folds=(t,b,meta='')=>'<details class="fold"><summary>'+t+'<small>'+meta+'</small></summary><div>'+b+'</div></details>'
const flow={
 chain:'明确问题/要了解规则、复算样本，还是查项目？|找到原文/核对生效版本、对象和反例。|按权取数/有项目查询需求时，用本人身份读取数据。|复算交付/对照分母、时间和单位，附来源与未确认项。',
 device:'控制箱/同一箱内可能有多个回路，箱号和终端编号不能混为一谈。|回路/供电回路的电流是整体读数，无法单独证明某个灯源损坏。|灯杆/一杆多灯，按组织和杆标识一起去重。|灯源/按参与统计的灯源计算亮灯率，另查控制器通信。示意关系须与项目实际挂接核对。',
 publish:'GitLab原稿/原文、依据和适用条件经审核入库。下列三个入口分别发布。|知识站/VitePress生成内网选文，按关键词和编号搜索。|蜂巢工作台/按能力组导入和授权，检索后打开实际段落。|企微群/独立同步选文，机器人搜索本地手册，拒绝项目明细。',
 clean:'限定范围/先固定完整自然日和可见来源，排除系统回执。|拆分任务/按会话和上下文识别追问，重复测试另做标记。|归类/按优先主题归组，记录出现日期和样本偏差。|脱敏输出/只保留汇总和改写问题，不公开可回查个人的编号。',
 decision:'电流报警/先问在当时是否应开，再核实读数有效性。|回路断路/对齐有效时段、偏移、电流及挂接关系。|关联诊断/多个点同刻异常时，按共同上游核实影响。|处置验收/区分已解除、已维修、现场复测和签收。',
 diag:'定位/识别报警来源、编号、项目、日期和设备层级。|还原/按报警时刻查计划、参数、调光和挂接关系。|查证/核对同一时窗的开关反馈、三相电压、电流与通信。|给出判断/分列确认事实、可能原因、反证和下一步现场检查。',
 pipeline:'授权查询/请求包含项目、时段、组织和查询目的。|直接传递/执行容器在本轮内保留最近两次结果，避免重新抄表。|校验/识别报警与巡测，检查摘要、完整性、合计和查询范围。|生成附件/确认数据正确再生成文件，匿名要求另行核对。',
 network:'员工浏览器/工作台登录和岗位入口来自51.8。原生业务面板从浏览器直接发起业务请求。|51.180网关/18434按贺州身份处理业务请求。工作台助手的MCP请求由蜂巢发起。|业务服务/中心端按业务账号、组织和接口权限处理。|结果返回/核实项目、业务日和统计单位，未授权时停止。',
 sync:'手工触发/在知识仓库执行npm run sync，读取已登记来源。|查看差异/看.local中的同步状态和维护汇总，检查遗漏和版本。|审核试读/标清开发版与现场差异，窄范围试读，查编号与正文。|发布或撤回/分别验证站点、工作台、群手册，有问题时用旧内容生成恢复版本。',
 request:'明确交付/先写清统计、解释、诊断、报告还是实际操作。|选择位置/规则改手册，过滤改模板，格式改规范，面板交给原开发团队。|测试/原题、反例、边界、未授权和追问都要检查。|交接/记录版本、发布范围、撤回条件和接手人员。'
}
function pathDiagram(s){
 return '<section class="flow">'+items(s.split('|'),(v,i)=>{let [k,b]=v.split('/');return '<details '+(i?'':'open')+'><summary><em>0'+(i+1)+'</em>'+k+'</summary><p>'+b+'</p></details>'})+'</section>'
}
const refs=[
 ['新员工使用指南','knowledge','01-使用与维护/员工使用指南.md'],['照明手册日常维护','knowledge','01-使用与维护/运行说明.md'],['数据库字典','knowledge','01-使用与维护/蜂巢/数据库字典.md'],['贺州试点排错','knowledge','01-使用与维护/蜂巢/贺州试点排错.md'],['群手册同步','knowledge','01-使用与维护/QueenBee群答疑.md'],['四来源首轮统计','knowledge','05-建设记录/专题/首轮高频问题.md'],['十阶段建设计划','knowledge','05-建设记录/十阶段建设计划.md'],...['设备资产与运行电参','计划报表与工单验收','第八阶段公共能力','第九阶段持续维护','第十阶段综合验收'].map(s=>[s,'knowledge','05-建设记录/专题/'+s+'.md']),['Skill与旧入口去向','skills','README.md'],['面板包与归档','panels','README.md'],['岗位分配原稿','workspaces','projects/hezhou/贺州.json'],['维护与迁移','workspaces','业务能力维护与迁移.md'],['逐题复核记录','workspaces','05-建设记录/重构收尾报告.md'],['配套版本','workspaces','03-工具/归档恢复/版本.json'],['隔离恢复','workspaces','03-工具/归档恢复/README.md']]
const endpoints=[['开发工号选择',dev+'try/'],['内网知识站',dev+'kb/'],['员工工作台',dev],['工作台知识库',dev+'knowledge'],['手机工作台',dev+'m/'],['管理台',dev+'admin/'],['贺州联调','http://10.10.51.133/'],['桂城现场','https://guicheng.bluexiii.xyz:9911/'],['佛山现场','https://szcg.fscg.foshan.gov.cn/cxy/light/'],['羲和Web','https://www.gcsmartcity.cn:40015/ai_login']]
const addresses=a=>table([['入口','访问地址'],...a.map(([n,u])=>[n,link(u,u)])])
const quick=a=>'<div class="quick">'+items(a,([n,u])=>link(n,u))+'</div>'
const groupNames=roles.map(r=>r.name)
const code=s=>'<code>'+escapeText(s)+'</code>'
function matrix(){
 const all=[['skills',sk],['panels',pa],['books',topics],['rules',rules],['mcp',{'道路亮灯率日报只读查询':1}]]
 return h('岗位 × 资源')+'<p>✓ 启用　·　— 未分配　·　关闭 表示组内已配、个人关闭。横向滚动可看其余岗位。</p>'+filter(table([['资源',...groupNames],...all.flatMap(([type,a])=>Object.entries(a).map(([k,v])=>[(['skills','panels'].includes(type)?v[0]:k),...roles.map(r=>r[type].includes(k)?type==='skills'&&r.disabled.includes(k)?'关闭':'<b>✓</b>':'—')]))],'matrix'),'按资源名称查找')
}
const special={
 metrics:()=>'<div class="metrics">'+items([['6','业务岗位',32],['15','企业Skill',27],['683','知识文档',39],['23','关联仓库',55]],([v,t,n])=>'<a href="'+url(n)+'"><b>'+v+'</b>'+t+'</a>')+'</div>',
 score:()=>'<div class="stats">'+items([[67,'通过'],[15,'部分达标'],[7,'未通过'],[1,'受阻']],([n,t])=>'<div><span>'+t+'</span><i style="--x:'+n/90*100+'%"></i><b>'+n+'</b></div>')+'</div>',
 bars:()=>'<div class="stats">'+items([['贺州',272],['桂城',156],['羲和',87],['佛山',30]],([s,n])=>'<div><span>'+s+'</span><i style="--x:'+n/272*100+'%"></i><b>'+n+'</b></div>')+'</div>',
 calc:()=>h('动手试算 · 只在当前页面计算')+'<div class="calc">'+items(['计划应亮','排除','实际亮灯'],(v,i)=>'<label>'+v+'（盏）<input type="number" min="0" step="1" value="'+[100,20,76][i]+'"></label>')+'<output aria-live="polite">76 ÷ 80 = 95%</output><button type="button">还原示例</button></div>',
 entry:()=>addresses(endpoints.slice(1,4)),
 login:()=>quick([endpoints[0],endpoints[1],endpoints[2]]),
 urls:()=>addresses(endpoints)+h('受限的业务服务')+'<p>贺州原生网关 http://10.10.51.180:18434，MCP路径为/mcp。账号关联页http://127.0.0.1:18431/account仅在配置了对应转发的运维电脑上有效。羲和采集沿用已授权的Web历史入口，QueenBee在已接入的企微群内使用。</p>'+quick([['23个仓库直达',url(55)],['全部资料',url(67)]]),
 skills:()=>h('按标签和名称查找')+filter(items(Object.entries(sk).sort((a,b)=>a[1][2][0].localeCompare(b[1][2][0],'zh')),([k,[n,v,t,d,ex]])=>folds(n,'<p>'+code(k)+'</p><p>'+escapeText(d)+'</p><blockquote>'+escapeText(ex)+'</blockquote><p>启用岗位　'+list('skills',k)+'</p>'+link('查看任务说明与依赖',git('skills','resources/'+k+'/files/SKILL.md')),t.join(' · ')+'　v'+v)),'输入任务、技术标识或岗位',[...new Set(Object.values(sk).flatMap(x=>x[2]))]),
 rules:()=>h('十条规范 · 展开阅读正文')+filter(items(Object.entries(rules),([k,[v,s]])=>folds(k,'<p>适用岗位　'+list('rules',k)+'</p><div class="rule">'+escapeText(s)+'</div>','v'+v)),'按条款或角色检索'),
 roles:()=>table([['能力组','主要工作','启用Skill','面板','规范'],...roles.map((r,i)=>[r.name,roleTips[i],r.skills.length-r.disabled.length,r.panels.length,r.rules.length])])+quick([['逐项分配矩阵',url(36)],['六岗常用问法',url(44)]]),
 accounts:()=>table([['岗位','最初工号','中间版本','当前工号'],...roles.map((r,i)=>[r.name,['zhangsan','lisi','wangwu','zhaoliu','guoli','lighting'][i],['yunwei','yunying','diangong','xunjian','fenxi','lighting'][i],code(r.login_name)]),['发版验收','deploy-smoke','未改','deploy-smoke']]),
 matrix,
 panels:()=>table([['面板','适用岗位','交付形式'],...Object.entries(pa).map(([k,v])=>[link(v[0],origin('panels')+'/-/tree/main/resources/'+k),list('panels',k),k.endsWith('knowledge')?'外部嵌入':'文件包'])]),
 books:()=>table([['知识库','篇数','对应岗位'],...Object.entries(topics).map(([k,v])=>[k,Object.values(v).reduce((a,b)=>a+b),list('books',k)])]),
 topics:()=>table([['专题','文档数'],...Object.entries(topics['照明业务知识库'])]),
 directories:()=>items(Object.entries(topics),([k,a])=>h(k)+table([['目录','篇数'],...Object.entries(a)])),
 examples:()=>h('选择岗位或搜索问题')+filter(items(Object.entries(examples),([k,rows])=>'<section class="sample" data-role="'+k+'"><h3>'+k+'</h3>'+table([['可以这样问','核对要点'],...rows])+'</section>'),'输入问题关键词',groupNames),
 repos:()=>h('仓库总表 · 路径相对 ~/code')+filter(table([['仓库 / 分支','用途','本机目录与阅读起点'],...Object.entries(repos).map(([k,r])=>[link(k,r.origin)+'<br>'+r.branch,r.group+' · '+r.description,code(r.mac)+'<br>'+escapeText(r.entry)])]),'输入仓库名、端或路径',[...new Set(Object.values(repos).map(v=>v.group))]),
 repos4:()=>table([['仓库','内容','从这里进入'],...['knowledge','skills','panels','workspaces'].map((k,i)=>[link('hive-'+k,origin(k)),repos['hive-'+k].description,code(['02-知识库','resources','resources','projects/hezhou'][i])])]),
 sources:()=>table([['来源','用来核对','阅读位置'],...['webnew','smartweb','lighting'].map((k,i)=>[link(k,repos[k].origin),['页面筛选、显示比例和单位','报表接口、统计服务和任务','设备上报、状态变化与处理过程'][i],repos[k].branch+' · '+repos[k].entry]),['贺州只读元数据','字段、约束、视图和索引',link('数据库字典说明',git('knowledge',refs[2][2]))],['历史问答与项目文件','用户意图和正式考核依据','分别记录来源，待业务方核定']]),
 queen:()=>h('运维Mac · 在hive-knowledge根目录预检')+pre('npm run sync:queenbee -- --check')+'<p>确认审核通过且主分支与远端一致后，再按手册手动同步。检查当前目录摘要和群内新会话。</p>'+link('阅读群答疑维护说明',git('knowledge',refs[4][2])),
 map:()=>pre('python3 -B scripts/verify/repo_map.py --topics\npython3 -B scripts/verify/repo_map.py 移动登录 --check\npython3 -B scripts/verify/repo_map.py hive-bridge\n# 在203主仓执行\npython3 -B scripts/verify/repo_map.py --machine office203 --check'),
 restore:()=>special.roles()+link('查看空库演练的完整命令和前置条件',git('workspaces',refs.at(-1)[2])),
 readers:()=>quick([['管理者看验收',url(50)],['研发查入口',url(27)],['员工练习',url(44)],['维护人员排错',url(66)]]),
 evidence:()=>filter(table([['材料','原稿与路径'],...refs.map(([n,k,p])=>[link(n,git(k,p)),code('hive-'+k+'/'+p)])]),'输入资料名称或路径'),
 commands:()=>h('知识仓库 · 本地测试与预览')+pre('npm test\nnpm run build\nnpm run preview')+'<p>预览只监听本机5178。更新资料时手工执行npm run sync，再复查差异。没有设置Mac定时任务。</p>'+h('其他仓库 · 分别在对应根目录执行')+pre('# hive-skills\npython3 -B 技能检查.py\n# hive-workspaces\nnode --test 04-验证/自动化/*.test.mjs\n# hive-os\npython3 -B scripts/verify/repo_map.py --check')
}
const labels={pain:'问题与处理',timeline:'按时间回顾',recipe:'开发核对表',scope:'四种盘点范围',threshold:'参数练习',report:'四种交付',query:'从问法到统计单位',speed:'同题实测',split:'按意图选入口',env:'开发与联调',system:'当前配置',roles:'岗位与职责',mcp:'按层排查',trouble:'按现象查原因',cases:'交接示例',limits:'常见误判',rubric:'整题判定标准',exams:'分开看每批试卷',fixes:'问题与验证方法',migration:'迁移去向',map:'主仓查询命令',machines:'两台机器的分工',other:'复用前的差异',restore:'验证结果',before:'三次盘点的变化',ten:'十阶段建设记录',sources:'证据与来源',db:'582份文档怎样组成',dbsteps:'重建过程',counts:'按来源核对样本',old:'11个旧入口的去向',bcd:'20道题 · 三种配置',abc:'8道题 · 三种配置',historic:'一期八类验收',results:'分卷记录',owners:'变更分工表',pending:'业务核对单',cities:'迁移检查表',issues:'未解决与待验证',repos4:'四仓分工',evidence:'内网与仓库依据',urls:'常用地址',accounts:'登录名沿革',panels:'岗位与面板',flow:'展开节点看细节'}
function widget(k){
 let x=notes[k]?.split(';').map(row=>row.split('|'))||inventory[k]
 const inner=special[k]?special[k]():flow[k]?pathDiagram(flow[k]):table(x)
 return (labels[k]?h(labels[k]):flow[k]?h(labels.flow):(!inner.includes('<h2>')&&!['metrics','score','bars','entry','login','readers'].includes(k)?h('核对细节'):''))+inner
}
function article(c,i){
 let n=i+1
 return '<article id="ch'+number(n)+'"><div class="eyebrow">'+number(n)+'　/　'+parts[c.part]+'</div><h1>'+c.title+'</h1>'+items(c.blocks,(x,j)=>typeof x==='string'?widget(x.slice(1)):(x.length>1?h(x[0]):'')+'<p class="'+(j===0?'lead':'')+'">'+escapeText(x.at(-1))+'</p>')+'</article>'
}
const home='<article id="home"><section class="hero"><div class="eyebrow">HIVEOS　 /　 贺州实践　·　2026.12.18</div><h1>蜂巢照明业务体系<br>梳理与重构</h1><p>从一张亮灯率报表出发，追到业务规则、现场证据、岗位分工和维护责任。</p><a href="#ch01">开始阅读　→</a><i></i><i></i><i></i></section>'+special.metrics()+h('先看结论')+'<p class="lead">六个岗位都能查业务手册，运维经理已验证贺州实查。收尾90题中67题答全，复杂故障、考核和报告仍需人工复核。建议保留开发试用范围。</p>'+special.readers()+h('全书导读')+'<section class="directory">'+items(parts,(s,i)=>{let first=chap.findIndex(c=>c.part===i)+1,last=first+chap.filter(c=>c.part===i).length-1;return '<a href="'+url(first)+'"><small>'+number(first)+' — '+number(last)+'</small><b>'+s+'</b><span>'+['最初的问题、十阶段计划与交付','从照明代码、报表和结构提炼规则','四个来源、样本偏差和专题选择','五类Skill、旧入口与复算方法','工号、网关、规范、面板与分配矩阵','QueenBee、48个问法与判断边界','从合成题到90题回归','四个业务仓库、双机与恢复演练','分工、迁移、20项待确认问题','系统地址、排错命令、资料索引'][i]+'</span><em>↗</em></a>'})+'</section></article>'
const pages=[home,...chap.map(article)], plain=pages.map((s,i)=>{let el=document.createElement('div');el.innerHTML=s;return (i?chap[i-1].name:title)+' '+el.textContent})
const nameOf=i=>i?chap[i-1].name:'全书概览'
$('#chapters').innerHTML=link('全书概览','#home')+items(parts,(v,i)=>'<details><summary>'+v+'</summary>'+items(chap,(c,j)=>c.part===i?'<a href="'+url(j+1)+'"><small>'+number(j+1)+'</small>'+c.name+'</a>':'')+'</details>')
let current=-1,observer
function closeRail(){document.body.classList.remove('open')}
function render(){
 let n=Number(location.hash.match(/^#ch(\d+)/)?.[1])||0
 if(!pages[n])n=0
 closeRail()
 const target=n?url(n):'#home'
 if(current!==n){
 current=n;document.title=(n?nameOf(n)+' · ':'')+title
 $('#content').innerHTML=pages[n]+'<footer>'+(n?link('←　'+nameOf(n-1),n>1?url(n-1):'#home'):'<span></span>')+(n<chap.length?link(nameOf(n+1)+'　→',url(n+1)):link('返回概览 ↑','#home'))+'</footer>'
 $('#crumb').textContent=n?parts[chap[n-1].part]+'　/　'+number(n):'建设纪实与研发手册'
 arr('#chapters a').forEach(a=>a.removeAttribute('aria-current'))
 let a=$('#chapters a[href="'+target+'"]');a.setAttribute('aria-current','page')
 if(n)a.parentElement.open=true;else $('#chapters').querySelector('details').open=true
 $('#chapters').scrollTop+=a.getBoundingClientRect().top-$('#chapters').getBoundingClientRect().top-140
 let heads=arr('article h2');$('#local').innerHTML='<small>本章目录</small>'+link(nameOf(n),target)+items(heads,(s,i)=>{s.id=target.slice(1)+'-s'+i;return link(s.textContent,'#'+s.id)})+'<hr>'+link('常用地址 ↗',url(65))+link('快速排错 ↗',url(66))
 observer?.disconnect();observer=new IntersectionObserver(es=>{for(let e of es)if(e.isIntersecting){arr('#local a').forEach(b=>b.classList.toggle('active',b.hash==='#'+e.target.id))}},{rootMargin:'-5% 0px -60% 0px'})
 heads.forEach(e=>observer.observe(e))
 }
 let section=document.getElementById(location.hash.slice(1));if(section?.tagName==='H2')section.scrollIntoView();else scrollTo(0,0)
}
window.onhashchange=render
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a){if(a.hash===location.hash&&a.href===location.href)render();$('dialog').close();closeRail()}
 if(!e.target.closest('#printer'))$('#printer').open=false
 if(e.target.matches('.calc button')){arr('.calc input').forEach((x,i)=>x.value=[100,20,76][i]);$('.calc output').textContent='76 ÷ 80 = 95%'}
})
$('.mobile').onclick=()=>document.body.classList.toggle('open');$('#mask').onclick=closeRail
document.addEventListener('input',e=>{
 if(e.target.closest('.calc')){
 const [a,b,c]=arr('.calc input').map(v=>v.valueAsNumber)
 $('.calc output').textContent=![a,b,c].every(n=>Number.isSafeInteger(n)&&n>=0)||a<b||c>a-b?'请核对数量和范围':a===0?'当日无计划':a===b?'全部排除，无法计算比例':c+' ÷ '+(a-b)+' = '+Number((100*c/(a-b)).toFixed(2))+'%'
 }
 let f=e.target.closest('.filter')
 if(f){
 let q=f.querySelector('input').value.toLowerCase().trim(),v=f.querySelector('select')?.value||'',count=0
 let rows=arr('.sample',f);if(!rows.length)rows=arr('.fold,tbody tr',f)
 for(let r of rows){r.hidden=!r.textContent.toLowerCase().includes(q)||!(r.dataset.role?r.dataset.role.includes(v):r.textContent.includes(v));if(!r.hidden)count++}
 f.querySelector('small').textContent=count+'项'
 }
})
const search=$('dialog input')
function showSearch(){closeRail();$('dialog').showModal();search.value='';search.oninput();search.focus()}
arr('.find').forEach(x=>x.onclick=showSearch)
$('#close').onclick=()=>$('dialog').close()
search.oninput=()=>{
 const q=search.value.trim().toLowerCase()
 let hits=q?plain.map((t,i)=>[i,t.toLowerCase().indexOf(q)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]):[27,36,44,50,55,65].map(i=>[i,0])
 $('#hits').innerHTML='<small>'+(q?hits.length+' 个相关章节':'常用章节')+'</small>'+items(hits,([i,j])=>'<a href="'+(i?url(i):'#home')+'"><b>'+number(i)+'　'+nameOf(i)+'</b><span>'+escapeText(plain[i].slice(Math.max(0,j-16),j+60))+'</span></a>')
}
document.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();showSearch()}if(e.key==='Escape')closeRail();if(e.key==='Enter'&&document.activeElement===search)$('#hits a')?.click()}
let printAll=false
function prepare(){
 if($('#paper'))return
 let d=document.createElement('div');d.id='paper';d.innerHTML=printAll?pages.join(''):pages[current]
 arr('details',d).forEach(e=>e.open=true);document.body.append(d)
}
window.onbeforeprint=prepare;window.onafterprint=()=>{$('#paper')?.remove();printAll=false}
for(let k of ['one','all'])$('#'+k).onclick=()=>{$('#printer').open=false;printAll=k==='all';prepare();window.print()}
render()
