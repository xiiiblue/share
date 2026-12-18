'use strict';
// 原生矢量信息图与架构图（统一采用黑金暖白出版配色，支持响应式缩放与打印）
window.diagrams = {
  archPanorama: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蜂巢照明业务体系全链路架构图">
    <defs>
      <linearGradient id="gDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#171c23"/>
        <stop offset="100%" stop-color="#232b36"/>
      </linearGradient>
      <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f6e7c8"/>
        <stop offset="100%" stop-color="#fdf6e7"/>
      </linearGradient>
      <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
      <marker id="arrD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#6b7280"/>
      </marker>
    </defs>
    <!-- 背景分区 -->
    <rect x="10" y="12" width="190" height="330" rx="12" fill="#f7f6f2" stroke="#e2dfd6"/>
    <rect x="220" y="12" width="220" height="330" rx="12" fill="#fffaf0" stroke="#e8d4a8"/>
    <rect x="460" y="12" width="225" height="330" rx="12" fill="#f7f9fb" stroke="#d5dde6"/>
    <rect x="705" y="12" width="205" height="330" rx="12" fill="url(#gDark)"/>
    <!-- 顶部栏标题 -->
    <text x="105" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#6e5a3b">① 证据与需求源头</text>
    <text x="330" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#8f5407">② 业务知识与能力中台</text>
    <text x="572" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">③ 51.8 六岗标准工作台</text>
    <text x="807" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#ffd27d">④ 使用入口与群答疑</text>

    <!-- ① 源头卡片 -->
    <rect x="26" y="56" width="158" height="62" rx="8" fill="#ffffff" stroke="#ddd9ce"/>
    <text x="105" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#1e242b">三套照明上游源码</text>
    <text x="105" y="102" text-anchor="middle" font-size="11" fill="#64748b">前端 · Web后台 · 核心服务</text>

    <rect x="26" y="132" width="158" height="62" rx="8" fill="#ffffff" stroke="#ddd9ce"/>
    <text x="105" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#1e242b">贺州只读数据库</text>
    <text x="105" y="178" text-anchor="middle" font-size="11" fill="#64748b">543 对象 · 8,266 字段</text>

    <rect x="26" y="208" width="158" height="62" rx="8" fill="#ffffff" stroke="#ddd9ce"/>
    <text x="105" y="233" text-anchor="middle" font-size="13" font-weight="700" fill="#1e242b">四套系统真实对话</text>
    <text x="105" y="254" text-anchor="middle" font-size="11" fill="#64748b">2,236 消息 → 545 组需求</text>

    <rect x="26" y="284" width="158" height="44" rx="8" fill="#efeae0" stroke="#ddd4c2"/>
    <text x="105" y="311" text-anchor="middle" font-size="11.5" font-weight="600" fill="#5c4a2e">现场报表 · 业务方核实</text>

    <!-- ② 知识与能力中台 -->
    <rect x="236" y="56" width="188" height="82" rx="8" fill="#ffffff" stroke="#e4c686"/>
    <text x="330" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#7c4704">三套知识库 · 683 篇文档</text>
    <text x="330" y="100" text-anchor="middle" font-size="11" fill="#57534e">业务知识 89 篇 · 数据库字典 582 篇</text>
    <text x="330" y="118" text-anchor="middle" font-size="11" fill="#57534e">蜂巢使用说明书 12 篇</text>

    <rect x="236" y="152" width="188" height="84" rx="8" fill="#ffffff" stroke="#e4c686"/>
    <text x="330" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#7c4704">15 项启用企业 Skill</text>
    <text x="330" y="196" text-anchor="middle" font-size="11" fill="#57534e">报警诊断 · 夜间报告 · 问数查询</text>
    <text x="330" y="214" text-anchor="middle" font-size="11" fill="#57534e">用电分析 · 复算校验 · 文件交付</text>

    <rect x="236" y="250" width="188" height="78" rx="8" fill="#ffffff" stroke="#e4c686"/>
    <text x="330" y="273" text-anchor="middle" font-size="13" font-weight="700" fill="#7c4704">10 条分层工作规范</text>
    <text x="330" y="294" text-anchor="middle" font-size="11" fill="#57534e">4 条共用规范 + 6 条岗位规范</text>
    <text x="330" y="312" text-anchor="middle" font-size="11" fill="#57534e">从 10,134 字精简至 4,339 字</text>

    <!-- ③ 51.8 治理环境 -->
    <rect x="476" y="56" width="193" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="572" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6 个标准业务岗位</text>
    <text x="572" y="99" text-anchor="middle" font-size="11" fill="#475569">运维经理 · 运营经理 · 运维工程师</text>
    <text x="572" y="116" text-anchor="middle" font-size="11" fill="#475569">巡检员 · 照明查询 · 数据分析师</text>

    <rect x="476" y="144" width="193" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="572" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5 个业务面板 · 1 个企业 MCP</text>
    <text x="572" y="189" text-anchor="middle" font-size="11" fill="#475569">20 处岗位挂接 · 原生网关直连</text>

    <rect x="476" y="220" width="193" height="108" rx="8" fill="#eef3f8" stroke="#c3d0de"/>
    <text x="572" y="244" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">统一 80 端口与体验入口</text>
    <text x="572" y="266" text-anchor="middle" font-size="11" fill="#334155">/try/　开发工号一键切换登录</text>
    <text x="572" y="286" text-anchor="middle" font-size="11" fill="#334155">/kb/　内网知识站免登录查阅</text>
    <text x="572" y="306" text-anchor="middle" font-size="11" fill="#334155">51.180 能力层 · 贺州项目对齐</text>

    <!-- ④ 触达与使用 -->
    <rect x="721" y="56" width="173" height="78" rx="8" fill="#232a35" stroke="#47505c"/>
    <text x="807" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">蜂巢工作台（PC / 手机）</text>
    <text x="807" y="100" text-anchor="middle" font-size="11" fill="#cbd5e1">查规则 · 按权取数 · 复算报告</text>
    <text x="807" y="118" text-anchor="middle" font-size="11" fill="#ffd27d">面向六岗与研发联调</text>

    <rect x="721" y="148" width="173" height="78" rx="8" fill="#232a35" stroke="#47505c"/>
    <text x="807" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">内网照明知识站</text>
    <text x="807" y="192" text-anchor="middle" font-size="11" fill="#cbd5e1">VitePress 静态检索与原文</text>
    <text x="807" y="210" text-anchor="middle" font-size="11" fill="#ffd27d">免登录 · 新人研发入门</text>

    <rect x="721" y="240" width="173" height="88" rx="8" fill="#232a35" stroke="#6b5128"/>
    <text x="807" y="264" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">企微群 QueenBee</text>
    <text x="807" y="284" text-anchor="middle" font-size="11" fill="#cbd5e1">33.203 Hermes 同步 25 篇选文</text>
    <text x="807" y="302" text-anchor="middle" font-size="11" fill="#ffd27d">群里答规则 · 实数回工作台</text>

    <!-- 连接箭头 -->
    <line x1="200" y1="165" x2="218" y2="165" stroke="#b07219" stroke-width="2" marker-end="url(#arrG)"/>
    <line x1="440" y1="165" x2="458" y2="165" stroke="#b07219" stroke-width="2" marker-end="url(#arrG)"/>
    <line x1="685" y1="165" x2="703" y2="165" stroke="#b07219" stroke-width="2" marker-end="url(#arrG)"/>

    <!-- 底部底座：四大业务仓库与空库恢复 -->
    <rect x="10" y="358" width="900" height="60" rx="10" fill="url(#gGold)" stroke="#d9b46c"/>
    <text x="30" y="384" font-size="13" font-weight="700" fill="#6b3d04">⑤ 资产沉淀与可重建底座（GitLab 四大业务仓库 · 双机同步 · 空库恢复演练差异为零）</text>
    <text x="30" y="405" font-size="11" fill="#5b4628">hive-knowledge（知识原稿与维护） · hive-skills（15 项 Skill 与脚本） · hive-panels（5 项面板包） · hive-workspaces（六岗配置、规范与恢复清单）</text>
  </svg>
  <figcaption>图 1　蜂巢照明业务体系全链路架构：从上游代码与真实提问出发，经中台标准化沉淀，落地到六岗工作台、知识站与企微群，并由四大 Git 仓库保障资产可恢复。</figcaption>
</figure>`,

  evolutionTimeline: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四天从知识库到全业务体系重构演进图">
    <defs>
      <marker id="arrT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
    </defs>
    <!-- 主时间轴线 -->
    <line x1="50" y1="54" x2="870" y2="54" stroke="#e4cfa5" stroke-width="4" stroke-linecap="round"/>

    <!-- 节点1 -->
    <circle cx="95" cy="54" r="11" fill="#1b222c" stroke="#d49a3e" stroke-width="3"/>
    <text x="95" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#8f5407">12 月 15 日</text>
    <rect x="18" y="80" width="154" height="170" rx="10" fill="#ffffff" stroke="#e3dfd5"/>
    <text x="95" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#181e26">起步：啃代码建手册</text>
    <text x="30" y="130" font-size="11.5" fill="#475569">• 拿到三套源码与只读库</text>
    <text x="30" y="150" font-size="11.5" fill="#475569">• 还原亮灯率等核心指标</text>
    <text x="30" y="170" font-size="11.5" fill="#475569">• 50 道合成题隔离试答</text>
    <text x="30" y="190" font-size="11.5" fill="#475569">• 搭建第一版内网手册</text>
    <rect x="28" y="208" width="134" height="28" rx="6" fill="#fcf3df"/>
    <text x="95" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="#8a5206">解决“规则无处查”</text>

    <!-- 节点2 -->
    <circle cx="278" cy="54" r="11" fill="#1b222c" stroke="#d49a3e" stroke-width="3"/>
    <text x="278" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#8f5407">12 月 16 日</text>
    <rect x="201" y="80" width="154" height="170" rx="10" fill="#ffffff" stroke="#e3dfd5"/>
    <text x="278" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#181e26">转向：四城问题采集</text>
    <text x="213" y="130" font-size="11.5" fill="#475569">• 采集 2,236 条候选对话</text>
    <text x="213" y="150" font-size="11.5" fill="#475569">• 清洗归并 545 组需求</text>
    <text x="213" y="170" font-size="11.5" fill="#475569">• 锁定电流报警/断路痛点</text>
    <text x="213" y="190" font-size="11.5" fill="#475569">• 8 题对照验证知识价值</text>
    <rect x="211" y="208" width="134" height="28" rx="6" fill="#fcf3df"/>
    <text x="278" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="#8a5206">从“写全”转向“打痛点”</text>

    <!-- 节点3 -->
    <circle cx="460" cy="54" r="11" fill="#1b222c" stroke="#d49a3e" stroke-width="3"/>
    <text x="460" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#8f5407">12 月 17 日</text>
    <rect x="383" y="80" width="154" height="170" rx="10" fill="#ffffff" stroke="#e3dfd5"/>
    <text x="460" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#181e26">深化：十阶段能力重构</text>
    <text x="395" y="130" font-size="11.5" fill="#475569">• 制定十阶段系统规划</text>
    <text x="395" y="150" font-size="11.5" fill="#475569">• 覆盖资产/电参/计划/工单</text>
    <text x="395" y="170" font-size="11.5" fill="#475569">• 抽取公共复算与校验</text>
    <text x="395" y="190" font-size="11.5" fill="#475569">• 内存直传告别手抄出错</text>
    <rect x="393" y="208" width="134" height="28" rx="6" fill="#fcf3df"/>
    <text x="460" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="#8a5206">37 个碎片 → 15 个高内聚</text>

    <!-- 节点4 -->
    <circle cx="642" cy="54" r="11" fill="#1b222c" stroke="#d49a3e" stroke-width="3"/>
    <text x="642" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#8f5407">12 月 18 日 · 上半场</text>
    <rect x="565" y="80" width="154" height="170" rx="10" fill="#ffffff" stroke="#e3dfd5"/>
    <text x="642" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#181e26">治理：51.8 清理与四仓</text>
    <text x="577" y="130" font-size="11.5" fill="#475569">• 16 系统清至 1 个贺州</text>
    <text x="577" y="150" font-size="11.5" fill="#475569">• 重定六岗与英文工号</text>
    <text x="577" y="170" font-size="11.5" fill="#475569">• 上线 /try/ 一键登录</text>
    <text x="577" y="190" font-size="11.5" fill="#475569">• 重建 543 对象数据字典</text>
    <rect x="575" y="208" width="134" height="28" rx="6" fill="#fcf3df"/>
    <text x="642" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="#8a5206">建四大仓库 · 接通企微群</text>

    <!-- 节点5 -->
    <circle cx="825" cy="54" r="11" fill="#b07219" stroke="#ffd482" stroke-width="3"/>
    <text x="825" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#8f5407">12 月 18 日 · 收尾</text>
    <rect x="748" y="80" width="154" height="170" rx="10" fill="#1a212b" stroke="#534224"/>
    <text x="825" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffd482">验收：90 题实测与恢复</text>
    <text x="760" y="130" font-size="11.5" fill="#e2e8f0">• 90 题首测 + 19 题复测</text>
    <text x="760" y="150" font-size="11.5" fill="#e2e8f0">• 六岗 48 问法使用指南</text>
    <text x="760" y="170" font-size="11.5" fill="#e2e8f0">• 空库 120 迁移恢复成功</text>
    <text x="760" y="190" font-size="11.5" fill="#e2e8f0">• 现场比对零差异交接</text>
    <rect x="758" y="208" width="134" height="28" rx="6" fill="#3b301c"/>
    <text x="825" y="226" text-anchor="middle" font-size="11" font-weight="600" fill="#ffd482">可维护 · 可复现 · 可推广</text>

    <!-- 连线箭头 -->
    <line x1="173" y1="164" x2="198" y2="164" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrT)"/>
    <line x1="356" y1="164" x2="380" y2="164" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrT)"/>
    <line x1="538" y1="164" x2="562" y2="164" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrT)"/>
    <line x1="720" y1="164" x2="745" y2="164" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrT)"/>
  </svg>
  <figcaption>图 2　四天工作演进脉络：工作范围并非临时起意扩大，而是每一层痛点都在倒逼下一层治理。</figcaption>
</figure>`,

  lightingDomain: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="照明现场物理设备层级与业务证据链图">
    <defs>
      <marker id="arrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#9a6312"/>
      </marker>
    </defs>
    <!-- 上半部分：物理与控制层级 -->
    <text x="20" y="26" font-size="13.5" font-weight="700" fill="#1e242b">一、物理与控制层级（为什么“控制器在线 100%”与“灯源亮灯 85%”不是同一回事）</text>

    <rect x="20" y="42" width="150" height="108" rx="10" fill="#1a212b"/>
    <text x="95" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#ffd27d">控制箱 / 终端</text>
    <text x="95" y="87" text-anchor="middle" font-size="11" fill="#cbd5e1">（含远程终端 RTU）</text>
    <text x="95" y="109" text-anchor="middle" font-size="11" fill="#e2e8f0">负责整箱配电控制</text>
    <text x="95" y="128" text-anchor="middle" font-size="11" fill="#e2e8f0">箱号 ≠ 终端编号</text>

    <rect x="200" y="42" width="150" height="108" rx="10" fill="#fffaf0" stroke="#e2c382"/>
    <text x="275" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#7a4604">供电回路</text>
    <text x="275" y="87" text-anchor="middle" font-size="11" fill="#78716c">（A / B / C 三相）</text>
    <text x="275" y="109" text-anchor="middle" font-size="11" fill="#44403c">监测整条支路总电流</text>
    <text x="275" y="128" text-anchor="middle" font-size="11" fill="#44403c">一箱常带多条回路</text>

    <rect x="380" y="42" width="150" height="108" rx="10" fill="#ffffff" stroke="#d5dce4"/>
    <text x="455" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">灯杆台账</text>
    <text x="455" y="87" text-anchor="middle" font-size="11" fill="#64748b">（单位 + 杆标识去重）</text>
    <text x="455" y="109" text-anchor="middle" font-size="11" fill="#475569">物理立杆资产对象</text>
    <text x="455" y="128" text-anchor="middle" font-size="11" fill="#475569">常见“一杆多灯”</text>

    <rect x="560" y="42" width="155" height="108" rx="10" fill="#ffffff" stroke="#d5dce4"/>
    <text x="637" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">单灯控制器</text>
    <text x="637" y="87" text-anchor="middle" font-size="11" fill="#64748b">（在线率分母对象）</text>
    <text x="637" y="109" text-anchor="middle" font-size="11" fill="#475569">负责通信与开关执行</text>
    <text x="637" y="128" text-anchor="middle" font-size="11" fill="#b45309">常出现“一控多灯”</text>

    <rect x="745" y="42" width="155" height="108" rx="10" fill="#fdf3df" stroke="#d8a348" stroke-width="1.5"/>
    <text x="822" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#7a4604">灯源 / 灯头</text>
    <text x="822" y="87" text-anchor="middle" font-size="11" fill="#7c4704">（亮灯率分母对象）</text>
    <text x="822" y="109" text-anchor="middle" font-size="11" fill="#44403c">车道灯 / 人行道灯</text>
    <text x="822" y="128" text-anchor="middle" font-size="11" fill="#44403c">扣除排除项后算比例</text>

    <line x1="170" y1="96" x2="196" y2="96" stroke="#9a6312" stroke-width="2" marker-end="url(#arrL)"/>
    <line x1="350" y1="96" x2="376" y2="96" stroke="#9a6312" stroke-width="2" marker-end="url(#arrL)"/>
    <line x1="530" y1="96" x2="556" y2="96" stroke="#9a6312" stroke-width="2" marker-end="url(#arrL)"/>
    <line x1="715" y1="96" x2="741" y2="96" stroke="#9a6312" stroke-width="2" marker-end="url(#arrL)"/>

    <!-- 分隔线 -->
    <line x1="20" y1="178" x2="900" y2="178" stroke="#e6e3da" stroke-dasharray="5 4"/>

    <!-- 下半部分：业务证据链 -->
    <text x="20" y="206" font-size="13.5" font-weight="700" fill="#1e242b">二、从开灯计划到日报与工单的业务证据链（缺一步证据，就不能用下一步结果反推）</text>

    <rect x="20" y="224" width="136" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="88" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1. 开关灯计划</text>
    <text x="88" y="271" text-anchor="middle" font-size="11" fill="#64748b">决定何时应当亮灯</text>
    <text x="88" y="288" text-anchor="middle" font-size="10.5" fill="#94a3b8">天文 / 常规 / 临时</text>

    <rect x="172" y="224" width="136" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="240" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">2. 指令下发</text>
    <text x="240" y="271" text-anchor="middle" font-size="11" fill="#64748b">记录平台发过操作</text>
    <text x="240" y="288" text-anchor="middle" font-size="10.5" fill="#94a3b8">已发 ≠ 设备已亮</text>

    <rect x="324" y="224" width="136" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="392" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">3. 反馈与巡测</text>
    <text x="392" y="271" text-anchor="middle" font-size="11" fill="#64748b">电压 / 电流 / 功率读数</text>
    <text x="392" y="288" text-anchor="middle" font-size="10.5" fill="#94a3b8">需核实有效时段</text>

    <rect x="476" y="224" width="136" height="76" rx="8" fill="#fffaf0" stroke="#e2c382"/>
    <text x="544" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7a4604">4. 报警与日报</text>
    <text x="544" y="271" text-anchor="middle" font-size="11" fill="#57534e">按规则阈值与口径</text>
    <text x="544" y="288" text-anchor="middle" font-size="10.5" fill="#92400e">去重 · 扣除排除项</text>

    <rect x="628" y="224" width="136" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="696" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">5. 派单维修</text>
    <text x="696" y="271" text-anchor="middle" font-size="11" fill="#64748b">一对多关联与返工</text>
    <text x="696" y="288" text-anchor="middle" font-size="10.5" fill="#94a3b8">解除 ≠ 现场已修</text>

    <rect x="780" y="224" width="120" height="76" rx="8" fill="#1a212b"/>
    <text x="840" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffd27d">6. 复测验收</text>
    <text x="840" y="271" text-anchor="middle" font-size="11" fill="#cbd5e1">现场实测与签收</text>
    <text x="840" y="288" text-anchor="middle" font-size="10.5" fill="#ffd27d">业务闭环终点</text>

    <line x1="156" y1="262" x2="170" y2="262" stroke="#9a6312" stroke-width="1.6" marker-end="url(#arrL)"/>
    <line x1="308" y1="262" x2="322" y2="262" stroke="#9a6312" stroke-width="1.6" marker-end="url(#arrL)"/>
    <line x1="460" y1="262" x2="474" y2="262" stroke="#9a6312" stroke-width="1.6" marker-end="url(#arrL)"/>
    <line x1="612" y1="262" x2="626" y2="262" stroke="#9a6312" stroke-width="1.6" marker-end="url(#arrL)"/>
    <line x1="764" y1="262" x2="778" y2="262" stroke="#9a6312" stroke-width="1.6" marker-end="url(#arrL)"/>

    <rect x="20" y="314" width="880" height="28" rx="6" fill="#f4f2eb"/>
    <text x="460" y="332" text-anchor="middle" font-size="11.5" fill="#5c4b30">关键原则：挂接关系按“管理单位 + 杆号”查，通信关系按“控制器 + 集中器 + 终端”查；历史故障必须核对当时生效档案。</text>
  </svg>
  <figcaption>图 3　照明现场设备层级与业务证据链：理解这两条线，就能避开 80% 以上的口径误判与统计重复。</figcaption>
</figure>`,

  publishFlow: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一份原稿三处发布与安全回退架构图">
    <defs>
      <marker id="arrP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
    </defs>
    <!-- 左侧：唯一原稿 -->
    <rect x="20" y="54" width="215" height="145" rx="12" fill="#19202a"/>
    <text x="127" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#ffd27d">唯一真相原稿</text>
    <text x="127" y="106" text-anchor="middle" font-size="11.5" fill="#cbd5e1">GitLab · hive-knowledge</text>
    <line x1="42" y1="120" x2="212" y2="120" stroke="#364152"/>
    <text x="38" y="142" font-size="11.5" fill="#e2e8f0">• Markdown 原文与差异可审阅</text>
    <text x="38" y="162" font-size="11.5" fill="#e2e8f0">• 业务知识 89 篇 + 字典 582 篇</text>
    <text x="38" y="182" font-size="11.5" fill="#e2e8f0">• 评测答案留配置库，不入此库</text>

    <!-- 中间：审核与分发阀门 -->
    <rect x="275" y="76" width="165" height="102" rx="10" fill="#fffaf0" stroke="#dfa94e" stroke-width="1.6"/>
    <text x="357" y="105" text-anchor="middle" font-size="13" font-weight="700" fill="#7c4704">手动同步与审核阀</text>
    <text x="357" y="128" text-anchor="middle" font-size="11" fill="#57534e">npm run sync 检测变更</text>
    <text x="357" y="148" text-anchor="middle" font-size="11" fill="#57534e">样本复算 + 人工复核</text>
    <text x="357" y="166" text-anchor="middle" font-size="10.5" fill="#9a6312">版本不符即停 · 支持秒级回退</text>

    <line x1="235" y1="126" x2="271" y2="126" stroke="#b07219" stroke-width="2" marker-end="url(#arrP)"/>

    <!-- 右侧三处发布 -->
    <rect x="495" y="18" width="405" height="66" rx="10" fill="#ffffff" stroke="#d5dde6"/>
    <text x="515" y="43" font-size="13" font-weight="700" fill="#1e293b">入口一：内网照明知识站（http://10.10.51.8/kb/）</text>
    <text x="515" y="65" font-size="11.5" fill="#475569">VitePress 静态站 · 免登录查阅 · 仅开放业务选文，不公开数据库字典全文</text>

    <rect x="495" y="96" width="405" height="66" rx="10" fill="#ffffff" stroke="#e2c382"/>
    <text x="515" y="121" font-size="13" font-weight="700" fill="#7c4704">入口二：蜂巢员工工作台（http://10.10.51.8/knowledge）</text>
    <text x="515" y="143" font-size="11.5" fill="#475569">按能力组授权（三库分级）· AI 检索后强制打开当轮原文段落并附真实链接</text>

    <rect x="495" y="174" width="405" height="66" rx="10" fill="#ffffff" stroke="#d5dde6"/>
    <text x="515" y="199" font-size="13" font-weight="700" fill="#1e293b">入口三：企微群 QueenBee（33.203 独立选文目录）</text>
    <text x="515" y="221" font-size="11.5" fill="#475569">手动同步 25 篇精选业务手册 · 群里只答业务规则，拒绝返回项目敏感明细</text>

    <!-- 分叉箭头 -->
    <path d="M 440 126 C 468 126, 466 51, 491 51" fill="none" stroke="#b07219" stroke-width="2" marker-end="url(#arrP)"/>
    <line x1="440" y1="126" x2="491" y2="126" stroke="#b07219" stroke-width="2" marker-end="url(#arrP)"/>
    <path d="M 440 126 C 468 126, 466 207, 491 207" fill="none" stroke="#b07219" stroke-width="2" marker-end="url(#arrP)"/>

    <!-- 底部提示 -->
    <text x="20" y="256" font-size="11.5" fill="#64748b">发布纪律：三个入口分别独立验证；如试读发现口径争议，内网站点切回旧目录，蜂巢以旧正文提交新版本回退，绝不覆盖他人提交。</text>
  </svg>
  <figcaption>图 4　“一份原稿、三处发布”架构：用同一份受控原稿服务三类场景，同时严格隔离开发草稿、敏感表结构与外部答疑。</figcaption>
</figure>`,

  skillPipeline: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI 提问三层分流与内存直传防手抄管线图">
    <defs>
      <marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
      <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b91c1c"/>
      </marker>
      <marker id="arrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#15803d"/>
      </marker>
    </defs>

    <!-- 上半：收到提问后的智能分流 -->
    <text x="20" y="24" font-size="13.5" font-weight="700" fill="#1e242b">一、收到一句话后，助手如何决定走哪条路（工作规范约束，权限网关兜底）</text>

    <rect x="20" y="42" width="160" height="82" rx="10" fill="#19202a"/>
    <text x="100" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#ffd27d">用户自然语言提问</text>
    <text x="100" y="96" text-anchor="middle" font-size="11" fill="#cbd5e1">先判定意图、项目、时段</text>
    <text x="100" y="112" text-anchor="middle" font-size="11" fill="#cbd5e1">缺关键条件先反问澄清</text>

    <rect x="225" y="38" width="210" height="42" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="330" y="64" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">问业务规则 / 口径 → 查知识库原文</text>

    <rect x="225" y="90" width="210" height="42" rx="8" fill="#fffaf0" stroke="#e2c382"/>
    <text x="330" y="116" text-anchor="middle" font-size="12" font-weight="600" fill="#7c4704">给假设数字 / 样本 → 调复算脚本校验</text>

    <rect x="475" y="38" width="425" height="94" rx="10" fill="#f7f9fb" stroke="#c3d0de"/>
    <text x="495" y="62" font-size="12.5" font-weight="700" fill="#1e293b">查真实项目数据 / 生成报告 → 授权 Skill &amp; MCP</text>
    <text x="495" y="84" font-size="11.5" fill="#475569">1. 能力组决定可见哪些 Skill / MCP（巡检员不可见全区功率分析）</text>
    <text x="495" y="103" font-size="11.5" fill="#475569">2. 业务网关核实本人照明账号与组织授权（403 立即停止，不借用他人工号）</text>
    <text x="495" y="122" font-size="11.5" fill="#475569">3. 禁止用“空结果/接口失败”混充“0 条故障”</text>

    <path d="M 180 72 L 221 59" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrS)"/>
    <path d="M 180 94 L 221 111" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrS)"/>
    <line x1="435" y1="84" x2="471" y2="84" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrS)"/>

    <!-- 下半：内存直传防手抄对比 -->
    <line x1="20" y1="154" x2="900" y2="154" stroke="#e6e3da" stroke-dasharray="5 4"/>
    <text x="20" y="180" font-size="13.5" font-weight="700" fill="#1e242b">二、工程关键突破：报告生成如何告别“大模型手抄明细出错”</text>

    <!-- 旧方案 -->
    <rect x="20" y="196" width="880" height="52" rx="8" fill="#fef2f2" stroke="#fecaca"/>
    <text x="36" y="226" font-size="12" font-weight="700" fill="#991b1b">旧方案</text>
    <rect x="96" y="206" width="145" height="32" rx="6" fill="#fff" stroke="#fca5a5"/>
    <text x="168" y="226" text-anchor="middle" font-size="11.5" fill="#7f1d1d">数据库 / 接口查询</text>
    <rect x="275" y="206" width="235" height="32" rx="6" fill="#fee2e2" stroke="#ef4444"/>
    <text x="392" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">大模型通读表格并逐行手抄传参</text>
    <rect x="545" y="206" width="145" height="32" rx="6" fill="#fff" stroke="#fca5a5"/>
    <text x="617" y="226" text-anchor="middle" font-size="11.5" fill="#7f1d1d">报告生成脚本</text>
    <text x="712" y="226" font-size="11.5" font-weight="600" fill="#b91c1c">易漏行 / 抄错字段 / 耗时近百秒</text>
    <line x1="241" y1="222" x2="271" y2="222" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#arrR)"/>
    <line x1="510" y1="222" x2="541" y2="222" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#arrR)"/>

    <!-- 新方案 -->
    <rect x="20" y="260" width="880" height="56" rx="8" fill="#f0fdf4" stroke="#bbf7d0"/>
    <text x="36" y="292" font-size="12" font-weight="700" fill="#166534">新方案</text>
    <rect x="96" y="271" width="145" height="34" rx="6" fill="#fff" stroke="#86efac"/>
    <text x="168" y="292" text-anchor="middle" font-size="11.5" fill="#14532d">授权查询结果</text>
    <rect x="275" y="271" width="235" height="34" rx="6" fill="#dcfce7" stroke="#22c55e"/>
    <text x="392" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">执行容器内存保留最近 2 次结果直传</text>
    <rect x="545" y="271" width="165" height="34" rx="6" fill="#fff" stroke="#86efac"/>
    <text x="627" y="292" text-anchor="middle" font-size="11.5" fill="#14532d">脚本自动验同源与合计出稿</text>
    <text x="726" y="285" font-size="11.5" font-weight="700" fill="#15803d">零手抄 · 自动拦错件</text>
    <text x="726" y="302" font-size="11" fill="#166534">简报同题 95.5s → 18.6s</text>
    <line x1="241" y1="288" x2="271" y2="288" stroke="#15803d" stroke-width="1.6" marker-end="url(#arrOk)"/>
    <line x1="510" y1="288" x2="541" y2="288" stroke="#15803d" stroke-width="1.6" marker-end="url(#arrOk)"/>
  </svg>
  <figcaption>图 5　智能分流与“内存直传”数据管线：让大模型专注理解业务与解释结论，把搬运数字与校验合计交给确定性脚本。</figcaption>
