(() => {
  'use strict';

  const API_URL = 'https://api.github.com/repos/paldyn/QueryBase-releases/releases?per_page=100';
  const DOWNLOAD_PREFIX = 'https://github.com/paldyn/QueryBase-releases/releases/download/';
  const COUNTER_ORIGIN = 'https://querybase-download-counter.dev21mo-508.workers.dev';
  const RELEASE_TAG_BASE = 'https://github.com/paldyn/QueryBase-releases/releases/tag/';
  const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
  const TABLE_SEP_RE = /^\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/;

  const PLATFORM_SPECS = [
    { key: 'mac-arm64', os: 'mac', counter: true, title: 'Mac Apple Silicon', sub: 'macOS 13+ · M 시리즈', ext: '.dmg', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-arm64\.dmg$/ },
    { key: 'mac-x64', os: 'mac', counter: true, title: 'Mac Intel', sub: 'macOS 13+ · x86_64 Mac', ext: '.dmg', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-x64\.dmg$/ },
    { key: 'windows-x64', os: 'windows', counter: true, title: 'Windows x64', sub: 'Windows 10·11 · Intel / AMD', ext: '.exe', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-x64\.exe$/ },
    { key: 'windows-arm64', os: 'windows', counter: true, title: 'Windows ARM64', sub: 'Windows 10·11 · ARM PC', ext: '.exe', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-arm64\.exe$/ },
    { key: 'linux-x64', os: 'linux', counter: true, title: 'Linux x64', sub: 'Linux · x86_64 AppImage', ext: '.AppImage', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.AppImage$/ },
    { key: 'linux-arm64', os: 'linux', counter: true, title: 'Linux ARM64', sub: 'Linux · ARM64 AppImage', ext: '.AppImage', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.AppImage$/ },
    { key: 'linux-x64-deb', os: 'linux', counter: true, title: 'Ubuntu · Debian x64', sub: 'Linux · amd64 패키지', ext: '.deb', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-amd64\.deb$/ },
    { key: 'linux-arm64-deb', os: 'linux', counter: true, title: 'Ubuntu · Debian ARM64', sub: 'Linux · arm64 패키지', ext: '.deb', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.deb$/ },
    { key: 'linux-x64-rpm', os: 'linux', counter: true, title: 'Fedora · RHEL x64', sub: 'Linux · x86_64 패키지', ext: '.rpm', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.rpm$/ },
    { key: 'linux-arm64-rpm', os: 'linux', counter: true, title: 'Fedora · RHEL ARM64', sub: 'Linux · aarch64 패키지', ext: '.rpm', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-aarch64\.rpm$/ },
    { key: 'linux-x64-tar', os: 'linux', counter: true, title: 'Linux x64 포터블', sub: 'Linux · x64 압축 파일', ext: '.tar.gz', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x64\.tar\.gz$/ },
    { key: 'linux-arm64-tar', os: 'linux', counter: true, title: 'Linux ARM64 포터블', sub: 'Linux · ARM64 압축 파일', ext: '.tar.gz', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.tar\.gz$/ },
  ];

  const els = {
    metaLatest: document.getElementById('meta-latest'),
    metaCount: document.getElementById('meta-count'),
    searchInput: document.getElementById('release-search'),
    searchClear: document.getElementById('release-search-clear'),
    searchCount: document.getElementById('release-search-count'),
    navList: document.getElementById('releases-nav-list'),
    notice: document.getElementById('release-notice'),
    reader: document.getElementById('release-reader'),
    pager: document.getElementById('release-pager'),
    tocRail: document.getElementById('release-toc-rail'),
    tocList: document.getElementById('release-toc-list'),
    layout: document.querySelector('.releases-layout'),
    sidebarPanel: document.querySelector('.releases-sidebar-panel'),
    sidebarTop: document.querySelector('.releases-sidebar-top'),
  };

  if (!els.navList || !els.reader) return;

  let releases = [];
  let selectedVersion = '';
  let searchQuery = '';
  let missingRequestedVersion = '';
  let activeTocIndex = 0;
  let tocLockUntil = 0;
  let scrollSpyRaf = 0;
  let lastSidebarItemHeight = 80;

  function compareSemverDesc(a, b) {
    const ma = SEMVER_RE.exec(a);
    const mb = SEMVER_RE.exec(b);
    if (!ma || !mb) return b.localeCompare(a);
    for (let i = 1; i <= 3; i += 1) {
      const diff = Number(mb[i]) - Number(ma[i]);
      if (diff !== 0) return diff;
    }
    if (ma[4] && !mb[4]) return 1;
    if (!ma[4] && mb[4]) return -1;
    return (mb[4] || '').localeCompare(ma[4] || '');
  }

  function normalizeVersion(raw) {
    if (typeof raw !== 'string') return '';
    const cleaned = raw.trim().replace(/^#/, '').replace(/^v/i, '');
    return SEMVER_RE.test(cleaned) ? cleaned : '';
  }

  function requestedVersionFromLocation() {
    const hashVer = normalizeVersion(window.location.hash);
    if (hashVer) return hashVer;
    const params = new URLSearchParams(window.location.search);
    return normalizeVersion(params.get('v') || params.get('version') || '');
  }

  function formatKoreanDate(isoDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(isoDate || ''));
    if (!match) return '';
    return `${Number(match[1])}년 ${Number(match[2])}월 ${Number(match[3])}일`;
  }

  function formatShortDate(isoDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(isoDate || ''));
    if (!match) return '';
    return `${Number(match[2])}월 ${Number(match[3])}일`;
  }

  function formatBytes(bytes) {
    if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return '';
    const mb = bytes / (1024 * 1024);
    return mb >= 10 ? `${mb.toFixed(1)} MB` : `${mb.toFixed(2)} MB`;
  }

  function slugifyHeading(title) {
    return String(title || '')
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function classifySection(title) {
    const t = title.trim();
    if (/오류\s*수정|고친\s*점|고친\s*문제|버그/u.test(t)) return 'fix';
    if (/약관|개인정보|라이선스/u.test(t)) return 'legal';
    return 'feature';
  }

  function splitTableRow(line) {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
  }

  /** Parse release notes markdown into structured title, summary paragraphs, and sections (including GFM tables). */
  function parseReleaseMarkdown(body) {
    const lines = String(body || '').replace(/\r\n?/g, '\n').split('\n');
    let title = '';
    const summaryParagraphs = [];
    const sections = [];
    let currentSection = null;
    let paragraphBuf = [];
    let listBuf = null;

    const flushParagraph = () => {
      if (!paragraphBuf.length) return;
      const text = paragraphBuf.join(' ').trim();
      paragraphBuf = [];
      if (!text) return;
      if (!currentSection) {
        summaryParagraphs.push(text);
      } else {
        currentSection.blocks.push({ type: 'p', text });
      }
    };

    const flushList = () => {
      if (!listBuf) return;
      if (currentSection) {
        currentSection.blocks.push(listBuf);
      } else {
        currentSection = { title: '주요 변경 사항', kind: 'feature', blocks: [listBuf] };
        sections.push(currentSection);
      }
      listBuf = null;
    };

    for (let i = 0; i < lines.length; i += 1) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();
      if (!trimmed) {
        flushParagraph();
        flushList();
        continue;
      }

      if (/^#\s+/.test(trimmed) && !title) {
        flushParagraph();
        flushList();
        title = trimmed.replace(/^#\s+/, '').trim();
        continue;
      }

      if (/^##\s+/.test(trimmed)) {
        flushParagraph();
        flushList();
        const heading = trimmed.replace(/^##\s+/, '').replace(/`([^`]+)`/g, '$1').trim();
        currentSection = { title: heading, kind: classifySection(heading), blocks: [] };
        sections.push(currentSection);
        continue;
      }

      if (/^###\s+/.test(trimmed)) {
        flushParagraph();
        flushList();
        if (!currentSection) {
          currentSection = { title: '변경 내용', kind: 'feature', blocks: [] };
          sections.push(currentSection);
        }
        currentSection.blocks.push({ type: 'h4', text: trimmed.replace(/^###\s+/, '').trim() });
        continue;
      }

      if (trimmed.includes('|') && i + 1 < lines.length && TABLE_SEP_RE.test(lines[i + 1].trim())) {
        flushParagraph();
        flushList();
        const headers = splitTableRow(trimmed);
        const rows = [];
        i += 2;
        while (i < lines.length) {
          const rowLine = lines[i].trim();
          if (!rowLine || !rowLine.includes('|')) break;
          rows.push(splitTableRow(rowLine));
          i += 1;
        }
        i -= 1;
        if (!currentSection) {
          currentSection = { title: '세부 정보', kind: 'feature', blocks: [] };
          sections.push(currentSection);
        }
        currentSection.blocks.push({ type: 'table', headers, rows });
        continue;
      }

      const ulMatch = /^[-*+]\s+(.*)$/.exec(trimmed);
      if (ulMatch) {
        flushParagraph();
        if (!listBuf || listBuf.type !== 'ul') {
          flushList();
          listBuf = { type: 'ul', items: [] };
        }
        listBuf.items.push(ulMatch[1].trim());
        continue;
      }

      const olMatch = /^\d+\.\s+(.*)$/.exec(trimmed);
      if (olMatch) {
        flushParagraph();
        if (!listBuf || listBuf.type !== 'ol') {
          flushList();
          listBuf = { type: 'ol', items: [] };
        }
        listBuf.items.push(olMatch[1].trim());
        continue;
      }

      if (listBuf && listBuf.items.length > 0 && /^\s{2,}/.test(rawLine)) {
        listBuf.items[listBuf.items.length - 1] += ' ' + trimmed;
        continue;
      }

      flushList();
      paragraphBuf.push(trimmed);
    }

    flushParagraph();
    flushList();

    const topicNames = sections
      .filter(s => s.kind !== 'legal')
      .map(s => s.title);
    const preview = topicNames.length
      ? topicNames.join(' · ')
      : (summaryParagraphs[0] || title || '');

    return {
      title: title || 'QueryBase 업데이트',
      summaryParagraphs,
      sections,
      preview,
    };
  }

  function isSafeHref(url) {
    return /^https:\/\//i.test(url) || /^mailto:/i.test(url);
  }

  /** Safely render inline markdown (**bold**, `code`, [label](https://... | #section), and paldyn.com links) via DOM nodes only. */
  function appendInlineMarkdown(parent, text, sectionSlugMap) {
    const tokenRe = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(([^)\s]+)\)|https:\/\/[^\s)]+|paldyn\.com\/[A-Za-z0-9/_-]+)/g;
    let last = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      const token = match[0];
      if (token.startsWith('`') && token.endsWith('`')) {
        const code = document.createElement('code');
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      } else if (token.startsWith('**') && token.endsWith('**')) {
        const strong = document.createElement('strong');
        appendInlineMarkdown(strong, token.slice(2, -2), sectionSlugMap);
        parent.appendChild(strong);
      } else if (token.startsWith('[')) {
        const split = token.indexOf('](');
        const label = token.slice(1, split);
        const href = token.slice(split + 2, -1);
        if (href.startsWith('#') && sectionSlugMap) {
          let decoded = href.slice(1);
          try {
            decoded = decodeURIComponent(decoded);
          } catch {
            // Use raw slug
          }
          const targetIdx = sectionSlugMap.get(slugifyHeading(decoded));
          if (targetIdx !== undefined) {
            const a = document.createElement('a');
            a.href = `#sec-${targetIdx}`;
            a.textContent = label;
            a.addEventListener('click', event => {
              event.preventDefault();
              const target = document.getElementById(`sec-${targetIdx}`);
              tocLockUntil = Date.now() + 650;
              setActiveTocIndex(targetIdx);
              if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            parent.appendChild(a);
          } else {
            parent.appendChild(document.createTextNode(label));
          }
        } else if (isSafeHref(href)) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = label;
          if (/^https:/i.test(href)) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          parent.appendChild(a);
        } else {
          parent.appendChild(document.createTextNode(label));
        }
      } else if (token.startsWith('https://') || token.startsWith('paldyn.com/')) {
        const cleaned = token.replace(/[.,;:!?]+$/, '');
        const trailing = token.slice(cleaned.length);
        const href = cleaned.startsWith('https://') ? cleaned : `https://${cleaned}`;
        const a = document.createElement('a');
        a.href = href;
        a.textContent = cleaned;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        parent.appendChild(a);
        if (trailing) parent.appendChild(document.createTextNode(trailing));
      }
      last = tokenRe.lastIndex;
    }
    if (last < text.length) {
      parent.appendChild(document.createTextNode(text.slice(last)));
    }
  }

  function normalizeRelease(raw) {
    if (!raw || raw.draft || raw.prerelease) return null;
    const tag = String(raw.tag || raw.tag_name || '').trim();
    const version = normalizeVersion(raw.version || tag);
    if (!version) return null;

    let downloads = {};
    if (raw.downloads && typeof raw.downloads === 'object' && !Array.isArray(raw.downloads)) {
      downloads = raw.downloads;
    } else if (Array.isArray(raw.assets)) {
      for (const asset of raw.assets) {
        if (!asset || typeof asset.name !== 'string' || typeof asset.browser_download_url !== 'string') continue;
        if (!asset.browser_download_url.startsWith(DOWNLOAD_PREFIX) || !asset.browser_download_url.endsWith('/' + asset.name)) continue;
        for (const spec of PLATFORM_SPECS) {
          if (spec.re.test(asset.name)) {
            downloads[spec.key] = { name: asset.name, url: asset.browser_download_url, size: Number(asset.size) || 0 };
          }
        }
      }
    }

    const body = String(raw.body || '').replace(/\r\n?/g, '\n').trim();
    const parsed = parseReleaseMarkdown(body);
    return {
      version,
      tag: `v${version}`,
      name: String(raw.name || `QueryBase ${version}`).trim(),
      publishedAt: String(raw.publishedAt || raw.published_at || raw.created_at || '').slice(0, 10),
      body,
      parsed,
      url: `${RELEASE_TAG_BASE}v${version}`,
      downloads,
      searchHaystack: `${version} v${version} ${parsed.title} ${body}`.toLowerCase(),
    };
  }

  function mergeReleases(baseList, incomingList) {
    const byVersion = new Map();
    for (const item of baseList) byVersion.set(item.version, item);
    for (const raw of incomingList) {
      const normalized = normalizeRelease(raw);
      if (normalized) byVersion.set(normalized.version, normalized);
    }
    return [...byVersion.values()].sort((a, b) => compareSemverDesc(a.version, b.version));
  }

  function createSvgIcon(kind) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (kind === 'link') {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p1.setAttribute('d', 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71');
      const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p2.setAttribute('d', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71');
      svg.append(p1, p2);
    } else if (kind === 'check') {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2.3');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M20 6 9 17l-5-5');
      svg.appendChild(p);
    }
    return svg;
  }

  function setActiveTocIndex(nextIdx) {
    if (!els.tocList) return;
    activeTocIndex = nextIdx;
    const links = els.tocList.querySelectorAll('.release-toc-link');
    links.forEach((link, idx) => {
      const isCurrent = idx === nextIdx;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function syncSidebarHeight() {
    if (!els.layout || !els.sidebarPanel || !els.navList) return;
    if (window.innerWidth <= 780) {
      els.sidebarPanel.style.height = '';
      return;
    }
    const margin = 24;
    const layoutTopAtZero = Math.round(els.layout.getBoundingClientRect().top + window.scrollY);
    const maxPanelHeight = Math.max(240, Math.min(window.innerHeight - margin * 2, window.innerHeight - layoutTopAtZero - margin));

    const panelStyle = window.getComputedStyle(els.sidebarPanel);
    const navStyle = window.getComputedStyle(els.navList);
    const borderY = (parseFloat(panelStyle.borderTopWidth) || 0) + (parseFloat(panelStyle.borderBottomWidth) || 0);
    const topH = els.sidebarTop ? els.sidebarTop.getBoundingClientRect().height : 0;
    const navMarginY = (parseFloat(navStyle.marginTop) || 0) + (parseFloat(navStyle.marginBottom) || 0);
    const navPaddingY = (parseFloat(navStyle.paddingTop) || 0) + (parseFloat(navStyle.paddingBottom) || 0);
    const gap = parseFloat(navStyle.rowGap) || parseFloat(navStyle.gap) || 4;
    const sampleItem = els.navList.querySelector('.releases-ver-item');
    if (sampleItem) {
      const measured = sampleItem.getBoundingClientRect().height;
      if (measured > 0) lastSidebarItemHeight = measured;
    }
    const itemH = lastSidebarItemHeight;

    if (itemH > 0) {
      const availListHeight = Math.max(itemH, maxPanelHeight - borderY - topH - navMarginY - navPaddingY);
      const fitCount = Math.max(1, Math.floor((availListHeight + gap + 0.5) / (itemH + gap)));
      const totalCount = releases.length || fitCount;
      const visibleCount = Math.max(1, Math.min(fitCount, totalCount));
      const snappedListHeight = visibleCount * itemH + Math.max(0, visibleCount - 1) * gap;
      const snappedPanelHeight = Math.ceil(borderY + topH + navMarginY + navPaddingY + snappedListHeight);
      els.sidebarPanel.style.height = `${snappedPanelHeight}px`;
      return;
    }
    els.sidebarPanel.style.height = `${maxPanelHeight}px`;
  }

  function syncTocScrollSpy() {
    scrollSpyRaf = 0;
    if (!els.tocRail || els.tocRail.hidden || !els.tocList) return;
    if (Date.now() < tocLockUntil) return;
    const sections = els.reader.querySelectorAll('.release-section');
    if (!sections.length) return;

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      setActiveTocIndex(sections.length - 1);
      return;
    }

    let current = 0;
    const threshold = 132;
    sections.forEach((sec, idx) => {
      if (sec.getBoundingClientRect().top <= threshold) {
        current = idx;
      }
    });
    if (current !== activeTocIndex) {
      setActiveTocIndex(current);
    }
  }

  function scheduleTocScrollSpy() {
    if (scrollSpyRaf) return;
    scrollSpyRaf = window.requestAnimationFrame(syncTocScrollSpy);
  }

  function renderTocRail(rel) {
    if (!els.tocRail || !els.tocList) return;
    els.tocList.textContent = '';
    const sections = rel?.parsed?.sections || [];
    if (!sections.length) {
      els.tocRail.hidden = true;
      return;
    }

    els.tocRail.hidden = false;
    const frag = document.createDocumentFragment();
    sections.forEach((sec, idx) => {
      const anchor = document.createElement('a');
      anchor.className = `release-toc-link${idx === 0 ? ' is-active' : ''}`;
      anchor.href = `#sec-${idx}`;
      if (idx === 0) anchor.setAttribute('aria-current', 'location');

      const dot = document.createElement('span');
      dot.className = `release-toc-dot${sec.kind === 'fix' ? ' is-fix' : sec.kind === 'legal' ? ' is-legal' : ''}`;
      dot.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.textContent = sec.title;

      anchor.append(dot, label);
      anchor.addEventListener('click', event => {
        event.preventDefault();
        const target = document.getElementById(`sec-${idx}`);
        tocLockUntil = Date.now() + 650;
        setActiveTocIndex(idx);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      frag.appendChild(anchor);
    });
    els.tocList.appendChild(frag);
    activeTocIndex = 0;
  }

  function filteredReleases() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return releases;
    const terms = q.split(/\s+/).filter(Boolean);
    return releases.filter(r => terms.every(term => r.searchHaystack.includes(term)));
  }

  function updateMeta() {
    if (!releases.length) return;
    if (els.metaLatest) els.metaLatest.textContent = releases[0].tag;
    if (els.metaCount) els.metaCount.textContent = `${releases.length}개`;
  }

  function renderSidebar() {
    const list = filteredReleases();
    const q = searchQuery.trim();
    if (els.searchClear) els.searchClear.hidden = !q;
    if (els.searchCount) {
      els.searchCount.hidden = !q;
      els.searchCount.textContent = q ? `${list.length}개 버전 일치` : '';
    }

    els.navList.textContent = '';
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'releases-nav-empty';
      empty.textContent = '검색 조건과 일치하는 릴리스가 없습니다.';
      els.navList.appendChild(empty);
      syncSidebarHeight();
      return;
    }

    const latestVersion = releases[0]?.version;
    const frag = document.createDocumentFragment();
    for (const rel of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `releases-ver-item${rel.version === selectedVersion ? ' is-active' : ''}`;
      btn.dataset.version = rel.version;
      btn.setAttribute('aria-current', rel.version === selectedVersion ? 'true' : 'false');

      const top = document.createElement('div');
      top.className = 'releases-ver-top';

      const tag = document.createElement('span');
      tag.className = 'releases-ver-tag';
      tag.textContent = rel.tag;
      top.appendChild(tag);

      if (rel.version === latestVersion) {
        const badge = document.createElement('span');
        badge.className = 'releases-ver-badge';
        badge.textContent = '최신';
        top.appendChild(badge);
      } else if (rel.publishedAt) {
        const date = document.createElement('span');
        date.className = 'releases-ver-date';
        date.textContent = formatShortDate(rel.publishedAt);
        top.appendChild(date);
      }

      const preview = document.createElement('span');
      preview.className = 'releases-ver-preview';
      preview.textContent = rel.parsed.preview;

      btn.append(top, preview);
      btn.addEventListener('click', () => selectVersion(rel.version, { updateHash: true, scrollReader: true }));
      frag.appendChild(btn);
    }
    els.navList.appendChild(frag);
    syncSidebarHeight();
  }

  function scrollActiveSidebarItemIntoView() {
    const active = els.navList.querySelector('.releases-ver-item.is-active');
    if (!active) return;
    if (window.innerWidth <= 780) {
      const targetLeft = active.offsetLeft - 8;
      if (targetLeft < els.navList.scrollLeft || targetLeft + active.offsetWidth > els.navList.scrollLeft + els.navList.clientWidth) {
        els.navList.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
      return;
    }
    const itemTop = active.offsetTop;
    const itemBottom = itemTop + active.offsetHeight;
    const viewTop = els.navList.scrollTop;
    const viewBottom = viewTop + els.navList.clientHeight;
    if (itemTop < viewTop) {
      els.navList.scrollTop = Math.max(0, itemTop);
    } else if (itemBottom > viewBottom) {
      els.navList.scrollTop = Math.max(0, itemBottom - els.navList.clientHeight);
    }
  }

  function renderNotice() {
    if (!els.notice) return;
    if (!missingRequestedVersion) {
      els.notice.hidden = true;
      els.notice.textContent = '';
      return;
    }
    els.notice.hidden = false;
    els.notice.textContent = '';
    const msg = document.createElement('span');
    msg.append('요청한 버전 ');
    const strong = document.createElement('strong');
    strong.textContent = `v${missingRequestedVersion}`;
    msg.append(strong, ' 릴리스 노트를 아직 찾지 못해 최신 릴리스를 보여 드립니다.');
    els.notice.appendChild(msg);
  }

  function renderReader() {
    els.reader.textContent = '';
    if (els.pager) els.pager.textContent = '';

    if (!releases.length) {
      if (els.tocRail) els.tocRail.hidden = true;
      const empty = document.createElement('div');
      empty.className = 'release-empty';
      empty.textContent = '릴리스 노트를 불러오는 중입니다…';
      els.reader.appendChild(empty);
      return;
    }

    const index = releases.findIndex(r => r.version === selectedVersion);
    const rel = index >= 0 ? releases[index] : releases[0];
    const isLatest = rel.version === releases[0].version;

    document.title = `QueryBase ${rel.tag} 릴리스 노트 — PALDYN`;

    const sectionSlugMap = new Map();
    rel.parsed.sections.forEach((sec, idx) => {
      const slug = slugifyHeading(sec.title);
      if (slug && !sectionSlugMap.has(slug)) sectionSlugMap.set(slug, idx);
    });

    // 1. Reader Header
    const head = document.createElement('div');
    head.className = 'release-reader-head';

    const headLeft = document.createElement('div');
    headLeft.className = 'release-head-left';

    const verRow = document.createElement('div');
    verRow.className = 'release-version-row';

    const verEl = document.createElement('span');
    verEl.className = 'release-version';
    verEl.textContent = rel.tag;
    verRow.appendChild(verEl);

    const pill = document.createElement('span');
    pill.className = `release-pill ${isLatest ? 'release-pill-latest' : 'release-pill-archive'}`;
    pill.textContent = isLatest ? '최신 릴리스' : '이전 버전';
    verRow.appendChild(pill);

    const titleEl = document.createElement('h2');
    titleEl.className = 'release-title';
    titleEl.textContent = rel.parsed.title;

    const submeta = document.createElement('div');
    submeta.className = 'release-submeta';
    const metaParts = [];
    if (rel.publishedAt) metaParts.push(`배포일 ${formatKoreanDate(rel.publishedAt)}`);
    const availPlatforms = PLATFORM_SPECS.filter(spec => rel.downloads[spec.key]);
    const osLabels = [];
    if (availPlatforms.some(p => p.os === 'mac')) osLabels.push('macOS');
    if (availPlatforms.some(p => p.os === 'windows')) osLabels.push('Windows');
    if (availPlatforms.some(p => p.os === 'linux')) osLabels.push('Linux');
    if (osLabels.length) metaParts.push(osLabels.join(' · '));
    metaParts.forEach((part, idx) => {
      if (idx > 0) {
        const dot = document.createElement('span');
        dot.className = 'release-submeta-dot';
        dot.setAttribute('aria-hidden', 'true');
        submeta.appendChild(dot);
      }
      const span = document.createElement('span');
      span.textContent = part;
      submeta.appendChild(span);
    });
    if (rel.url) {
      if (metaParts.length) {
        const dot = document.createElement('span');
        dot.className = 'release-submeta-dot';
        dot.setAttribute('aria-hidden', 'true');
        submeta.appendChild(dot);
      }
      const ghLink = document.createElement('a');
      ghLink.className = 'release-submeta-link';
      ghLink.href = rel.url;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      ghLink.textContent = 'GitHub Releases ↗';
      submeta.appendChild(ghLink);
    }

    headLeft.append(verRow, titleEl, submeta);

    // Copy Permalink Button
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'release-copy-btn';
    copyBtn.setAttribute('aria-label', `${rel.tag} 릴리스 노트 링크 복사`);
    const copyText = document.createElement('span');
    copyText.textContent = '링크 복사';
    copyBtn.append(createSvgIcon('link'), copyText);
    let copyTimer = null;
    copyBtn.addEventListener('click', async () => {
      const shareUrl = `https://paldyn.com/querybase/releases/#${rel.tag}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch {
        // Ignore clipboard errors in non-secure local previews
      }
      copyBtn.classList.add('is-copied');
      copyBtn.replaceChildren(createSvgIcon('check'), Object.assign(document.createElement('span'), { textContent: '복사됨' }));
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.replaceChildren(createSvgIcon('link'), Object.assign(document.createElement('span'), { textContent: '링크 복사' }));
      }, 2000);
    });

    head.append(headLeft, copyBtn);
    els.reader.appendChild(head);

    // 2. Lead Summary Box
    if (rel.parsed.summaryParagraphs.length) {
      const summaryBox = document.createElement('div');
      summaryBox.className = 'release-summary';
      for (const para of rel.parsed.summaryParagraphs) {
        const p = document.createElement('p');
        appendInlineMarkdown(p, para, sectionSlugMap);
        summaryBox.appendChild(p);
      }
      els.reader.appendChild(summaryBox);
    }

    // 3. Responsive Inline Section Quick-Jump Chips (hidden on wide desktop where right sticky TOC rail is shown)
    if (rel.parsed.sections.length >= 2) {
      const toc = document.createElement('nav');
      toc.className = 'release-toc-inline';
      toc.setAttribute('aria-label', `${rel.tag} 변경 항목 바로가기`);
      rel.parsed.sections.forEach((sec, idx) => {
        const anchor = document.createElement('a');
        anchor.href = `#sec-${idx}`;
        const dot = document.createElement('span');
        dot.className = `release-toc-dot${sec.kind === 'fix' ? ' is-fix' : sec.kind === 'legal' ? ' is-legal' : ''}`;
        dot.setAttribute('aria-hidden', 'true');
        anchor.append(dot, document.createTextNode(sec.title));
        anchor.addEventListener('click', event => {
          event.preventDefault();
          const target = document.getElementById(`sec-${idx}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        toc.appendChild(anchor);
      });
      els.reader.appendChild(toc);
    }

    renderTocRail(rel);

    // 4. Sections Body
    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'release-body';
    rel.parsed.sections.forEach((sec, idx) => {
      const sectionEl = document.createElement('section');
      sectionEl.className = 'release-section';
      sectionEl.id = `sec-${idx}`;

      const h3 = document.createElement('h3');
      const dot = document.createElement('span');
      dot.className = `release-sec-dot${sec.kind === 'fix' ? ' is-fix' : sec.kind === 'legal' ? ' is-legal' : ''}`;
      dot.setAttribute('aria-hidden', 'true');
      h3.append(dot, document.createTextNode(sec.title));
      sectionEl.appendChild(h3);

      for (const block of sec.blocks) {
        if (block.type === 'h4') {
          const h4 = document.createElement('h4');
          appendInlineMarkdown(h4, block.text, sectionSlugMap);
          sectionEl.appendChild(h4);
        } else if (block.type === 'p') {
          const p = document.createElement('p');
          appendInlineMarkdown(p, block.text, sectionSlugMap);
          sectionEl.appendChild(p);
        } else if (block.type === 'ul' || block.type === 'ol') {
          const listEl = document.createElement(block.type);
          for (const itemText of block.items) {
            const li = document.createElement('li');
            appendInlineMarkdown(li, itemText, sectionSlugMap);
            listEl.appendChild(li);
          }
          sectionEl.appendChild(listEl);
        } else if (block.type === 'table') {
          const wrap = document.createElement('div');
          wrap.className = 'release-table-wrap';
          const table = document.createElement('table');
          table.className = 'release-table';
          const thead = document.createElement('thead');
          const headTr = document.createElement('tr');
          for (const hCell of block.headers) {
            const th = document.createElement('th');
            th.scope = 'col';
            appendInlineMarkdown(th, hCell, sectionSlugMap);
            headTr.appendChild(th);
          }
          thead.appendChild(headTr);
          table.appendChild(thead);

          const tbody = document.createElement('tbody');
          for (const row of block.rows) {
            const tr = document.createElement('tr');
            for (let c = 0; c < block.headers.length; c += 1) {
              const td = document.createElement('td');
              appendInlineMarkdown(td, row[c] || '', sectionSlugMap);
              tr.appendChild(td);
            }
            tbody.appendChild(tr);
          }
          table.appendChild(tbody);
          wrap.appendChild(table);
          sectionEl.appendChild(wrap);
        }
      }
      bodyWrap.appendChild(sectionEl);
    });
    els.reader.appendChild(bodyWrap);

    // 5. Compact Inline Downloads Bar
    if (availPlatforms.length) {
      const dlSection = document.createElement('div');
      dlSection.className = 'release-downloads';
      dlSection.setAttribute('aria-label', `${rel.tag} 설치 파일`);

      const dlLabel = document.createElement('span');
      dlLabel.className = 'release-downloads-label';
      dlLabel.textContent = `${rel.tag} 설치 파일`;
      dlSection.appendChild(dlLabel);

      for (const spec of availPlatforms) {
        const asset = rel.downloads[spec.key];
        const btn = document.createElement('a');
        btn.className = 'release-dl-btn';
        btn.href = isLatest && spec.counter
          ? `${COUNTER_ORIGIN}/querybase/latest/${encodeURIComponent(spec.key)}?src=releases`
          : asset.url;
        const sizeLabel = formatBytes(asset.size);
        const detail = sizeLabel ? `${spec.title} (${spec.sub} · ${sizeLabel})` : `${spec.title} (${spec.sub})`;
        btn.title = detail;
        btn.setAttribute('aria-label', `${rel.tag} ${detail} 다운로드`);

        const ext = document.createElement('code');
        ext.textContent = spec.ext;

        btn.append(document.createTextNode(`${spec.title} `), ext);
        dlSection.appendChild(btn);
      }
      els.reader.appendChild(dlSection);
    }

    // 6. Prev / Next Pager
    if (els.pager) {
      const older = releases[index + 1] || null;
      const newer = index > 0 ? releases[index - 1] : null;

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'release-pager-btn is-prev';
      prevBtn.disabled = !older;
      const prevDir = document.createElement('span');
      prevDir.className = 'release-pager-dir';
      prevDir.textContent = older ? '← 이전 버전' : '가장 처음 버전입니다';
      const prevVer = document.createElement('span');
      prevVer.className = 'release-pager-ver';
      prevVer.textContent = older ? `${older.tag} · ${formatShortDate(older.publishedAt)}` : '—';
      prevBtn.append(prevDir, prevVer);
      if (older) prevBtn.addEventListener('click', () => selectVersion(older.version, { updateHash: true, scrollReader: true }));

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'release-pager-btn is-next';
      nextBtn.disabled = !newer;
      const nextDir = document.createElement('span');
      nextDir.className = 'release-pager-dir';
      nextDir.textContent = newer ? '다음 버전 →' : '가장 최신 버전입니다';
      const nextVer = document.createElement('span');
      nextVer.className = 'release-pager-ver';
      nextVer.textContent = newer ? `${newer.tag} · ${formatShortDate(newer.publishedAt)}` : '—';
      nextBtn.append(nextDir, nextVer);
      if (newer) nextBtn.addEventListener('click', () => selectVersion(newer.version, { updateHash: true, scrollReader: true }));

      els.pager.append(prevBtn, nextBtn);
    }
  }

  function selectVersion(version, { updateHash = false, scrollReader = false } = {}) {
    if (!releases.length) return;
    const exists = releases.some(r => r.version === version);
    if (exists) {
      selectedVersion = version;
      missingRequestedVersion = '';
    } else {
      selectedVersion = releases[0].version;
      missingRequestedVersion = version || '';
    }

    if (updateHash && exists) {
      const nextHash = `#v${selectedVersion}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', `${window.location.pathname}${nextHash}`);
      }
    }

    renderNotice();
    renderSidebar();
    renderReader();
    scrollActiveSidebarItemIntoView();

    if (scrollReader && typeof els.reader.scrollIntoView === 'function') {
      const rect = els.reader.getBoundingClientRect();
      if (rect.top < 0 || window.innerWidth <= 780) {
        els.reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function applyLocationSelection() {
    const requested = requestedVersionFromLocation();
    if (requested) {
      selectVersion(requested, { updateHash: false, scrollReader: false });
    } else if (releases.length) {
      selectVersion(releases[0].version, { updateHash: false, scrollReader: false });
    }
  }

  // Wire search input
  if (els.searchInput) {
    els.searchInput.addEventListener('input', () => {
      searchQuery = els.searchInput.value;
      renderSidebar();
    });
    els.searchInput.addEventListener('keydown', event => {
      if (event.key === 'Escape' && searchQuery) {
        searchQuery = '';
        els.searchInput.value = '';
        renderSidebar();
      }
    });
  }
  if (els.searchClear) {
    els.searchClear.addEventListener('click', () => {
      searchQuery = '';
      if (els.searchInput) {
        els.searchInput.value = '';
        els.searchInput.focus();
      }
      renderSidebar();
    });
  }

  window.addEventListener('scroll', scheduleTocScrollSpy, { passive: true });
  window.addEventListener('resize', () => {
    syncSidebarHeight();
    scheduleTocScrollSpy();
  }, { passive: true });
  if (document.fonts && typeof document.fonts.ready?.then === 'function') {
    document.fonts.ready.then(syncSidebarHeight).catch(() => {});
  }
  syncSidebarHeight();

  window.addEventListener('hashchange', () => {
    const requested = requestedVersionFromLocation();
    if (requested && requested !== selectedVersion) {
      selectVersion(requested, { updateHash: false, scrollReader: true });
    }
  });

  // 1) Instant render from static snapshot
  const snapshot = Array.isArray(window.QUERYBASE_RELEASES_SNAPSHOT) ? window.QUERYBASE_RELEASES_SNAPSHOT : [];
  releases = mergeReleases([], snapshot);
  updateMeta();
  applyLocationSelection();

  // 2) Live refresh from GitHub Releases API (picks up newly published versions automatically without site redeploy)
  (async () => {
    let timer;
    try {
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit',
        signal: controller.signal,
      });
      if (!response.ok) return;
      const live = await response.json();
      if (!Array.isArray(live) || !live.length) return;
      const merged = mergeReleases(releases, live);
      const prevTop = releases[0]?.version;
      const prevLen = releases.length;
      const prevSelectedMissing = !!missingRequestedVersion;
      releases = merged;
      updateMeta();
      const requested = requestedVersionFromLocation();
      if (requested && prevSelectedMissing && releases.some(r => r.version === requested)) {
        selectVersion(requested, { updateHash: false, scrollReader: false });
      } else if (releases.length !== prevLen || releases[0]?.version !== prevTop) {
        if (!requested && prevTop === selectedVersion) {
          selectedVersion = releases[0].version;
        }
        renderNotice();
        renderSidebar();
        renderReader();
      }
    } catch {
      // Static snapshot already rendered cleanly
    } finally {
      clearTimeout(timer);
    }
  })();
})();
