(() => {
  'use strict';

  const pages = [...document.querySelectorAll('.page-view')];
  const navLinks = [...document.querySelectorAll('.sidenav-link')];
  const topProgress = document.getElementById('topProgress');
  const prevBtn = document.getElementById('btnPrevPage');
  const nextBtn = document.getElementById('btnNextPage');
  const prevLabel = document.getElementById('prevPageLabel');
  const nextLabel = document.getElementById('nextPageLabel');
  const pagerIndicator = document.getElementById('pagerIndicator');
  const modeToggle = document.getElementById('btnModeToggle');
  const printBtn = document.getElementById('btnPrint');
  const menuBtn = document.getElementById('btnMenu');
  const sidenav = document.getElementById('sidenav');

  let currentPageIdx = 0;
  let allMode = false;

  function closeMobileNav() {
    if (sidenav) sidenav.classList.remove('is-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  function showPage(idx, { scrollTop = true, updateHash = true } = {}) {
    const safeIdx = Math.max(0, Math.min(pages.length - 1, idx));
    currentPageIdx = safeIdx;
    const activePage = pages[safeIdx];
    const activeId = activePage.id;

    pages.forEach((p, i) => p.classList.toggle('is-active', i === safeIdx));
    navLinks.forEach((link, i) => {
      const on = i === safeIdx;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    if (topProgress) {
      topProgress.innerHTML = `第 <strong>${safeIdx + 1}</strong> / ${pages.length} 页 · ${activePage.dataset.title || ''}`;
    }
    if (pagerIndicator) {
      pagerIndicator.textContent = `${safeIdx + 1} / ${pages.length}`;
    }
    if (prevBtn && prevLabel) {
      prevBtn.disabled = safeIdx === 0;
      prevLabel.textContent = safeIdx > 0 ? pages[safeIdx - 1].dataset.title : '已是第一页';
    }
    if (nextBtn && nextLabel) {
      nextBtn.disabled = safeIdx === pages.length - 1;
      nextLabel.textContent = safeIdx < pages.length - 1 ? pages[safeIdx + 1].dataset.title : '已是最后一页';
    }

    if (updateHash && location.hash !== `#${activeId}`) {
      history.pushState(null, '', `#${activeId}`);
    }
    closeMobileNav();
    if (scrollTop) {
      if (allMode) {
        activePage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showPage(currentPageIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showPage(currentPageIdx + 1));

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      allMode = !allMode;
      document.body.classList.toggle('mode-all', allMode);
      modeToggle.setAttribute('aria-pressed', String(allMode));
      modeToggle.textContent = allMode ? '切回分页阅读' : '整页连读';
      if (allMode) {
        resetFilters();
      } else {
        const current = pages.filter(el => el.getBoundingClientRect().top <= 120).pop();
        if (current) currentPageIdx = pages.indexOf(current);
      }
      const target = document.getElementById(location.hash.slice(1));
      if (pages[currentPageIdx].contains(target) && target?.matches('details.q-item')) {
        navigateToHash(location.hash);
      } else {
        renderQuestions();
        showPage(currentPageIdx);
      }
    });
  }

  if (menuBtn && sidenav) {
    menuBtn.addEventListener('click', () => {
      const open = !sidenav.classList.contains('is-open');
      sidenav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (!sidenav.contains(e.target) && !menuBtn.contains(e.target)) closeMobileNav();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // 30 题逐题筛选 + 每页 10 题子分页
  const PAGE_SIZE = 10;
  const items = [...document.querySelectorAll('details.q-item')];
  const typeBtns = [...document.querySelectorAll('[data-type-filter]')];
  const verdictSel = document.getElementById('verdictFilter');
  const toggleBtn = document.getElementById('btnToggleAll');
  const countEl = document.getElementById('filterCount');
  const subPager = document.getElementById('subPager');

  let matchedItems = [...items];
  let qPage = 1;

  function renderSubPager() {
    if (!subPager) return;
    const totalPages = Math.max(1, Math.ceil(matchedItems.length / PAGE_SIZE));
    if (qPage > totalPages) qPage = totalPages;
    subPager.replaceChildren();
    if (allMode || totalPages <= 1) return;

    const addBtn = (label, targetPage, { disabled = false, current = false } = {}) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.disabled = disabled;
      if (current) b.className = 'is-current';
      b.addEventListener('click', () => {
        qPage = targetPage;
        if (location.hash.startsWith('#question-')) history.replaceState(null, '', '#items');
        renderQuestions();
        document.getElementById('filterBar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      subPager.append(b);
    };

    addBtn('上一页', qPage - 1, { disabled: qPage === 1 });
    for (let p = 1; p <= totalPages; p++) {
      addBtn(`第 ${p} 页`, p, { current: p === qPage });
    }
    addBtn('下一页', qPage + 1, { disabled: qPage === totalPages });
  }

  function renderQuestions() {
    const total = matchedItems.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (qPage > totalPages) qPage = totalPages;
    const start = (qPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    const visibleSet = new Set(allMode ? matchedItems : matchedItems.slice(start, end));

    for (const item of items) {
      item.hidden = !visibleSet.has(item);
    }
    if (countEl) {
      if (allMode && total) {
        countEl.textContent = `连读模式 · 共显示 ${total} 题`;
      } else if (total === 0) {
        countEl.textContent = '当前筛选条件下暂无匹配题目';
      } else {
        const shownTo = Math.min(end, total);
        countEl.textContent = `共匹配 ${total} 题，当前显示第 ${start + 1}–${shownTo} 题（第 ${qPage}/${totalPages} 页）`;
      }
    }
    syncToggle();
    renderSubPager();
  }

  function syncToggle() {
    if (!toggleBtn) return;
    const visible = items.filter(i => !i.hidden);
    toggleBtn.disabled = !visible.length;
    toggleBtn.textContent = (visible.length && visible.every(i => i.open) ? '收起' : '展开') + (allMode ? '全部匹配题' : '本页全部');
  }
  items.forEach(item => item.addEventListener('toggle', syncToggle));

  function resetFilters() {
    if (verdictSel) verdictSel.value = '';
    typeBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0)));
    applyFilter({ resetPage: false });
  }

  function applyFilter({ resetPage = true } = {}) {
    const activeBtn = typeBtns.find(b => b.getAttribute('aria-pressed') === 'true');
    const typeVal = activeBtn ? activeBtn.dataset.typeFilter : '';
    const verdictVal = verdictSel ? verdictSel.value : '';
    matchedItems = items.filter(item =>
      (!typeVal || item.dataset.type === typeVal) &&
      (!verdictVal || item.dataset.verdict === verdictVal || (item.dataset.flag || '').includes(verdictVal))
    );
    if (resetPage) {
      qPage = 1;
      if (!allMode && location.hash.startsWith('#question-') && pages[currentPageIdx]?.id === 'items') {
        history.replaceState(null, '', '#items');
      }
    }
    renderQuestions();
  }

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilter({ resetPage: true });
    });
  });
  if (verdictSel) verdictSel.addEventListener('change', () => applyFilter({ resetPage: true }));
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const open = items.some(i => !i.hidden && !i.open);
      items.filter(i => !i.hidden).forEach(i => { i.open = open; });
      syncToggle();
    });
  }
  applyFilter({ resetPage: true });

  // 跨页锚点跳转（兼容原12章旧锚点别名 + #question-XX 直达对应子页并展开）
  function navigateToHash(rawHash, { smooth = true } = {}) {
    const key = (rawHash || '').replace(/^#/, '');
    const aliases = new Map(Object.entries({
      start: 'results',
      cost: 'speed',
      detours: 'changes',
      check: 'roles',
      records: 'items',
      top: 'overview'
    }));
    const id = aliases.get(key) || key;
    if (!id) {
      showPage(0, { scrollTop: false, updateHash: false });
      return;
    }
    const pageIdx = pages.findIndex(p => p.id === id);
    if (pageIdx >= 0) {
      showPage(pageIdx, { scrollTop: smooth, updateHash: false });
      return;
    }
    const target = document.getElementById(id);
    if (target && target.matches('details.q-item')) {
      const itemsPageIdx = pages.findIndex(p => p.id === 'items');
      if (itemsPageIdx >= 0) showPage(itemsPageIdx, { scrollTop: false, updateHash: false });
      resetFilters();
      const pos = matchedItems.indexOf(target);
      if (pos >= 0) {
        qPage = Math.floor(pos / PAGE_SIZE) + 1;
        renderQuestions();
      }
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }));
      return;
    }
    if (target) {
      const owner = target.closest('.page-view');
      if (owner) showPage(pages.indexOf(owner), { scrollTop: false, updateHash: false });
      if (target.matches('details')) target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }));
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    if (location.hash !== href) history.pushState(null, '', href);
    navigateToHash(href, { smooth: true });
  });

  window.addEventListener('hashchange', () => navigateToHash(location.hash, { smooth: true }));
  navigateToHash(location.hash, { smooth: false });

  // 交互式同速等待估算器（扣除可测生成时间后的毫秒数 + 输出Token）
  const timeDataEl = document.getElementById('time-data');
  const tpsInput = document.getElementById('tps');
  const rateOut = document.getElementById('rate');
  const speedBtns = [...document.querySelectorAll('[data-speed]')];
  const speedTracks = [...document.querySelectorAll('[data-time]')];

  if (timeDataEl && tpsInput && speedTracks.length) {
    const pairs = JSON.parse(timeDataEl.textContent);
    const updateTps = () => {
      const speed = Number(tpsInput.value);
      if (rateOut) rateOut.textContent = String(speed);
      speedBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.speed === String(speed))));
      const medians = speedTracks.map(el => {
        const list = (pairs[el.dataset.time] || []).map(([ms, tokens]) => ms / 1000 + tokens / speed).sort((a, b) => a - b);
        const mid = list.length / 2;
        return (list[mid - 1] + list[mid]) / 2;
      });
      const scale = Math.ceil(Math.max(...medians) / 5) * 5;
      speedTracks.forEach((el, idx) => {
        const bar = el.querySelector('b');
        const val = el.querySelector('strong');
        if (bar) bar.style.width = `${(medians[idx] / scale * 100).toFixed(2)}%`;
        if (val) val.textContent = `${medians[idx].toFixed(2)} 秒`;
      });
    };
    tpsInput.addEventListener('input', updateTps);
    speedBtns.forEach(b => b.addEventListener('click', () => {
      tpsInput.value = b.dataset.speed;
      updateTps();
    }));
    updateTps();
  }

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileNav();
  });

  // 打印前临时展开全部折叠项与 30 题
  let savedPrint = [];
  window.addEventListener('beforeprint', () => {
    savedPrint = [...document.querySelectorAll('details')].map(el => [el, el.hidden, el.open]);
    savedPrint.forEach(([el]) => { el.hidden = false; el.open = true; });
  });
  window.addEventListener('afterprint', () => {
    savedPrint.forEach(([el, hidden, open]) => { el.hidden = hidden; el.open = open; });
  });
})();
