(() => {
  'use strict';

  const printBtn = document.getElementById('btnPrint');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // 会中决策点选标记
  document.querySelectorAll('[data-vote-group]').forEach(group => {
    const pills = [...group.querySelectorAll('.vote-pill')];
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.toggle('is-picked', p === pill));
      });
    });
  });

  // 顶部导航随滚动高亮
  const navLinks = [...document.querySelectorAll('.top-nav a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length > 0) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
      }
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // 30 题逐题筛选与展开收起
  const items = [...document.querySelectorAll('details.q-item')];
  const typeBtns = [...document.querySelectorAll('[data-type-filter]')];
  const verdictSel = document.getElementById('verdictFilter');
  const toggleBtn = document.getElementById('btnToggleAll');
  const countEl = document.getElementById('filterCount');

  function applyFilter() {
    const activeBtn = typeBtns.find(b => b.getAttribute('aria-pressed') === 'true');
    const typeVal = activeBtn ? activeBtn.dataset.typeFilter : '';
    const verdictVal = verdictSel ? verdictSel.value : '';
    let visible = 0;
    for (const item of items) {
      const show = (!typeVal || item.dataset.type === typeVal) && (!verdictVal || item.dataset.verdict === verdictVal);
      item.hidden = !show;
      if (show) visible += 1;
    }
    if (countEl) {
      countEl.textContent = `当前显示 ${visible} / ${items.length} 题（点击任意一行可展开完整问题、双方摘要与评分明细）`;
    }
    if (toggleBtn) toggleBtn.textContent = '展开当前全部';
  }

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilter();
    });
  });
  if (verdictSel) verdictSel.addEventListener('change', applyFilter);
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const open = toggleBtn.textContent === '展开当前全部';
      items.filter(i => !i.hidden).forEach(i => { i.open = open; });
      toggleBtn.textContent = open ? '收起当前全部' : '展开当前全部';
    });
  }
  applyFilter();

  // 页内题号锚点跳转自动展开
  function openHashTarget() {
    const id = location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target && target.matches('details.q-item')) {
      if (verdictSel) verdictSel.value = '';
      if (typeBtns[0]) typeBtns[0].click();
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }
  window.addEventListener('hashchange', openHashTarget);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#question-"]');
    if (link && link.getAttribute('href') === location.hash) openHashTarget();
  });
  openHashTarget();

  // 打印前自动展开全部 30 题
  let printState = [];
  window.addEventListener('beforeprint', () => {
    printState = items.map(i => [i.hidden, i.open]);
    items.forEach(i => { i.hidden = false; i.open = true; });
  });
  window.addEventListener('afterprint', () => {
    items.forEach((i, idx) => {
      if (printState[idx]) [i.hidden, i.open] = printState[idx];
    });
  });
})();
