(() => {
  'use strict';

  const container = document.querySelector('[data-nav-download]');
  const trigger = container?.querySelector('[data-nav-download-trigger]');
  if (!container || !trigger) return;

  let isEn = /^en\b/i.test(document.documentElement.lang || '');
  const termsHref = container.dataset.termsHref || '';
  const releasesHref = container.dataset.releasesHref || '';
  const isReleasesPage = container.dataset.currentPage === 'releases';
  const DOWNLOAD_PREFIX = 'https://github.com/paldyn/QueryBase-releases/releases/download/';
  const LATEST_API = 'https://api.github.com/repos/paldyn/QueryBase-releases/releases/latest';
  const COUNTER_ORIGIN = 'https://querybase-download-counter.dev21mo-508.workers.dev';
  const LINUX_INSTALL_CMD = 'curl -fsSL https://paldyn.com/querybase/install.sh | sh';
  const TUX_SVG_PATH = 'M12 1.5c3.05 0 4.55 2.15 4.55 4.85 0 1.2.4 2.2 1.3 3.5 1.5 2.15 2.6 4.3 2.3 6.45-.15 1.05-.9 1.65-1.65 1.4-.45-.15-.75-.6-.95-1.35-.25 1.2-.8 2.1-1.6 2.65-1.1.65-2.45.85-3.95.85s-2.85-.2-3.95-.85c-.8-.55-1.35-1.45-1.6-2.65-.2.75-.5 1.2-.95 1.35-.75.25-1.5-.35-1.65-1.4-.3-2.15.8-4.3 2.3-6.45.9-1.3 1.3-2.3 1.3-3.5C7.45 3.65 8.95 1.5 12 1.5ZM12 9.9C9.6 9.9 7.95 11.85 7.95 14.45 7.95 17 9.55 18.65 12 18.65s4.05-1.65 4.05-4.2C16.05 11.85 14.4 9.9 12 9.9Zm-1.75-5.65c-.53 0-.95.52-.95 1.15s.42 1.15.95 1.15.95-.52.95-1.15-.42-1.15-.95-1.15Zm.2.7a.45.45 0 1 1 0 .9.45.45 0 0 1 0-.9Zm3.3-.7c-.53 0-.95.52-.95 1.15s.42 1.15.95 1.15.95-.52.95-1.15-.42-1.15-.95-1.15Zm-.2.7a.45.45 0 1 1 0 .9.45.45 0 0 1 0-.9ZM12 6.8c-1.15 0-2.15.4-2.15.9 0 .5 1.2 1.25 2.15 1.25s2.15-.75 2.15-1.25c0-.5-1-.9-2.15-.9ZM5.1 20.5c-.65.3-.65 1.25.1 1.65 1.1.55 3.6.55 5.05.05.7-.25.85-1 .25-1.4-.85-.55-4.05-.9-5.4-.3Zm13.8 0c-1.35-.6-4.55-.25-5.4.3-.6.4-.45 1.15.25 1.4 1.45.5 3.95.5 5.05-.05.75-.4.75-1.35.1-1.65Z';
  const counterDownloadUrl = key => `${COUNTER_ORIGIN}/querybase/latest/${encodeURIComponent(key)}?src=nav`;

  const CARD_ITEMS = [
    {
      group: 'mac',
      key: 'mac-arm64',
      arch: 'arm64',
      titleKo: 'Apple Silicon',
      titleEn: 'Apple Silicon',
      subKo: 'macOS 13+ · M 시리즈',
      subEn: 'macOS 13+ · Apple M-series',
      ext: '.dmg',
      pick: /^QueryBase-.+-mac-arm64\.dmg$/,
      exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-arm64\.dmg$/,
    },
    {
      group: 'mac',
      key: 'mac-x64',
      arch: 'x64',
      titleKo: 'Intel 프로세서',
      titleEn: 'Intel Processor',
      subKo: 'macOS 13+ · x86_64 Mac',
      subEn: 'macOS 13+ · x86_64 Mac',
      ext: '.dmg',
      pick: /^QueryBase-.+-mac-x64\.dmg$/,
      exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-x64\.dmg$/,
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
      pick: /^QueryBase-.+-win-x64\.exe$/,
      exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-x64\.exe$/,
    },
    {
      group: 'windows',
      key: 'windows-arm64',
      arch: 'arm64',
      titleKo: 'ARM64 (64비트)',
      titleEn: 'ARM64 (64-bit)',
      subKo: 'Windows 10·11 · ARM PC',
      subEn: 'Windows 10·11 · ARM PC',
      ext: '.exe',
      pick: /^QueryBase-.+-win-arm64\.exe$/,
      exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-arm64\.exe$/,
    },
  ];

  const LINUX_ROWS = [
    {
      id: 'deb',
      extra: true,
      primary: false,
      titleKo: 'Ubuntu · Debian',
      titleEn: 'Ubuntu · Debian',
      subKo: 'Debian 계열 배포판 패키지',
      subEn: 'Debian-based package',
      ext: '.deb',
      chips: [
        { key: 'linux-x64-deb', arch: 'x64', label: 'x64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-amd64.deb' },
        { key: 'linux-arm64-deb', arch: 'arm64', label: 'ARM64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-arm64.deb' },
      ],
    },
    {
      id: 'rpm',
      extra: true,
      primary: false,
      titleKo: 'Fedora · RHEL · openSUSE',
      titleEn: 'Fedora · RHEL · openSUSE',
      subKo: 'RPM 계열 배포판 패키지',
      subEn: 'RPM-based package',
      ext: '.rpm',
      chips: [
        { key: 'linux-x64-rpm', arch: 'x64', label: 'x64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-x86_64.rpm' },
        { key: 'linux-arm64-rpm', arch: 'arm64', label: 'ARM64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-aarch64.rpm' },
      ],
    },
    {
      id: 'appimage',
      extra: false,
      primary: true,
      titleKo: 'AppImage',
      titleEn: 'AppImage',
      subKo: '범용 Linux · 자동 업데이트 지원',
      subEn: 'Universal Linux · auto-updates',
      ext: '.AppImage',
      chips: [
        { key: 'linux-x64', arch: 'x64', label: 'x64', counter: true, fallbackUrl: counterDownloadUrl('linux-x64') },
        { key: 'linux-arm64', arch: 'arm64', label: 'ARM64', counter: true, fallbackUrl: counterDownloadUrl('linux-arm64') },
      ],
    },
    {
      id: 'tar',
      extra: true,
      primary: false,
      titleKo: '포터블 압축 파일',
      titleEn: 'Portable Archive',
      subKo: '권한 없이 압축 해제 후 실행',
      subEn: 'Extract & run · no root needed',
      ext: '.tar.gz',
      chips: [
        { key: 'linux-x64-tar', arch: 'x64', label: 'x64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-x64.tar.gz' },
        { key: 'linux-arm64-tar', arch: 'arm64', label: 'ARM64', counter: false, fallbackUrl: 'https://github.com/paldyn/QueryBase-releases/releases/latest/download/QueryBase-linux-arm64.tar.gz' },
      ],
    },
  ];

  const ASSET_MATCHERS = [
    ...CARD_ITEMS.map(item => ({ key: item.key, pick: item.pick, exact: item.exact })),
    { key: 'linux-x64', pick: /^QueryBase-.+-linux-x86_64\.AppImage$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.AppImage$/ },
    { key: 'linux-arm64', pick: /^QueryBase-.+-linux-arm64\.AppImage$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.AppImage$/ },
    { key: 'linux-x64-deb', pick: /^QueryBase-.+-linux-amd64\.deb$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-amd64\.deb$/ },
    { key: 'linux-arm64-deb', pick: /^QueryBase-.+-linux-arm64\.deb$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.deb$/ },
    { key: 'linux-x64-rpm', pick: /^QueryBase-.+-linux-x86_64\.rpm$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.rpm$/ },
    { key: 'linux-arm64-rpm', pick: /^QueryBase-.+-linux-aarch64\.rpm$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-aarch64\.rpm$/ },
    { key: 'linux-x64-tar', pick: /^QueryBase-.+-linux-x64\.tar\.gz$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x64\.tar\.gz$/ },
    { key: 'linux-arm64-tar', pick: /^QueryBase-.+-linux-arm64\.tar\.gz$/, exact: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.tar\.gz$/ },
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
    const linux = !mobile && (/^Linux/i.test(platform) || (!platform && /\bLinux\b/i.test(ua)));
    const os = mobile ? 'other' : windows ? 'windows' : mac ? 'mac' : linux ? 'linux' : 'other';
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
    if (kind === 'mac') {
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('class', 'nav-dl-os-icon');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701');
      svg.appendChild(path);
    } else if (kind === 'windows') {
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('class', 'nav-dl-os-icon');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z');
      svg.appendChild(path);
    } else if (kind === 'linux') {
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('fill-rule', 'evenodd');
      svg.setAttribute('class', 'nav-dl-os-icon');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', TUX_SVG_PATH);
      svg.appendChild(path);
    } else if (kind === 'copy') {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('class', 'linux-copy-icon linux-copy-icon--copy');
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', '9');
      rect.setAttribute('y', '9');
      rect.setAttribute('width', '13');
      rect.setAttribute('height', '13');
      rect.setAttribute('rx', '2');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1');
      svg.append(rect, path);
    } else if (kind === 'check') {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2.4');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('class', 'linux-copy-icon linux-copy-icon--check');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M20 6 9 17l-5-5');
      svg.appendChild(path);
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('class', 'nav-dl-arrow-icon');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4');
      svg.appendChild(path);
    }
    return svg;
  }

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

  const detectedOs = detectInitialOs();
  let activeTab = detectedOs === 'windows' ? 'windows' : detectedOs === 'linux' ? 'linux' : 'mac';

  // Build Segmented-Tab Dropdown Menu DOM
  const menu = document.createElement('div');
  menu.id = 'nav-download-menu';
  menu.className = 'nav-dl-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', isEn ? 'Download QueryBase' : 'QueryBase 설치 파일 선택');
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
  const linuxRowRefs = [];
  let linuxCliLabelEl = null;
  let linuxCliBadgeEl = null;
  let linuxCliHintEl = null;
  let linuxCopyBtnEl = null;
  let linuxCopyLabelEl = null;
  let linuxCopyTimer = null;

  const OS_GROUPS = ['mac', 'windows', 'linux'];
  const OS_LABELS = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };
  for (const group of OS_GROUPS) {
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.className = 'nav-dl-tab';
    tabBtn.setAttribute('role', 'tab');
    tabBtn.id = `nav-dl-tab-${group}`;
    tabBtn.setAttribute('aria-controls', `nav-dl-panel-${group}`);
    tabBtn.append(createSvg(group), document.createTextNode(OS_LABELS[group]));
    tabBtn.addEventListener('click', event => {
      event.stopPropagation();
      selectTab(group);
    });
    tabBtn.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const idx = OS_GROUPS.indexOf(group);
        const next = OS_GROUPS[(idx + (event.key === 'ArrowRight' ? 1 : OS_GROUPS.length - 1)) % OS_GROUPS.length];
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

    if (group === 'linux') {
      const cliBox = document.createElement('div');
      cliBox.className = 'nav-dl-cli';

      const cliHead = document.createElement('div');
      cliHead.className = 'nav-dl-cli-head';
      const cliTitleGroup = document.createElement('span');
      cliTitleGroup.className = 'linux-cli-title-group';
      linuxCliLabelEl = document.createElement('span');
      linuxCliLabelEl.className = 'nav-dl-cli-label';
      linuxCliLabelEl.textContent = isEn ? 'Quick terminal install' : '터미널에서 한 줄 설치';
      linuxCliBadgeEl = document.createElement('span');
      linuxCliBadgeEl.className = 'linux-cli-badge';
      linuxCliBadgeEl.textContent = isEn ? 'Recommended' : '권장';
      cliTitleGroup.append(linuxCliLabelEl, linuxCliBadgeEl);

      linuxCopyBtnEl = document.createElement('button');
      linuxCopyBtnEl.type = 'button';
      linuxCopyBtnEl.className = 'linux-cli-copy';
      linuxCopyBtnEl.setAttribute('aria-label', isEn ? 'Copy terminal install command' : '터미널 설치 명령어 복사');
      linuxCopyLabelEl = document.createElement('span');
      linuxCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
      linuxCopyBtnEl.append(createSvg('copy'), createSvg('check'), linuxCopyLabelEl);
      linuxCopyBtnEl.addEventListener('click', async event => {
        event.preventDefault();
        event.stopPropagation();
        try {
          await copyCommand(LINUX_INSTALL_CMD);
        } catch {
          // Still show feedback in restricted local previews
        }
        linuxCopyBtnEl.classList.add('is-copied');
        linuxCopyLabelEl.textContent = isEn ? 'Copied' : '복사됨';
        clearTimeout(linuxCopyTimer);
        linuxCopyTimer = setTimeout(() => {
          linuxCopyBtnEl.classList.remove('is-copied');
          linuxCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
        }, 2000);
      });

      cliHead.append(cliTitleGroup, linuxCopyBtnEl);

      const cliCode = document.createElement('code');
      cliCode.className = 'nav-dl-cli-cmd';
      cliCode.textContent = LINUX_INSTALL_CMD;

      linuxCliHintEl = document.createElement('p');
      linuxCliHintEl.className = 'nav-dl-cli-hint';
      linuxCliHintEl.textContent = isEn ? 'App icon, launcher entry & auto-updates (no sudo)' : '앱 아이콘 · 메뉴 등록 · 자동 업데이트 포함 (sudo 불필요)';

      cliBox.append(cliHead, cliCode, linuxCliHintEl);
      panel.appendChild(cliBox);

      const listEl = document.createElement('div');
      listEl.className = 'nav-dl-linux-list';

      for (const spec of LINUX_ROWS) {
        const row = document.createElement('div');
        row.className = `nav-dl-linux-row${spec.primary ? ' nav-dl-linux-row--primary' : ''}`;
        if (spec.extra) {
          row.dataset.linuxExtraFormat = spec.id;
          row.hidden = true;
        }

        const info = document.createElement('div');
        info.className = 'nav-dl-linux-info';
        const titleWrap = document.createElement('span');
        titleWrap.className = 'nav-dl-linux-title';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = isEn ? spec.titleEn : spec.titleKo;
        const extSpan = document.createElement('span');
        extSpan.className = 'linux-pkg-ext';
        extSpan.textContent = spec.ext;
        titleWrap.append(titleSpan, extSpan);

        const subSpan = document.createElement('span');
        subSpan.className = 'nav-dl-linux-sub';
        subSpan.textContent = isEn ? spec.subEn : spec.subKo;
        info.append(titleWrap, subSpan);

        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'linux-arch-chips';
        const chipEls = [];
        for (const chipSpec of spec.chips) {
          const a = document.createElement('a');
          a.className = 'linux-arch-chip';
          a.dataset.arch = chipSpec.arch;
          a.dataset.linuxAsset = chipSpec.key;
          a.href = chipSpec.fallbackUrl;
          a.textContent = chipSpec.label;
          chipsWrap.appendChild(a);
          chipEls.push({ spec: chipSpec, el: a, size: 0 });
        }

        row.append(info, chipsWrap);
        listEl.appendChild(row);
        linuxRowRefs.push({ spec, rowEl: row, titleEl: titleSpan, subEl: subSpan, chips: chipEls });
      }
      panel.appendChild(listEl);
    } else {
      for (const item of CARD_ITEMS.filter(x => x.group === group)) {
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
      const localizedTerms = isEn && /EULA\.ko\.md$/i.test(termsHref)
        ? termsHref.replace(/EULA\.ko\.md$/i, 'EULA.en.md')
        : termsHref;
      const ta = document.createElement('a');
      ta.href = localizedTerms;
      if (/^https?:/i.test(localizedTerms)) {
        ta.target = '_blank';
        ta.rel = 'noopener noreferrer';
      }
      if (isEn) {
        ta.textContent = 'Terms';
        legalEl.append('Subject to ', ta, '.');
      } else {
        ta.textContent = '이용약관';
        legalEl.append('설치 시 ', ta, ' 동의');
      }
    }
    if (releasesLinkEl) {
      releasesLinkEl.textContent = isEn ? 'Release notes →' : '릴리스 노트 →';
    }
  }

  function renderLinuxRowSub(rowRef) {
    const baseSub = isEn ? rowRef.spec.subEn : rowRef.spec.subKo;
    const primarySize = rowRef.chips.find(c => c.size > 0)?.size || 0;
    const sz = formatSize(primarySize);
    rowRef.subEl.textContent = sz ? `${baseSub} · ${sz}` : baseSub;
  }

  function refreshMenuLocale() {
    menu.setAttribute('aria-label', isEn ? 'Download QueryBase' : 'QueryBase 설치 파일 선택');
    headTitle.textContent = isEn ? 'Download latest' : '최신 버전 다운로드';
    tabBar.setAttribute('aria-label', isEn ? 'Operating system' : '운영체제 선택');
    for (const info of subMap.values()) {
      info.titleEl.textContent = isEn ? info.item.titleEn : info.item.titleKo;
      info.recEl.textContent = isEn ? 'Recommended' : '권장';
      const baseSub = isEn ? info.item.subEn : info.item.subKo;
      const sz = formatSize(info.size);
      info.el.textContent = sz ? `${baseSub} · ${sz} (${info.item.ext})` : `${baseSub} (${info.item.ext})`;
    }
    if (linuxCliLabelEl) linuxCliLabelEl.textContent = isEn ? 'Quick terminal install' : '터미널에서 한 줄 설치';
    if (linuxCliBadgeEl) linuxCliBadgeEl.textContent = isEn ? 'Recommended' : '권장';
    if (linuxCliHintEl) linuxCliHintEl.textContent = isEn ? 'App icon, launcher entry & auto-updates (no sudo)' : '앱 아이콘 · 메뉴 등록 · 자동 업데이트 포함 (sudo 불필요)';
    if (linuxCopyBtnEl) linuxCopyBtnEl.setAttribute('aria-label', isEn ? 'Copy terminal install command' : '터미널 설치 명령어 복사');
    if (linuxCopyLabelEl && !linuxCopyBtnEl?.classList.contains('is-copied')) {
      linuxCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
    }
    for (const rowRef of linuxRowRefs) {
      rowRef.titleEl.textContent = isEn ? rowRef.spec.titleEn : rowRef.spec.titleKo;
      renderLinuxRowSub(rowRef);
    }
    renderFooterLocale();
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

  window.addEventListener('querybase:langchange', event => {
    const nextLang = String(event?.detail?.lang || document.documentElement.lang || '').toLowerCase();
    isEn = nextLang.startsWith('en');
    refreshMenuLocale();
  });

  container.appendChild(menu);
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
    document.querySelectorAll('[data-lang-menu].is-open [data-lang-trigger]').forEach(btn => {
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

  // High-entropy CPU arch detection
  if ((detectedOs === 'mac' || detectedOs === 'windows' || detectedOs === 'linux') && !document.documentElement.dataset.downloadArch && navigator.userAgentData?.getHighEntropyValues) {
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
    for (const item of CARD_ITEMS) {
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
    for (const rowRef of linuxRowRefs) {
      let visibleCount = 0;
      for (const chip of rowRef.chips) {
        const entry = downloads[chip.spec.key];
        if (entry?.url) {
          chip.el.href = chip.spec.counter ? counterDownloadUrl(chip.spec.key) : entry.url;
          chip.size = Number(entry.size) || 0;
          const sz = formatSize(chip.size);
          chip.el.title = sz ? `${rowRef.spec.ext} · ${chip.spec.label} (${sz})` : `${rowRef.spec.ext} · ${chip.spec.label}`;
          chip.el.hidden = false;
          visibleCount += 1;
        } else if (rowRef.spec.extra) {
          chip.el.hidden = true;
        }
      }
      if (rowRef.spec.extra) {
        rowRef.rowEl.hidden = visibleCount === 0;
      }
      renderLinuxRowSub(rowRef);
    }
    window.__qbLatestRelease = { tag, downloads };
    window.dispatchEvent(new CustomEvent('querybase:latestrelease', { detail: { tag, downloads } }));
  }

  if (Array.isArray(window.QUERYBASE_RELEASES_SNAPSHOT) && window.QUERYBASE_RELEASES_SNAPSHOT.length) {
    const latestSnap = window.QUERYBASE_RELEASES_SNAPSHOT[0];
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
      for (const item of ASSET_MATCHERS) {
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
