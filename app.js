(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const nav = $('.glass-nav');
  const searchWrap = $('#searchWrap');
  const searchInput = $('#searchInput');
  const results = $('#searchResults');
  const toast = $('#toast');
  let activeMenu = null;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => toast.classList.remove('show'), 1900);
  }

  function closeMenus() {
    $$('.nav-item').forEach(item => {
      item.classList.remove('open');
      const button = $('.nav-trigger', item);
      if (button) button.setAttribute('aria-expanded', 'false');
    });
    activeMenu = null;
  }

  function toggleMenu(name, trigger) {
    const item = trigger.closest('.nav-item');
    const wasOpen = item.classList.contains('open');
    closeMenus();
    if (!wasOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      activeMenu = name;
    }
  }

  $$('.nav-trigger').forEach(button => {
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', event => {
      event.stopPropagation();
      toggleMenu(button.dataset.menu, button);
    });
  });

  // Close dropdowns on outside click, Escape, or after a menu selection.
  document.addEventListener('click', event => {
    if (!event.target.closest('.glass-nav')) closeMenus();
  });
  $$('.dropdown a').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    closeMenus();
    notify(`${link.textContent.trim().split('\n')[0]} selected`);
  }));

  $('#searchToggle').addEventListener('click', () => {
    closeMenus();
    searchWrap.classList.add('expanded');
    searchInput.focus();
  });
  function closeSearch() {
    searchWrap.classList.remove('expanded');
    searchInput.value = '';
    results.hidden = true;
  }
  $('#searchClose').addEventListener('click', closeSearch);
  $('#searchForm').addEventListener('submit', event => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;
    results.hidden = false;
    results.innerHTML = `<strong>Search results for “${escapeHTML(query)}”</strong>
      <button type="button">Broker reviews matching “${escapeHTML(query)}”</button>
      <button type="button">Compare platforms and fees</button>
      <button type="button">Guides and trading resources</button>`;
  });
  results.addEventListener('click', event => {
    if (event.target.closest('button')) {
      notify('Search results are a frontend demo');
      results.hidden = true;
    }
  });

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[char]);
  }

  $('#themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    $('#themeToggle').setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    notify(isLight ? 'Light appearance' : 'Dark appearance');
  });

  $('#mobileMenu').addEventListener('click', () => {
    nav.classList.toggle('mobile-open');
    $('#mobileMenu').setAttribute('aria-expanded', String(nav.classList.contains('mobile-open')));
  });

  $('#loginBtn').addEventListener('click', () => $('#loginModal').classList.add('show'));
  $('#modalClose').addEventListener('click', () => $('#loginModal').classList.remove('show'));
  $('#loginModal').addEventListener('click', event => {
    if (event.target.id === 'loginModal') $('#loginModal').classList.remove('show');
  });
  $('#loginForm').addEventListener('submit', event => {
    event.preventDefault();
    $('#loginModal').classList.remove('show');
    notify('Demo only — authentication is not connected');
  });

  $$('[data-menu]').filter(el => !el.classList.contains('nav-trigger')).forEach(button => {
    button.addEventListener('click', () => {
      const name = button.dataset.menu;
      const trigger = $(`.nav-trigger[data-menu="${name}"]`);
      if (trigger) {
        if (window.matchMedia('(max-width: 540px)').matches) nav.classList.add('mobile-open');
        toggleMenu(name, trigger);
        nav.scrollIntoView({behavior:'smooth',block:'nearest'});
      }
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenus();
      closeSearch();
      $('#loginModal').classList.remove('show');
      nav.classList.remove('mobile-open');
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchWrap.classList.add('expanded');
      searchInput.focus();
    }
  });
})();