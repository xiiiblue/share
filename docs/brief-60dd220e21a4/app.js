(() => {
  'use strict';

  // 统一 1.75px 线性 SVG 图标库（全界面零 Emoji）
  const ICON = {
    business: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    chat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    capability: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    workspace: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    collapse: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>',
    home: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    panel: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    terminal: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chevronDown: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevronRight: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>',
    star: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
    bolt: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    spark: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    compass: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    cpu: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    file: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    link: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  };

  // 脱敏示例数据
  const DATA = {
    scopes: ['智慧照明系统', '城市设施运维'],
    engines: ['Hive Pi · 推荐模型', 'OpenCode · 工程模式'],
    panels: [
      { id: 'lighting-home', name: '照明AI工作台', kind: 'pinned', desc: '全区亮灯率、异常回路与夜间巡检总览', kpi: ['98.75%', '412 / 418', '3 条'] },
      { id: 'alarm-overview', name: '亮灯率与告警总览', kind: 'system', desc: '按区域、道路与回路类型汇总实时亮灯率与告警趋势', kpi: ['98.40%', '12 处', '0 条超时'] },
      { id: 'patrol-tickets', name: '巡检工单追踪', kind: 'system', desc: '跟踪现场核查工单派发、复测和闭环时长', kpi: ['94.2%', '8 单处理中', '1.8 小时'] },
      { id: 'energy-trend', name: '能耗趋势分析', kind: 'system', desc: '对比近 30 天各路段功率曲线与节能策略收益', kpi: ['-11.4%', '36.2 MWh', '达标'] },
      { id: 'my-night-watch', name: '重点路段夜间盯盘', kind: 'personal', desc: '我自定义的 5 条主干道开关灯与电流异常关注面板', kpi: ['5 条路段', '100% 亮灯', '无异常'] },
    ],
    conversations: [
      { id: 'c-live', title: '排查高新区RTU回路离线', group: 'live', time: '运行中', live: true, user: '帮我查一下高新区今天 10 点后突然离线的 3 条 RTU 回路，对比昨晚电流和巡测记录，看是集中停电还是单箱故障。', ai: '正在汇总 3 条离线回路的最近 24 小时巡测数据，已排除计划停电，初步指向同一条 10kV 支线波动：', bullets: ['RTU-104（兴业路东段）：10:12 起三相电压同时跌零，属前端供电中断。', 'RTU-108（科创大道北）：10:12 同秒离线，与 RTU-104 共用同一配电台区。', 'RTU-215（滨河步道）：信号断续但电压正常，更偏向通信模块抖动。'], artifact: '高新区离线回路初诊清单.md' },
      { id: 'c-f1', title: '单灯夜间异常核查', group: 'folder-lamp', time: '今天 09:42', user: '为什么昨晚日报显示科创路亮灯率 98.75%，但现场同事反馈路口有几盏灯没亮？', ai: '按照日报口径，有 20 盏灯因“特殊灯源 / 单灯长期离线”被排除在统计分母之外，因此日报只统计参与计算的 80 盏灯。建议同时核查这 20 盏被排除灯源的巡测状态。', bullets: ['参与计算灯源：80 盏（实亮 79、灭灯 1）→ 日报亮灯率 98.75%', '未参与计算灯源：20 盏（其中 4 盏位于路口东侧，已列入核查名单）'], artifact: '科创路亮灯率口径对照表.xlsx' },
      { id: 'c-f2', title: '告警延时参数对比', group: 'folder-lamp', time: '昨天 16:20', user: '开灯后前 15 分钟误报比较多，帮我对比延时 3 分钟和 8 分钟的误报降幅。', ai: '基于近 7 天开灯时段数据测算，将告警判定延时从 3 分钟调至 8 分钟，可过滤约 68% 的瞬态启动误报，且不延迟真实断路告警发现。', bullets: ['3 分钟阈值：日均触发 41 条（其中 28 条在 5 分钟内自恢复）', '8 分钟阈值：日均触发 13 条（真实故障召回率保持 100%）'], artifact: '开灯时段告警延时测算.md' },
      { id: 'c-today1', title: '蜂巢能力查询RTU告警记录', group: 'today', time: '今天 10:54', user: '列出今天上午告警次数最多的前 5 个控制箱。', ai: '已通过业务能力接口查询今日 00:00–10:50 的告警流水，排名前 5 的控制箱集中在高新区和滨河片区，已按频次整理如下。', bullets: ['控制箱 #104：离线告警 6 次', '控制箱 #215：通信超时 4 次', '控制箱 #088：回路电流偏低 3 次'], artifact: '今日高频告警控制箱Top5.csv' },
      { id: 'c-today2', title: '早间亮灯率复盘', group: 'today', time: '今天 08:30', user: '把昨晚全市亮灯率异常的 3 条道路整理成发给运维群的简短通报。', ai: '已生成适合直接转发的精简通报（约 180 字），突出受影响路段、排查进展和预计恢复时间，未带冗余技术字段。', bullets: ['全市综合亮灯率 98.75%，环比持平', '兴业路、滨河步道已派单核查，预计中午前复测'], artifact: '早间亮灯率通报草稿.txt' },
      { id: 'c-week1', title: '道路灯杆统计图表', group: 'week', time: '12/11', user: '按道路汇总统计灯杆数量，生成 Top10 柱状图和占比饼图。', ai: '已完成全区道路灯杆台账汇总，并生成可视化图表，排名前三的主干道占全区总灯杆数的 34.6%。', bullets: ['已按行政片区与道路双维度核对总数', '图片已保存至工作空间，可直接插入周报'], artifact: '道路灯杆Top10统计图.png' },
      { id: 'c-week2', title: '定时巡检脚本优化', group: 'week', time: '12/09', user: '每晚 22:00 的自动巡检偶尔超时，帮我看看瓶颈在哪。', ai: '定位到脚本串行拉取单灯明细导致耗时超过 180 秒。改为按回路分批并发读取后，总耗时降至 24 秒。', bullets: ['原耗时：186 秒（偶发超时）', '优化后：24 秒（稳定通过）'], artifact: 'nightly_patrol_v2.py' },
    ],
    capabilities: [
      { id: 'skill-square', name: '技能广场', badge: '28', desc: '企业与团队沉淀的标准化 AI 技能，开箱即用' },
      { id: 'my-skills', name: '我的技能', badge: '4', desc: '我创建、微调或收藏的个人常用技能' },
      { id: 'automation', name: '自动化定时任务', badge: '1 异常', alert: true, desc: '按周期自动巡检、汇总日报并推送结果' },
      { id: 'knowledge', name: '企业知识库', badge: '', desc: '经业务核对的口径规则、操作手册与历史案例' },
      { id: 'memory-rules', name: '个人记忆与工作规则', badge: '', desc: '让数字员工记住你的偏好格式与回答边界' },
    ],
    spaces: [
      { id: 'ws-overview', name: '空间概览', ok: true, desc: '个人工作空间运行状态、资源占用与镜像版本' },
      { id: 'ws-files', name: '文件管理', desc: '浏览、在线预览、复制或下载 AI 生成的全部文件' },
      { id: 'ws-terminal', name: '命令行终端', desc: '按需直连个人容器执行脚本或排查问题' },
      { id: 'ws-backup', name: '备份与数据导出', desc: '查看最近恢复点与个人数据归档记录' },
    ],
  };

  const MODE_NOTES = {
    schemeA: {
      title: '方案 A · 极窄图标主轨 + 场景副栏（主推）',
      desc: '用 58px 固定主轨锁定「业务 / 对话 / 能力 / 空间」四个稳定世界，第二列只呈现当前场景列表，彻底告别上下分割条；看业务大屏时点副栏右上角即可收起副栏，留出 95% 视口。',
      tags: ['0 条上下分割线', '多面板扩展无上限', '95% 大屏模式', '与手机底栏 100% 同构'],
    },
    schemeB: {
      title: '方案 B · 单栏无分割统一流（轻量演进）',
      desc: '保留单列极简结构，但彻底去掉中间拖拽分割条：顶部锁定「新建对话 + ⌘K」，中间按「常用固定 → 业务面板 → 对话时间流」自然滚动，底部把技能/自动化/空间压成紧凑工具条。',
      tags: ['零上手门槛', '改动范围最小', '去上下硬分割', '适合面板较少阶段'],
    },
    legacy: {
      title: '现状对照 · 单栏上下分屏（当前线上结构）',
      desc: '注意观察左侧栏：上半区混排了具体首页、面板目录、新建对话、技能广场、自动化与工作空间，靠中间分割条与下方对话区抢高度；对话列表每行右侧重复显示日期，挤占标题宽度。',
      tags: ['存在上下拖拽分割条', '五种粒度平铺混排', '业务范围藏在头像菜单', '对照参考'],
    },
  };

  const state = {
    mode: 'schemeA',
    world: 'business',
    panelId: 'lighting-home',
    chatId: 'c-live',
    capId: 'skill-square',
    spaceId: 'ws-overview',
    scopeIdx: 0,
    engineIdx: 0,
    sidebarCollapsed: false,
    folderExpanded: true,
    panelsExpandedB: true,
    legacyPanelsExpanded: true,
    sidecarOpen: false,
    sidecarContext: '照明AI工作台 · 3 条异常回路',
    sidecarMsgs: [
      { role: 'ai', text: '已自动读取当前「照明AI工作台」的 3 条异常回路数据。其中 RTU-104 与 RTU-108 在 10:12 同秒掉线，大概率是上游同一配电台区失电；RTU-215 电压正常，偏向通信抖动。需要我直接帮你生成核查工单或拉对比曲线吗？' },
    ],
    dark: false,
    fullscreen: false,
    liveOpen: false,
    accountOpen: false,
    cmdkOpen: false,
  };

  const elWindow = document.getElementById('wbWindow');
  const elRail = document.getElementById('wbRail');
  const elSidebar = document.getElementById('wbSidebar');
  const elCanvas = document.getElementById('wbCanvas');
  const elSidecar = document.getElementById('wbSidecar');
  const elUrlBar = document.getElementById('wbUrlBar');
  const elLivePop = document.getElementById('wbLivePopover');
  const elAccPop = document.getElementById('wbAccountPopover');
  const elCmdk = document.getElementById('wbCmdk');
  const elCmdkInput = document.getElementById('cmdkInput');
  const elCmdkList = document.getElementById('cmdkList');
  const elNoteBar = document.getElementById('protoNoteBar');
  const elShellWrap = document.getElementById('protoShellWrap');

  function esc(str) {
    return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function closePopovers() {
    state.liveOpen = false;
    state.accountOpen = false;
  }

  function currentUrl() {
    if (state.world === 'business') return `hive.enterprise.local / panels / ${state.panelId}`;
    if (state.world === 'chat') return state.chatId === 'new' ? 'hive.enterprise.local / conversations / new' : `hive.enterprise.local / conversations / ${state.chatId}`;
    if (state.world === 'capability') return `hive.enterprise.local / capability / ${state.capId}`;
    return `hive.enterprise.local / workspace / ${state.spaceId}`;
  }

  function renderRail() {
    if (state.mode !== 'schemeA') {
      elRail.hidden = true;
      return;
    }
    elRail.hidden = false;
    const logoSrc = state.dark ? 'assets/hive-logo-dark.png' : 'assets/hive-logo.png';
    elRail.innerHTML = `
      <button type="button" class="rail-brand" data-act="go-home" title="返回默认业务首页">
        <img src="${logoSrc}" alt="HiveOS">
      </button>
      <div class="rail-group">
        <button type="button" class="rail-btn ${state.world === 'business' ? 'is-active' : ''}" data-world="business" title="业务现场">
          ${ICON.business}<span>业务</span>
        </button>
        <button type="button" class="rail-btn ${state.world === 'chat' ? 'is-active' : ''}" data-world="chat" title="AI 对话协作">
          <i class="rail-dot pulse" aria-hidden="true"></i>
          ${ICON.chat}<span>对话</span>
        </button>
        <button type="button" class="rail-btn ${state.world === 'capability' ? 'is-active' : ''}" data-world="capability" title="技能、自动化与知识库">
          <i class="rail-badge" aria-hidden="true">1</i>
          ${ICON.capability}<span>能力</span>
        </button>
        <button type="button" class="rail-btn ${state.world === 'space' ? 'is-active' : ''}" data-world="space" title="个人工作空间与文件">
          <i class="rail-dot ok" aria-hidden="true"></i>
          ${ICON.workspace}<span>空间</span>
        </button>
      </div>
      <div class="rail-spacer"></div>
      <button type="button" class="rail-util" data-act="open-cmdk" title="全局快搜 (⌘K)">${ICON.search}</button>
      <button type="button" class="rail-util is-live" data-act="toggle-live" title="查看后台运行态与定时提醒">${ICON.bolt}<span>2</span></button>
      <button type="button" class="rail-avatar" data-act="toggle-account" title="张三 · ${esc(DATA.scopes[state.scopeIdx])}">张</button>
    `;
  }

  function renderSidebar() {
    elSidebar.classList.toggle('is-collapsed', state.sidebarCollapsed);
    elWindow.classList.toggle('is-sb-collapsed', state.sidebarCollapsed);

    if (state.mode === 'schemeA') {
      if (state.world === 'business') {
        const pinned = DATA.panels.filter(p => p.kind === 'pinned');
        const sys = DATA.panels.filter(p => p.kind === 'system');
        const personal = DATA.panels.filter(p => p.kind === 'personal');
        elSidebar.innerHTML = `
          <div class="sb-head">
            <div class="sb-title"><span>业务面板</span></div>
            <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起副栏进入大屏模式">${ICON.collapse}</button>
          </div>
          <button type="button" class="sb-scope-pill" data-act="cycle-scope" title="点击切换业务范围">
            <span><small>当前业务范围</small>${esc(DATA.scopes[state.scopeIdx])}</span>
            ${ICON.chevronDown}
          </button>
          <div class="sb-scroll">
            <div class="sb-group-label"><span>星标置顶</span></div>
            ${pinned.map(p => `<button type="button" class="sb-item ${state.panelId === p.id ? 'is-active' : ''}" data-panel="${p.id}">${ICON.home}<span class="sb-item-text">${esc(p.name)}</span><span class="sb-item-meta" style="color:var(--wb-accent)">${ICON.star}</span></button>`).join('')}
            <div class="sb-group-label"><span>系统面板</span><span>${sys.length}</span></div>
            ${sys.map(p => `<button type="button" class="sb-item ${state.panelId === p.id ? 'is-active' : ''}" data-panel="${p.id}">${ICON.panel}<span class="sb-item-text">${esc(p.name)}</span></button>`).join('')}
            <div class="sb-group-label"><span>我创建的</span><span>${personal.length}</span></div>
            ${personal.map(p => `<button type="button" class="sb-item ${state.panelId === p.id ? 'is-active' : ''}" data-panel="${p.id}">${ICON.panel}<span class="sb-item-text">${esc(p.name)}</span></button>`).join('')}
          </div>
        `;
      } else if (state.world === 'chat') {
        const live = DATA.conversations.filter(c => c.group === 'live');
        const folder = DATA.conversations.filter(c => c.group === 'folder-lamp');
        const today = DATA.conversations.filter(c => c.group === 'today');
        const week = DATA.conversations.filter(c => c.group === 'week');
        elSidebar.innerHTML = `
          <div class="sb-head">
            <div class="sb-title"><span>AI 对话</span></div>
            <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起副栏">${ICON.collapse}</button>
          </div>
          <div class="sb-cta-row">
            <button type="button" class="sb-primary-btn" data-chat="new">${ICON.plus}<span>新建对话</span></button>
            <button type="button" class="sb-search-btn" data-act="open-cmdk" title="全局快搜 (⌘K)">${ICON.search}</button>
          </div>
          <div class="sb-scroll">
            <div class="sb-group-label"><span>进行中</span><span>${live.length}</span></div>
            ${live.map(c => `<button type="button" class="sb-item ${state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><i class="sb-live-dot"></i><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta" style="color:var(--wb-accent)">生成中</span></button>`).join('')}
            <div class="sb-group-label"><span>文件夹</span></div>
            <button type="button" class="sb-folder-btn" data-act="toggle-folder">${state.folderExpanded ? ICON.chevronDown : ICON.chevronRight}<span>灯杆问题排查 (${folder.length})</span></button>
            ${state.folderExpanded ? `<div class="sb-folder-children">${folder.map(c => `<button type="button" class="sb-item hover-meta ${state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time)}</span></button>`).join('')}</div>` : ''}
            <div class="sb-group-label"><span>今天</span></div>
            ${today.map(c => `<button type="button" class="sb-item hover-meta ${state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time.replace('今天 ', ''))}</span></button>`).join('')}
            <div class="sb-group-label"><span>近 7 天</span></div>
            ${week.map(c => `<button type="button" class="sb-item hover-meta ${state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time)}</span></button>`).join('')}
          </div>
        `;
      } else if (state.world === 'capability') {
        elSidebar.innerHTML = `
          <div class="sb-head">
            <div class="sb-title"><span>能力与自动化</span></div>
            <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起副栏">${ICON.collapse}</button>
          </div>
          <div class="sb-scroll">
            <div class="sb-group-label"><span>让 AI 更懂业务</span></div>
            ${DATA.capabilities.map(cap => `
              <button type="button" class="sb-item ${state.capId === cap.id ? 'is-active' : ''}" data-cap="${cap.id}">
                ${cap.id === 'automation' ? ICON.clock : cap.id === 'knowledge' ? ICON.book : ICON.capability}
                <span class="sb-item-text">${esc(cap.name)}</span>
                ${cap.badge ? `<span class="${cap.alert ? 'sb-item-badge' : 'sb-item-meta'}">${esc(cap.badge)}</span>` : ''}
              </button>
            `).join('')}
          </div>
        `;
      } else {
        elSidebar.innerHTML = `
          <div class="sb-head">
            <div class="sb-title"><span>个人工作空间</span></div>
            <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起副栏">${ICON.collapse}</button>
          </div>
          <div class="sb-scroll">
            <div class="sb-group-label"><span>容器与文件资产</span></div>
            ${DATA.spaces.map(sp => `
              <button type="button" class="sb-item ${state.spaceId === sp.id ? 'is-active' : ''}" data-space="${sp.id}">
                ${sp.id === 'ws-terminal' ? ICON.terminal : ICON.workspace}
                <span class="sb-item-text">${esc(sp.name)}</span>
                ${sp.ok ? '<i class="sb-ok-dot" title="运行中"></i>' : ''}
              </button>
            `).join('')}
          </div>
        `;
      }
      return;
    }

    const logoSrc = state.dark ? 'assets/hive-logo-dark.png' : 'assets/hive-logo.png';

    if (state.mode === 'schemeB') {
      const today = DATA.conversations.filter(c => c.group === 'today');
      const week = DATA.conversations.filter(c => c.group === 'week');
      const folder = DATA.conversations.filter(c => c.group === 'folder-lamp');
      elSidebar.innerHTML = `
        <div class="sb-head">
          <div class="sb-title"><img src="${logoSrc}" alt=""><span>${esc(DATA.scopes[state.scopeIdx])}</span></div>
          <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起侧栏">${ICON.collapse}</button>
        </div>
        <div class="sb-cta-row">
          <button type="button" class="sb-primary-btn" data-chat="new">${ICON.plus}<span>新建对话</span></button>
          <button type="button" class="sb-search-btn" data-act="open-cmdk" title="全局快搜 (⌘K)">${ICON.search}<span>⌘K</span></button>
        </div>
        <div class="sb-scroll">
          <div class="sb-group-label"><span>常用固定</span></div>
          <button type="button" class="sb-item ${state.world === 'business' && state.panelId === 'lighting-home' ? 'is-active' : ''}" data-panel="lighting-home">${ICON.home}<span class="sb-item-text">照明AI工作台</span><span class="sb-item-meta" style="color:var(--wb-accent)">${ICON.star}</span></button>
          <button type="button" class="sb-item ${state.world === 'chat' && state.chatId === 'c-live' ? 'is-active' : ''}" data-chat="c-live"><i class="sb-live-dot"></i><span class="sb-item-text">排查高新区RTU回路离线</span><span class="sb-item-meta" style="color:var(--wb-accent)">生成中</span></button>

          <div class="sb-group-label">
            <button type="button" data-act="toggle-panels-b" style="display:inline-flex;align-items:center;gap:4px;font-weight:600;color:inherit">${state.panelsExpandedB ? ICON.chevronDown : ICON.chevronRight}<span>业务面板</span></button>
            <span>${DATA.panels.length - 1}</span>
          </div>
          ${state.panelsExpandedB ? DATA.panels.slice(1).map(p => `<button type="button" class="sb-item ${state.world === 'business' && state.panelId === p.id ? 'is-active' : ''}" data-panel="${p.id}">${ICON.panel}<span class="sb-item-text">${esc(p.name)}</span></button>`).join('') : ''}

          <div class="sb-group-label"><span>对话</span></div>
          <button type="button" class="sb-folder-btn" data-act="toggle-folder">${state.folderExpanded ? ICON.chevronDown : ICON.chevronRight}<span>灯杆问题排查 (${folder.length})</span></button>
          ${state.folderExpanded ? `<div class="sb-folder-children">${folder.map(c => `<button type="button" class="sb-item hover-meta ${state.world === 'chat' && state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time)}</span></button>`).join('')}</div>` : ''}
          <div class="sb-group-label"><span>今天</span></div>
          ${today.map(c => `<button type="button" class="sb-item hover-meta ${state.world === 'chat' && state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time.replace('今天 ', ''))}</span></button>`).join('')}
          <div class="sb-group-label"><span>近 7 天</span></div>
          ${week.map(c => `<button type="button" class="sb-item hover-meta ${state.world === 'chat' && state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}"><span class="sb-item-text">${esc(c.title)}</span><span class="sb-item-meta">${esc(c.time)}</span></button>`).join('')}
        </div>
        <div class="sb-foot">
          <div class="sb-tool-strip">
            <button type="button" class="sb-tool-chip ${state.world === 'capability' && state.capId !== 'automation' ? 'is-active' : ''}" data-cap="skill-square">${ICON.spark}<span>技能</span></button>
            <button type="button" class="sb-tool-chip ${state.world === 'capability' && state.capId === 'automation' ? 'is-active' : ''}" data-cap="automation">${ICON.clock}<span>定时</span><span class="sb-item-badge" style="padding:0 4px;font-size:10px">1</span></button>
            <button type="button" class="sb-tool-chip ${state.world === 'space' ? 'is-active' : ''}" data-space="ws-overview">${ICON.workspace}<span>空间</span></button>
          </div>
          <div class="sb-account-row">
            <button type="button" class="sb-account-bar" data-act="toggle-account">
              <span class="rail-avatar">张</span>
              <span class="sb-account-copy"><strong>张三</strong><small>${esc(DATA.scopes[state.scopeIdx])} · ${esc(DATA.engines[state.engineIdx].split(' · ')[0])}</small></span>
            </button>
            <button type="button" class="sb-live-pill" data-act="toggle-live" title="查看后台运行态与定时提醒">${ICON.bolt}<span>2</span></button>
          </div>
        </div>
      `;
      return;
    }

    // 现状对照
    elSidebar.innerHTML = `
      <div class="sb-head">
        <div class="sb-title"><img src="${logoSrc}" alt=""><span>${esc(DATA.scopes[state.scopeIdx])}</span></div>
        <button type="button" class="sb-icon-btn" data-act="toggle-sb" title="收起侧栏">${ICON.collapse}</button>
      </div>
      <div class="legacy-split-top">
        <button type="button" class="sb-item ${state.world === 'business' && state.panelId === 'lighting-home' ? 'is-active' : ''}" data-panel="lighting-home">${ICON.home}<span class="sb-item-text">照明AI工作台</span></button>
        <button type="button" class="sb-item" data-act="toggle-panels-legacy">${ICON.business}<span class="sb-item-text">业务面板</span>${state.legacyPanelsExpanded ? ICON.chevronDown : ICON.chevronRight}</button>
        ${state.legacyPanelsExpanded ? `<div class="sb-folder-children">${DATA.panels.slice(1).map(p => `<button type="button" class="sb-item ${state.world === 'business' && state.panelId === p.id ? 'is-active' : ''}" data-panel="${p.id}">${ICON.panel}<span class="sb-item-text">${esc(p.name)}</span></button>`).join('')}</div>` : ''}
        <button type="button" class="sb-item ${state.world === 'chat' && state.chatId === 'new' ? 'is-active' : ''}" data-chat="new">${ICON.plus}<span class="sb-item-text">新建对话</span></button>
        <button type="button" class="sb-item ${state.world === 'capability' && state.capId === 'skill-square' ? 'is-active' : ''}" data-cap="skill-square">${ICON.capability}<span class="sb-item-text">技能广场</span></button>
        <button type="button" class="sb-item ${state.world === 'capability' && state.capId === 'automation' ? 'is-active' : ''}" data-cap="automation">${ICON.clock}<span class="sb-item-text">自动化</span><span class="sb-item-badge">1</span></button>
        <button type="button" class="sb-item ${state.world === 'space' ? 'is-active' : ''}" data-space="ws-overview">${ICON.workspace}<span class="sb-item-text">工作空间</span></button>
      </div>
      <div class="legacy-splitter" title="现状中的上下拖拽分割条">··· 上下拖拽分割条（容易互相挤压） ···</div>
      <div class="legacy-split-bottom">
        <div class="sb-group-label"><span>对话</span><span style="display:inline-flex;gap:6px">${ICON.search} ${ICON.plus}</span></div>
        ${DATA.conversations.map(c => `
          <button type="button" class="sb-item ${state.world === 'chat' && state.chatId === c.id ? 'is-active' : ''}" data-chat="${c.id}">
            ${c.live ? '<i class="sb-live-dot"></i>' : ''}
            <span class="sb-item-text">${esc(c.title)}</span>
            <span class="sb-item-meta">${esc(c.live ? '运行' : '12/15')}</span>
          </button>
        `).join('')}
      </div>
      <div class="sb-foot">
        <button type="button" class="sb-account-bar" data-act="toggle-account">
          <span class="rail-avatar">张</span>
          <span class="sb-account-copy"><strong>张三</strong></span>
          ${ICON.chevronDown}
        </button>
      </div>
    `;
  }

  function renderCanvas() {
    const expandBtn = state.sidebarCollapsed
      ? `<button type="button" class="sb-icon-btn" data-act="toggle-sb" title="展开侧边栏">${ICON.collapse}</button>`
      : '';

    if (state.world === 'business') {
      const panel = DATA.panels.find(p => p.id === state.panelId) || DATA.panels[0];
      elCanvas.innerHTML = `
        <header class="canvas-header">
          <div class="canvas-head-left">
            ${expandBtn}
            <h3>${esc(panel.name)}</h3>
            <span class="canvas-sub-pill">${esc(DATA.scopes[state.scopeIdx])}</span>
          </div>
          <div class="canvas-head-right">
            <button type="button" class="btn-ask-ai ${state.sidecarOpen ? 'is-active' : ''}" data-act="toggle-sidecar">
              ${ICON.spark}<span>问 AI（带当前上下文）</span>
            </button>
          </div>
        </header>
        <div class="canvas-body">
          <p style="font-size:12.5px;color:var(--wb-muted);margin-bottom:14px">${esc(panel.desc)} · 点击下方任一异常项或右上角「问 AI」，体验右侧情境副驾。</p>
          <div class="kpi-row">
            <div class="kpi-card"><span>当前综合亮灯率</span><strong>${esc(panel.kpi[0])}</strong><small>参与计算 418 条回路 · 较昨日 +0.12%</small></div>
            <div class="kpi-card"><span>在线受控回路</span><strong>${esc(panel.kpi[1])}</strong><small>6 条处于巡测/维护观察</small></div>
            <div class="kpi-card warn"><span>今日待核查异常</span><strong>${esc(panel.kpi[2])}</strong><small>建议交由 AI 批量归因排查</small></div>
          </div>
          <div class="mock-table-card">
            <div class="mock-table-head">
              <span>重点关注异常回路（模拟业务数据）</span>
              <span style="font-size:11.5px;color:var(--wb-muted)">更新于 12:35</span>
            </div>
            <table class="mock-table">
              <thead><tr><th>设备编号</th><th>所属路段</th><th>异常状态</th><th>持续时长</th><th>AI 协同</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>RTU-104</strong></td><td>兴业路东段</td>
                  <td><span class="status-tag err">回路离线</span></td><td>2 小时 23 分</td>
                  <td><button type="button" class="mini-ai-link" data-ask-row="RTU-104（兴业路东段）离线">${ICON.spark}<span>问 AI 归因</span></button></td>
                </tr>
                <tr>
                  <td><strong>RTU-108</strong></td><td>科创大道北</td>
                  <td><span class="status-tag err">回路离线</span></td><td>2 小时 23 分</td>
                  <td><button type="button" class="mini-ai-link" data-ask-row="RTU-108（科创大道北）与 RTU-104 是否共台区停电">${ICON.spark}<span>关联排查</span></button></td>
                </tr>
                <tr>
                  <td><strong>RTU-215</strong></td><td>滨河步道西</td>
                  <td><span class="status-tag warn">通信抖动</span></td><td>48 分钟</td>
                  <td><button type="button" class="mini-ai-link" data-ask-row="RTU-215 通信抖动历史记录">${ICON.spark}<span>看历史</span></button></td>
                </tr>
                <tr>
                  <td><strong>RTU-062</strong></td><td>经十路南侧</td>
                  <td><span class="status-tag ok">已自恢复</span></td><td>6 分钟</td>
                  <td><button type="button" class="mini-ai-link" data-ask-row="RTU-062 短暂波动复盘">${ICON.spark}<span>生成摘要</span></button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (state.world === 'chat' && state.chatId === 'new') {
      elCanvas.innerHTML = `
        <header class="canvas-header">
          <div class="canvas-head-left">
            ${expandBtn}
            <h3>新建对话</h3>
            <span class="canvas-sub-pill">每日开工台</span>
          </div>
          <div class="canvas-head-right">
            <button type="button" class="sb-search-btn" data-act="open-cmdk" style="height:28px">${ICON.search}<span>⌘K 快搜</span></button>
          </div>
        </header>
        <div class="canvas-body">
          <div class="home-desk">
            <h4>午安，张三。今天想让蜂巢帮你处理什么？</h4>
            <p>业务范围与默认引擎已直接外显在输入框工具栏，不再需要去头像菜单里翻找。</p>
            <div class="composer-box">
              <textarea class="composer-input" id="deskInput" rows="2" placeholder="输入问题、粘贴告警编号，或点击下方快捷卡片直接开工…"></textarea>
              <div class="composer-bar">
                <div class="composer-pills">
                  <button type="button" class="ctx-pill" data-act="cycle-scope" title="点击切换业务范围">${ICON.compass}<span>${esc(DATA.scopes[state.scopeIdx])}</span>${ICON.chevronDown}</button>
                  <button type="button" class="ctx-pill" data-act="cycle-engine" title="点击切换默认助手引擎">${ICON.cpu}<span>${esc(DATA.engines[state.engineIdx])}</span>${ICON.chevronDown}</button>
                </div>
                <button type="button" class="composer-send" data-act="start-sample-chat">发送 ↵</button>
              </div>
            </div>
            <div class="desk-cards">
              <button type="button" class="desk-card" data-chat="c-live">
                <small>${ICON.bolt}<span>后台任务动态</span></small>
                <strong>高新区 RTU 离线排查</strong>
                <span>已有 1 条任务正在汇总巡测记录，点此查看实时进度。</span>
              </button>
              <button type="button" class="desk-card" data-chat="c-f1">
                <small>${ICON.spark}<span>常用技能</span></small>
                <strong>亮灯率口径核查助手</strong>
                <span>一键比对日报统计灯源与排除灯源，快速解释现场差异。</span>
              </button>
              <button type="button" class="desk-card" data-panel="lighting-home">
                <small>${ICON.home}<span>业务直达</span></small>
                <strong>打开照明AI工作台</strong>
                <span>查看当前 3 条待核查异常回路，并可用右侧副驾随时追问。</span>
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (state.world === 'chat') {
      const conv = DATA.conversations.find(c => c.id === state.chatId) || DATA.conversations[0];
      elCanvas.innerHTML = `
        <header class="canvas-header">
          <div class="canvas-head-left">
            ${expandBtn}
            <h3>${esc(conv.title)}</h3>
            <span class="canvas-sub-pill">${esc(DATA.scopes[state.scopeIdx])}</span>
            ${conv.live ? '<span class="status-tag warn">生成中</span>' : ''}
          </div>
          <div class="canvas-head-right">
            <button type="button" class="sb-search-btn" data-chat="new" style="height:28px">${ICON.plus}<span>新对话</span></button>
          </div>
        </header>
        <div class="canvas-body">
          <div class="chat-stream">
            <div class="msg-user">${esc(conv.user)}</div>
            <div class="msg-ai">
              <div class="msg-ai-head"><strong>HiveOS 助手</strong> · <span>${esc(DATA.engines[state.engineIdx])}</span></div>
              <div class="msg-ai-card">
                <p>${esc(conv.ai)}</p>
                <ul>${conv.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
              </div>
              <div class="artifact-chip">${ICON.file}<span>产物文件：<strong>${esc(conv.artifact)}</strong>（已存工作空间）</span></div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (state.world === 'capability') {
      const cap = DATA.capabilities.find(c => c.id === state.capId) || DATA.capabilities[0];
      const items = state.capId === 'automation'
        ? [
            { t: '照明夜间亮灯率巡检（每日 22:00）', d: '昨晚执行失败：接口返回超时，已标红待处理。', f: '状态：需处理' },
            { t: '早间重点路段状态摘要（每日 08:00）', d: '已自动汇总 5 条主干道运行情况并推送。', f: '状态：正常' },
            { t: '周度能耗波动报告（每周一 09:00）', d: '自动输出节能对比图并保存到工作空间。', f: '状态：正常' },
          ]
        : [
            { t: '报警批量模式诊断', d: '针对集中爆发的告警按回路与台区快速分层归因。', f: '系统提供 · 试一下' },
            { t: '报告整理与 Word 交付', d: '把分析对话直接整理为含图表的规范汇报文档。', f: '系统提供 · 试一下' },
            { t: '单灯夜间运行报告', d: '自动拉取昨晚巡测曲线与电压电流数据生成日报。', f: '我创建的 · 试一下' },
          ];
      elCanvas.innerHTML = `
        <header class="canvas-header">
          <div class="canvas-head-left">
            ${expandBtn}
            <h3>${esc(cap.name)}</h3>
            <span class="canvas-sub-pill">${esc(cap.desc)}</span>
          </div>
        </header>
        <div class="canvas-body">
          <div class="grid-cards-3">
            ${items.map(it => `
              <div class="cap-card">
                <div><strong>${esc(it.t)}</strong><p>${esc(it.d)}</p></div>
                <div class="cap-card-foot"><span>${esc(it.f)}</span><button type="button" class="mini-ai-link" data-chat="new">打开</button></div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      return;
    }

    const sp = DATA.spaces.find(s => s.id === state.spaceId) || DATA.spaces[0];
    elCanvas.innerHTML = `
      <header class="canvas-header">
        <div class="canvas-head-left">
          ${expandBtn}
          <h3>${esc(sp.name)}</h3>
          <span class="status-tag ok">工作空间运行中</span>
        </div>
      </header>
      <div class="canvas-body">
        <p style="font-size:12.5px;color:var(--wb-muted);margin-bottom:14px">${esc(sp.desc)}</p>
        <div class="grid-cards-3">
          <div class="cap-card"><div><strong>高新区离线回路初诊清单.md</strong><p>由当前对话自动生成，支持一键复制或下载交付。</p></div><div class="cap-card-foot"><span>12 KB</span><span>刚刚</span></div></div>
          <div class="cap-card"><div><strong>科创路亮灯率口径对照表.xlsx</strong><p>包含参与计算灯源与排除灯源明细。</p></div><div class="cap-card-foot"><span>48 KB</span><span>今天 09:45</span></div></div>
          <div class="cap-card"><div><strong>nightly_patrol_v2.py</strong><p>优化后的并发巡检脚本，稳定耗时 24 秒。</p></div><div class="cap-card-foot"><span>4.2 KB</span><span>12/09</span></div></div>
        </div>
      </div>
    `;
  }

  function renderSidecar() {
    elSidecar.hidden = !state.sidecarOpen;
    if (!state.sidecarOpen) return;
    elSidecar.innerHTML = `
      <div class="sidecar-head">
        <strong>${ICON.spark}<span>情境 AI 副驾</span></strong>
        <button type="button" class="sb-icon-btn" data-act="close-sidecar" title="收起 AI 副驾">${ICON.close}</button>
      </div>
      <div class="sidecar-ctx">${ICON.link}<span>已自动关联：${esc(state.sidecarContext)}</span></div>
      <div class="sidecar-body" id="sidecarBody">
        ${state.sidecarMsgs.map(m => `<div class="sidecar-bubble ${m.role === 'me' ? 'is-me' : ''}">${esc(m.text)}</div>`).join('')}
        <div class="sidecar-chips">
          <button type="button" class="sidecar-chip" data-sidecar-prompt="为 RTU-104 生成现场核查工单草稿">生成核查工单</button>
          <button type="button" class="sidecar-chip" data-sidecar-prompt="把这 3 条回路加入每晚 22:00 自动巡检">加入定时巡检</button>
          <button type="button" class="sidecar-chip" data-chat="c-live">展开为全屏对话 ↗</button>
        </div>
      </div>
      <form class="sidecar-foot" id="sidecarForm">
        <input type="text" id="sidecarInput" placeholder="针对当前页面直接追问…" autocomplete="off">
        <button type="submit">发送</button>
      </form>
    `;
  }

  function renderPopovers() {
    elLivePop.hidden = !state.liveOpen;
    if (state.liveOpen) {
      elLivePop.innerHTML = `
        <h4><span style="display:inline-flex;align-items:center;gap:6px">${ICON.bolt}后台运行与提醒（2）</span><button type="button" class="sb-icon-btn" data-act="close-pop">${ICON.close}</button></h4>
        <div class="live-item">
          <div class="live-item-top"><span>排查高新区RTU回路离线</span><button type="button" class="mini-ai-link" data-chat="c-live">查看</button></div>
          <small>正在汇总近 24 小时巡测曲线… 约 68%</small>
          <div class="live-bar"><i></i></div>
        </div>
        <div class="live-item">
          <div class="live-item-top"><span>照明夜间亮灯率巡检</span><button type="button" class="mini-ai-link" data-cap="automation">去处理</button></div>
          <small style="color:var(--danger)">昨晚 22:00 执行超时，建议复查任务日志</small>
        </div>
      `;
    }

    elAccPop.hidden = !state.accountOpen;
    if (state.accountOpen) {
      elAccPop.innerHTML = `
        <h4><span>张三 · 运维工程师</span><button type="button" class="sb-icon-btn" data-act="close-pop">${ICON.close}</button></h4>
        <div class="live-item">
          <div class="live-item-top"><span>业务范围</span><button type="button" class="mini-ai-link" data-act="cycle-scope">切换</button></div>
          <small>${esc(DATA.scopes[state.scopeIdx])}</small>
        </div>
        <div class="live-item">
          <div class="live-item-top"><span>默认助手引擎</span><button type="button" class="mini-ai-link" data-act="cycle-engine">切换</button></div>
          <small>${esc(DATA.engines[state.engineIdx])}</small>
        </div>
        <div class="live-item">
          <div class="live-item-top"><span>界面外观</span><button type="button" class="mini-ai-link" data-act="toggle-theme">${state.dark ? '切浅色' : '切深色'}</button></div>
          <small>当前：${state.dark ? '深色外观' : '浅色外观'}（支持跟随系统）</small>
        </div>
      `;
    }
  }

  function renderCmdk(query = '') {
    elCmdk.hidden = !state.cmdkOpen;
    if (!state.cmdkOpen) return;
    const q = query.trim().toLowerCase();
    const entries = [
      ...DATA.panels.map(p => ({ label: p.name, type: '业务面板', attr: `data-panel="${p.id}"` })),
      ...DATA.conversations.map(c => ({ label: c.title, type: '历史对话', attr: `data-chat="${c.id}"` })),
      ...DATA.capabilities.map(c => ({ label: c.name, type: '能力中心', attr: `data-cap="${c.id}"` })),
      { label: '新建对话（打开每日开工台）', type: '快捷动作', attr: 'data-chat="new"' },
      { label: '打开 / 收起右侧情境 AI 副驾', type: '快捷动作', attr: 'data-act="toggle-sidecar"' },
      { label: '切换浅色 / 深色外观', type: '快捷动作', attr: 'data-act="toggle-theme"' },
    ].filter(e => !q || e.label.toLowerCase().includes(q) || e.type.toLowerCase().includes(q));

    elCmdkList.innerHTML = entries.length
      ? entries.map(e => `<button type="button" class="cmdk-item" ${e.attr}><span>${esc(e.label)}</span><small>${esc(e.type)}</small></button>`).join('')
      : '<div style="padding:18px;text-align:center;color:var(--wb-muted);font-size:12.5px">没有匹配项，试试输入“照明”、“RTU”或“深色”</div>';
  }

  function renderMetaControls() {
    elWindow.className = `wb-window mode-${state.mode}${state.dark ? ' is-dark' : ''}${state.sidebarCollapsed ? ' is-sb-collapsed' : ''}`;
    elUrlBar.textContent = currentUrl();

    document.querySelectorAll('.mode-tab').forEach(btn => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const btnSidecar = document.getElementById('btnToggleSidecar');
    if (btnSidecar) btnSidecar.classList.toggle('is-on', state.sidecarOpen);
    const btnTheme = document.getElementById('btnToggleTheme');
    const lblTheme = document.getElementById('btnToggleThemeLabel');
    if (btnTheme) btnTheme.classList.toggle('is-on', state.dark);
    if (lblTheme) lblTheme.textContent = state.dark ? '浅色外观' : '深色外观';

    const note = MODE_NOTES[state.mode];
    elNoteBar.innerHTML = `
      <div>
        <strong>${esc(note.title)}</strong>
        <p>${esc(note.desc)}</p>
      </div>
      <div class="proto-note-tags">${note.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    `;
  }

  function renderAll() {
    renderMetaControls();
    renderRail();
    renderSidebar();
    renderCanvas();
    renderSidecar();
    renderPopovers();
    renderCmdk(elCmdkInput.value);
  }

  elWindow.addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (!btn) {
      if (event.target === elCmdk) { state.cmdkOpen = false; renderAll(); }
      return;
    }

    const { world, panel, chat, cap, space, act, askRow, sidecarPrompt } = btn.dataset;

    if (world) { state.world = world; state.sidebarCollapsed = false; closePopovers(); renderAll(); return; }
    if (panel) { state.world = 'business'; state.panelId = panel; state.cmdkOpen = false; closePopovers(); renderAll(); return; }
    if (chat) { state.world = 'chat'; state.chatId = chat; state.cmdkOpen = false; closePopovers(); renderAll(); return; }
    if (cap) { state.world = 'capability'; state.capId = cap; state.cmdkOpen = false; closePopovers(); renderAll(); return; }
    if (space) { state.world = 'space'; state.spaceId = space; state.cmdkOpen = false; closePopovers(); renderAll(); return; }
    if (askRow) {
      openSidecar(true);
      state.sidecarContext = `照明AI工作台 · ${askRow}`;
      state.sidecarMsgs.push(
        { role: 'me', text: `帮我分析：${askRow}` },
        { role: 'ai', text: `已关联「${askRow}」近 24 小时巡测与报警流水：电压与通信时间戳高度集中，建议优先核查上游配电开关状态，并已为你备好一键派单摘要。` },
      );
      renderAll();
      const body = document.getElementById('sidecarBody');
      if (body) body.scrollTop = body.scrollHeight;
      return;
    }
    if (sidecarPrompt) {
      state.sidecarMsgs.push(
        { role: 'me', text: sidecarPrompt },
        { role: 'ai', text: `好的，已基于当前「${state.sidecarContext}」草拟完成。你可以在这里继续微调，或点击“展开为全屏对话”进行深度处理。` },
      );
      renderAll();
      const body = document.getElementById('sidecarBody');
      if (body) body.scrollTop = body.scrollHeight;
      return;
    }

    if (act === 'go-home') { state.world = 'business'; state.panelId = 'lighting-home'; state.sidebarCollapsed = false; closePopovers(); renderAll(); }
    if (act === 'toggle-sb') { state.sidebarCollapsed = !state.sidebarCollapsed; renderAll(); }
    if (act === 'toggle-folder') { state.folderExpanded = !state.folderExpanded; renderAll(); }
    if (act === 'toggle-panels-b') { state.panelsExpandedB = !state.panelsExpandedB; renderAll(); }
    if (act === 'toggle-panels-legacy') { state.legacyPanelsExpanded = !state.legacyPanelsExpanded; renderAll(); }
    if (act === 'cycle-scope') { state.scopeIdx = (state.scopeIdx + 1) % DATA.scopes.length; renderAll(); }
    if (act === 'cycle-engine') { state.engineIdx = (state.engineIdx + 1) % DATA.engines.length; renderAll(); }
    if (act === 'toggle-sidecar') { openSidecar(!state.sidecarOpen); state.cmdkOpen = false; renderAll(); }
    if (act === 'close-sidecar') { openSidecar(false); renderAll(); }
    if (act === 'toggle-live') { state.liveOpen = !state.liveOpen; state.accountOpen = false; renderAll(); }
    if (act === 'toggle-account') { state.accountOpen = !state.accountOpen; state.liveOpen = false; renderAll(); }
    if (act === 'close-pop') { closePopovers(); renderAll(); }
    if (act === 'toggle-theme') { state.dark = !state.dark; state.cmdkOpen = false; renderAll(); }
    if (act === 'open-cmdk') { openCmdk(); }
    if (act === 'start-sample-chat') { state.world = 'chat'; state.chatId = 'c-today1'; renderAll(); }
  });

  elWindow.addEventListener('submit', event => {
    if (event.target.id !== 'sidecarForm') return;
    event.preventDefault();
    const input = document.getElementById('sidecarInput');
    const text = input?.value.trim();
    if (!text) return;
    state.sidecarMsgs.push(
      { role: 'me', text },
      { role: 'ai', text: `收到！已结合当前「${state.sidecarContext}」为你分析“${text}”：相关回路数据已核对完成，建议先处理离线时间最长的 RTU-104。` },
    );
    renderAll();
    const body = document.getElementById('sidecarBody');
    if (body) body.scrollTop = body.scrollHeight;
  });

  function openSidecar(open) {
    state.sidecarOpen = open;
    // 在窄视口打开右侧 AI 副驾时智能收起左侧副栏，为业务主画布与副驾保留充足空间
    if (open && !state.fullscreen && state.mode === 'schemeA') {
      state.sidebarCollapsed = true;
    }
  }

  function openCmdk() {
    closePopovers();
    state.cmdkOpen = true;
    elCmdkInput.value = '';
    renderAll();
    setTimeout(() => elCmdkInput.focus(), 20);
  }

  elCmdkInput.addEventListener('input', () => renderCmdk(elCmdkInput.value));

  function setMode(mode) {
    state.mode = mode;
    state.sidebarCollapsed = false;
    closePopovers();
    renderAll();
  }

  document.querySelectorAll('.mode-tab').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  document.getElementById('btnToggleSidecar').addEventListener('click', () => { openSidecar(!state.sidecarOpen); renderAll(); });
  document.getElementById('btnFsSidecar').addEventListener('click', () => { openSidecar(!state.sidecarOpen); renderAll(); });
  document.getElementById('btnOpenCmdk').addEventListener('click', openCmdk);
  document.getElementById('btnToggleTheme').addEventListener('click', () => { state.dark = !state.dark; renderAll(); });
  document.getElementById('btnFsTheme').addEventListener('click', () => { state.dark = !state.dark; renderAll(); });

  function setFullscreen(on) {
    state.fullscreen = on;
    elShellWrap.classList.toggle('is-fullscreen', on);
    document.body.style.overflow = on ? 'hidden' : '';
  }
  document.getElementById('btnFullscreen').addEventListener('click', () => setFullscreen(true));
  document.getElementById('btnExitFullscreen').addEventListener('click', () => setFullscreen(false));

  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (state.cmdkOpen) { state.cmdkOpen = false; renderAll(); }
      else { openCmdk(); }
      return;
    }
    if (event.key === 'Escape') {
      if (state.cmdkOpen) { state.cmdkOpen = false; renderAll(); return; }
      if (state.liveOpen || state.accountOpen) { closePopovers(); renderAll(); return; }
      if (state.fullscreen) { setFullscreen(false); }
    }
  });

  // “在上方原型中试一试”联动
  document.querySelectorAll('[data-demo-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('prototype').scrollIntoView({ behavior: 'smooth', block: 'start' });
      const act = btn.dataset.demoAction;
      setTimeout(() => {
        if (act === 'cmdk') openCmdk();
        if (act === 'live') { state.mode = 'schemeA'; state.liveOpen = true; state.accountOpen = false; renderAll(); }
        if (act === 'chat-list') { state.mode = 'schemeA'; state.world = 'chat'; state.chatId = 'c-f1'; state.sidebarCollapsed = false; renderAll(); }
        if (act === 'new-chat') { state.mode = 'schemeA'; state.world = 'chat'; state.chatId = 'new'; state.sidebarCollapsed = false; renderAll(); }
      }, 360);
    });
  });

  // 会中决策点选标记
  document.querySelectorAll('[data-vote-group]').forEach(group => {
    const pills = [...group.querySelectorAll('.vote-pill')];
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.toggle('is-picked', p === pill));
      });
    });
  });

  document.getElementById('btnPrint').addEventListener('click', () => window.print());

  const navLinks = [...document.querySelectorAll('.top-nav a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
      }
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(s => io.observe(s));
  }

  renderAll();
})();
