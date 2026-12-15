// 顶栏与正文共用同一组页面。旧链接仍定位到页内的原章节或选项卡。
(() => {
  const pages = [...document.querySelectorAll('main > [data-page]')];
  const contents = document.getElementById('contents');
  const printIndex = document.querySelector('.print-index');
  const pager = document.querySelector('.pager');
  const previous = pager.querySelector('[rel=prev]');
  const next = pager.querySelector('[rel=next]');
  const title = document.title;
  let current = 0;

  const links = pages.map(page => {
    const link = document.createElement('a');
    link.href = '#' + page.id;
    link.textContent = page.dataset.page;
    contents.append(link);
    const sections = page.querySelectorAll('.ch');
    if (sections.length) {
      const column = document.createElement('div');
      const label = document.createElement('strong');
      label.textContent = page.dataset.page;
      column.append(label);
      for (const section of sections) {
        const entry = document.createElement('a');
        entry.href = '#' + section.id;
        entry.textContent = section.querySelector('.kicker small').textContent;
        column.append(entry);
      }
      printIndex.append(column);
    }
    for (const heading of page.querySelectorAll('h1, .section-head h2')) heading.tabIndex = -1;
    return link;
  });

  function select(group, button) {
    for (const option of group.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === button));
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
    }
  }
  for (const group of document.querySelectorAll('.tabs')) {
    for (const button of group.querySelectorAll('button')) {
      button.addEventListener('click', () => select(group, button));
    }
  }

  function render(initial) {
    const target = document.getElementById(location.hash.slice(1));
    current = Math.max(0, pages.findIndex(page => page.contains(target)));
    const page = pages[current];
    pages.forEach((item, i) => {
      item.hidden = current !== i;
      if (i === current) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    });

    const section = target?.closest('.ch');
    const detail = target?.closest('[aria-live] > [id]');
    if (detail) {
      const option = [...section.querySelectorAll('.tabs button')].find(b => b.getAttribute('aria-controls') === detail.id);
      if (option) select(option.closest('.tabs'), option);
    }
    document.title = current ? page.dataset.page + ' · ' + title : title;
    pager.hidden = current === 0;
    if (current) {
      const before = pages[current - 1];
      const after = pages[current + 1] || pages[0];
      previous.href = '#' + before.id;
      previous.querySelector('span').textContent = before.dataset.page;
      next.href = '#' + after.id;
      next.querySelector('span').textContent = current === pages.length - 1 ? '返回概览' : after.dataset.page;
      pager.querySelector('.position').textContent = (current + 1) + ' / ' + pages.length;
    }
    if (!initial) (section || page).querySelector('h1,h2').focus({preventScroll:true});
    if (detail) detail.scrollIntoView({block:'center'});
    else if (section && section !== page.firstElementChild) section.scrollIntoView({block:'start'});
    else window.scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && anchor.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      render(false);
    }
  });
  window.addEventListener('hashchange', () => render(false));
  document.getElementById('print').addEventListener('click', () => window.print());
  document.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented ||
        event.target.closest('input,textarea,select,button,[contenteditable]')) return;
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (direction && pages[current + direction]) {
      event.preventDefault();
      location.hash = pages[current + direction].id;
    }
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  render(true);
})();
