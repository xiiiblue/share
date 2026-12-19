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

    if (updateHash && location.hash !== `#${activeId}` && !location.hash.startsWith('#question-')) {
      history.replaceState(null, '', `#${activeId}`);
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

  navLinks.forEach((link, i) => {
    link.addEventListener('click', e => {
      e.preventDefault();
      if (allMode) {
        pages[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
        showPage(i, { scrollTop: false, updateHash: true });
      } else {
        history.replaceState(null, '', `#${pages[i].id}`);
        showPage(i, { scrollTop: true, updateHash: false });
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => showPage(currentPageIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showPage(currentPageIdx + 1));

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      allMode = !allMode;
      document.body.classList.toggle('mode-all', allMode);
      modeToggle.setAttribute('aria-pressed', String(allMode));
      modeToggle.textContent = allMode ? '切回分页阅读' : '整页连读';
      if (!allMode) showPage(currentPageIdx, { scrollTop: true, updateHash: false });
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

  // 会中决策点选标记
  document.querySelectorAll('[data-vote-group]').forEach(group => {
    const pills = [...group.querySelectorAll('.vote-pill')];
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.toggle('is-picked', p === pill));
      });
    });
  });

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
    if (totalPages <= 1) return;

    const addBtn = (label, targetPage, { disabled = false, current = false } = {}) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.disabled = disabled;
      if (current) b.className = 'is-current';
      b.addEventListener('click', () => {
        qPage = targetPage;
        renderQuestions();
        document.getElementById('items')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    const visibleSet = new Set(matchedItems.slice(start, end));

    for (const item of items) {
      item.hidden = !visibleSet.has(item);
    }
    if (countEl) {
      if (total === 0) {
        countEl.textContent = '当前筛选条件下暂无匹配题目';
      } else {
        const shownTo = Math.min(end, total);
        countEl.textContent = `共匹配 ${total} 题，当前显示第 ${start + 1}–${shownTo} 题（第 ${qPage}/${totalPages} 页）`;
      }
    }
    if (toggleBtn) toggleBtn.textContent = '展开本页全部';
    renderSubPager();
  }

  function applyFilter({ resetPage = true } = {}) {
    const activeBtn = typeBtns.find(b => b.getAttribute('aria-pressed') === 'true');
    const typeVal = activeBtn ? activeBtn.dataset.typeFilter : '';
    const verdictVal = verdictSel ? verdictSel.value : '';
    matchedItems = items.filter(item =>
      (!typeVal || item.dataset.type === typeVal) &&
      (!verdictVal || item.dataset.verdict === verdictVal)
    );
    if (resetPage) qPage = 1;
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
      const open = toggleBtn.textContent === '展开本页全部';
      items.filter(i => !i.hidden).forEach(i => { i.open = open; });
      toggleBtn.textContent = open ? '收起本页全部' : '展开本页全部';
    });
  }
  applyFilter({ resetPage: true });

  // 跨页锚点跳转（既支持 #cases / #actions 等章节页，也支持 #question-P04 直达对应子页并展开）
  function navigateToHash(rawHash, { smooth = true } = {}) {
    const id = (rawHash || '').replace(/^#/, '');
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
      if (verdictSel) verdictSel.value = '';
      typeBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0)));
      applyFilter({ resetPage: false });
      const pos = matchedItems.indexOf(target);
      if (pos >= 0) {
        qPage = Math.floor(pos / PAGE_SIZE) + 1;
        renderQuestions();
      }
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }));
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    history.replaceState(null, '', href);
    navigateToHash(href, { smooth: true });
  });

  window.addEventListener('hashchange', () => navigateToHash(location.hash, { smooth: true }));
  navigateToHash(location.hash, { smooth: false });

  // 打印前临时展开全部 30 题
  let savedPrint = [];
  window.addEventListener('beforeprint', () => {
    savedPrint = items.map(i => [i.hidden, i.open]);
    items.forEach(i => { i.hidden = false; i.open = true; });
  });
  window.addEventListener('afterprint', () => {
    items.forEach((i, idx) => {
      if (savedPrint[idx]) [i.hidden, i.open] = savedPrint[idx];
    });
  });
})();
