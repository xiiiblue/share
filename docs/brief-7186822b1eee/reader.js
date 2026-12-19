'use strict';
(function () {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const arr = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const { chap, parts, partDesc } = window.book;
  const { sk, pa, rules, roles, repos, topics, examples } = window.inventory;
  const diag = window.diagrams || {};
  const survey = window.surveyData || { groups: [], questions: [] };
  const title = '蜂巢照明业务体系梳理与重构';

  const pad2 = (n) => String(n).padStart(2, '0');
  const urlOf = (id) => '#' + id;
  const escapeText = (x) =>
    String(x)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  // 支持温和内联格式：**加粗** 与 `代码`
  const richText = (s) =>
    escapeText(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

  const link = (label, href) =>
    '<a href="' +
    escapeText(href) +
    '"' +
    (href.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"') +
    '>' +
    escapeText(label) +
    '</a>';

  const origin = (k) => repos['hive-' + k].origin;
  const git = (k, file) => origin(k) + '/-/blob/main/' + file;
  const dev = 'http://10.10.51.8/';
  const roleTips = [
    '统筹故障影响、核对供电证据、组织排查与值班交接',
    '盯全区宏观趋势、亮灯率达标、能耗异常与工单闭环',
    '定位具体设备故障、核查历史报警与现场电参读数',
    '聚焦本人现场巡检任务，按规范补记现场事实',
    '按授权范围查规则、查明细、做常规统计与口径整理',
    '核查数据质量、资产挂接关系与跨周期变化原因'
  ];

  const allowed = (role, skillKey) => role.skills.includes(skillKey) && !role.disabled.includes(skillKey);
  const roleList = (field, key) =>
    roles
      .filter((r) => (field === 'skills' ? allowed(r, key) : r[field].includes(key)))
      .map((r) => r.name)
      .join('、') || '—';

  const h2 = (s) => '<h2>' + escapeText(s) + '</h2>';
  const h3 = (s) => '<h3>' + escapeText(s) + '</h3>';
  const pre = (s) => '<pre>' + escapeText(s) + '</pre>';
  const code = (s) => '<code>' + escapeText(s) + '</code>';
  const mapJoin = (list, fn) => list.map(fn).join('');

  const table = ([head, ...rows], cls = '') =>
    '<div class="scroll ' +
    cls +
    '" tabindex="0"><table><thead><tr>' +
    head.map((v) => '<th>' + v + '</th>').join('') +
    '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>';

  const filterWrap = (body, prompt = '输入关键词即时筛选', options = []) =>
    '<section class="filter"><div class="filters"><input type="search" aria-label="' +
    escapeText(prompt) +
    '" placeholder="' +
    escapeText(prompt) +
    '">' +
    (options.length
      ? '<select aria-label="分类筛选"><option value="">全部</option>' +
        mapJoin(options, (s) => '<option>' + escapeText(s) + '</option>') +
        '</select>'
      : '') +
    '<small aria-live="polite"></small></div>' +
    body +
    '</section>';

  const fold = (summary, body, meta = '') =>
    '<details class="fold"><summary><span>' +
    summary +
    '</span>' +
    (meta ? '<small>' + escapeText(meta) + '</small>' : '') +
    '</summary><div>' +
    body +
    '</div></details>';

  const refs = [
    ['六岗员工使用指南（48 实测问法）', 'knowledge', '01-使用与维护/员工使用指南.md'],
    ['照明知识库日常维护运行说明', 'knowledge', '01-使用与维护/运行说明.md'],
    ['数据库知识库字典说明', 'knowledge', '01-使用与维护/蜂巢/数据库字典.md'],
    ['贺州试点排错指南', 'knowledge', '01-使用与维护/蜂巢/贺州试点排错.md'],
    ['企微群 QueenBee 答疑同步说明', 'knowledge', '01-使用与维护/QueenBee群答疑.md'],
    ['四套系统首轮高频问题采集报告', 'knowledge', '05-建设记录/专题/首轮高频问题.md'],
    ['照明十阶段建设计划', 'knowledge', '05-建设记录/十阶段建设计划.md'],
    ['第四阶段：设备资产与运行电参记录', 'knowledge', '05-建设记录/专题/设备资产与运行电参.md'],
    ['第五至七阶段：计划报表与工单验收', 'knowledge', '05-建设记录/专题/计划报表与工单验收.md'],
    ['第八阶段：公共能力与内存直传验收', 'knowledge', '05-建设记录/专题/第八阶段公共能力.md'],
    ['第九阶段：持续维护与回退演练', 'knowledge', '05-建设记录/专题/第九阶段持续维护.md'],
    ['第十阶段：一期综合验收报告', 'knowledge', '05-建设记录/专题/第十阶段综合验收.md'],
    ['企业 Skill 目录与 11 个旧入口去向', 'skills', 'README.md'],
    ['业务面板交付包与归档说明', 'panels', 'README.md'],
    ['贺州六岗资源分配配置原稿', 'workspaces', 'projects/hezhou/贺州.json'],
    ['业务能力维护与跨城市迁移指南', 'workspaces', '业务能力维护与迁移.md'],
    ['收尾 90 题逐题复核与交接报告', 'workspaces', '05-建设记录/重构收尾报告.md'],
    ['四仓配套版本清单', 'workspaces', '03-工具/归档恢复/版本.json'],
    ['隔离空库恢复演练手册', 'workspaces', '03-工具/归档恢复/README.md']
  ];

  const endpoints = [
    ['开发工号一键登录页（推荐起点）', dev + 'try/'],
    ['内网照明知识站（免登录）', dev + 'kb/'],
    ['蜂巢员工工作台（PC）', dev],
    ['员工工作台知识库', dev + 'knowledge'],
    ['蜂巢手机端工作台', dev + 'm/'],
    ['蜂巢管理台', dev + 'admin/']
  ];

  const addresses = (rows) =>
    table([['入口用途', '访问地址'], ...rows.map(([n, u]) => [n, link(u, u)])]);
  const quick = (rows) =>
    '<div class="quick">' + mapJoin(rows, ([n, u]) => link(n, u)) + '</div>';
  const groupNames = roles.map((r) => r.name);

  function buildMatrix() {
    const all = [
      ['skills', '企业 Skill', sk],
      ['panels', '业务面板', pa],
      ['books', '知识库', topics],
      ['rules', '工作规范', rules],
      ['mcp', '企业 MCP', { 道路亮灯率日报只读查询: 1 }]
    ];
    const rows = all.flatMap(([type, label, dict]) =>
      Object.entries(dict).map(([k, v]) => [
        (['skills', 'panels'].includes(type) ? escapeText(v[0]) : escapeText(k)) +
          '<br><small style="color:#8a939e">' +
          label +
          '</small>',
        ...roles.map((r) =>
          r[type].includes(k)
            ? type === 'skills' && r.disabled.includes(k)
              ? '<span class="off-tag">个人关闭</span>'
              : '<b>✓</b>'
            : '—'
        )
      ])
    );
    return (
      '<p style="font-size:13.5px;color:#64707d;margin-bottom:6px">图例：<b>✓</b> 表示组内已分配且当前启用　·　<span class="off-tag">个人关闭</span> 表示组内已配但本人关闭　·　— 表示未分配</p>' +
      filterWrap(table([['资源名称 / 类型', ...groupNames], ...rows], 'matrix'), '输入资源名、Skill、面板或规范筛选')
    );
  }

  function buildComparisons() {
    return (
      '<div class="compare-list">' +
      mapJoin(window.notes.comparisons, (c) => {
        return (
          '<section class="compare-card">' +
          '<div class="compare-head"><span class="compare-badge">' +
          escapeText(c.badge) +
          '</span><div class="compare-q">提问：「' +
          escapeText(c.question) +
          '」</div></div>' +
          '<div class="compare-grid">' +
          '<div class="compare-col before"><h4>✕　' +
          escapeText(c.beforeTitle) +
          '</h4><ul>' +
          mapJoin(c.beforePoints, (p) => '<li>' + richText(p) + '</li>') +
          '</ul></div>' +
          '<div class="compare-col after"><h4>✓　' +
          escapeText(c.afterTitle) +
          '</h4><ul>' +
          mapJoin(c.afterPoints, (p) => '<li>' + richText(p) + '</li>') +
          '</ul></div>' +
          '</div></section>'
        );
      }) +
      '</div>'
    );
  }

  // ==================== 20 项业务口径在线确认表（本地草稿 + 筛选 + 复制/导出） ====================
  const SURVEY_KEY = 'hive_lighting_survey_v1';
  const surveyFilter = { group: 'all', onlyPending: false };

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function nowClock() {
    const d = new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }

  function defaultSurveyState() {
    return {
      meta: { responder: '', dept: '', city: '贺州照明', date: todayISO() },
      answers: {}
    };
  }

  function loadSurveyState() {
    const base = defaultSurveyState();
    try {
      const raw = localStorage.getItem(SURVEY_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.meta && typeof parsed.meta === 'object') {
          base.meta = Object.assign(base.meta, parsed.meta);
        }
        if (parsed.answers && typeof parsed.answers === 'object') {
          base.answers = parsed.answers;
        }
      }
    } catch (_) {
      // 忽略隐私模式或禁用本地存储时的异常
    }
    return base;
  }

  function saveSurveyState(state) {
    try {
      localStorage.setItem(SURVEY_KEY, JSON.stringify(state));
    } catch (_) {
      // 忽略本地存储写入异常
    }
  }

  function setSurveyToast(msg, kind = '') {
    const el = $('#svToast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'sv-toast' + (kind ? ' is-' + kind : '');
  }

  function buildSurveyForm() {
    if (!survey.questions.length) return '';
    const total = survey.questions.length;
    const shortPill = (g) => g.short || g.name;
    const metaFields = [
      ['responder', '填写人姓名', 'text', '如：张工'],
      ['dept', '部门 / 岗位', 'text', '如：照明运营 / 一线运维'],
      ['city', '适用项目 / 城市', 'text', '如：贺州照明'],
      ['date', '确认日期', 'date', '']
    ];

    return (
      '<section class="survey-app" id="surveyApp" aria-label="照明业务口径在线确认表">' +
      '<div class="sv-panel">' +
      '<div class="sv-meta">' +
      mapJoin(
        metaFields,
        ([key, label, type, ph]) =>
          '<label><span>' +
          escapeText(label) +
          '</span><input type="' +
          type +
          '" data-sv-meta="' +
          key +
          '"' +
          (ph ? ' placeholder="' + escapeText(ph) + '"' : '') +
          '></label>'
      ) +
      '</div>' +
      '<div class="sv-progress-row">' +
      '<div class="sv-progress-info"><span>确认进度：<strong id="svDone">0</strong> / ' +
      total +
      ' 题（<span id="svPct">0%</span>）</span><span class="sv-toast" id="svToast">勾选与备注会自动暂存在本机浏览器，刷新页面不丢失</span></div>' +
      '<div class="sv-track"><i id="svFill" style="width:0%"></i></div>' +
      '</div>' +
      '<div class="sv-actions">' +
      '<button type="button" class="sv-btn sv-btn-primary" data-sv-act="copy">一键复制结果（发群）</button>' +
      '<button type="button" class="sv-btn" data-sv-act="md">导出 Markdown (.md)</button>' +
      '<button type="button" class="sv-btn" data-sv-act="csv">导出 Excel 表格 (.csv)</button>' +
      '<label class="sv-chk"><input type="checkbox" id="svOnlyAnswered"> 导出仅含已填题</label>' +
      '<button type="button" class="sv-btn sv-btn-danger" data-sv-act="reset">清空草稿</button>' +
      '</div>' +
      '<div class="sv-filters">' +
      '<div class="sv-pills">' +
      '<button type="button" class="sv-pill active" data-sv-group="all">全部 <em data-sv-pcount="all">0/' +
      total +
      '</em></button>' +
      mapJoin(survey.groups, (g) => {
        const cnt = survey.questions.filter((q) => q.group === g.id).length;
        return (
          '<button type="button" class="sv-pill" data-sv-group="' +
          escapeText(g.id) +
          '">' +
          escapeText(shortPill(g)) +
          ' <em data-sv-pcount="' +
          escapeText(g.id) +
          '">0/' +
          cnt +
          '</em></button>'
        );
      }) +
      '</div>' +
      '<label class="sv-chk"><input type="checkbox" id="svOnlyPending"> 只看未确认</label>' +
      '</div>' +
      '</div>' +
      '<div class="sv-empty-tip" id="svEmptyTip" hidden>当前筛选条件下没有待确认题目，可切换回“全部”或导出填写结果。</div>' +
      mapJoin(survey.groups, (g) => {
        const qs = survey.questions.filter((q) => q.group === g.id);
        return (
          '<section class="sv-group" data-gid="' +
          escapeText(g.id) +
          '">' +
          '<div class="sv-group-head">' +
          '<div><h3>' +
          escapeText(g.name) +
          '</h3><span class="sv-owner">' +
          escapeText(g.owner) +
          '</span></div>' +
          '<span class="sv-gcount" data-sv-gcount="' +
          escapeText(g.id) +
          '">已确认 0 / ' +
          qs.length +
          '</span>' +
          '</div>' +
          mapJoin(qs, (q) => {
            return (
              '<article class="sv-card" data-qid="' +
              escapeText(q.id) +
              '" data-gid="' +
              escapeText(q.group) +
              '">' +
              '<div class="sv-card-top">' +
              '<span class="sv-qid">Q' +
              escapeText(q.id) +
              '</span>' +
              '<span class="sv-badge" data-sv-badge="' +
              escapeText(q.id) +
              '">待确认</span>' +
              '<button type="button" class="sv-clear-one" data-sv-clear="' +
              escapeText(q.id) +
              '" hidden>清除本题选择</button>' +
              '</div>' +
              '<h4 class="sv-title">' +
              escapeText(q.title) +
              '</h4>' +
              '<div class="sv-ctx">' +
              '<div class="sv-ctx-box"><span>目前查到的情况</span><p>' +
              escapeText(q.current) +
              '</p></div>' +
              '<div class="sv-ctx-box"><span>不确认可能带来的偏差</span><p>' +
              escapeText(q.impact) +
              '</p></div>' +
              '</div>' +
              '<div class="sv-opts" role="radiogroup" aria-label="问题 ' +
              escapeText(q.id) +
              ' 选项">' +
              mapJoin(q.options, (opt) => {
                return (
                  '<label class="sv-opt">' +
                  '<input type="radio" name="sv_q_' +
                  escapeText(q.id) +
                  '" data-sv-q="' +
                  escapeText(q.id) +
                  '" value="' +
                  escapeText(opt) +
                  '">' +
                  '<span>' +
                  escapeText(opt) +
                  '</span>' +
                  '</label>'
                );
              }) +
              '</div>' +
              '<div class="sv-note-wrap">' +
              '<label class="sv-note-label" for="sv_note_' +
              escapeText(q.id) +
              '">补充说明 / 适用城市差异 / 生效日期（选填）</label>' +
              '<textarea id="sv_note_' +
              escapeText(q.id) +
              '" class="sv-note" data-sv-note="' +
              escapeText(q.id) +
              '" rows="2" placeholder="' +
              escapeText(q.notePlaceholder) +
              '"></textarea>' +
              '<div class="sv-evidence"><b>可附参考材料：</b>' +
              escapeText(q.evidence) +
              '</div>' +
              '</div>' +
              '</article>'
            );
          }) +
          '</section>'
        );
      }) +
      '</section>'
    );
  }

  function applySurveyFilter(root = document) {
    const app = $('#surveyApp', root);
    if (!app) return;
    arr('.sv-pill', app).forEach((btn) => btn.classList.toggle('active', btn.dataset.svGroup === surveyFilter.group));
    const pendingChk = $('#svOnlyPending', app);
    if (pendingChk) pendingChk.checked = surveyFilter.onlyPending;

    let visibleCards = 0;
    arr('.sv-group', app).forEach((grp) => {
      const gOk = surveyFilter.group === 'all' || grp.dataset.gid === surveyFilter.group;
      let grpVisible = 0;
      arr('.sv-card', grp).forEach((card) => {
        const isDone = card.classList.contains('is-done');
        const show = gOk && (!surveyFilter.onlyPending || !isDone);
        card.hidden = !show;
        if (show) grpVisible++;
      });
      grp.hidden = grpVisible === 0;
      visibleCards += grpVisible;
    });
    const emptyTip = $('#svEmptyTip', app);
    if (emptyTip) emptyTip.hidden = visibleCards > 0;
  }

  function hydrateSurveyForm(root = document, isPrint = false) {
    const app = $('#surveyApp', root);
    if (!app) return;
    const state = loadSurveyState();

    // 还原顶部元信息
    arr('[data-sv-meta]', app).forEach((inp) => {
      const k = inp.dataset.svMeta;
      const val = state.meta[k] ?? '';
      inp.value = val;
      if (isPrint) inp.setAttribute('value', val);
    });

    // 还原 20 道题选择与备注
    let doneTotal = 0;
    const groupDone = {};
    survey.groups.forEach((g) => (groupDone[g.id] = 0));

    survey.questions.forEach((q) => {
      const ans = state.answers[q.id] || {};
      const choice = ans.choice || '';
      const note = ans.note || '';
      const hasChoice = Boolean(choice);
      const hasNote = Boolean(note.trim());

      if (hasChoice) {
        doneTotal++;
        groupDone[q.group] = (groupDone[q.group] || 0) + 1;
      }

      const card = $('.sv-card[data-qid="' + q.id + '"]', app);
      if (!card) return;
      card.classList.toggle('is-done', hasChoice);
      card.classList.toggle('has-note', !hasChoice && hasNote);

      arr('input[data-sv-q="' + q.id + '"]', card).forEach((radio) => {
        const matched = radio.value === choice;
        radio.checked = matched;
        if (isPrint) {
          if (matched) radio.setAttribute('checked', 'checked');
          else radio.removeAttribute('checked');
        }
        const optLabel = radio.closest('.sv-opt');
        if (optLabel) optLabel.classList.toggle('is-selected', matched);
      });

      const noteEl = $('textarea[data-sv-note="' + q.id + '"]', card);
      if (noteEl) {
        noteEl.value = note;
        if (isPrint) noteEl.textContent = note;
      }

      const badge = $('[data-sv-badge="' + q.id + '"]', card);
      if (badge) {
        badge.textContent = hasChoice ? '已确认' : hasNote ? '待选口径（已填备注）' : '待确认';
      }

      const clearBtn = $('[data-sv-clear="' + q.id + '"]', card);
      if (clearBtn) clearBtn.hidden = !hasChoice;
    });

    const total = survey.questions.length;
    const pct = total ? Math.round((doneTotal / total) * 100) : 0;
    const doneEl = $('#svDone', app);
    const pctEl = $('#svPct', app);
    const fillEl = $('#svFill', app);
    if (doneEl) doneEl.textContent = String(doneTotal);
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';

    const allPillCount = $('[data-sv-pcount="all"]', app);
    if (allPillCount) allPillCount.textContent = doneTotal + '/' + total;

    survey.groups.forEach((g) => {
      const cnt = survey.questions.filter((q) => q.group === g.id).length;
      const d = groupDone[g.id] || 0;
      const pCount = $('[data-sv-pcount="' + g.id + '"]', app);
      if (pCount) pCount.textContent = d + '/' + cnt;
      const gCount = $('[data-sv-gcount="' + g.id + '"]', app);
      if (gCount) gCount.textContent = '已确认 ' + d + ' / ' + cnt;
    });

    if (!isPrint) applySurveyFilter(root);
  }

  function getExportQuestions(state, onlyAnswered) {
    return survey.questions.filter((q) => {
      if (!onlyAnswered) return true;
      const ans = state.answers[q.id] || {};
      return Boolean(ans.choice || (ans.note && ans.note.trim()));
    });
  }

  function buildSurveyMarkdown(state, onlyAnswered) {
    const list = getExportQuestions(state, onlyAnswered);
    const doneCount = survey.questions.filter((q) => Boolean(state.answers[q.id]?.choice)).length;
    const m = state.meta;
    const lines = [
      '# 照明业务口径确认结果（20 题）',
      '',
      '- 填写人：' + (m.responder?.trim() || '（未填）'),
      '- 部门 / 岗位：' + (m.dept?.trim() || '（未填）'),
      '- 适用项目 / 城市：' + (m.city?.trim() || '（未填）'),
      '- 确认日期：' + (m.date || todayISO()),
      '- 已确认进度：' + doneCount + ' / ' + survey.questions.length + ' 题' + (onlyAnswered ? '（本次仅导出已填题）' : ''),
      ''
    ];
    survey.groups.forEach((g) => {
      const gqs = list.filter((q) => q.group === g.id);
      if (!gqs.length) return;
      lines.push('## ' + g.name + '（' + g.owner + '）', '');
      gqs.forEach((q) => {
        const ans = state.answers[q.id] || {};
        lines.push('### Q' + q.id + '. ' + q.title);
        lines.push('- 确认口径：' + (ans.choice || '（未选择）'));
        if (ans.note && ans.note.trim()) {
          lines.push('- 补充说明：' + ans.note.trim().replace(/\n+/g, '；'));
        }
        lines.push('');
      });
    });
    return lines.join('\n').trim() + '\n';
  }

  function csvCell(v) {
    const s = String(v ?? '').replace(/\r\n/g, '\n');
    return '"' + s.replaceAll('"', '""') + '"';
  }

  function buildSurveyCsv(state, onlyAnswered) {
    const list = getExportQuestions(state, onlyAnswered);
    const groupMap = Object.fromEntries(survey.groups.map((g) => [g.id, g]));
    const m = state.meta;
    const header = ['题号', '所属模块', '建议认领角色', '确认问题', '已选口径', '补充说明', '填写人', '部门岗位', '适用项目', '确认日期'];
    const rows = [header.map(csvCell).join(',')];
    list.forEach((q) => {
      const g = groupMap[q.group] || { name: '', owner: '' };
      const ans = state.answers[q.id] || {};
      rows.push(
        [
          'Q' + q.id,
          g.name,
          g.owner.replace(/^建议认领：/, ''),
          q.title,
          ans.choice || '未选择',
          (ans.note || '').trim(),
          (m.responder || '').trim(),
          (m.dept || '').trim(),
          (m.city || '').trim(),
          m.date || todayISO()
        ]
          .map(csvCell)
          .join(',')
      );
    });
    return '\uFEFF' + rows.join('\r\n') + '\r\n';
  }

  function downloadText(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (_) {
        // 部分内置浏览器（如企微 WebView）会拒绝 Clipboard API，自动降级到选中复制
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', 'readonly');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('copy_failed');
  }

  const special = {
    // 原生 SVG 图表
    archPanorama: () => diag.archPanorama || '',
    evolutionTimeline: () => diag.evolutionTimeline || '',
    lightingDomain: () => diag.lightingDomain || '',
    publishFlow: () => diag.publishFlow || '',
    skillPipeline: () => diag.skillPipeline || '',
    networkTopology: () => diag.networkTopology || '',
    qualityCharts: () => diag.qualityCharts || '',
    crossRepoFlow: () => diag.crossRepoFlow || '',

    comparisons: buildComparisons,
    matrix: buildMatrix,
    surveyForm: buildSurveyForm,

    metrics: () =>
      '<div class="metrics">' +
      mapJoin(
        [
          ['6 个', '标准业务岗位', '英文工号 + 一键切换', 's13'],
          ['15 项', '启用企业 Skill', '从 37 项重构收口', 's11'],
          ['683 篇', '三套知识库文档', '含 543 对象数据字典', 's04'],
          ['4 个', '独立业务仓库', '空库 120 迁移零差异', 's18']
        ],
        ([val, label, sub, id]) =>
          '<a href="' + urlOf(id) + '"><b>' + val + '</b><span>' + label + '</span>' + sub + '</a>'
      ) +
      '</div>',

    bars: () =>
      '<div class="stats">' +
      mapJoin(
        [
          ['贺州（联调）', 272],
          ['桂城（现场）', 156],
          ['羲和（可见）', 87],
          ['佛山（现场）', 30]
        ],
        ([s, n]) => '<div><span>' + s + '</span><i style="--x:' + ((n / 272) * 100).toFixed(1) + '%"></i><b>' + n + ' 组</b></div>'
      ) +
      '</div>',

    calc: () =>
      '<div class="calc">' +
      mapJoin(
        [
          ['计划应亮灯数（盏）', 100],
          ['规则排除灯数（盏）', 20],
          ['实际亮灯数（盏）', 76]
        ],
        ([lbl, def]) => '<label>' + lbl + '<input type="number" min="0" step="1" value="' + def + '"></label>'
      ) +
      '<output aria-live="polite">参与分母 80 盏　→　76 ÷ 80 = 95%</output>' +
      '<button type="button">还原示例</button></div>',

    entry: () => addresses(endpoints.slice(1, 4)),
    login: () => quick([endpoints[0], endpoints[1], endpoints[2]]),

    urls: () =>
      addresses(endpoints) +
      h3('配套能力层与群答疑说明') +
      '<p>51.8 配套的贺州能力层原生网关位于 <code>http://10.10.51.180:18434</code>，道路日报只读 MCP 路径为 <code>/mcp</code>（需服务鉴权，非浏览器页面）。企微群 QueenBee 仅在已接入的测试群内响应通用业务规则问询。其他联调与客户现场环境不在此页公开列出，如因工作需要核对，请按内部权限渠道获取。</p>' +
      quick([
        ['查看四大业务仓库', '#s18'],
        ['查看故障排错手册', '#s22'],
        ['浏览 15 项企业 Skill', '#s11']
      ]),

    skills: () =>
      filterWrap(
        mapJoin(
          Object.entries(sk).sort((a, b) => a[1][2][0].localeCompare(b[1][2][0], 'zh')),
          ([k, [name, ver, tags, desc, ex]]) =>
            fold(
              escapeText(name),
              '<p><strong>标识名：</strong>' +
                code(k) +
                '　·　<strong>版本：</strong>v' +
                escapeText(ver) +
                '</p><p>' +
                escapeText(desc) +
                '</p><blockquote><strong>典型问法示例：</strong>' +
                escapeText(ex) +
                '</blockquote><p><strong>当前启用岗位：</strong>' +
                escapeText(roleList('skills', k)) +
                '</p><p>' +
                link('在 GitLab 查看 SKILL.md 源码与依赖 ↗', git('skills', 'resources/' + k + '/files/SKILL.md')) +
                '</p>',
              tags.join(' · ') + '　v' + ver
            )
        ),
        '按名称、能力标识、分类或岗位筛选 15 项 Skill',
        [...new Set(Object.values(sk).flatMap((x) => x[2]))]
      ),

    rules: () =>
      filterWrap(
        mapJoin(Object.entries(rules), ([k, [ver, body]]) =>
          fold(
            escapeText(k),
            '<p><strong>适用岗位：</strong>' +
              escapeText(roleList('rules', k)) +
              '</p><div class="rule">' +
              escapeText(body) +
              '</div>',
            'v' + ver
          )
        ),
        '按规范名称、条款关键词或适用岗位检索（共 10 条）'
      ),

    roles: () =>
      table([
        ['岗位（能力组）', '核心业务视角与职责', '启用 Skill', '面板', '规范'],
        ...roles.map((r, i) => [
          r.name,
          roleTips[i],
          (r.skills.length - r.disabled.length) + ' 项' + (r.disabled.length ? '（另个人关闭 ' + r.disabled.length + ' 项）' : ''),
          r.panels.length + ' 个',
          r.rules.length + ' 条'
        ])
      ]) +
      quick([
        ['查看完整六岗能力矩阵', '#s14'],
        ['浏览 48 个六岗实测问法', '#s15']
      ]),

    accounts: () =>
      table([
        ['业务岗位', '早期人名工号', '过渡拼音工号', '现行标准英文工号'],
        ...roles.map((r, i) => [
          r.name,
          code(['zhangsan', 'lisi', 'wangwu', 'zhaoliu', 'guoli', 'lighting'][i]),
          code(['yunwei', 'yunying', 'diangong', 'xunjian', 'fenxi', 'lighting'][i]),
          code(r.login_name)
        ]),
        ['发版验收专用', code('deploy-smoke'), '未改动', code('deploy-smoke')]
      ]),

    panels: () =>
      table([
        ['业务面板名称', '挂接岗位', '交付形式'],
        ...Object.entries(pa).map(([k, v]) => [
          link(v[0], origin('panels') + '/-/tree/main/resources/' + k),
          roleList('panels', k),
          k.endsWith('knowledge') ? '外部页面嵌入' : '业务研发原包（ZIP）'
        ])
      ]),

    books: () =>
      table([
        ['知识库名称', '文档数', '授权岗位'],
        ...Object.entries(topics).map(([k, v]) => [
          k,
          Object.values(v).reduce((a, b) => a + b, 0) + ' 篇',
          roleList('books', k)
        ])
      ]),

    topics: () =>
      table([
        ['《照明业务知识库》专题分类', '文档篇数'],
        ...Object.entries(topics['照明业务知识库']).map(([k, n]) => [k, n + ' 篇'])
      ]),

    directories: () =>
      mapJoin(Object.entries(topics), ([k, a]) =>
        h3(k + '（共 ' + Object.values(a).reduce((x, y) => x + y, 0) + ' 篇）') +
        table([['目录 / 专题', '文档数'], ...Object.entries(a).map(([d, n]) => [d, n + ' 篇'])])
      ),

    examples: () =>
      filterWrap(
        mapJoin(Object.entries(examples), ([roleName, rows]) =>
          '<section class="sample" data-role="' +
          escapeText(roleName) +
          '">' +
          h3(roleName + '（8 个实测问法）') +
          table([['可以直接这样问', '人工核对要点（判断答全与否）'], ...rows]) +
          '</section>'
        ),
        '按岗位下拉筛选，或输入业务关键词检索 48 个问法',
        groupNames
      ),

    repos4: () =>
      table([
        ['业务仓库（GitLab）', '管理资产与职责', '核心目录入口'],
        ...['knowledge', 'skills', 'panels', 'workspaces'].map((k, i) => [
          link('hive-' + k, origin(k)),
          repos['hive-' + k].description,
          code(['02-知识库', 'resources', 'resources', 'projects/hezhou'][i])
        ])
      ]),

    sources: () =>
      table([
        ['上游资料来源', '用来核对什么事实', '分支与阅读入口'],
        ...['webnew', 'smartweb', 'lighting'].map((k, i) => [
          link(k, repos[k].origin),
          [
            '前端页面筛选条件、比例换算与显示单位',
            'Web 后台报表接口、统计服务与定时任务',
            '后台核心服务、设备上报状态流转与报警触发'
          ][i],
          repos[k].branch + ' · ' + repos[k].entry
        ]),
        ['贺州只读数据库元数据', '表与视图结构、字段类型、继承关系与索引', link('阅读数据库字典说明 ↗', git('knowledge', refs[2][2]))],
        ['四套系统历史对话与现场报表', '一线真实业务意图、现场实测结果与待确认考核口径', '脱敏留存主题与复算样本，考核项待业务方确认']
      ]),

    queen: () =>
      h3('33.203 企微群手册预检与同步入口') +
      pre('# 在 Mac mini 的 hive-knowledge 根目录执行预检\nnpm run sync:queenbee -- --check') +
      '<p>确认审核通过且主分支与远端一致后，再按运维说明手动同步到 33.203 独立选文目录，并在企微群新开会话用经典规则题复测。' +
      link('阅读完整群答疑维护说明 ↗', git('knowledge', refs[4][2])) +
      '</p>',

    restore: () =>
      quick([
        ['查看隔离空库恢复完整命令手册 ↗', git('workspaces', refs[refs.length - 1][2])],
        ['查看四仓配套版本清单 ↗', git('workspaces', refs[refs.length - 2][2])]
      ]),

    evidence: () =>
      filterWrap(
        table([
          ['原始材料标题', 'GitLab 仓库与原稿路径'],
          ...refs.map(([n, k, p]) => [link(n, git(k, p)), code('hive-' + k + '/' + p)])
        ]),
        '按关键词检索 19 份核心原始建设记录'
      ),

    commands: () =>
      h3('知识仓库（hive-knowledge）本地测试、预览与变更检测') +
      pre('npm test\nnpm run build\nnpm run preview   # 仅监听本机 5178\nnpm run sync      # 手动检查上游代码与库表变化，生成草稿供审核') +
      h3('其他业务仓库常规校验命令（各自根目录执行）') +
      pre(
        '# hive-skills：技能结构与脚本核查\npython3 -B 技能检查.py\n\n' +
          '# hive-workspaces：配置与归档自动化测试\nnode --test 04-验证/自动化/*.test.mjs'
      )
  };

  function renderWidget(key) {
    if (special[key]) return special[key]();
    if (window.notes[key] && typeof window.notes[key] === 'string') {
      const rows = window.notes[key].split(';').map((r) => r.split('|'));
      return table(rows);
    }
    if (window.inventory[key]) {
      return table(window.inventory[key]);
    }
    return '';
  }

  function renderBlock(b) {
    switch (b.type) {
      case 'lead':
        return '<p class="lead">' + richText(b.text) + '</p>';
      case 'h2':
        return h2(b.text);
      case 'h3':
        return h3(b.text);
      case 'p':
        return '<p>' + richText(b.text) + '</p>';
      case 'list':
        return '<ul class="prose-list">' + mapJoin(b.items, (it) => '<li>' + richText(it) + '</li>') + '</ul>';
      case 'callout':
        return (
          '<aside class="callout ' +
          escapeText(b.kind || 'insight') +
          '"><div class="callout-title">' +
          escapeText(b.title) +
          '</div><p>' +
          richText(b.text) +
          '</p></aside>'
        );
      case 'widget':
        return renderWidget(b.name);
      default:
        return '';
    }
  }

  function renderChapter(c, idx) {
    const n = pad2(idx + 1);
    return (
      '<article id="' +
      c.id +
      '">' +
      '<div class="eyebrow">' +
      escapeText(parts[c.part]) +
      '　/　第 ' +
      n +
      ' 章</div>' +
      '<h1>' +
      escapeText(c.title) +
      '</h1>' +
      mapJoin(c.blocks, renderBlock) +
      '</article>'
    );
  }

  // 构建首页执行摘要
  const homeHtml =
    '<article id="home">' +
    '<section class="hero">' +
    '<div class="hero-pill"><span class="dot" aria-hidden="true"></span><span>贺州照明体系梳理与重构</span><time datetime="2026-12-18">2026 年 12 月 18 日</time></div>' +
    '<h1>蜂巢照明业务体系<br><em>梳理与重构</em></h1>' +
    '<p>从解决跨部门不熟悉照明业务口径的实际问题出发，梳理照明源码、数据库结构与 545 组历史对话，完成业务知识沉淀、企业 Skill 重构、51.8 开发环境整理与四个业务仓库落地的完整记录与研发参考。</p>' +
    '<div class="hero-actions">' +
    '<a class="btn-primary" href="#s01">从头阅读全文 →</a>' +
    '<a class="btn-ghost" href="#s21">直达开发与入口速查</a>' +
    '</div></section>' +
    special.metrics() +
    h2('执行摘要：本次梳理与重构完成了哪些工作') +
    '<p class="lead">最初的出发点是给蜂巢研发整理一份可查的照明业务手册。随着梳理深入，以贺州照明为样板，依次完成了<strong>三套知识库（683 篇）→ 15 项启用企业 Skill 与复算脚本 → 51.8 六岗开发环境与快捷登录 → 企微群 QueenBee 答疑 → 四个 Git 业务仓库</strong>的整理与衔接，并完成了 90 题收尾实测与空库恢复演练，具备内部继续试用、日常维护和跨项目参考的基础。</p>' +
    '<aside class="callout insight"><div class="callout-title">这份手册的定位与复用价值</div><p>本文档既是贺州照明业务体系的交接资料与日常研发速查手册，也是一次针对传统行业系统的 <strong>FDE（前线部署工程，深入业务一线打通产品与行业落地）</strong> 工程化实践复盘。整个梳理、重构、环境治理与多轮评测过程累计消耗约 <strong>20 亿 Token</strong>（含研发主会话、侧边清理会话与平台评测，以高频上下文缓存为主）；文中如实保留了方案取舍、测试踩坑与能力边界，可供后续照明新城市接入及智慧建筑等其他业务线直接参考，避免重复投入摸索成本。</p></aside>' +
    h2('按你的角色，5 分钟直达最关心的内容') +
    '<div class="persona-grid">' +
    '<div class="persona-card"><h3>管理层与业务负责人</h3><p>快速了解为什么要做、工作范围如何演进、重构前后变化、实测效果、当前缺口，以及 20 项待业务方在线确认口径。</p><div class="persona-links"><a href="#s02">演进脉络</a><a href="#s15">前后效果对比</a><a href="#s16">90 题验收</a><a href="#s17">缺口与面板隐患</a><a href="#s20-sec4">20 题在线确认表</a></div></div>' +
    '<div class="persona-card"><h3>业务系统研发人员</h3><p>10 分钟入门照明业务与设备层级，查看知识库三种用法，开发新 Skill、面板或取数前先查现有能力与数据库字典。</p><div class="persona-links"><a href="#s03">照明业务入门</a><a href="#s05">知识库三种用法</a><a href="#s04">543 对象字典</a><a href="#s11">15 项 Skill 清单</a><a href="#s14">10 条工作规范</a></div></div>' +
    '<div class="persona-card"><h3>蜂巢平台研发与运维</h3><p>掌握 51.8 治理细节、原生网关架构、内存直传机制、四大业务仓库、双机同步与空库恢复。</p><div class="persona-links"><a href="#s10">内存直传改进</a><a href="#s12">51.8 环境架构</a><a href="#s18">四大业务仓库</a><a href="#s22">命令与排错</a></div></div>' +
    '<div class="persona-card"><h3>一线试用与演示同事</h3><p>了解知识库三种使用入口，通过 51.8 快捷登录页 1 分钟切换六个岗位，照着 48 个实测问法直接上手体验。</p><div class="persona-links"><a href="#s05">知识库三种用法</a><a href="#s13">六岗一键登录</a><a href="#s15">48 个实测问法</a><a href="#s17">边界与遗留缺口</a><a href="#s21">系统入口总表</a></div></div>' +
    '</div>' +
    h2('全链路业务体系全景图') +
    renderWidget('archPanorama') +
    h2('重构前后对照一览') +
    renderWidget('before') +
    h2('全书七大篇章与附录导览') +
    '<section class="directory">' +
    mapJoin(parts, (partTitle, pIdx) => {
      const list = chap.filter((c) => c.part === pIdx);
      const firstIdx = chap.findIndex((c) => c.part === pIdx) + 1;
      const lastIdx = firstIdx + list.length - 1;
      return (
        '<a href="' +
        urlOf(list[0].id) +
        '"><small>第 ' +
        pad2(firstIdx) +
        ' — ' +
        pad2(lastIdx) +
        ' 章（共 ' +
        list.length +
        ' 章）</small><b>' +
        escapeText(partTitle) +
        '</b><span>' +
        escapeText(partDesc[pIdx]) +
        '</span></a>'
      );
    }) +
    '</section></article>';

  const pages = [{ id: 'home', name: '执行摘要与导览', part: -1, html: homeHtml }].concat(
    chap.map((c, i) => ({ id: c.id, name: c.name, title: c.title, part: c.part, html: renderChapter(c, i) }))
  );

  // 为全文搜索预提取纯文本
  const plainIndex = pages.map((pg) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = pg.html;
    arr('svg', tmp).forEach((el) => el.remove());
    return {
      id: pg.id,
      name: pg.name,
      partLabel: pg.part >= 0 ? parts[pg.part] : '首页',
      text: ((pg.title || '') + ' ' + tmp.textContent).replace(/\s+/g, ' ').trim()
    };
  });

  // 兼容旧版 67 章外部锚点（#ch01 ~ #ch67），防止 GitLab 等历史引用失效
  const legacyMap = {};
  const mapRange = (from, to, target) => {
    for (let i = from; i <= to; i++) legacyMap['ch' + pad2(i)] = target;
  };
  mapRange(1, 3, 's01');
  mapRange(4, 5, 's02');
  legacyMap.ch06 = 's03';
  mapRange(7, 10, 's04');
  mapRange(11, 13, 's05');
  mapRange(14, 16, 's06');
  mapRange(17, 18, 's07');
  mapRange(19, 20, 's08');
  mapRange(21, 24, 's09');
  mapRange(25, 26, 's10');
  legacyMap.ch27 = 's11';
  mapRange(28, 31, 's12');
  mapRange(32, 34, 's13');
  mapRange(35, 36, 's14');
  legacyMap.ch37 = 's12';
  mapRange(38, 39, 's14');
  legacyMap.ch40 = 's22';
  mapRange(41, 44, 's15');
  legacyMap.ch45 = 's17';
  mapRange(46, 50, 's16');
  legacyMap.ch51 = 's17';
  mapRange(52, 56, 's18');
  mapRange(57, 58, 's19');
  mapRange(59, 64, 's20');
  legacyMap.ch65 = 's21';
  legacyMap.ch66 = 's22';
  legacyMap.ch67 = 's23';

  // 渲染左侧导航
  $('#chapters').innerHTML =
    '<a class="home-link" href="#home">◆　执行摘要与导览</a>' +
    mapJoin(parts, (pTitle, pIdx) => {
      const list = chap
        .map((c, idx) => ({ c, idx }))
        .filter((item) => item.c.part === pIdx);
      return (
        '<details><summary>' +
        escapeText(pTitle) +
        '</summary>' +
        mapJoin(
          list,
          ({ c, idx }) =>
            '<a href="' + urlOf(c.id) + '"><small>' + pad2(idx + 1) + '</small><span>' + escapeText(c.name) + '</span></a>'
        ) +
        '</details>'
      );
    });

  let currentId = '';
  let observer = null;

  const closeRail = () => document.body.classList.remove('open');

  function resolveTarget(hash) {
    const raw = (hash || '').replace(/^#/, '');
    if (!raw || raw === 'home') return { pageId: 'home', secId: '' };
    // 旧锚点兼容
    const legacyKey = raw.split('-')[0];
    if (legacyMap[legacyKey]) return { pageId: legacyMap[legacyKey], secId: '' };
    // 新锚点（支持章内锚点 s04-sec1）
    const base = raw.split('-')[0];
    const found = pages.find((p) => p.id === base);
    if (found) return { pageId: found.id, secId: raw.includes('-') ? raw : '' };
    return { pageId: 'home', secId: '' };
  }

  function render() {
    const { pageId, secId } = resolveTarget(location.hash);
    closeRail();

    if (currentId !== pageId) {
      currentId = pageId;
      const idx = pages.findIndex((p) => p.id === pageId);
      const pg = pages[idx];
      document.title = (idx > 0 ? pg.name + ' · ' : '') + title;

      const prevHtml =
        idx > 0 ? link('←　' + pages[idx - 1].name, urlOf(pages[idx - 1].id)) : '<span></span>';
      const nextHtml =
        idx < pages.length - 1
          ? link(pages[idx + 1].name + '　→', urlOf(pages[idx + 1].id))
          : link('返回执行摘要 ↑', '#home');

      $('#content').innerHTML = pg.html + '<footer>' + prevHtml + nextHtml + '</footer>';
      $('#crumb').textContent =
        idx > 0 ? parts[pg.part] + '　/　第 ' + pad2(idx) + ' 章 · ' + pg.name : '执行摘要与全书导览';

      // 更新左侧激活项并自动展开所在篇章
      arr('#chapters a').forEach((a) => a.removeAttribute('aria-current'));
      const activeLink = $('#chapters a[href="' + urlOf(pageId) + '"]');
      if (activeLink) {
        activeLink.setAttribute('aria-current', 'page');
        const parentDet = activeLink.closest('details');
        if (parentDet) parentDet.open = true;
        else {
          const firstDet = $('#chapters details');
          if (firstDet) firstDet.open = true;
        }
        const railNav = $('#chapters');
        railNav.scrollTop += activeLink.getBoundingClientRect().top - railNav.getBoundingClientRect().top - 150;
      }

      // 渲染右侧本章目录
      const heads = arr('#content article h2');
      $('#local').innerHTML =
        '<small>本章导览</small>' +
        link(pg.name, urlOf(pageId)) +
        mapJoin(heads, (el, i) => {
          el.id = pageId + '-sec' + i;
          return link(el.textContent, '#' + el.id);
        }) +
        '<hr>' +
        link('15 项 Skill 目录 ↗', '#s11') +
        link('六岗能力矩阵 ↗', '#s14') +
        link('20 题在线确认表 ↗', '#s20-sec4') +
        link('常用系统地址 ↗', '#s21') +
        link('故障排错手册 ↗', '#s22');

      if ($('#surveyApp')) hydrateSurveyForm(document, false);

      if (observer) observer.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              arr('#local a').forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id));
            }
          }
        },
        { rootMargin: '-8% 0px -65% 0px' }
      );
      heads.forEach((h) => observer.observe(h));
    }

    if (secId) {
      const targetEl = document.getElementById(secId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);

  // 点击交互：试算器重置、抽屉、搜索关闭
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a && a.hash) {
      if (a.hash === location.hash) render();
      const dlg = $('#searchDialog');
      if (dlg && dlg.open) dlg.close();
      closeRail();
    }
    if (!e.target.closest('#printer')) {
      const pr = $('#printer');
      if (pr) pr.open = false;
    }
    if (e.target.matches('.calc button')) {
      const box = e.target.closest('.calc');
      const vals = [100, 20, 76];
      arr('input', box).forEach((inp, i) => (inp.value = vals[i]));
      $('output', box).textContent = '参与分母 80 盏　→　76 ÷ 80 = 95%';
      return;
    }

    // 在线确认表：模块筛选切换
    const pill = e.target.closest('[data-sv-group]');
    if (pill) {
      surveyFilter.group = pill.dataset.svGroup;
      applySurveyFilter(document);
      return;
    }

    // 在线确认表：清除单题已选
    const clearOne = e.target.closest('[data-sv-clear]');
    if (clearOne) {
      const qid = clearOne.dataset.svClear;
      const state = loadSurveyState();
      if (state.answers[qid]) {
        delete state.answers[qid].choice;
        if (!state.answers[qid].note) delete state.answers[qid];
        saveSurveyState(state);
      }
      hydrateSurveyForm(document, false);
      setSurveyToast('已清除 Q' + qid + ' 的选项 · ' + nowClock());
      return;
    }

    // 在线确认表：复制 / 导出 / 清空草稿
    const actBtn = e.target.closest('[data-sv-act]');
    if (actBtn) {
      const act = actBtn.dataset.svAct;
      const state = loadSurveyState();
      const onlyAnswered = Boolean($('#svOnlyAnswered')?.checked);
      const list = getExportQuestions(state, onlyAnswered);
      const stamp = (state.meta.date || todayISO()).replaceAll('-', '');
      const who = (state.meta.responder || '').trim().replace(/[\\/:*?"<>|\s]+/g, '');
      const suffix = (who ? '-' + who : '') + '-' + stamp;

      if (act === 'reset') {
        if (!window.confirm('确认清空本机已填写的全部 20 题草稿与姓名信息吗？此操作无法撤销。')) return;
        try {
          localStorage.removeItem(SURVEY_KEY);
        } catch (_) {}
        surveyFilter.group = 'all';
        surveyFilter.onlyPending = false;
        hydrateSurveyForm(document, false);
        setSurveyToast('已清空本地草稿', 'warn');
        return;
      }

      if (onlyAnswered && !list.length) {
        setSurveyToast('当前尚未填写任何题目，请先勾选至少一题（或取消勾选“导出仅含已填题”）', 'warn');
        return;
      }

      if (act === 'copy') {
        const md = buildSurveyMarkdown(state, onlyAnswered);
        copyTextSafe(md)
          .then(() => {
            const doneCnt = survey.questions.filter((q) => Boolean(state.answers[q.id]?.choice)).length;
            setSurveyToast('已复制 ' + list.length + ' 题结果（其中已确认 ' + doneCnt + ' 题），可直接粘贴到企微/微信群', 'ok');
          })
          .catch(() => {
            setSurveyToast('浏览器限制剪贴板访问，请改点右侧“导出 Markdown”按钮', 'warn');
          });
      } else if (act === 'md') {
        const md = buildSurveyMarkdown(state, onlyAnswered);
        downloadText('照明业务口径确认结果' + suffix + '.md', md, 'text/markdown;charset=utf-8');
        setSurveyToast('已导出 Markdown 文件（共 ' + list.length + ' 题）', 'ok');
      } else if (act === 'csv') {
        const csv = buildSurveyCsv(state, onlyAnswered);
        downloadText('照明业务口径确认结果' + suffix + '.csv', csv, 'text/csv;charset=utf-8');
        setSurveyToast('已导出 Excel 表格文件 .csv（共 ' + list.length + ' 题）', 'ok');
      }
    }
  });

  $('.mobile').addEventListener('click', () => document.body.classList.toggle('open'));
  $('#mask').addEventListener('click', closeRail);

  // 亮灯率试算、在线确认表草稿保存与列表即时筛选
  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-sv-meta]')) {
      const state = loadSurveyState();
      state.meta[e.target.dataset.svMeta] = e.target.value;
      saveSurveyState(state);
      setSurveyToast('填写信息已自动暂存 · ' + nowClock());
      return;
    }

    if (e.target.matches('[data-sv-note]')) {
      const qid = e.target.dataset.svNote;
      const state = loadSurveyState();
      state.answers[qid] = state.answers[qid] || {};
      state.answers[qid].note = e.target.value;
      if (!state.answers[qid].choice && !state.answers[qid].note) delete state.answers[qid];
      saveSurveyState(state);
      const card = e.target.closest('.sv-card');
      const hasChoice = Boolean(state.answers[qid]?.choice);
      const hasNote = Boolean(e.target.value.trim());
      if (card) {
        card.classList.toggle('has-note', !hasChoice && hasNote);
        const badge = $('[data-sv-badge="' + qid + '"]', card);
        if (badge && !hasChoice) badge.textContent = hasNote ? '待选口径（已填备注）' : '待确认';
      }
      setSurveyToast('Q' + qid + ' 备注已自动暂存 · ' + nowClock());
      return;
    }

    const calcBox = e.target.closest('.calc');
    if (calcBox) {
      const [plan, excl, lit] = arr('input', calcBox).map((v) => v.valueAsNumber);
      const out = $('output', calcBox);
      if (![plan, excl, lit].every((n) => Number.isSafeInteger(n) && n >= 0) || plan < excl || lit > plan - excl) {
        out.textContent = '请核对输入：排除数不能大于计划数，实际亮灯数不能大于参与分母';
      } else if (plan === 0) {
        out.textContent = '当日无计划应亮灯数，不计算亮灯率';
      } else if (plan === excl) {
        out.textContent = '全部灯具被规则排除（参与分母为 0），不计算比例';
      } else {
        const denom = plan - excl;
        const pct = Number(((100 * lit) / denom).toFixed(2));
        out.textContent = '参与分母 ' + denom + ' 盏　→　' + lit + ' ÷ ' + denom + ' = ' + pct + '%';
      }
      return;
    }

    const filterBox = e.target.closest('.filter');
    if (filterBox) {
      const q = ($('input', filterBox)?.value || '').trim().toLowerCase();
      const sel = $('select', filterBox)?.value || '';
      const rows = arr('tbody tr, details.fold, section.sample', filterBox);
      let shown = 0;
      rows.forEach((row) => {
        if (row.matches('section.sample')) {
          const roleOk = !sel || row.dataset.role === sel;
          let innerShown = 0;
          arr('tbody tr', row).forEach((tr) => {
            const ok = roleOk && (!q || tr.textContent.toLowerCase().includes(q));
            tr.hidden = !ok;
            if (ok) innerShown++;
          });
          row.hidden = innerShown === 0;
          shown += innerShown;
          return;
        }
        if (row.closest('section.sample')) return;
        const text = row.textContent.toLowerCase();
        const ok = (!q || text.includes(q)) && (!sel || row.textContent.includes(sel));
        row.hidden = !ok;
        if (ok) shown++;
      });
      const tip = $('.filters small', filterBox);
      if (tip) tip.textContent = q || sel ? '匹配 ' + shown + ' 条' : '';
    }
  });

  // 在线确认表：单选与筛选复选框变更
  document.addEventListener('change', (e) => {
    if (e.target.matches('input[data-sv-q]')) {
      const qid = e.target.dataset.svQ;
      const state = loadSurveyState();
      state.answers[qid] = state.answers[qid] || {};
      state.answers[qid].choice = e.target.value;
      saveSurveyState(state);
      hydrateSurveyForm(document, false);
      setSurveyToast('Q' + qid + ' 已确认并自动暂存 · ' + nowClock(), 'ok');
      return;
    }
    if (e.target.matches('#svOnlyPending')) {
      surveyFilter.onlyPending = e.target.checked;
      applySurveyFilter(document);
    }
  });

  // 全文搜索（⌘K / Ctrl+K）
  const dlg = $('#searchDialog');
  const searchInput = $('#searchInput');
  const hitsEl = $('#hits');
  const hitCountEl = $('#hitCount');

  function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      hitCountEl.textContent = '输入任意业务词、Skill 名、工号、规范或仓库名（支持 ⌘K 随时呼出）';
      hitsEl.innerHTML = mapJoin(
        [
          ['s01', '从一个分母说起：亮灯率口径与跨部门断点'],
          ['s05', '知识库怎么用：内网知识站、蜂巢工作台与企微群三种入口'],
          ['s10', '内存直传突破：告别大模型手抄明细出错'],
          ['s11', '15 项启用企业 Skill 完整复用目录'],
          ['s14', '10 条工作规范全文与六岗能力矩阵'],
          ['s15', '五大高频场景“重构前后”对比与 48 个实测问法'],
          ['s18', '四大业务资产仓库分工与跨仓流转'],
          ['s20-sec4', '20 项照明业务口径在线确认表（支持在线勾选与导出）'],
          ['s21', '常用系统访问地址与故障排错手册']
        ],
        ([id, desc]) => '<a href="' + urlOf(id) + '"><strong>' + escapeText(desc) + '</strong><span>推荐快捷直达</span></a>'
      );
      return;
    }
    const found = [];
    for (const item of plainIndex) {
      const lower = item.text.toLowerCase();
      const pos = lower.indexOf(q);
      if (pos >= 0) {
        const start = Math.max(0, pos - 38);
        const end = Math.min(item.text.length, pos + q.length + 78);
        const snippet = (start > 0 ? '…' : '') + item.text.slice(start, end) + (end < item.text.length ? '…' : '');
        const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        const highlighted = escapeText(snippet).replace(re, '<mark>$1</mark>');
        found.push(
          '<a href="' +
            urlOf(item.id) +
            '"><strong>' +
            escapeText(item.name) +
            '　<small style="color:#9a5a06">' +
            escapeText(item.partLabel) +
            '</small></strong><span>' +
            highlighted +
            '</span></a>'
        );
      }
    }
    hitCountEl.textContent = '共找到 ' + found.length + ' 个相关章节';
    hitsEl.innerHTML = found.length
      ? found.join('')
      : '<p style="padding:20px 6px;color:#64707d">未找到包含“' + escapeText(q) + '”的内容，试试换一个业务词或英文标识。</p>';
  }

  function openSearch() {
    dlg.showModal();
    searchInput.focus();
    searchInput.select();
    runSearch();
  }

  arr('.find').forEach((btn) => btn.addEventListener('click', openSearch));
  $('#close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  searchInput.addEventListener('input', runSearch);
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  // 单章打印 & 整份打印
  function doPrint(allPages) {
    $('#printer').open = false;
    let paper = $('#paper');
    if (!paper) {
      paper = document.createElement('div');
      paper.id = 'paper';
      document.body.appendChild(paper);
    }
    paper.innerHTML = allPages ? pages.map((p) => p.html).join('') : ($('#content article')?.outerHTML || '');
    arr('#paper details').forEach((d) => (d.open = true));
    if ($('#paper #surveyApp')) hydrateSurveyForm(paper, true);
    window.print();
  }
  $('#one').addEventListener('click', () => doPrint(false));
  $('#all').addEventListener('click', () => doPrint(true));

  render();
})();
