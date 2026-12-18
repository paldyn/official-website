(() => {
  'use strict';

  const COUNTER_ORIGIN = 'https://querybase-download-counter.dev21mo-508.workers.dev';
  const FALLBACK_RELEASES_URL = 'https://github.com/paldyn/QueryBase-releases/releases/latest';
  const VALID_PLATFORMS = new Set([
    'mac-arm64', 'mac-x64',
    'windows-x64', 'windows-arm64',
    'linux-x64', 'linux-arm64',
    'linux-x64-deb', 'linux-arm64-deb',
    'linux-x64-rpm', 'linux-arm64-rpm',
    'linux-x64-tar', 'linux-arm64-tar',
  ]);

  function buildDownloadUrl(platform, source) {
    const key = String(platform || '').toLowerCase();
    if (!VALID_PLATFORMS.has(key)) return FALLBACK_RELEASES_URL;
    const base = `${COUNTER_ORIGIN}/querybase/latest/${key}`;
    return source ? `${base}?src=${encodeURIComponent(source)}` : base;
  }

  async function fetchStats() {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch(`${COUNTER_ORIGIN}/querybase/stats`, {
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
    return 1350;
  }

  function pulseElement(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('is-bumped');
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

  let hasAnimated = false;

  function triggerCountUps(band) {
    if (hasAnimated || !band) return;
    hasAnimated = true;
    const nodes = [...band.querySelectorAll('[data-count-up]')];
    nodes.forEach((node, idx) => {
      const target = Number.parseInt(node.getAttribute('data-count-up') || '0', 10);
      if (!Number.isFinite(target)) return;
      animateValue(node, 0, target, { delay: idx * 120, pulseOnFinish: target > 0 });
    });
  }

  async function hydrateLatestVersion() {
    const verTextEl = document.querySelector('[data-download-counter-ver-text]');
    if (!verTextEl) return;
    const data = await fetchStats();
    const version = typeof data?.latestVersion === 'string' ? data.latestVersion.trim() : '';
    if (version) {
      verTextEl.textContent = version.startsWith('v') ? version : `v${version}`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const band = document.querySelector('[data-metrics-band]');
    if (!band) return;

    if (typeof IntersectionObserver === 'function') {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          triggerCountUps(band);
        }
      }, { threshold: 0.15 });
      observer.observe(band);
    } else {
      triggerCountUps(band);
    }

    void hydrateLatestVersion();

    window.addEventListener('querybase:langchange', () => {
      if (!hasAnimated) return;
      band.querySelectorAll('[data-count-up]').forEach(node => {
        const target = Number.parseInt(node.getAttribute('data-count-up') || '0', 10);
        if (Number.isFinite(target)) node.textContent = formatCount(target);
      });
    });
  });
})();
