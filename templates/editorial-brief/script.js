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
})();
