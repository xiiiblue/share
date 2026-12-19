(() => {
  'use strict';
  const id = key => document.getElementById(key);
  const all = selector => [...document.querySelectorAll(selector)];
  const chapters = all('.page-view');
  const links = all('.sidenav-link');
  const menu = id('btnMenu');
  const contents = id('sidenav');
  const mode = id('btnModeToggle');
  const questions = all('details.q-item');
  const types = all('[data-type-filter]');
  const verdict = id('verdictFilter');
  const expand = id('btnToggleAll');
  const pageSize = 10;
  let current = 0, continuous = false, printing = false;
  let page = 1, matches = questions;

  function openMenu(open) {
    contents.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => openMenu(!contents.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (!contents.contains(event.target) && !menu.contains(event.target)) openMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && contents.classList.contains('is-open')) {
      openMenu(false);
      menu.focus();
    }
  });

  function buttonText() {
    const shown = questions.filter(q => !q.hidden);
    expand.disabled = !shown.length;
    expand.textContent = (shown.length && shown.every(q => q.open) ? '收起' : '展开') + (continuous ? '全部匹配题' : '本页全部');
  }
  questions.forEach(q => q.addEventListener('toggle', buttonText));
  expand.addEventListener('click', () => {
    const open = questions.some(q => !q.hidden && !q.open);
    questions.filter(q => !q.hidden).forEach(q => { q.open = open; });
    buttonText();
  });
  function updateList() {
    const start = continuous ? 0 : (page - 1) * pageSize;
    const end = continuous ? matches.length : Math.min(start + pageSize, matches.length);
    const shown = new Set(matches.slice(start, end));
    questions.forEach(q => { q.hidden = !shown.has(q); });
    id('noHits').hidden = matches.length !== 0;
    id('filterCount').textContent = '共' + matches.length + '题' +
      (matches.length && !continuous ? ' · 第' + (start + 1) + '至' + end + '题' : '');
    buttonText();
    const amount = Math.ceil(matches.length / pageSize);
    const pager = id('subPager');
    pager.replaceChildren();
    if (amount < 2 || continuous) return;
    function link(title, n, active = false) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = title;
      b.disabled = n < 1 || n > amount;
      if (active) {
        b.setAttribute('aria-current','page');
        b.className = 'is-current';
      }
      b.addEventListener('click', () => {
        page = n;
        resetItemHash();
        updateList();
        id('filters').scrollIntoView({block:'start'});
      });
      pager.append(b);
    }
    link('上一页',page-1);
    for (let n=1; n<=amount; n++) link(n+'',n,n===page);
    link('下一页',page+1);
  }
  function resetItemHash() {
    if (location.hash.startsWith('#question-')) history.replaceState(null, '', '#items');
  }
  function filter(type, clear = false) {
    if (clear) verdict.value = '';
    types.forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.typeFilter === type)));
    matches = questions.filter(q => (!type || q.dataset.type === type) &&
      (!verdict.value || q.dataset.verdict === verdict.value || q.dataset.flag.includes(verdict.value)));
    page = 1;
    updateList();
  }
  types.forEach(b => b.addEventListener('click', () => {
    resetItemHash();
    filter(b.dataset.typeFilter);
  }));
  verdict.addEventListener('change', () => {
    resetItemHash();
    filter(types.find(t => t.getAttribute('aria-pressed') === 'true').dataset.typeFilter);
  });
  id('clear').addEventListener('click', () => filter('', true));

  function checkWidths() {
    all('.table-wrap').forEach(node => {
      if (!node.clientWidth) return;
      const wide = node.scrollWidth > node.clientWidth + 1;
      node.classList.toggle('scroll-table',wide);
      node.tabIndex = wide ? 0 : -1;
    });
  }
  all('details.extra').forEach(d => d.addEventListener('toggle',checkWidths));
  window.addEventListener('resize', checkWidths);

  function show(n) {
    current = n;
    chapters.forEach((el,i) => el.classList.toggle('is-active', i===n));
    links.forEach((el,i) => {
      el.classList.toggle('is-active', i===n);
      if (i === n) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    const link = links[n];
    if (link.offsetTop < contents.scrollTop) contents.scrollTop = Math.max(0, link.offsetTop - 12);
    if (link.offsetTop + link.offsetHeight > contents.scrollTop + contents.clientHeight)
      contents.scrollTop = link.offsetTop + link.offsetHeight - contents.clientHeight + 12;
    id('topProgress').innerHTML = '第 <strong>'+(n+1)+'</strong> / '+chapters.length+' 页 · '+chapters[n].dataset.title;
    id('pagerIndicator').textContent = (n+1)+' / '+chapters.length;
    id('btnPrevPage').disabled = n===0;
    id('btnNextPage').disabled = n===chapters.length-1;
    id('prevPageLabel').textContent = chapters[n-1]?.dataset.title || '已是第一页';
    id('nextPageLabel').textContent = chapters[n+1]?.dataset.title || '已是最后一页';
    checkWidths();
  }
  function go(hash, push = true, focus = true) {
    let target = id(hash.replace(/^#/,'')) || chapters[0];
    const chapter = target.closest('.page-view') || chapters[0];
    if (push && location.hash !== hash) history.pushState(null,'',hash);
    if (target.matches('details.q-item')) {
      filter('',true);
      page = 1 + Math.floor(questions.indexOf(target) / pageSize);
      updateList();
    }
    if (target.matches('details')) target.open = true;
    openMenu(false);
    show(chapters.indexOf(chapter));
    if (focus) {
      const heading = target.querySelector('summary,h1,h2,h3');
      if (heading) {
        if (!heading.matches('summary')) heading.tabIndex = -1;
        heading.focus({preventScroll:true});
      }
    }
    if (chapter === target && !continuous) window.scrollTo(0,0);
    else target.scrollIntoView({block:'start'});
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(a.hash);
  });
  id('btnPrevPage').addEventListener('click',() => go('#'+chapters[current-1].id));
  id('btnNextPage').addEventListener('click',() => go('#'+chapters[current+1].id));
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', () => go(location.hash,false));
  function readingChapter() {
    // 以正文上方的阅读位置判断章节，顶栏和章节间距会随屏宽变化。
    const line = Math.min(210, Math.max(145, innerHeight * 0.23));
    return Math.max(0, chapters.findLastIndex(p => p.getBoundingClientRect().top <= line));
  }
  mode.addEventListener('click', () => {
    // 滚动后立即切换时，目录可能要到下一帧才更新。
    const here = continuous ? readingChapter() : current;
    const anchor = id(location.hash.slice(1));
    const question = anchor?.matches('details.q-item[open]') && chapters[here].contains(anchor) ? anchor : null;
    continuous = !continuous;
    document.body.classList.toggle('mode-all', continuous);
    mode.textContent = continuous ? '分页阅读' : '整页连读';
    mode.setAttribute('aria-pressed', String(continuous));
    filter('',true);
    go('#' + (question || chapters[here]).id);
  });
  let checkScroll;
  window.addEventListener('scroll', () => {
    if (!continuous || printing || checkScroll) return;
    checkScroll = requestAnimationFrame(() => {
      checkScroll = null;
      if (!continuous || printing) return;
      const active = readingChapter();
      if (active !== current) {
        show(active);
        history.replaceState(null, '', '#'+chapters[active].id);
      }
    });
  }, {passive:true});

  // 各行来自匿名计量表，记录已扣除可测生成时间后的毫秒数及对应的输出量。
  const pairs = JSON.parse(id('time-data').textContent);
  const rate = id('tps');
  function estimate() {
    const speed = Number(rate.value);
    id('rate').textContent = String(speed);
    all('[data-speed]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.speed === rate.value)));
    const tracks = all('[data-time]');
    const results = tracks.map(el => {
      const times = pairs[el.dataset.time].map(([ms,tokens]) => ms/1000 + tokens/speed).sort((a,b) => a-b);
      const mid = times.length / 2;
      return (times[mid-1] + times[mid])/2;
    });
    const scale = Math.ceil(Math.max(...results)/5)*5;
    tracks.forEach((el,i) => {
      el.querySelector('b').style.width = results[i] / scale * 100 + '%';
      el.querySelector('strong').textContent = results[i].toFixed(2) + '秒';
    });
  }
  rate.addEventListener('input', estimate);
  all('[data-speed]').forEach(b => b.addEventListener('click', () => {
    rate.value = b.dataset.speed;
    estimate();
  }));
  let before;
  window.addEventListener('beforeprint', () => {
    if (printing) return;
    printing = true;
    before = all('details').map(el => [el,el.hidden,el.open]);
    before.forEach(([el]) => { el.hidden = false; el.open = true; });
  });
  window.addEventListener('afterprint', () => {
    if (!printing) return;
    before.forEach(([el,hidden,open]) => { el.hidden = hidden; el.open = open; });
    printing = false;
    checkWidths();
  });
  id('btnPrint').addEventListener('click', () => window.print());
  filter('',true);
  estimate();
  go(location.hash,false,false);
})();
