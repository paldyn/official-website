(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'branch.website.lang';
  const LEGACY_LANG_KEY = 'branch.website.pricing.lang';

  const NAV_COPY = {
    ko: {
      skipLink: '본문으로 바로가기',
      navOverview: '소개',
      navPricing: '요금제',
      navReleases: '릴리즈 노트',
      navDownload: '다운로드',
      footerSupport: '고객지원',
      footerTerms: '이용약관',
      footerPrivacy: '개인정보처리방침',
      footerRefund: '환불 정책',
    },
    en: {
      skipLink: 'Skip to main content',
      navOverview: 'Overview',
      navPricing: 'Pricing',
      navReleases: 'Release notes',
      navDownload: 'Download',
      footerSupport: 'Support',
      footerTerms: 'Terms of Use',
      footerPrivacy: 'Privacy Policy',
      footerRefund: 'Refund Policy',
    },
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('lang') || '').toLowerCase();
    if (param === 'en' || param === 'ko') return param;
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
        || window.localStorage.getItem(LEGACY_LANG_KEY);
      if (saved === 'en' || saved === 'ko') return saved;
    } catch { /* ignore */ }
    return (navigator.language || '').toLowerCase().startsWith('ko') ? 'ko' : 'en';
  }

  function applyLang(lang, persist = false) {
    const active = lang === 'en' ? 'en' : 'ko';
    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, active);
      } catch { /* ignore */ }
    }
    document.documentElement.lang = active;

    const titleAttr = active === 'en' ? 'data-title-en' : 'data-title-ko';
    const nextTitle = document.body.getAttribute(titleAttr);
    if (nextTitle) document.title = nextTitle;

    const navDict = NAV_COPY[active];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && navDict[key] !== undefined) el.textContent = navDict[key];
    });

    document.querySelectorAll('[data-lang-block]').forEach(block => {
      block.hidden = block.getAttribute('data-lang-block') !== active;
    });

    const footerTerms = document.getElementById('legal-footer-terms');
    if (footerTerms) footerTerms.setAttribute('href', active === 'en' ? '../terms/en/' : '../terms/');

    window.dispatchEvent(new CustomEvent('branch:langchange', { detail: { lang: active } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-site-lang') || 'ko', true));
    });
    applyLang(detectInitialLang(), false);
  });
})();