</figure>`,

  networkTopology: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="51.8 开发环境与 51.180 原生网关访问链路图">
    <defs>
      <marker id="arrN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
    </defs>
    <!-- 左侧：员工浏览器 -->
    <rect x="20" y="52" width="185" height="156" rx="12" fill="#19202a"/>
    <text x="112" y="82" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffd27d">研发 / 员工浏览器</text>
    <text x="112" y="104" text-anchor="middle" font-size="11" fill="#cbd5e1">公司内网访问</text>
    <line x1="40" y1="118" x2="184" y2="118" stroke="#364152"/>
    <text x="36" y="140" font-size="11" fill="#e2e8f0">• /try/ 一键切换六岗</text>
    <text x="36" y="160" font-size="11" fill="#e2e8f0">• 工作台对话与知识库</text>
    <text x="36" y="180" font-size="11" fill="#e2e8f0">• 面板代码在浏览器运行</text>

    <!-- 中上：51.8 蜂巢主入口 -->
    <rect x="260" y="24" width="235" height="106" rx="10" fill="#fffaf0" stroke="#e2c382"/>
    <text x="377" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="#7c4704">10.10.51.8（统一 80 端口）</text>
    <text x="278" y="72" font-size="11.5" fill="#44403c">• 蜂巢工作台 / 手机端 / 管理台</text>
    <text x="278" y="92" font-size="11.5" fill="#44403c">• /try/ 工号页 · /kb/ 内网知识站</text>
    <text x="278" y="112" font-size="11.5" fill="#44403c">• 员工执行容器（Skill &amp; 复算脚本）</text>

    <!-- 中下：面板直连通道 -->
    <rect x="260" y="150" width="235" height="72" rx="10" fill="#f0fdf4" stroke="#86efac"/>
    <text x="377" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">原生面板直连（已撤 5178 临时代理）</text>
    <text x="377" y="197" text-anchor="middle" font-size="11" fill="#15803d">原包直接向网关发起业务请求</text>
    <text x="377" y="213" text-anchor="middle" font-size="11" fill="#15803d">无需维护第二份适配面板与白名单</text>

    <!-- 右侧：51.180 网关与业务后端 -->
    <rect x="550" y="42" width="170" height="170" rx="10" fill="#f7f9fb" stroke="#94a3b8"/>
    <text x="635" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">51.180 能力层</text>
    <text x="635" y="90" text-anchor="middle" font-size="11.5" fill="#475569">18434 原生网关</text>
    <line x1="570" y1="104" x2="700" y2="104" stroke="#cbd5e1"/>
    <text x="564" y="128" font-size="11" fill="#334155">• 承载原生业务 API</text>
    <text x="564" y="148" font-size="11" fill="#334155">• /mcp 道路日报只读</text>
    <text x="564" y="168" font-size="11" fill="#334155">• 校验贺州业务身份</text>
    <text x="564" y="188" font-size="11" fill="#b45309">• 磁盘已清理回 19GB</text>

    <rect x="755" y="60" width="145" height="134" rx="10" fill="#ffffff" stroke="#d5dce4"/>
    <text x="827" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">贺州照明服务</text>
    <text x="827" y="114" text-anchor="middle" font-size="11" fill="#475569">按员工账号、组织</text>
    <text x="827" y="132" text-anchor="middle" font-size="11" fill="#475569">与接口权限返回数据</text>
    <text x="827" y="162" text-anchor="middle" font-size="11" font-weight="600" fill="#9a6312">项目键</text>
    <text x="827" y="180" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="#1e293b">lightinghezhou</text>

    <!-- 箭头 -->
    <path d="M 205 104 L 256 80" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrN)"/>
    <path d="M 205 158 L 256 184" stroke="#15803d" stroke-width="1.8" marker-end="url(#arrN)"/>
    <path d="M 495 82 L 546 105" stroke="#b07219" stroke-width="1.8" marker-end="url(#arrN)"/>
    <path d="M 495 186 L 546 160" stroke="#15803d" stroke-width="1.8" marker-end="url(#arrN)"/>
    <line x1="720" y1="127" x2="751" y2="127" stroke="#b07219" stroke-width="2" marker-end="url(#arrN)"/>

    <text x="20" y="250" font-size="11.5" fill="#64748b">对比参考：51.133 / 51.134 保持贺州联调环境只读对照；桂城与佛山现场环境不接受本次开发变更。</text>
  </svg>
  <figcaption>图 6　51.8 开发环境与 51.180 能力层链路：撤除临时面板代理，让原生面板与工作台助手在同一套权限边界下顺畅运行。</figcaption>
</figure>`,

  qualityCharts: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="知识库对照实验与90题收尾验收数据可视化">
    <!-- 左面板：8题对照实验 -->
    <rect x="14" y="14" width="435" height="232" rx="12" fill="#ffffff" stroke="#e4e0d5"/>
    <text x="34" y="42" font-size="13.5" font-weight="700" fill="#181e26">早期 8 题同题对照：知识库 + 规范带来的质变</text>

    <!-- 指标1：主动引用 -->
    <text x="34" y="76" font-size="12" font-weight="600" fill="#334155">主动引用知识原文（8 题）</text>
    <text x="34" y="96" font-size="11" fill="#64748b">原配置</text>
    <rect x="108" y="85" width="230" height="14" rx="4" fill="#f1f0eb"/>
    <text x="348" y="96" font-size="11.5" font-weight="700" fill="#64748b">0 / 8</text>

    <text x="34" y="118" font-size="11" fill="#64748b">加知识库</text>
    <rect x="108" y="107" width="230" height="14" rx="4" fill="#f1f0eb"/>
    <rect x="108" y="107" width="86" height="14" rx="4" fill="#d9a14a"/>
    <text x="348" y="118" font-size="11.5" font-weight="700" fill="#8f5407">3 / 8</text>

    <text x="34" y="140" font-size="11" font-weight="600" fill="#1e293b">加知识+规范</text>
    <rect x="108" y="129" width="230" height="14" rx="4" fill="#15803d"/>
    <text x="348" y="140" font-size="11.5" font-weight="700" fill="#15803d">8 / 8（24 处原文）</text>

    <!-- 指标2：纯规则题误调 SQL -->
    <text x="34" y="176" font-size="12" font-weight="600" fill="#334155">纯规则问答误调业务 SQL 次数（越少越好）</text>
    <text x="34" y="198" font-size="11" fill="#64748b">原配置</text>
    <rect x="108" y="187" width="230" height="14" rx="4" fill="#dc2626"/>
    <text x="348" y="198" font-size="11.5" font-weight="700" fill="#b91c1c">31 次</text>

    <text x="34" y="220" font-size="11" fill="#64748b">加知识库</text>
    <rect x="108" y="209" width="230" height="14" rx="4" fill="#f1f0eb"/>
    <rect x="108" y="209" width="52" height="14" rx="4" fill="#d9a14a"/>
    <text x="348" y="220" font-size="11.5" font-weight="700" fill="#8f5407">7 次</text>

    <text x="200" y="238" font-size="11" font-weight="700" fill="#15803d">加知识+规范后：彻底降为 0 次</text>

    <!-- 右面板：90 题收尾实测 -->
    <rect x="468" y="14" width="438" height="232" rx="12" fill="#19202a"/>
    <text x="488" y="42" font-size="13.5" font-weight="700" fill="#ffd27d">收尾 90 题全岗位实测分布（GPT-6 Luna · 51.8）</text>

    <!-- 堆叠横条 -->
    <rect x="488" y="64" width="298" height="26" rx="4" fill="#22c55e"/>
    <rect x="788" y="64" width="66" height="26" rx="2" fill="#f59e0b"/>
    <rect x="856" y="64" width="31" height="26" rx="2" fill="#ef4444"/>
    <rect x="889" y="64" width="5" height="26" rx="2" fill="#94a3b8"/>
    <text x="637" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#052e16">通过 67 题（74.4%）</text>

    <!-- 图例明细 -->
    <rect x="488" y="106" width="12" height="12" rx="3" fill="#22c55e"/>
    <text x="508" y="116" font-size="12" fill="#e2e8f0">完全通过：67 题</text>
    <rect x="650" y="106" width="12" height="12" rx="3" fill="#f59e0b"/>
    <text x="670" y="116" font-size="12" fill="#e2e8f0">部分达标：15 题</text>
    <rect x="488" y="130" width="12" height="12" rx="3" fill="#ef4444"/>
    <text x="508" y="140" font-size="12" fill="#e2e8f0">未通过：7 题</text>
    <rect x="650" y="130" width="12" height="12" rx="3" fill="#94a3b8"/>
    <text x="670" y="140" font-size="12" fill="#e2e8f0">缺身份受阻：1 题</text>

    <!-- 定向复测亮点框 -->
    <rect x="488" y="156" width="398" height="74" rx="8" fill="#242e3b" stroke="#475569"/>
    <text x="504" y="180" font-size="12.5" font-weight="700" fill="#ffd27d">修订 5 条工作规范后 · 19 题定向复测</text>
    <text x="504" y="201" font-size="11.5" fill="#e2e8f0">• 12 题转为完全通过 · 6 题部分达标 · 0 题未通过 · 1 题仍缺绑定</text>
    <text x="504" y="219" font-size="11" fill="#94a3b8">注：复测独立记录，不修改首测成绩；尚未替代业务方独立验收。</text>
  </svg>
  <figcaption>图 7　评测数据看板：左侧展示知识库与规范消除无效查询的显著效果，右侧如实呈现 90 题综合体检与定向修订改善。</figcaption>
