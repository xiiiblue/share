// 每个带data-page的章节生成一个目录项。用原有锚点实现分页，保留章节直链和浏览器历史。
(() => {
  const pages = [...document.querySelectorAll('main > [data-page]')];
  const header = document.querySelector('.topbar');
  const menu = header.querySelector('.menu');
  const contents = document.getElementById('contents');
  const narrow = window.matchMedia('(max-width: 999px)');
  const printIndex = document.querySelector('.print-index');
  const count = pages.length - 1;
  contents.querySelector('.contents-heading span').textContent = '共' + count + '章';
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
    if (index) printIndex.append(link.cloneNode(true));
    const heading = page.querySelector('h1,h2');
    heading.tabIndex = -1;
    return link;
  });

  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    contents.classList.toggle('expanded', open);
  }

  function revealChapter() {
    const link = links[current];
    if (contents.scrollHeight <= contents.clientHeight) return;
    const top = link.offsetTop;
    if (top < contents.scrollTop || top + link.offsetHeight > contents.scrollTop + contents.clientHeight) {
      contents.scrollTop = top - (contents.clientHeight - link.offsetHeight) / 2;
    }
  }

  menu.addEventListener('click', () => {
    const open = !contents.classList.contains('expanded');
    toggleMenu(open);
    if (open) {
      revealChapter();
      links[current].focus({preventScroll:true});
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && anchor.hash === location.hash) render(false);
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && !contents.contains(event.target)) toggleMenu(false);
  });
  narrow.addEventListener('change', () => {
    toggleMenu(false);
    if (!narrow.matches) revealChapter();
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
    menu.querySelector('.menu-position').textContent = current ? num(current) + ' / ' + count : '共' + count + '章';
    if (!narrow.matches) revealChapter();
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
    if (event.key === 'Escape' && contents.classList.contains('expanded')) {
      toggleMenu(false);
      menu.focus();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented ||
        event.target.closest('input,textarea,select,button,[contenteditable]') || contents.classList.contains('expanded')) return;
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (direction && pages[current + direction]) {
      event.preventDefault();
      location.hash = pages[current + direction].id;
    }
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  render(true);
})();
