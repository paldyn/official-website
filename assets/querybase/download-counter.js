(() => {
  'use strict';

  const COUNTER_ORIGIN = 'https://querybase-download-counter.dev21mo-508.workers.dev';
  const FALLBACK_RELEASES_URL = 'https://github.com/paldyn/QueryBase-releases/releases/latest';
  const VALID_PLATFORMS = new Set(['mac-arm64', 'mac-x64', 'windows-x64', 'windows-arm64']);

  function buildDownloadUrl(platform, source) {
    const key = String(platform || '').toLowerCase();
    if (!VALID_PLATFORMS.has(key)) return FALLBACK_RELEASES_URL;
    const base = `${COUNTER_ORIGIN}/querybase/latest/${key}`;
    return source ? `${base}?src=${encodeURIComponent(source)}` : base;
  }

  function localPreviewOverride() {
    const host = window.location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1') return null;
    const raw = new URLSearchParams(window.location.search).get('preview-downloads');
    if (raw === null) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }

  async function fetchStats() {
    const previewTotal = localPreviewOverride();
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch(`${COUNTER_ORIGIN}/querybase/stats`, {
        method: 'GET',
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!res.ok) {
        return previewTotal !== null ? { total: previewTotal, latestVersion: 'v0.8.1' } : null;
      }
      const data = await res.json();
      if (!data || typeof data.total !== 'number' || !Number.isFinite(data.total) || data.total < 0) {
        return previewTotal !== null ? { total: previewTotal, latestVersion: 'v0.8.1' } : null;
      }
      if (previewTotal !== null) {
        return { ...data, total: previewTotal };
      }
      return data;
    } catch {
      return previewTotal !== null ? { total: previewTotal, latestVersion: 'v0.8.1' } : null;
    } finally {
      window.clearTimeout(timer);
    }
  }

  window.QueryBaseDownloads = {
    origin: COUNTER_ORIGIN,
    downloadUrl: buildDownloadUrl,
    fetchStats,
  };

  function isEnglish() {
    return /^en\b/i.test(document.documentElement.lang || '');
  }

  function formatCount(value) {
    return new Intl.NumberFormat(isEnglish() ? 'en-US' : 'ko-KR').format(Math.max(0, Math.round(value)));
  }

  function prefersReducedMotion() {
    return typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function durationForDelta(delta) {
    const abs = Math.abs(delta);
    if (abs <= 0) return 0;
    if (abs <= 15) return 700;
    if (abs <= 120) return 1100;
    if (abs <= 1500) return 1350;
    return 1550;
  }

  function pulseElement(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('is-bumped');
    // Force reflow so repeat increments replay cleanly.
    void el.offsetWidth;
    el.classList.add('is-bumped');
  }

  const activeRafs = new WeakMap();

  function animateValue(el, from, to, { delay = 0, pulseOnFinish = false } = {}) {
    if (!el) return;
    const prev = activeRafs.get(el);
    if (prev) window.cancelAnimationFrame(prev);

    const startVal = Math.max(0, Math.round(from));
    const endVal = Math.max(0, Math.round(to));

    if (prefersReducedMotion() || startVal === endVal) {
      el.textContent = formatCount(endVal);
      if (pulseOnFinish && endVal > 0) pulseElement(el);
      return;
    }

    const duration = durationForDelta(endVal - startVal);
    let startTime = 0;

    const tick = now => {
      if (!startTime) startTime = now + delay;
      if (now < startTime) {
        activeRafs.set(el, window.requestAnimationFrame(tick));
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Quintic ease-out: quick launch with silky deceleration on landing.
      const eased = 1 - Math.pow(1 - progress, 5);
      const current = Math.round(startVal + (endVal - startVal) * eased);
      el.textContent = formatCount(current);

      if (progress < 1) {
        activeRafs.set(el, window.requestAnimationFrame(tick));
      } else {
        activeRafs.delete(el);
        el.textContent = formatCount(endVal);
        if (pulseOnFinish) pulseElement(el);
      }
    };

    el.textContent = formatCount(startVal);
    activeRafs.set(el, window.requestAnimationFrame(tick));
  }

  let latestStats = null;
  let displayedTotal = 0;
  let hasAnimatedDownloads = false;
  let hasAnimatedStatic = false;
  let isBandVisible = false;

  function updatePlatformTooltip(container) {
    if (!container || !latestStats?.byPlatform) return;
    const bp = latestStats.byPlatform;
    const mac = (Number(bp['mac-arm64']) || 0) + (Number(bp['mac-x64']) || 0);
    const win = (Number(bp['windows-x64']) || 0) + (Number(bp['windows-arm64']) || 0);
    if (mac + win > 0) {
      container.title = `macOS ${formatCount(mac)} · Windows ${formatCount(win)}`;
    }
  }

  function renderVersion() {
    const version = typeof latestStats?.latestVersion === 'string' ? latestStats.latestVersion.trim() : '';
    if (!version) return;
    const verTextEl = document.querySelector('[data-download-counter-ver-text]');
    if (verTextEl) {
      verTextEl.textContent = version.startsWith('v') ? version : `v${version}`;
    }
  }

  function renderDownloads(animate) {
    const container = document.querySelector('[data-download-counter]');
    const valueEl = container?.querySelector('[data-download-counter-value]');
    if (!container || !valueEl || !latestStats) return;

    const target = Math.max(0, Math.floor(latestStats.total));
    renderVersion();
    updatePlatformTooltip(container);

    if (!animate) {
      valueEl.textContent = formatCount(target);
      displayedTotal = target;
      return;
    }

    if (!hasAnimatedDownloads) {
      hasAnimatedDownloads = true;
      displayedTotal = target;
      animateValue(valueEl, 0, target, { pulseOnFinish: true });
      return;
    }

    if (target !== displayedTotal) {
      const from = displayedTotal;
      displayedTotal = target;
      animateValue(valueEl, from, target, { pulseOnFinish: true });
    }
  }

  function triggerStaticCountUps(band) {
    if (hasAnimatedStatic || !band) return;
    hasAnimatedStatic = true;
    const nodes = [...band.querySelectorAll('[data-count-up]')];
    nodes.forEach((node, idx) => {
      const target = Number.parseInt(node.getAttribute('data-count-up') || '0', 10);
      if (!Number.isFinite(target)) return;
      animateValue(node, 0, target, { delay: 100 + idx * 110, pulseOnFinish: target > 0 });
    });
  }

  async function refreshCounter() {
    const data = await fetchStats();
    if (!data) return;
    latestStats = data;
    renderVersion();
    if (isBandVisible) {
      renderDownloads(true);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const band = document.querySelector('[data-metrics-band]');
    if (!band) return;

    const onReveal = () => {
      if (isBandVisible) return;
      isBandVisible = true;
      triggerStaticCountUps(band);
      if (latestStats) {
        renderDownloads(true);
      }
    };

    if (typeof IntersectionObserver === 'function') {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          onReveal();
        }
      }, { threshold: 0.15 });
      observer.observe(band);
    } else {
      onReveal();
    }

    void refreshCounter();

    window.addEventListener('querybase:langchange', () => {
      if (latestStats && hasAnimatedDownloads) {
        renderDownloads(false);
      }
      if (hasAnimatedStatic) {
        band.querySelectorAll('[data-count-up]').forEach(node => {
          const target = Number.parseInt(node.getAttribute('data-count-up') || '0', 10);
          if (Number.isFinite(target)) node.textContent = formatCount(target);
        });
      }
    });

    // When a visitor clicks any download button on this page, re-fetch live count and animate increment.
    let pendingRefresh = 0;
    document.addEventListener('click', event => {
      const link = event.target?.closest?.(`a[href^="${COUNTER_ORIGIN}/querybase/latest/"]`);
      if (!link) return;
      window.clearTimeout(pendingRefresh);
      pendingRefresh = window.setTimeout(() => {
        void refreshCounter();
      }, 1800);
    });
  });
})();
