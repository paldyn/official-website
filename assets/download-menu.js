(() => {
  const pickers = [...document.querySelectorAll('[data-arch-picker]')];
  if (!pickers.length) return;

  function setMenuOpen(picker, open) {
    const toggle = picker.querySelector('[data-arch-toggle]');
    const menu = picker.querySelector('[data-arch-menu]');
    if (!toggle || !menu) return;
    picker.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  function closeAll(exceptPicker) {
    pickers.forEach((picker) => {
      if (picker !== exceptPicker) setMenuOpen(picker, false);
    });
  }

  pickers.forEach((picker) => {
    const toggle = picker.querySelector('[data-arch-toggle]');
    const menu = picker.querySelector('[data-arch-menu]');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = menu.hidden;
      closeAll(picker);
      setMenuOpen(picker, willOpen);
    });

    menu.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (link) closeAll(null);
      else event.stopPropagation();
    });
  });

  // Single delegated document click handler so [data-arch-open] triggers keep working
  // after i18n innerHTML updates without being immediately closed by an outside-click listener.
  document.addEventListener('click', (event) => {
    const trigger = event.target?.closest?.('[data-arch-open]');
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      const targetPicker = document.querySelector(`[data-arch-picker="${trigger.dataset.archOpen}"]`);
      if (!targetPicker) return;
      closeAll(targetPicker);
      setMenuOpen(targetPicker, true);
      const firstItem = targetPicker.querySelector('[data-arch-menu] a[href]');
      if (firstItem) firstItem.focus();
      return;
    }
    if (!event.target.closest('[data-arch-picker]')) closeAll(null);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openPicker = pickers.find((picker) => picker.classList.contains('is-open'));
    if (!openPicker) return;
    closeAll(null);
    const toggle = openPicker.querySelector('[data-arch-toggle]');
    if (toggle) toggle.focus();
  });

  // Chromium 기반 브라우저에서는 CPU 아키텍처(Apple Silicon / Intel, Windows x64 / ARM64)까지 감지해
  // 해당 빌드가 있을 경우 주력 다운로드 버튼과 권장 표시를 자동으로 맞춘다.
  // (Safari·Firefox는 개인정보 보호상 MacIntel 등으로 고정되어 OS 단위로만 기본 추천이 적용된다.)
  const root = document.documentElement;
  const os = root.dataset.downloadOs;
  if ((os === 'mac' || os === 'windows' || os === 'linux') && navigator.userAgentData?.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness'])
      .then((info) => {
        const arch = String(info?.architecture || '').toLowerCase();
        const bitness = String(info?.bitness || '');
        let detected = '';
        if ((arch === 'arm' || arch === 'arm64') && (!bitness || bitness === '64')) detected = 'arm64';
        else if ((arch === 'x86' || arch === 'x86_64') && bitness === '64') detected = 'x64';
        if (!detected) return;

        root.dataset.downloadArch = detected;
        const picker = document.querySelector(`[data-arch-picker="${os}"]`);
        const item = picker?.querySelector(`[data-arch-menu] a[data-arch="${detected}"]`);
        const main = picker?.querySelector('.os-split-main, .download-button');
        if (!picker || !item || !main) return;

        main.href = item.href;
        // 주 버튼이 감지한 칩의 파일을 계속 가리키도록, 최신 릴리즈 주소를 늦게 맞추는 페이지(Branch)도 이 값을 따른다.
        if (item.dataset.releaseDownload) main.dataset.releaseDownload = item.dataset.releaseDownload;
        if (item.dataset.archAria) main.setAttribute('aria-label', item.dataset.archAria);
        const sub = main.querySelector('small');
        if (sub && item.dataset.archLabel) sub.textContent = item.dataset.archLabel;
      })
      .catch(() => {});
  }

  // Click-to-copy handler for 1-line terminal install buttons inside download menus
  const copyTimers = new WeakMap();
  async function copyCommand(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }

  document.querySelectorAll('[data-arch-menu] [data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', async (event) => {
      event.preventDefault();
      event.stopPropagation();
      const cmd = btn.getAttribute('data-copy-cmd') || '';
      if (!cmd) return;
      try {
        await copyCommand(cmd);
      } catch {
        // Still provide feedback if clipboard API is restricted on local file preview
      }
      const isEn = /^en\b/i.test(document.documentElement.lang || '');
      const label = btn.querySelector('[data-copy-label]');
      const box = btn.closest('[data-brew-box]');
      btn.classList.add('is-copied');
      if (box) box.classList.add('is-copied');
      if (label) label.textContent = isEn ? 'Copied' : '복사됨';
      const prevTimer = copyTimers.get(btn);
      if (prevTimer) clearTimeout(prevTimer);
      copyTimers.set(btn, setTimeout(() => {
        btn.classList.remove('is-copied');
        if (box) box.classList.remove('is-copied');
        const stillEn = /^en\b/i.test(document.documentElement.lang || '');
        if (label) label.textContent = stillEn ? 'Copy' : '복사';
      }, 2000));
    });
  });

  // Reveal extra Linux package rows (.deb / .rpm / .tar.gz) automatically once the live latest release includes them
  function syncLinuxExtraFormats(detail) {
    const downloads = detail?.downloads;
    if (!downloads || typeof downloads !== 'object') return;
    document.querySelectorAll('[data-arch-menu] [data-linux-extra-format]').forEach((row) => {
      const chips = [...row.querySelectorAll('[data-linux-asset]')];
      let visibleCount = 0;
      chips.forEach((chip) => {
        const key = chip.getAttribute('data-linux-asset') || '';
        const entry = downloads[key];
        if (entry?.url) {
          if (!chip.href.includes('querybase-download-counter.')) {
            chip.href = entry.url;
          }
          chip.hidden = false;
          visibleCount += 1;
        } else {
          chip.hidden = true;
        }
      });
      row.hidden = visibleCount === 0;
    });
  }

  if (window.__qbLatestRelease) syncLinuxExtraFormats(window.__qbLatestRelease);
  window.addEventListener('querybase:latestrelease', (event) => syncLinuxExtraFormats(event?.detail));
})();