</figure>`,

  crossRepoFlow: `
<figure class="svg-figure">
  <svg viewBox="0 0 920 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一次业务口径变更跨四大仓库协同流转图">
    <defs>
      <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="#b07219"/>
      </marker>
    </defs>
    <text x="20" y="24" font-size="13" font-weight="700" fill="#1e242b">示例场景：把“报警数”统计口径从明细行数统一改为按“来源 + 编号”去重</text>

    <rect x="20" y="42" width="195" height="122" rx="10" fill="#fffaf0" stroke="#e2c382"/>
    <text x="117" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c4704">1. hive-knowledge</text>
    <text x="117" y="88" text-anchor="middle" font-size="11" fill="#78716c">先改规则与反例</text>
    <text x="34" y="112" font-size="11" fill="#44403c">• 补清适用版本与去重定义</text>
    <text x="34" y="131" font-size="11" fill="#44403c">• 审核后更新内网站与工作台</text>
    <text x="34" y="150" font-size="11" fill="#44403c">• 同步更新 33.203 群选文</text>

    <rect x="248" y="42" width="195" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="345" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">2. hive-skills</text>
    <text x="345" y="88" text-anchor="middle" font-size="11" fill="#64748b">再改查询与复算脚本</text>
    <text x="262" y="112" font-size="11" fill="#475569">• 修改问数模板与校验逻辑</text>
    <text x="262" y="131" font-size="11" fill="#475569">• 跑技能检查脚本与单测</text>
    <text x="262" y="150" font-size="11" fill="#475569">• 形成新的 Skill 版本提交</text>

    <rect x="476" y="42" width="195" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="573" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">3. hive-panels</text>
    <text x="573" y="88" text-anchor="middle" font-size="11" fill="#64748b">如影响界面则更新包</text>
    <text x="490" y="112" font-size="11" fill="#475569">• 请业务研发改上游源码</text>
    <text x="490" y="131" font-size="11" fill="#475569">• 接收并核验新发布 ZIP 包</text>
    <text x="490" y="150" font-size="11" fill="#475569">• 保持上游与交付包权责清晰</text>

    <rect x="704" y="42" width="196" height="122" rx="10" fill="#19202a"/>
    <text x="802" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffd27d">4. hive-workspaces</text>
    <text x="802" y="88" text-anchor="middle" font-size="11" fill="#cbd5e1">锁定配套版本并发布复测</text>
    <text x="718" y="112" font-size="11" fill="#e2e8f0">• 登记四仓最新配套提交号</text>
    <text x="718" y="131" font-size="11" fill="#e2e8f0">• 按岗位落地发布与回归</text>
    <text x="718" y="150" font-size="11" fill="#ffd27d">• 空库恢复演练保底可回退</text>

    <line x1="215" y1="103" x2="244" y2="103" stroke="#b07219" stroke-width="2" marker-end="url(#arrC)"/>
    <line x1="443" y1="103" x2="472" y2="103" stroke="#b07219" stroke-width="2" marker-end="url(#arrC)"/>
    <line x1="671" y1="103" x2="700" y2="103" stroke="#b07219" stroke-width="2" marker-end="url(#arrC)"/>

    <rect x="20" y="180" width="880" height="32" rx="7" fill="#f4f2eb"/>
    <text x="460" y="200" text-anchor="middle" font-size="11.5" fill="#5c4b30">重要提醒：仅把代码推送到 GitLab 不会自动改变 51.8 现场或企微群手册，必须按对应入口发布并用同一道题复测确认。</text>
  </svg>
  <figcaption>图 8　跨四仓协同流转图：知识、脚本、面板与环境配置各司其职，用一份配套版本清单把四者牢牢锁在一起。</figcaption>
</figure>`
};
