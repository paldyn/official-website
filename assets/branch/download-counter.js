(() => {
  'use strict';

  const COUNTER_ORIGIN = 'https://branch-download-counter.dev21mo-508.workers.dev';
  const FALLBACK_RELEASES_URL = 'https://github.com/paldyn/Branch-releases/releases/latest';
  const VALID_PLATFORMS = new Set(['mac-arm64', 'mac-x64', 'windows-x64', 'windows-arm64']);

  function buildDownloadUrl(platform, source) {
    const key = String(platform || '').toLowerCase();
    if (!VALID_PLATFORMS.has(key)) return FALLBACK_RELEASES_URL;
    const base = `${COUNTER_ORIGIN}/branch/latest/${key}`;
    return source ? `${base}?src=${encodeURIComponent(source)}` : base;
  }

  async function fetchStats() {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch(`${COUNTER_ORIGIN}/branch/stats`, {
        method: 'GET',
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data.total !== 'number' || !Number.isFinite(data.total) || data.total < 0) {
        return null;
      }
      return data;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  }

  window.BranchDownloads = {
    origin: COUNTER_ORIGIN,
    downloadUrl: buildDownloadUrl,
    fetchStats,
  };

  function isEnglish() {
    return /^en\b/i.test(document.documentElement.lang || '');
  }

  let latestStats = null;

  function renderCounter() {
    const container = document.querySelector('[data-download-counter]');
    if (!container || !latestStats) return;

    const textEl = container.querySelector('[data-download-counter-text]');
    const sepEl = container.querySelector('[data-download-counter-sep]');
    const verEl = container.querySelector('[data-download-counter-ver]');
    if (!textEl) return;

    const total = Math.max(0, Math.floor(latestStats.total));
    const en = isEnglish();
    const formatted = new Intl.NumberFormat(en ? 'en-US' : 'ko-KR').format(total);

    textEl.textContent = '';
    const countStrong = document.createElement('strong');
    countStrong.className = 'hero-download-stat-count';
    countStrong.textContent = formatted;

    if (en) {
      textEl.append(countStrong, total === 1 ? ' download' : ' downloads');
    } else {
      textEl.append('누적 다운로드 ', countStrong, '회');
    }

    const version = typeof latestStats.latestVersion === 'string' ? latestStats.latestVersion.trim() : '';
    if (verEl && sepEl) {
      if (version) {
        verEl.textContent = version.startsWith('v') ? version : `v${version}`;
        verEl.hidden = false;
        sepEl.hidden = false;
      } else {
        verEl.hidden = true;
        sepEl.hidden = true;
      }
    }

    container.hidden = false;
  }

  async function refreshCounter() {
    const data = await fetchStats();
    if (!data) return;
    latestStats = data;
    renderCounter();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('[data-download-counter]');
    if (!container) return;

    void refreshCounter();

    window.addEventListener('branch:langchange', () => {
      if (latestStats) renderCounter();
    });

    // When a visitor starts a download from this page, refresh the live count shortly after.
    let pendingRefresh = 0;
    document.addEventListener('click', event => {
      const link = event.target?.closest?.(`a[href^="${COUNTER_ORIGIN}/branch/latest/"]`);
      if (!link) return;
      window.clearTimeout(pendingRefresh);
      pendingRefresh = window.setTimeout(() => {
        void refreshCounter();
      }, 1800);
    });
  });
})();
