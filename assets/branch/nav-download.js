(() => {
  'use strict';

  const container = document.querySelector('[data-nav-download]');
  const trigger = container?.querySelector('[data-nav-download-trigger]');
  if (!container || !trigger) return;

  const isEn = /^en\b/i.test(document.documentElement.lang || '');
  const termsHref = container.dataset.termsHref || '';
  const releasesHref = container.dataset.releasesHref || '';
  const isReleasesPage = container.dataset.currentPage === 'releases';
  const LATEST_PAGE = 'https://github.com/paldyn/Branch-releases/releases/latest';
  const DOWNLOAD_PREFIX = 'https://github.com/paldyn/Branch-releases/releases/download/';
  const LATEST_API = 'https://api.github.com/repos/paldyn/Branch-releases/releases/latest';

  const ITEMS = [
    {
      group: 'mac',
      key: 'mac-arm64',
      arch: 'arm64',
      title: 'Apple Silicon',
      sub: isEn ? 'macOS 11+ · Apple M-series' : 'macOS 11+ · M 시리즈',
      ext: '.dmg',
      pick: /^Branch_.+_aarch64\.dmg$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_aarch64\.dmg$/,
    },
    {
      group: 'mac',
      key: 'mac-x64',
      arch: 'x64',
      title: isEn ? 'Intel Processor' : 'Intel 프로세서',
      sub: isEn ? 'macOS 11+ · Intel chip' : 'macOS 11+ · Intel 칩',
      ext: '.dmg',
      pick: /^Branch_.+_x64\.dmg$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64\.dmg$/,
    },
    {
      group: 'windows',
      key: 'windows-x64',
      arch: 'x64',
      title: isEn ? '64-bit (x64)' : '64비트 (x64)',
      sub: isEn ? 'Windows 10·11 · Intel / AMD' : 'Windows 10·11 · Intel / AMD',
      ext: '.exe',
      pick: /^Branch_.+_x64-setup\.exe$/,
      exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64-setup\.exe$/,
    },
    {
      group: 'windows',
      key: 'windows-arm64',
      arch: 'arm64',
      title: isEn ? 'ARM64 (64-bit)' : 'ARM64 (64비트)',
      sub: isEn ? 'Windows 11 · Arm PC' : 'Windows 11 · Arm 기반 PC',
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

  function createOsSvg(group) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('class', 'nav-dl-os-icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    if (group === 'mac') {
      path.setAttribute('d', 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701');
    } else {
      path.setAttribute('d', 'M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z');
    }
    svg.appendChild(path);
    return svg;
  }

  // Build dropdown menu DOM
  const menu = document.createElement('div');
  menu.id = 'nav-download-menu';
  menu.className = 'nav-dl-menu';
  menu.setAttribute('role', 'menu');
  menu.hidden = true;

  const head = document.createElement('div');
  head.className = 'nav-dl-head';
  const headTitle = document.createElement('span');
  headTitle.className = 'nav-dl-head-title';
  headTitle.textContent = isEn ? 'Download Branch' : 'Branch 설치 파일 선택';
  const verBadge = document.createElement('span');
  verBadge.className = 'nav-dl-version';
  verBadge.hidden = true;
  head.append(headTitle, verBadge);
  menu.appendChild(head);

  const linkMap = new Map();
  const subMap = new Map();

  for (const group of ['mac', 'windows']) {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'nav-dl-group';

    const groupLabel = document.createElement('div');
    groupLabel.className = 'nav-dl-group-label';
    groupLabel.append(createOsSvg(group), document.createTextNode(group === 'mac' ? 'macOS' : 'Windows'));
    groupWrap.appendChild(groupLabel);

    for (const item of ITEMS.filter(x => x.group === group)) {
      const a = document.createElement('a');
      a.className = `nav-dl-item nav-dl-item--${item.group}`;
      a.setAttribute('role', 'menuitem');
      a.dataset.arch = item.arch;
      a.dataset.osGroup = item.group;
      a.href = LATEST_PAGE;

      const textWrap = document.createElement('span');
      textWrap.className = 'nav-dl-item-text';

      const titleRow = document.createElement('span');
      titleRow.className = 'nav-dl-item-title';
      titleRow.appendChild(document.createTextNode(item.title));

      const rec = document.createElement('span');
      rec.className = 'nav-dl-rec';
      rec.textContent = isEn ? 'Recommended' : '권장';
      titleRow.appendChild(rec);

      const sub = document.createElement('span');
      sub.className = 'nav-dl-item-sub';
      sub.textContent = item.sub;

      textWrap.append(titleRow, sub);

      const ext = document.createElement('span');
      ext.className = 'nav-dl-item-ext';
      ext.textContent = item.ext;

      a.append(textWrap, ext);
      groupWrap.appendChild(a);
      linkMap.set(item.key, a);
      subMap.set(item.key, { el: sub, base: item.sub });
    }
    menu.appendChild(groupWrap);
  }

  if (termsHref || (releasesHref && !isReleasesPage)) {
    const foot = document.createElement('div');
    foot.className = 'nav-dl-foot';
    if (termsHref) {
      const legal = document.createElement('span');
      legal.className = 'nav-dl-legal';
      if (isEn) {
        legal.append('Subject to ');
        const ta = document.createElement('a');
        ta.href = termsHref;
        ta.textContent = 'Terms';
        legal.append(ta, '.');
      } else {
        legal.append('설치 시 ');
        const ta = document.createElement('a');
        ta.href = termsHref;
        ta.textContent = '이용약관';
        legal.append(ta, '에 동의합니다.');
      }
      foot.appendChild(legal);
    }
    if (releasesHref && !isReleasesPage) {
      const ra = document.createElement('a');
      ra.className = 'nav-dl-all';
      ra.href = releasesHref;
      ra.textContent = isEn ? 'All releases →' : '릴리즈 노트 →';
      foot.appendChild(ra);
    }
    menu.appendChild(foot);
  }

  container.appendChild(menu);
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
    // Close any open hero arch pickers on the home page
    document.querySelectorAll('[data-arch-picker].is-open [data-arch-toggle]').forEach(btn => {
      btn.click();
    });
    setOpen(willOpen);
  });

  menu.addEventListener('click', event => {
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

  // OS + CPU arch recommendation highlight
  const detectedOs = detectInitialOs();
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
      anchor.href = entry.url;
      if (subInfo) {
        const sz = formatSize(entry.size);
        subInfo.el.textContent = sz ? `${subInfo.base} · ${sz}` : subInfo.base;
      }
    }
  }

  // 1) Instant pre-fill from static snapshot if available (on /branch/releases/)
  if (Array.isArray(window.BRANCH_RELEASES_SNAPSHOT) && window.BRANCH_RELEASES_SNAPSHOT.length) {
    const latestSnap = window.BRANCH_RELEASES_SNAPSHOT[0];
    if (latestSnap) applyDownloadMap(latestSnap.tag, latestSnap.downloads);
  }

  // 2) Live resolution from GitHub Releases latest API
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
