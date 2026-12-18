(() => {
  'use strict';

  const container = document.querySelector('[data-nav-download]');
  const trigger = container?.querySelector('[data-nav-download-trigger]');
  if (!container || !trigger) return;

  let isEn = /^en\b/i.test(document.documentElement.lang || '');
  const termsHref = container.dataset.termsHref || '';
  const releasesHref = container.dataset.releasesHref || '';
  const isReleasesPage = container.dataset.currentPage === 'releases';
  const LATEST_PAGE = 'https://github.com/paldyn/Branch-releases/releases/latest';
  const DOWNLOAD_PREFIX = 'https://github.com/paldyn/Branch-releases/releases/download/';
  const LATEST_API = 'https://api.github.com/repos/paldyn/Branch-releases/releases/latest';
  const COUNTER_ORIGIN = 'https://branch-download-counter.dev21mo-508.workers.dev';
  const counterDownloadUrl = key => `${COUNTER_ORIGIN}/branch/latest/${encodeURIComponent(key)}?src=nav`;
  const BREW_INSTALL_CMD = 'brew install --cask paldyn/tap/branch';
  const copyTimers = new WeakMap();

  async function copyCommandText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch { /* fall through to textarea fallback */ }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function syncCopyButtonLocale(btn) {
    const label = btn.querySelector('[data-copy-label]');
    const copied = btn.classList.contains('is-copied');
    if (label) {
      label.textContent = copied ? (isEn ? 'Copied' : '복사됨') : (isEn ? 'Copy' : '복사');
    }
    btn.setAttribute('aria-label', isEn ? 'Copy Homebrew install command' : 'Homebrew 설치 명령어 복사');
  }

  function syncAllCopyButtonsLocale() {
    document.querySelectorAll('[data-copy-cmd]').forEach(syncCopyButtonLocale);
  }

  function triggerCopyButton(btn, event) {
    event.preventDefault();
    event.stopPropagation();
    const cmd = btn.getAttribute('data-copy-cmd') || BREW_INSTALL_CMD;
    copyCommandText(cmd).then(ok => {
      if (!ok) return;
      const box = btn.closest('[data-brew-box]');
      const prevTimer = copyTimers.get(btn);
      if (prevTimer) clearTimeout(prevTimer);
      btn.classList.add('is-copied');
      if (box) box.classList.add('is-copied');
      syncCopyButtonLocale(btn);
      const timer = setTimeout(() => {
        btn.classList.remove('is-copied');
        if (box) box.classList.remove('is-copied');
        syncCopyButtonLocale(btn);
      }, 1800);
      copyTimers.set(btn, timer);
    });
  }

  document.addEventListener('click', event => {
    const btn = event.target?.closest?.('[data-copy-cmd]');
    if (!btn) return;
    triggerCopyButton(btn, event);
  });

  const ITEMS = [
    {
      group: 'mac',
      key: 'mac-arm64',
      arch: 'arm64',
      titleKo: 'Apple Silicon',
      titleEn: 'Apple Silicon',
      subKo: 'macOS 11+ · M 시리즈',
      subEn: 'macOS 11+ · Apple M-series',
      ext: '.dmg',
      pick: /^Branch_.+_aarch64\.dmg$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_aarch64\.dmg$/,
    },
    {
      group: 'mac',
      key: 'mac-x64',
      arch: 'x64',
      titleKo: 'Intel 프로세서',
      titleEn: 'Intel Processor',
      subKo: 'macOS 11+ · Intel 칩',
      subEn: 'macOS 11+ · Intel chip',
      ext: '.dmg',
      pick: /^Branch_.+_x64\.dmg$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64\.dmg$/,
    },
    {
      group: 'windows',
      key: 'windows-x64',
      arch: 'x64',
      titleKo: '64비트 (x64)',
      titleEn: '64-bit (x64)',
      subKo: 'Windows 10·11 · Intel / AMD',
      subEn: 'Windows 10·11 · Intel / AMD',
      ext: '.exe',
      pick: /^Branch_.+_x64-setup\.exe$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64-setup\.exe$/,
    },
    {
      group: 'windows',
      key: 'windows-arm64',
      arch: 'arm64',
      titleKo: 'ARM64 (64비트)',
      titleEn: 'ARM64 (64-bit)',
      subKo: 'Windows 11 · Arm 기반 PC',
      subEn: 'Windows 11 · Arm PC',
      ext: '.exe',
      pick: /^Branch_.+_arm64-setup\.exe$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_arm64-setup\.exe$/,
    },
  ];

  function detectInitialOs() {
    const existing = document.documentElement.dataset.downloadOs;
    if (existing) return existing;
    const hints = navigator.userAgentData;
    const platform = String(hints?.platform || navigator.platform || '');
    const ua = String(navigator.userAgent || '');
    const mac = /^Mac/i.test(platform) || (!platform && /Macintosh|Mac OS X/i.test(ua));
    const mobile = hints?.mobile === true || /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua)
      || (mac && navigator.maxTouchPoints > 1);
    const windows = /^Win/i.test(platform) || (!platform && /Windows NT/i.test(ua));
    const os = mobile ? 'other' : windows ? 'windows' : mac ? 'mac' : 'other';
    document.documentElement.dataset.downloadOs = os;
    return os;
  }

  function formatSize(bytes) {
    if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function createSvg(kind) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    if (kind === 'mac') {
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('class', 'nav-dl-os-icon');
      path.setAttribute('d', 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701');
    } else if (kind === 'windows') {
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('class', 'nav-dl-os-icon');
      path.setAttribute('d', 'M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('class', 'nav-dl-arrow-icon');
      path.setAttribute('d', 'M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4');
    }
    svg.appendChild(path);
    return svg;
  }

  const detectedOs = detectInitialOs();
  let activeTab = detectedOs === 'windows' ? 'windows' : 'mac';

  // Build Option 3 Segmented-Tab Dropdown Menu DOM
  const menu = document.createElement('div');
  menu.id = 'nav-download-menu';
  menu.className = 'nav-dl-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', isEn ? 'Download Branch' : 'Branch 설치 파일 선택');
  menu.hidden = true;

  const head = document.createElement('div');
  head.className = 'nav-dl-head';
  const headTitle = document.createElement('span');
  headTitle.className = 'nav-dl-head-title';
  headTitle.textContent = isEn ? 'Download latest' : '최신 버전 다운로드';
  const verBadge = document.createElement('span');
  verBadge.className = 'nav-dl-version';
  verBadge.hidden = true;
  head.append(headTitle, verBadge);
  menu.appendChild(head);

  // OS Segmented Tabs
  const tabBar = document.createElement('div');
  tabBar.className = 'nav-dl-tabs';
  tabBar.setAttribute('role', 'tablist');
  tabBar.setAttribute('aria-label', isEn ? 'Operating system' : '운영체제 선택');

  const tabButtons = new Map();
  const tabPanels = new Map();
  const linkMap = new Map();
  const subMap = new Map();

  for (const group of ['mac', 'windows']) {
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.className = 'nav-dl-tab';
    tabBtn.setAttribute('role', 'tab');
    tabBtn.id = `nav-dl-tab-${group}`;
    tabBtn.setAttribute('aria-controls', `nav-dl-panel-${group}`);
    tabBtn.append(createSvg(group), document.createTextNode(group === 'mac' ? 'macOS' : 'Windows'));
    tabBtn.addEventListener('click', event => {
      event.stopPropagation();
      selectTab(group);
    });
    tabBtn.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = group === 'mac' ? 'windows' : 'mac';
        selectTab(next);
        tabButtons.get(next)?.focus();
      }
    });
    tabBar.appendChild(tabBtn);
    tabButtons.set(group, tabBtn);

    const panel = document.createElement('div');
    panel.className = 'nav-dl-panel';
    panel.id = `nav-dl-panel-${group}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabBtn.id);

    for (const item of ITEMS.filter(x => x.group === group)) {
      const a = document.createElement('a');
      a.className = `nav-dl-card nav-dl-card--${item.group}`;
      a.dataset.arch = item.arch;
      a.dataset.osGroup = item.group;
      a.href = counterDownloadUrl(item.key);

      const textWrap = document.createElement('span');
      textWrap.className = 'nav-dl-card-text';

      const titleRow = document.createElement('span');
      titleRow.className = 'nav-dl-card-title';
      const titleLabel = document.createElement('span');
      titleLabel.textContent = isEn ? item.titleEn : item.titleKo;
      titleRow.appendChild(titleLabel);

      const rec = document.createElement('span');
      rec.className = 'nav-dl-rec';
      rec.textContent = isEn ? 'Recommended' : '권장';
      titleRow.appendChild(rec);

      const sub = document.createElement('span');
      sub.className = 'nav-dl-card-sub';
      const baseSub = isEn ? item.subEn : item.subKo;
      sub.textContent = `${baseSub} (${item.ext})`;

      textWrap.append(titleRow, sub);

      const iconTile = document.createElement('span');
      iconTile.className = 'nav-dl-card-action';
      iconTile.appendChild(createSvg('download'));

      a.append(textWrap, iconTile);
      panel.appendChild(a);
      linkMap.set(item.key, a);
      subMap.set(item.key, { el: sub, titleEl: titleLabel, recEl: rec, item, size: 0 });
    }
    if (group === 'mac') {
      const brewBox = document.createElement('div');
      brewBox.className = 'nav-dl-brew';
      brewBox.setAttribute('data-brew-box', '');

      const brewHead = document.createElement('div');
      brewHead.className = 'nav-dl-brew-head';
      const brewTag = document.createElement('span');
      brewTag.className = 'nav-dl-brew-tag';
      brewTag.textContent = 'Homebrew';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'nav-dl-brew-copy';
      copyBtn.setAttribute('data-copy-cmd', BREW_INSTALL_CMD);
      copyBtn.setAttribute('aria-label', isEn ? 'Copy Homebrew install command' : 'Homebrew 설치 명령어 복사');
      copyBtn.innerHTML =
        '<svg class="brew-icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
        '<svg class="brew-icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
        `<span data-copy-label>${isEn ? 'Copy' : '복사'}</span>`;

      brewHead.append(brewTag, copyBtn);

      const brewCmd = document.createElement('code');
      brewCmd.className = 'nav-dl-brew-cmd';
      brewCmd.textContent = BREW_INSTALL_CMD;

      brewBox.append(brewHead, brewCmd);
      panel.appendChild(brewBox);
    }
    tabPanels.set(group, panel);
  }

  menu.appendChild(tabBar);
  for (const panel of tabPanels.values()) menu.appendChild(panel);

  function selectTab(group) {
    activeTab = group;
    for (const [key, btn] of tabButtons) {
      const selected = key === group;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    }
    for (const [key, panel] of tabPanels) {
      panel.hidden = key !== group;
    }
  }
  selectTab(activeTab);

  let legalEl = null;
  let releasesLinkEl = null;

  function renderFooterLocale() {
    if (legalEl && termsHref) {
      legalEl.innerHTML = '';
      const localizedTerms = isEn && /terms\/?$/.test(termsHref)
        ? `${termsHref.replace(/\/?$/, '/')}en/`
        : termsHref;
      const ta = document.createElement('a');
      ta.href = localizedTerms;
      if (isEn) {
        ta.textContent = 'Terms';
        legalEl.append('Subject to ', ta, '.');
      } else {
        ta.textContent = '이용약관';
        legalEl.append('설치 시 ', ta, ' 동의');
      }
    }
    if (releasesLinkEl) {
      releasesLinkEl.textContent = isEn ? 'Release notes →' : '릴리즈 노트 →';
    }
  }

  function refreshMenuLocale() {
    menu.setAttribute('aria-label', isEn ? 'Download Branch' : 'Branch 설치 파일 선택');
    headTitle.textContent = isEn ? 'Download latest' : '최신 버전 다운로드';
    tabBar.setAttribute('aria-label', isEn ? 'Operating system' : '운영체제 선택');
    for (const info of subMap.values()) {
      info.titleEl.textContent = isEn ? info.item.titleEn : info.item.titleKo;
      info.recEl.textContent = isEn ? 'Recommended' : '권장';
      const baseSub = isEn ? info.item.subEn : info.item.subKo;
      const sz = formatSize(info.size);
      info.el.textContent = sz ? `${baseSub} · ${sz} (${info.item.ext})` : `${baseSub} (${info.item.ext})`;
    }
    renderFooterLocale();
    syncAllCopyButtonsLocale();
  }

  if (termsHref || (releasesHref && !isReleasesPage)) {
    const foot = document.createElement('div');
    foot.className = 'nav-dl-foot';
    if (termsHref) {
      legalEl = document.createElement('span');
      legalEl.className = 'nav-dl-legal';
      foot.appendChild(legalEl);
    }
    if (releasesHref && !isReleasesPage) {
      releasesLinkEl = document.createElement('a');
      releasesLinkEl.className = 'nav-dl-all';
      releasesLinkEl.href = releasesHref;
      foot.appendChild(releasesLinkEl);
    }
    renderFooterLocale();
    menu.appendChild(foot);
  }

  window.addEventListener('branch:langchange', event => {
    const nextLang = String(event?.detail?.lang || document.documentElement.lang || '').toLowerCase();
    isEn = nextLang.startsWith('en');
    refreshMenuLocale();
  });

  container.appendChild(menu);
  syncAllCopyButtonsLocale();
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', menu.id);

  function setOpen(open) {
    container.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  trigger.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    const willOpen = menu.hidden;
    document.querySelectorAll('[data-arch-picker].is-open [data-arch-toggle]').forEach(btn => {
      btn.click();
    });
    setOpen(willOpen);
  });

  menu.addEventListener('click', event => {
    const copyBtn = event.target.closest('[data-copy-cmd]');
    if (copyBtn) {
      triggerCopyButton(copyBtn, event);
      return;
    }
    const link = event.target.closest('a[href]');
    if (link) setOpen(false);
    else event.stopPropagation();
  });

  document.addEventListener('click', event => {
    if (!container.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });

  // High-entropy CPU arch detection
  if ((detectedOs === 'mac' || detectedOs === 'windows') && !document.documentElement.dataset.downloadArch && navigator.userAgentData?.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness'])
      .then(info => {
        const arch = String(info?.architecture || '').toLowerCase();
        const bitness = String(info?.bitness || '');
        if ((arch === 'arm' || arch === 'arm64') && (!bitness || bitness === '64')) {
          document.documentElement.dataset.downloadArch = 'arm64';
        } else if ((arch === 'x86' || arch === 'x86_64') && bitness === '64') {
          document.documentElement.dataset.downloadArch = 'x64';
        }
      })
      .catch(() => {});
  }

  function applyDownloadMap(tag, downloads) {
    if (tag) {
      verBadge.textContent = tag.startsWith('v') ? tag : `v${tag}`;
      verBadge.hidden = false;
    }
    if (!downloads) return;
    for (const item of ITEMS) {
      const entry = downloads[item.key];
      const anchor = linkMap.get(item.key);
      const subInfo = subMap.get(item.key);
      if (!anchor || !entry?.url) continue;
      anchor.href = counterDownloadUrl(item.key);
      if (subInfo) {
        subInfo.size = Number(entry.size) || 0;
        const baseSub = isEn ? subInfo.item.subEn : subInfo.item.subKo;
        const sz = formatSize(subInfo.size);
        subInfo.el.textContent = sz ? `${baseSub} · ${sz} (${subInfo.item.ext})` : `${baseSub} (${subInfo.item.ext})`;
      }
    }
  }

  if (Array.isArray(window.BRANCH_RELEASES_SNAPSHOT) && window.BRANCH_RELEASES_SNAPSHOT.length) {
    const latestSnap = window.BRANCH_RELEASES_SNAPSHOT[0];
    if (latestSnap) applyDownloadMap(latestSnap.tag, latestSnap.downloads);
  }

  (async () => {
    let timer;
    try {
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(LATEST_API, {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit',
        signal: controller.signal,
      });
      if (!res.ok) return;
      const release = await res.json();
      if (!release || release.draft || release.prerelease || !Array.isArray(release.assets)) return;
      const downloads = {};
      for (const item of ITEMS) {
        const asset = release.assets.find(c => c && typeof c.name === 'string' && item.pick.test(c.name));
        const url = asset?.browser_download_url;
        if (asset && item.exact.test(asset.name) && typeof url === 'string' && url.startsWith(DOWNLOAD_PREFIX) && url.endsWith(`/${asset.name}`)) {
          downloads[item.key] = { url, size: Number(asset.size) || 0 };
        }
      }
      applyDownloadMap(String(release.tag_name || '').trim(), downloads);
    } catch {
      // Keep fallback or snapshot URLs
    } finally {
      clearTimeout(timer);
    }
  })();
})();
