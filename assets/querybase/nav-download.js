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
  const BREW_INSTALL_CMD = 'brew install --cask paldyn/tap/querybase';
  const LINUX_INSTALL_CMD = 'curl -fsSL https://paldyn.com/querybase/install.sh | sh';
  const TUX_SVG_PATH = 'M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z';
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
      path.setAttribute('d', 'M2 4.75 10.2 3.62v7.93H2zm0 7.7h8.2v7.93L2 19.25zm9.1-8.95L22 2v9.55H11.1zm0 8.95H22V22l-10.9-1.5z');
      svg.appendChild(path);
    } else if (kind === 'linux') {
      svg.setAttribute('fill', 'currentColor');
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
  let macBrewCopyBtnEl = null;
  let macBrewCopyLabelEl = null;
  let macBrewBoxEl = null;
  let macBrewCopyTimer = null;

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
      if (group === 'mac') {
        macBrewBoxEl = document.createElement('div');
        macBrewBoxEl.className = 'nav-dl-brew';
        macBrewBoxEl.setAttribute('data-brew-box', '');

        const brewHead = document.createElement('div');
        brewHead.className = 'nav-dl-brew-head';
        const brewTag = document.createElement('span');
        brewTag.className = 'nav-dl-brew-tag';
        brewTag.textContent = 'Homebrew';

        macBrewCopyBtnEl = document.createElement('button');
        macBrewCopyBtnEl.type = 'button';
        macBrewCopyBtnEl.className = 'linux-cli-copy';
        macBrewCopyBtnEl.setAttribute('aria-label', isEn ? 'Copy Homebrew install command' : 'Homebrew 설치 명령어 복사');
        macBrewCopyLabelEl = document.createElement('span');
        macBrewCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
        macBrewCopyBtnEl.append(createSvg('copy'), createSvg('check'), macBrewCopyLabelEl);
        macBrewCopyBtnEl.addEventListener('click', async event => {
          event.preventDefault();
          event.stopPropagation();
          try {
            await copyCommand(BREW_INSTALL_CMD);
          } catch {
            // Still show feedback in restricted local previews
          }
          macBrewCopyBtnEl.classList.add('is-copied');
          macBrewBoxEl.classList.add('is-copied');
          macBrewCopyLabelEl.textContent = isEn ? 'Copied' : '복사됨';
          clearTimeout(macBrewCopyTimer);
          macBrewCopyTimer = setTimeout(() => {
            macBrewCopyBtnEl.classList.remove('is-copied');
            macBrewBoxEl.classList.remove('is-copied');
            macBrewCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
          }, 2000);
        });

        brewHead.append(brewTag, macBrewCopyBtnEl);

        const brewCode = document.createElement('code');
        brewCode.className = 'nav-dl-brew-cmd';
        brewCode.textContent = BREW_INSTALL_CMD;

        macBrewBoxEl.append(brewHead, brewCode);
        panel.appendChild(macBrewBoxEl);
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
    if (macBrewCopyBtnEl) macBrewCopyBtnEl.setAttribute('aria-label', isEn ? 'Copy Homebrew install command' : 'Homebrew 설치 명령어 복사');
    if (macBrewCopyLabelEl && !macBrewCopyBtnEl?.classList.contains('is-copied')) {
      macBrewCopyLabelEl.textContent = isEn ? 'Copy' : '복사';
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

  // Wire Hero standalone Homebrew / Linux CLI copy buttons
  const heroCopyTimers = new WeakMap();
  document.querySelectorAll('[data-hero-copy-cmd]').forEach(btn => {
    btn.addEventListener('click', async event => {
      event.preventDefault();
      event.stopPropagation();
      const cmd = btn.getAttribute('data-hero-copy-cmd') || '';
      if (!cmd) return;
      try {
        await copyCommand(cmd);
      } catch {
        // Still show feedback in restricted local previews
      }
      const box = btn.closest('[data-brew-box]');
      const label = btn.querySelector('[data-copy-label]');
      btn.classList.add('is-copied');
      box?.classList.add('is-copied');
      if (label) label.textContent = isEn ? 'Copied' : '복사됨';
      const prev = heroCopyTimers.get(btn);
      if (prev) clearTimeout(prev);
      heroCopyTimers.set(btn, setTimeout(() => {
        btn.classList.remove('is-copied');
        box?.classList.remove('is-copied');
        if (label) label.textContent = isEn ? 'Copy' : '복사';
      }, 2000));
    });
  });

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
