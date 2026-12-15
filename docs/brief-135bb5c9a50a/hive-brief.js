// 每个带data-page的章节生成一个目录项。用原有锚点实现分页，保留章节直链和浏览器历史。
(() => {
  const pages = [...document.querySelectorAll('main > [data-page]')];
  const header = document.querySelector('.topbar');
  const menu = header.querySelector('.menu');
  const contents = document.getElementById('contents');
  const topics = header.querySelectorAll('.top-nav a');
  const pager = document.querySelector('.pager');
  const previous = pager.querySelector('[rel=prev]');
  const next = pager.querySelector('[rel=next]');
  const title = document.title;
  const num = n => String(n).padStart(2, '0');
  let current = 0;

  const links = pages.map((page, index) => {
    const link = document.createElement('a');
    link.href = '#' + page.id;
    link.dataset.num = index ? num(index) : '—';
    const counter = page.querySelector('.kicker > span');
    if (counter) counter.textContent = num(index);
    link.textContent = page.dataset.page;
    contents.append(link);
    const heading = page.querySelector('h1,h2');
    heading.tabIndex = -1;
    return link;
  });

  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    contents.hidden = !open;
  }

  menu.addEventListener('click', () => toggleMenu(contents.hidden));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && anchor.hash === location.hash) render(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) toggleMenu(false);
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
    toggleMenu(false);
    pages.forEach((item, i) => {
      item.hidden = current !== i;
      if (current === i) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    });
    const detail = target?.closest('[aria-live] > [id]');
    if (detail) {
      const option = [...page.querySelectorAll('.tabs button')].find(b => b.getAttribute('aria-controls') === detail.id);
      if (option) select(option.closest('.tabs'), option);
    }
    for (const topic of topics) {
      const selected = topic.hash === '#' + (page.dataset.topic || page.id);
      topic.classList.toggle('is-active', selected);
      if (selected) topic.setAttribute('aria-current', 'true');
      else topic.removeAttribute('aria-current');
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
      pager.querySelector('.position').textContent = num(current) + ' / ' + num(pages.length - 1);
    }
    if (!initial) page.querySelector('h1,h2').focus({preventScroll:true});
    window.scrollTo(0, 0);
    if (detail) detail.scrollIntoView({block:'center'});
  }

  window.addEventListener('hashchange', () => render(false));
  document.getElementById('print').addEventListener('click', () => window.print());
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !contents.hidden) {
      toggleMenu(false);
      menu.focus();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented ||
        event.target.closest('input,textarea,select,button,[contenteditable]') || !contents.hidden) return;
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (direction && pages[current + direction]) {
      event.preventDefault();
      location.hash = pages[current + direction].id;
    }
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  render(true);
})();
