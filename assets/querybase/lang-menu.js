(() => {
  'use strict';

  function initLangMenus() {
    const menus = [...document.querySelectorAll('[data-lang-menu]')];
    if (!menus.length) return;

    const closeMenu = root => {
      const trigger = root.querySelector('[data-lang-trigger]');
      const panel = root.querySelector('[data-lang-panel]');
      root.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (panel) panel.hidden = true;
    };

    const closeAll = except => {
      menus.forEach(root => {
        if (root !== except) closeMenu(root);
      });
    };

    const syncAll = lang => {
      const normalized = lang === 'en' ? 'en' : 'ko';
      const label = normalized === 'en' ? 'EN' : 'KO';
      menus.forEach(root => {
        const codeEl = root.querySelector('[data-lang-code]');
        if (codeEl) codeEl.textContent = label;
        root.querySelectorAll('[data-site-lang]').forEach(option => {
          const active = option.getAttribute('data-site-lang') === normalized;
          option.setAttribute('aria-checked', active ? 'true' : 'false');
        });
      });
    };

    menus.forEach(root => {
      const trigger = root.querySelector('[data-lang-trigger]');
      const panel = root.querySelector('[data-lang-panel]');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', event => {
        event.stopPropagation();
        const willOpen = panel.hidden;
        closeAll(root);
        if (willOpen) {
          document.querySelectorAll('[data-nav-download].is-open [data-nav-download-trigger]').forEach(btn => {
            btn.click();
          });
          document.querySelectorAll('[data-arch-picker].is-open [data-arch-toggle]').forEach(btn => {
            btn.click();
          });
        }
        panel.hidden = !willOpen;
        root.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      root.querySelectorAll('[data-site-lang]').forEach(option => {
        option.addEventListener('click', () => {
          closeMenu(root);
          trigger.focus();
        });
      });
    });

    document.addEventListener('click', event => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menus.some(root => root.contains(target))) return;
      closeAll(null);
    });

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      menus.forEach(root => {
        if (root.classList.contains('is-open')) {
          closeMenu(root);
          const trigger = root.querySelector('[data-lang-trigger]');
          if (trigger instanceof HTMLElement) trigger.focus();
        }
      });
    });

    window.addEventListener('querybase:langchange', event => {
      syncAll(event?.detail?.lang || document.documentElement.lang);
    });

    syncAll(document.documentElement.lang || 'ko');
  }

  document.addEventListener('DOMContentLoaded', initLangMenus);
})();
