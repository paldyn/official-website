/* 다운로드를 누르거나 설치 명령을 복사하면, 누른 자리 바로 아래에 그 파일의 다음 단계와 이용약관 고지를 띄운다.
   히어로에 늘 깔려 있던 안내 문구를 대신한다. QueryBase·Branch 소개 페이지가 함께 쓰고, 모양은 각 landing.css가 정한다.

   약관 고지는 빼지 말 것. 두 앱 모두 설치 프로그램과 첫 실행에서 동의를 따로 묻지 않고 약관 제1조 제2항에서
   "설치하거나 사용함으로써 동의"로 정하므로, 내려받는 자리에서 알리는 문장이 필요하다. */
(() => {
  'use strict';

  // app: 화면에 쓰는 앱 이름, files: 내려받은 파일을 가리키는 셸 패턴의 앞부분
  const { app, files } = document.currentScript?.dataset || {};
  if (!app || !files) return;

  const DOWNLOAD = /\/latest\/((mac|windows|linux)-(x64|arm64)(?:-(deb|rpm|tar))?)(?:[?#]|$)/;

  const TEXT = {
    ko: {
      region: '설치 안내',
      close: '설치 안내 닫기',
      started: '곧 다운로드가 시작돼요',
      copied: '명령을 복사했어요',
      steps: {
        mac: ['내려받은 DMG를 여세요.', `${app}를 응용 프로그램 폴더로 옮기세요.`],
        windows: ['내려받은 설치 파일을 실행하세요.', '"Windows의 PC 보호" 창이 뜨면 <strong>추가 정보 → 실행</strong>을 누르세요.'],
        appimage: [`내려받은 폴더에서 실행 권한을 주세요.<code>chmod +x ${files}.AppImage</code>`, '파일을 실행하세요.'],
        deb: [`내려받은 폴더에서 이 명령을 실행하세요.<code>sudo apt install ./${files}.deb</code>`],
        rpm: [`내려받은 폴더에서 이 명령을 실행하세요.<code>sudo dnf install ./${files}.rpm</code>openSUSE에서는 dnf 대신 zypper를 쓰세요.`],
        tar: ['압축을 풀면 설치 없이 바로 실행할 수 있어요.'],
        command: ['터미널에 붙여 넣고 Enter를 누르세요.'],
      },
      other: {
        'mac-x64': ['Intel Mac을 쓰시나요?', 'Intel용 받기'],
        'mac-arm64': ['Apple Silicon Mac을 쓰시나요?', 'Apple Silicon용 받기'],
        'windows-arm64': ['ARM PC를 쓰시나요?', 'ARM64용 받기'],
        'windows-x64': ['Intel·AMD PC를 쓰시나요?', 'x64용 받기'],
        'linux-arm64': ['ARM64 기기를 쓰시나요?', 'ARM64용 받기'],
        'linux-x64': ['x86_64 기기를 쓰시나요?', 'x64용 받기'],
      },
      legal: href => `설치하거나 사용하면 <a href="${href}" target="_blank" rel="noopener noreferrer">이용약관</a>에 동의하는 것으로 봅니다.`,
    },
    en: {
      region: 'Install steps',
      close: 'Close install steps',
      started: 'Your download will start shortly',
      copied: 'Command copied',
      steps: {
        mac: ['Open the DMG you downloaded.', `Drag ${app} into your Applications folder.`],
        windows: ['Run the installer you downloaded.', 'If "Windows protected your PC" appears, click <strong>More info → Run anyway</strong>.'],
        appimage: [`Make it executable in the folder you downloaded to.<code>chmod +x ${files}.AppImage</code>`, 'Run the file.'],
        deb: [`Run this in the folder you downloaded to.<code>sudo apt install ./${files}.deb</code>`],
        rpm: [`Run this in the folder you downloaded to.<code>sudo dnf install ./${files}.rpm</code>On openSUSE, use zypper instead of dnf.`],
        tar: ['Extract the archive and run it. There is nothing to install.'],
        command: ['Paste it into your terminal and press Enter.'],
      },
      other: {
        'mac-x64': ['On an Intel Mac?', 'Get the Intel build'],
        'mac-arm64': ['On an Apple Silicon Mac?', 'Get the Apple Silicon build'],
        'windows-arm64': ['On an ARM PC?', 'Get the ARM64 build'],
        'windows-x64': ['On an Intel or AMD PC?', 'Get the x64 build'],
        'linux-arm64': ['On an ARM64 device?', 'Get the ARM64 build'],
        'linux-x64': ['On an x86_64 device?', 'Get the x64 build'],
      },
      legal: href => `By installing or using ${app}, you agree to the <a href="${href}" target="_blank" rel="noopener noreferrer">Terms of Use</a>.`,
    },
  };

  const root = document.documentElement;
  const CLOSE_ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="m5.5 5.5 9 9m0-9-9 9"/></svg>';

  // 화면 낭독기는 이미 있던 영역의 글이 바뀔 때만 읽으므로, 카드와 따로 처음부터 두고 글만 바꾼다.
  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  document.body.append(live);

  let card = null;
  let shown = null;

  /** 같은 형식의 다른 칩용 링크. 칩을 확실히 알아냈고 그 파일을 받은 경우에는 필요 없다. */
  function otherBuild({ key, os, arch }) {
    if (!key || (root.dataset.downloadOs === os && root.dataset.downloadArch === arch)) return null;
    const otherArch = arch === 'x64' ? 'arm64' : 'x64';
    const otherKey = key.replace(arch, otherArch);
    const link = [...document.querySelectorAll('[data-arch-menu] a[href]')]
      .find(item => !item.hidden && DOWNLOAD.exec(item.href)?.[1] === otherKey);
    return link ? { name: `${os}-${otherArch}`, href: link.href } : null;
  }

  function render() {
    const text = TEXT[/^en\b/i.test(root.lang) ? 'en' : 'ko'];
    const title = shown.key ? text.started : text.copied;
    const steps = text.steps[shown.kind];
    const body = steps.length > 1
      ? `<ol>${steps.map(step => `<li><span>${step}</span></li>`).join('')}</ol>`
      : `<p class="dl-next-step">${steps[0]}</p>`;
    const other = otherBuild(shown);
    const [question, action] = other ? text.other[other.name] : [];
    // 푸터의 약관 주소는 페이지의 언어 전환이 함께 바꾼다.
    const terms = document.getElementById('landing-footer-terms')?.href || '';

    card.setAttribute('aria-label', text.region);
    card.innerHTML = `<div class="dl-next-head"><strong>${title}</strong><button type="button" class="dl-next-close" aria-label="${text.close}">${CLOSE_ICON}</button></div>${body}${other ? `<p class="dl-next-other">${question} <a href="${other.href}">${action}</a></p>` : ''}<p class="dl-next-legal">${text.legal(terms)}</p>`;
    live.textContent = [title, ...card.querySelectorAll('li, p')].map(part => part.textContent ?? part).join(' ');
  }

  function close() {
    if (!card) return;
    const returnFocus = card.contains(document.activeElement);
    card.remove();
    card = null;
    live.textContent = '';
    if (returnFocus) shown.host.querySelector('a[href], button')?.focus({ preventScroll: true });
    shown = null;
  }

  function show(host, next) {
    close();
    // 링크를 누르면 ▾ 메뉴가 스스로 닫히지만 명령을 복사했을 때는 열려 있다. 안내가 뜰 자리이므로 닫는다.
    if (host.matches('[data-arch-picker].is-open')) host.querySelector('[data-arch-toggle]').click();
    shown = { host, ...next };
    card = document.createElement('div');
    card.className = 'dl-next';
    card.setAttribute('role', 'group');
    render();
    host.append(card);
    card.scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('click', event => {
    const target = event.target.closest?.('a[href], button');
    if (!target) return;
    if (target.matches('.dl-next-close, [data-arch-toggle], [data-nav-download-trigger], [data-lang-trigger]')) {
      close();
      return;
    }

    const [, key, os, arch, format] = DOWNLOAD.exec(target.href || '') || [];
    const copied = target.matches('[data-copy-cmd], [data-hero-copy-cmd]');
    const host = target.closest('[data-arch-picker], [data-nav-download], .hero-brew');
    if (!host || (!key && !copied)) return;
    // 상단 다운로드 패널은 명령을 복사해도 열려 있고, 그 바닥에 약관 고지가 이미 보인다.
    if (copied && host.matches('[data-nav-download]')) return;

    // 메뉴를 닫고 명령을 복사하는 페이지의 처리가 모두 끝난 뒤에 띄운다.
    const kind = copied ? 'command' : os === 'linux' ? format || 'appimage' : os;
    setTimeout(() => show(host, { key, os, arch, kind }));
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
})();
