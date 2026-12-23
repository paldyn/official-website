(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'branch.website.lang';
  const LEGACY_LANG_KEY = 'branch.website.pricing.lang';

  const COPY = {
    ko: {
      pageTitle: 'Branch — 흩어진 작업을, 하나로.',
      skipLink: '본문으로 바로가기',
      navOverview: '소개',
      navPricing: '요금제',
      navReleases: '릴리즈 노트',
      navDownload: '다운로드',
      heroTitle1: '흩어진 작업을, ',
      heroTitle2: '하나로.',
      heroDescHtml: '당신의 프로젝트가 모이는 <br>데스크톱 Git 클라이언트.',
      macDownload: 'Mac 다운로드',
      macMenuHead: 'macOS 설치 파일 선택',
      macArmSub: 'macOS 11+ · M 시리즈',
      macIntelTitle: 'Intel 프로세서',
      macIntelSub: 'macOS 11+ · Intel 칩',
      winDownload: 'Windows 다운로드',
      winDefaultSub: 'Win 10·11 · 64비트 (x64)',
      winMenuHead: 'Windows 설치 파일 선택',
      winX64Title: '64비트 (x64)',
      winX64Sub: 'Windows 10·11 · Intel / AMD',
      winArmTitle: 'ARM64 (64비트)',
      winArmSub: 'Windows 11 · Arm 기반 PC',
      linuxDownload: 'Linux 다운로드',
      linuxCliLabel: '터미널에서 한 줄 설치',
      linuxCliHint: '앱 아이콘 · 메뉴 등록 · 자동 업데이트 포함 (sudo 불필요)',
      linuxPkgHead: '직접 다운로드',
      linuxDebSub: 'Debian 계열 배포판 패키지',
      linuxRpmSub: 'RPM 계열 배포판 패키지',
      linuxAppImageSub: '범용 Linux · 자동 업데이트 지원',
      badgeRec: '권장',
      heroArchHintHtml: '다른 칩이나 설치 형식을 찾으시나요? 각 버튼 오른쪽 <strong>▾</strong>에서 <a href="#branch-menu-mac" data-arch-open="mac">Intel Mac</a> · <a href="#branch-menu-windows" data-arch-open="windows">Windows ARM64</a> · <a href="#branch-menu-linux" data-arch-open="linux">Linux 설치 옵션</a>을 고르세요.',
      heroWinNoteHtml: 'Windows에서 "Windows의 PC 보호" 창이 뜨면 <strong>추가 정보 → 실행</strong>을, Linux에서는 <strong>▾</strong> 메뉴의 한 줄 설치 명령이나 <code>.deb</code>·<code>.rpm</code>·AppImage를 사용하세요.',
      heroLegalHtml: '설치하거나 사용하면 <a href="terms/">이용약관</a>에 동의하는 것으로 봅니다.',

      metricFreeLabel: '핵심 로컬 Git',
      metricFreeSub: '개인·상업용 모두 영구 무료',
      metricIntegrationsLabel: 'Git · CI 연동',
      metricIntegrationsUnit: '종',
      metricIntegrationsSub: 'GitHub · GitLab · Gitea · CI/CD',
      metricVcsLabel: '추가 VCS 지원',
      metricVcsUnit: '종',
      metricVcsSub: 'Git 외 SVN · VSS 함께 관리',
      metricVersionLabel: '최신 공개 버전',
      metricVersionSub: 'macOS · Windows · Linux 6종 네이티브 빌드',

      wsTitleHtml: '열린 작업들 사이에, <br>선명한 흐름.',
      wsDescHtml: '여러 저장소를 한 화면에서 정리하고, <br>변경 비교부터 루틴 자동화·릴리즈·CI까지 자연스럽게 이어가세요.',
      wsStatus: 'macOS · Windows · Linux · 공개 베타',
      wsCaption: '실제 앱 화면 · 저장소 · 루틴 · 커밋 그래프 · 시맨틱 Diff',
      wsZoom: '화면 크게 보기',

      wfLabel: '하나로 이어지는 작업 흐름',
      wfTitle: '다음 커밋에 집중하세요.',
      wfDescHtml: '열어야 할 저장소부터 확인해야 할 변경과 자동화까지. <br>매일 하는 Git 작업을 한곳에서 이어가세요.',
      wf1Title: '흩어진 저장소를 한곳에.',
      wf1Body: '작업공간과 그룹으로 프로젝트를 정리하고, 상단 탭이나 사이드바에서 저장소를 전환하세요. 작업공간 대시보드에서 모든 저장소의 변경·동기화 상태를 한눈에 보고 일괄 페치·풀·푸시, 공통 브랜치 전환, 전역 루틴 일괄 실행까지 한 번에 처리할 수 있어요.',
      wf1Tag1: '작업공간 대시보드',
      wf1Tag2: '멀티 레포 일괄 작업',
      wf1Tag3: '탭 · 사이드바',
      wf2Title: '변경한 만큼, 정확하게.',
      wf2Body: '시맨틱 구문 강조 Diff와 마크다운 미리보기로 변경을 비교하고, 줄·청크 단위 스테이징과 인라인 편집을 바로 진행하세요. 변경 목록, 비파괴 WIP 스냅샷, 스마트 커밋 Tab 자동 완성, 최신 커밋 안전 분할 도우미, 브랜치별 로컬 작업 메모와 시각적 .gitignore·Git 훅 관리까지 한곳에서 지원합니다.',
      wf2Tag1: 'Diff · WIP 스냅샷',
      wf2Tag2: '커밋 분할 · 브랜치 메모',
      wf2Tag3: '스마트 커밋',
      wf3Title: '커밋의 맥락과 흐름이 보이도록.',
      wf3Body: '4가지 스타일의 커밋 그래프와 드래그 앤 드롭 리베이스, 레포 전역 코드 검색(git grep), 삭제된 파일 추적과 동명 파일 안전 복원으로 이력을 깊이 탐색하세요. 3탭 레포 통계와 팀 리포트 내보내기, 릴리즈 노트 생성기, 호스팅 릴리즈 발행까지 한 화면에서 이어집니다.',
      wf3Tag1: '커밋 그래프 · 파일 추적',
      wf3Tag2: '3탭 레포 통계 · 리포트',
      wf3Tag3: '호스팅 릴리즈',

      flow1: '저장소 · 작업공간',
      flow2: 'Diff · WIP 스냅샷',
      flow3: '스테이징 · 스마트 커밋',
      flow4: '그래프 · 루틴 자동화',
      flow5: '통계 · 릴리즈 · CI',

      detLabel: '익숙한 Git, 더 넓은 작업 공간',
      detTitleHtml: '작업 방식은 그대로. <br>보는 방식은 더 명확하게.',
      detDescHtml: '앱에 포함된 Git과 기존 설정을 함께 사용해요. <br>필요하면 내 컴퓨터에 설치된 Git도 선택할 수 있고, Git Flow · Git LFS · 워크트리 · 모노레포 Sparse-Checkout · .gitattributes · Git 설정 편집까지 앱 안에서 바로 다룹니다.',
      det1Title: 'Git 서비스 연동과 실시간 CI/CD',
      det1Body: 'Fetch · Pull · Push와 자동 페치는 물론, GitHub · GitLab · Gitea 계정을 연결하면 서버별 첫 계정이 별도 설정 없이 HTTPS Git 인증에 자동 적용됩니다(다중 계정 서버는 기본 계정 원클릭 전환). PR/MR 코드 리뷰 스레드 답글·해결, 이슈 생성·브랜치·커밋 양방향 연결, 호스팅 릴리즈 발행과 GitHub Actions · GitLab CI · Drone CI(앱 실행·전환 시 자동 추적 지원) 실시간 ANSI 로그 뷰어까지 함께 제공합니다.',
      det2Title: '원클릭 루틴 자동화와 팀 표준화',
      det2Body: '로컬·원격 브랜치 흐름과 실제 업스트림을 한눈에 보여주는 3단 시각화 편집기로 Git 작업, 로컬 셸 명령, PR 생성과 Drone · GitLab · Actions CI 실행을 원클릭 루틴과 단축키(⌥⌘1~9)로 자동화하세요. 팀에서는 버튼 하나로 공용 루틴과 커밋 안전 정책을 저장소(.branch/)에 공유하고, 팀 통계 리포트(.md · .csv)·인앱 퀵 터미널·설정 백업까지 한곳에서 이어갈 수 있어요.',
      det3Title: '나에게 맞는 화면과 UI 스타일',
      det3Body: '한국어·영어, 라이트·다크·시스템 테마와 포인트 색상은 물론 기본·아일랜드(플로팅 카드 도구 모음·알약형 컨트롤)·클래식(macOS·Windows) UI 스타일과 내장 오픈소스 글꼴을 고를 수 있어요.',
      det4Title: '앱 안에서 바로 연결되는 고객지원',
      det4Body: '궁금한 점이나 버그가 생기면 우측 하단 고객지원 버튼에서 로그인 없이 화면 캡처와 파일 첨부로 바로 1:1 문의를 보내세요. PALDYN 계정을 연결하면 별도의 독립 창에서 실시간 채팅형 내 문의함, 진행 상태 확인, 새 답변 도착 팝오버 알림까지 한 번에 이용할 수 있습니다.',

      startLabel: '처음 시작하는 Branch',
      startTitleHtml: '내 프로젝트로,<br>가볍게 시작하세요.',
      startDescHtml: '작업하던 저장소를 그대로 열고, <br>Branch에서 다음 변경을 확인하세요.',
      step1Title: '앱 설치하기',
      step1Body: 'Mac에서는 DMG를 열어 응용 프로그램 폴더로 옮기고, Windows에서는 설치 파일을 실행하세요. Linux에서는 터미널 한 줄 명령으로 앱 아이콘·메뉴까지 자동 설치하거나 .deb·.rpm·AppImage 패키지를 내려받을 수 있어요.',
      step2Title: '저장소 열기',
      step2Body: '내 컴퓨터의 Git 저장소를 열거나 GitHub · GitLab · Gitea 계정에서 바로 복제해 작업 공간에 모아 보세요.',
      step3Title: '변경 비교부터 루틴·통계까지',
      step3Body: '시맨틱 Diff와 커밋 그래프에서 작업 흐름을 확인하고, 스마트 커밋 도우미·원클릭 루틴·인앱 퀵 터미널과 레포 통계로 매일의 작업을 이어가세요.',

      faqLabel: '시작하기 전에',
      faqTitle: '궁금한 점이 있나요?',
      faqSupport: '고객지원 센터',
      faq1Q: '웹에서도 사용할 수 있나요?',
      faq1A: 'Branch는 내 컴퓨터의 저장소를 다루는 데스크톱 Git 클라이언트예요. 웹 버전은 없고, 이 페이지에서 Mac·Windows·Linux용 앱을 내려받을 수 있어요.',
      faq2Q: '어떤 컴퓨터에서 사용할 수 있나요?',
      faq2A1: 'Mac은 Apple Silicon 모델과 Intel 모델에서 사용할 수 있고, macOS 11 이상과 WebKit 16.2 이상이 필요해요. 칩에 맞는 DMG를 내려받으세요.',
      faq2A2: 'Windows는 Windows 10·11(64비트, x64)과 Arm 기반 PC의 Windows 11(ARM64)에서 사용할 수 있어요. 화면 표시에 쓰는 Microsoft Edge WebView2 런타임이 없으면 설치 프로그램이 함께 설치해요.',
      faq2A3: 'Linux는 Ubuntu 24.04·Debian·Fedora 등 주요 배포판의 x86_64(x64)와 ARM64 환경에서 .AppImage, .deb, .rpm으로 사용할 수 있어요. Arm 기반 PC의 Windows 10은 아직 지원하지 않아요.',
      faq3Q: 'Git을 따로 설치해야 하나요?',
      faq3A1: 'macOS 12 이상에서는 앱에 포함된 Git과 Git LFS를 사용할 수 있어요. macOS 11에서는 시스템 Git 2.38 이상이 필요해요.',
      faq3A2: 'Windows에서는 따로 설치하지 않아도 돼요. x64용과 ARM64용 모두 앱에 Git for Windows의 MinGit과 Git LFS, Git Credential Manager가 들어 있어요.',
      faq3A3: 'Linux에서는 내 컴퓨터에 설치된 시스템 Git(git, 권장 git-lfs)을 사용해요. macOS·Windows에서도 필요하면 설정에서 시스템 Git을 선택할 수 있고, 기존 커밋 훅과 서명 설정도 그대로 쓸 수 있어요.',
      faq4Q: '원격 저장소와 Git 서비스는 어떻게 연결하나요?',
      faq4A1: '기존 Git·SSH 설정과 운영체제 자격 증명 저장소를 그대로 사용할 수 있고, 설정 → 계정 및 연동에서 GitHub · GitLab · Gitea 계정과 Drone CI · GitLab CI 서버를 개인 액세스 토큰으로 연결할 수도 있어요. 연결한 토큰은 macOS 키체인, Windows 자격 증명 관리자 또는 Linux Freedesktop Secret Service(secret-tool)에 안전하게 저장됩니다.',
      faq4A2: '계정을 연결하면 서버당 첫 계정이 HTTPS 복제·페치(자동 페치 포함)·풀·푸시 인증에 바로 적용되며(같은 서버에 여러 계정을 연결하면 기본 계정을 고를 수 있어요), 오른쪽 도구 막대에서 PR/MR 코드 리뷰, 이슈 생성·연결, 호스팅 릴리즈 발행, GitHub Actions · GitLab CI · Drone CI 파이프라인과 실시간 로그를 바로 확인할 수 있어요.',
      faq4A3: 'Windows에서는 계정 연동 없이 HTTPS 원격 작업을 직접 실행할 때도 앱에 포함된 Git Credential Manager가 로그인을 돕고 Windows 자격 증명 관리자에 저장합니다. 자동 페치와 연결 점검은 로그인 창을 열지 않으므로, 자동 페치가 인증 문제로 실패하면 해당 저장소를 직접 페치해 로그인해 주세요.',
      faq5Q: '문의나 버그 신고는 어떻게 하나요?',
      faq5AHtml: '앱 우측 하단의 고객지원 버튼에서 로그인 없이 이메일과 화면 캡처·파일 첨부로 바로 문의를 보낼 수 있고, PALDYN 고객지원 계정을 연결하면 앱 안에서 진행 상태와 담당자 답변까지 확인할 수 있어요. 모든 1:1 문의와 첨부파일은 비공개로 보호되며, 공지사항·도움말·기능 제안은 <a class="faq-link" href="https://support.paldyn.com/products/branch" target="_blank" rel="noopener noreferrer">PALDYN 고객지원 포털</a>에서 로그인 없이도 열람할 수 있습니다.',
      faq6Q: '설치와 업데이트는 어떻게 하나요?',
      faq6A1Html: 'Mac에서는 내려받은 DMG(Apple Silicon은 Branch_버전_aarch64.dmg, Intel은 Branch_버전_x64.dmg)를 열고 Branch를 응용 프로그램 폴더로 옮기세요. macOS가 앱을 확인할 수 없다거나 손상되었다고 알리면 열지 말고, 파일을 지운 뒤 <a class="faq-link" href="https://support.paldyn.com/products/branch" target="_blank" rel="noopener noreferrer">고객지원으로 알려 주세요</a>.',
      faq6A2Html: 'Windows에서는 내려받은 설치 파일(x64는 Branch_버전_x64-setup.exe, ARM64는 Branch_버전_arm64-setup.exe)을 실행하세요. 관리자 권한 없이 내 계정에 설치돼요. x64용과 ARM64용을 바꿔 설치할 때는 설치된 Branch를 먼저 제거해 주세요. 0.25.1부터 설치 파일에 코드 서명이 들어 있지만, 새 인증서라 처음 얼마 동안은 "Windows의 PC 보호" 창이 뜰 수 있어요. 이 페이지나 GitHub의 paldyn/Branch-releases에서 받은 파일이라면 <strong>추가 정보 → 실행</strong>을 눌러 설치하세요. <a class="faq-link" href="#download">다운로드로 이동</a>',
      faq6A3: 'Windows 11에서 스마트 앱 컨트롤이 켜져 있으면 설치 파일이나 함께 설치되는 일부 프로그램이 선택지 없이 차단될 수 있어요. 스마트 앱 컨트롤을 끄면 설치할 수 있지만, 한 번 끄면 Windows를 초기화하기 전에는 다시 켜지 못할 수 있으니 신중히 결정해 주세요.',
      faq6A4Html: 'Linux에서는 <code>curl -fsSL https://paldyn.com/branch/install.sh | sh</code> 한 줄 명령으로 앱 메뉴 등록과 자동 업데이트까지 한 번에 설치하거나, <code>.deb</code>·<code>.rpm</code>·AppImage를 직접 설치할 수 있어요. 앱이 새 버전을 확인하고 내려받으며(Linux는 AppImage 설치 시 자동 업데이트 지원), 설치는 직접 확인한 뒤에만 진행돼요.',
      faq7Q: '요금이 있나요?',
      faq7AHtml: '핵심 Git 클라이언트 기능은 개인·상업적 용도 모두 영구 무료로 쓸 수 있어요. 2027년 1월 31일까지는 모든 기능을 제한 없이 무료로 사용할 수 있으며, 2027년 2월 1일 정식 버전(1.0.0) 출시와 함께 개인(Pro) 및 팀·기업(Team·Enterprise) 플랜이 적용됩니다. 자세한 구성과 얼리버드·영구 폴백 정책은 <a class="faq-link" href="pricing/">요금제 페이지</a>와 <a class="faq-link" href="terms/#a4">이용약관 제4조</a>에서 확인할 수 있어요.',

      footerSupport: '고객지원',
      footerTerms: '이용약관',
      footerPrivacy: '개인정보처리방침',
      footerRefund: '환불 정책',
      footerRevision: '이용약관 개정 안내(2027년 1월 1일 시행)',
    },
    en: {
      pageTitle: 'Branch — Git, tied together.',
      skipLink: 'Skip to main content',
      navOverview: 'Overview',
      navPricing: 'Pricing',
      navReleases: 'Release notes',
      navDownload: 'Download',
      heroTitle1: 'All your Git work, ',
      heroTitle2: 'tied together.',
      heroDescHtml: 'One desktop Git client where <br>all your repositories come together.',
      macDownload: 'Download for Mac',
      macMenuHead: 'Choose macOS installer',
      macArmSub: 'macOS 11+ · Apple M-series',
      macIntelTitle: 'Intel Processor',
      macIntelSub: 'macOS 11+ · Intel chip',
      winDownload: 'Download for Windows',
      winDefaultSub: 'Win 10·11 · 64-bit (x64)',
      winMenuHead: 'Choose Windows installer',
      winX64Title: '64-bit (x64)',
      winX64Sub: 'Windows 10·11 · Intel / AMD',
      winArmTitle: 'ARM64 (64-bit)',
      winArmSub: 'Windows 11 · Arm PC',
      linuxDownload: 'Download for Linux',
      linuxCliLabel: 'Quick terminal install',
      linuxCliHint: 'Adds app icon, menu entry & auto-updates (no sudo)',
      linuxPkgHead: 'Direct downloads',
      linuxDebSub: 'Debian-based package',
      linuxRpmSub: 'RPM-based package',
      linuxAppImageSub: 'Universal Linux · auto-updates',
      badgeRec: 'Recommended',
      heroArchHintHtml: 'Looking for another chip or format? Pick <a href="#branch-menu-mac" data-arch-open="mac">Intel Mac</a>, <a href="#branch-menu-windows" data-arch-open="windows">Windows ARM64</a>, or <a href="#branch-menu-linux" data-arch-open="linux">Linux options</a> from the <strong>▾</strong> menu.',
      heroWinNoteHtml: 'On Windows SmartScreen, click <strong>More info → Run anyway</strong>; on Linux, use the one-line installer in the <strong>▾</strong> menu or download <code>.deb</code>, <code>.rpm</code>, or AppImage.',
      heroLegalHtml: 'By installing or using Branch, you agree to the <a href="terms/en/">Terms of Use</a>.',

      metricFreeLabel: 'Core local Git',
      metricFreeSub: 'Free forever · Personal & commercial',
      metricIntegrationsLabel: 'Git & CI integrations',
      metricIntegrationsUnit: '',
      metricIntegrationsSub: 'GitHub · GitLab · Gitea · CI/CD',
      metricVcsLabel: 'Extra VCS support',
      metricVcsUnit: '',
      metricVcsSub: 'SVN & VSS alongside Git',
      metricVersionLabel: 'Latest release',
      metricVersionSub: '6 native macOS · Windows · Linux builds',

      wsTitleHtml: 'Clear flow across <br>every open repo.',
      wsDescHtml: 'Organize multiple repositories in one workspace and move effortlessly <br>from semantic diffs to routines, releases, and live CI/CD.',
      wsStatus: 'macOS · Windows · Linux · Public Beta',
      wsCaption: 'Live app · Repositories · Routines · Commit Graph · Semantic Diff',
      wsZoom: 'View full size',

      wfLabel: 'ONE CONNECTED WORKFLOW',
      wfTitle: 'Stay focused on your next commit.',
      wfDescHtml: 'From opening repositories to inspecting changes and automating releases. <br>Handle your entire daily Git workflow in one native app.',
      wf1Title: 'Every repository in one place.',
      wf1Body: 'Organize projects into workspaces and groups, switching via top tabs or sidebar. Check sync and dirty states across all repos in the Workspace Dashboard, and run batch fetch/pull/push, shared branch switches, or global routines in one click.',
      wf1Tag1: 'Workspace Dashboard',
      wf1Tag2: 'Multi-Repo Batch Ops',
      wf1Tag3: 'Tabs & Sidebar',
      wf2Title: 'Stage exactly what you changed.',
      wf2Body: 'Inspect code with semantic syntax-highlighted diffs and Markdown preview, then stage by line or hunk with inline editing. Includes changelists, non-destructive WIP snapshots, Smart Commit Tab completion, safe Commit Split, per-branch local notes, and visual .gitignore & Git hook editors.',
      wf2Tag1: 'Diff & WIP Snapshots',
      wf2Tag2: 'Commit Split & Notes',
      wf2Tag3: 'Smart Commit',
      wf3Title: 'See the full context behind history.',
      wf3Body: 'Explore history deeply with 4 commit graph styles, drag-and-drop rebase, global repo Code Search (git grep), and deleted-file tracking with live same-name warnings before restore. Flow straight into 3-tab repository statistics, team report exports, release note generation, and hosted releases.',
      wf3Tag1: 'Commit Graph & File Tracking',
      wf3Tag2: '3-Tab Stats & Reports',
      wf3Tag3: 'Hosted Releases',

      flow1: 'Repos & Workspaces',
      flow2: 'Diff & WIP Snapshots',
      flow3: 'Staging & Smart Commit',
      flow4: 'Graph & Routines',
      flow5: 'Stats, Releases & CI',

      detLabel: 'FAMILIAR GIT, BROADER WORKSPACE',
      detTitleHtml: 'Keep your Git habits. <br>See every detail clearly.',
      detDescHtml: 'Works seamlessly with bundled Git and your existing configuration. <br>Switch to your system Git anytime and manage Git Flow, Git LFS, worktrees, monorepo Sparse-Checkout, .gitattributes, and Git config visually.',
      det1Title: 'Git hosting integrations & live CI/CD',
      det1Body: 'Beyond fetch, pull, push, and auto-fetch, connecting a GitHub, GitLab, or Gitea account automatically enables HTTPS Git authentication for the first account on each server (with one-click default switching for multi-account servers). Reply and resolve PR/MR review threads, link issues to branches/commits, publish hosted releases, and monitor GitHub Actions, GitLab CI, and Drone CI (with automatic startup & repo-switch build tracking) with live ANSI logs.',
      det2Title: 'One-click Routines & team standardization',
      det2Body: 'Build reusable sequences combining Git actions, shell steps, PR creation, and Drone/GitLab/Actions CI in a live visual flow map showing local/remote targets and real upstreams, launched via one-click shortcuts (⌥⌘1–9). Teams can share standard routines and commit safety guard policies directly through Git (.branch/), alongside team report exports (.md/.csv), Quick Terminal, and backup/transfer.',
      det3Title: 'Tailored themes & UI styles',
      det3Body: 'Switch freely between Korean and English, light/dark/system themes, accent colors, bundled open-source fonts, and Default, Islands (floating card toolbar & pill controls), or Classic UI styles on macOS and Windows.',
      det4Title: 'Built-in 1:1 Support right inside the app',
      det4Body: 'Hit a question or bug? Send a private support ticket directly from the bottom-right Support button with screenshots and attachments — no login required. Connect your PALDYN account to track ticket status and real-time chat replies in a detached independent Support window with live reply alerts.',

      startLabel: 'GETTING STARTED',
      startTitleHtml: 'Start lightly with <br>your own projects.',
      startDescHtml: 'Open any repository you already work on <br>and inspect your next change right away.',
      step1Title: 'Install Branch',
      step1Body: 'On Mac, open the DMG and drag Branch to Applications. On Windows, run the installer directly. On Linux, run the one-line terminal installer for menu integration and auto-updates, or download .deb, .rpm, or AppImage.',
      step2Title: 'Open or clone repositories',
      step2Body: 'Open existing local Git folders or clone directly from your connected GitHub, GitLab, or Gitea accounts into your workspace.',
      step3Title: 'Compare, automate & ship',
      step3Body: 'Review semantic diffs and commit graphs, then accelerate daily work with Smart Commit, one-click Routines, Quick Terminal, and Statistics.',

      faqLabel: 'BEFORE YOU START',
      faqTitle: 'Have a question?',
      faqSupport: 'PALDYN Support',
      faq1Q: 'Is there a web version of Branch?',
      faq1A: 'Branch is a native desktop Git client built for local repositories on your computer. There is no web version — download the macOS, Windows, or Linux app directly from this page.',
      faq2Q: 'Which computers and OS versions are supported?',
      faq2A1: 'On macOS, both Apple Silicon and Intel Macs are supported (macOS 11+ with WebKit 16.2+). Download the DMG matching your chip.',
      faq2A2: 'On Windows, Windows 10/11 (64-bit x64) and Windows 11 on Arm (ARM64) are supported. If the Microsoft Edge WebView2 runtime is missing, the installer sets it up automatically.',
      faq2A3: 'On Linux, x86_64 (x64) and ARM64 packages (.AppImage, .deb, .rpm) are supported on Ubuntu 24.04, Debian, Fedora, and similar distributions. Windows 10 on Arm is not yet supported.',
      faq3Q: 'Do I need to install Git separately?',
      faq3A1: 'On macOS 12+, Branch includes bundled Git and Git LFS. On macOS 11, system Git 2.38 or newer is required.',
      faq3A2: 'On Windows, no separate installation is needed — both x64 and ARM64 builds bundle MinGit, Git LFS, and Git Credential Manager.',
      faq3A3: 'On Linux, Branch uses your system Git (git, with git-lfs recommended). On macOS and Windows you can also switch to system Git anytime in Settings, and all existing Git hooks and commit signing configs continue to work.',
      faq4Q: 'How do remote repositories and Git hosting accounts connect?',
      faq4A1: 'Branch uses your existing Git/SSH setup and OS credential store out of the box. You can also connect GitHub, GitLab, Gitea, Drone CI, and GitLab CI in Settings → Accounts & integrations using personal access tokens stored securely in macOS Keychain, Windows Credential Manager, or Linux Freedesktop Secret Service (secret-tool).',
      faq4A2: 'Once connected, the first account on each server is automatically enabled for HTTPS cloning, fetch (including auto-fetch), pull, and push (with default selection when multiple accounts share a server), alongside right-dock PR/MR code reviews, issues, hosted releases, and live GitHub Actions, GitLab CI, and Drone CI logs.',
      faq4A3: 'On Windows, even without connecting hosting accounts, bundled Git Credential Manager handles HTTPS sign-in and stores credentials in Windows Credential Manager. Auto-fetch never opens interactive login prompts, so run a manual Fetch if authentication expires.',
      faq5Q: 'How do I ask a question or report a bug?',
      faq5AHtml: 'Click the Support button in the bottom-right corner of Branch to submit a private ticket with screenshots and attachments (no login required), or connect your PALDYN account to track replies in-app. Release notices, docs, and feature requests are also open at the <a class="faq-link" href="https://support.paldyn.com/products/branch" target="_blank" rel="noopener noreferrer">PALDYN Support Portal</a>.',
      faq6Q: 'How do installation and updates work?',
      faq6A1Html: 'On Mac, open the downloaded DMG (Branch_<ver>_aarch64.dmg for Apple Silicon, Branch_<ver>_x64.dmg for Intel) and move Branch to Applications. If macOS reports the app is damaged or cannot be verified, delete the file and <a class="faq-link" href="https://support.paldyn.com/products/branch" target="_blank" rel="noopener noreferrer">contact Support</a>.',
      faq6A2Html: 'On Windows, run the installer (Branch_<ver>_x64-setup.exe or Branch_<ver>_arm64-setup.exe) — it installs per-user without admin privileges. Uninstall the previous architecture first if switching between x64 and ARM64. Installers are code-signed since 0.25.1, but the certificate is new, so SmartScreen may still appear for a while; if downloaded from paldyn.com or github.com/paldyn/Branch-releases, click <strong>More info → Run anyway</strong>. <a class="faq-link" href="#download">Go to download</a>',
      faq6A3: 'If Smart App Control is enabled on Windows 11, the installer or some of the programs installed with it may be blocked without an override option. Turning off Smart App Control allows installation, though re-enabling it requires a Windows reset — please decide carefully.',
      faq6A4Html: 'On Linux, run <code>curl -fsSL https://paldyn.com/branch/install.sh | sh</code> for one-line setup with app menu entry and auto-updates, or install <code>.deb</code>, <code>.rpm</code>, or AppImage directly. Branch checks for updates automatically (supported on Linux AppImage installs) and only installs after your explicit confirmation.',
      faq7Q: 'Is Branch free or paid?',
      faq7AHtml: 'Core local Git features are free forever for both personal and commercial use. Through January 31, 2027, every feature is completely free with no restrictions. On February 1, 2027 (Branch 1.0.0 GA), optional Personal (Pro) and Team/Enterprise plans take effect with offline license keys and perpetual fallback on annual plans. See our <a class="faq-link" href="pricing/">Pricing page</a> and <a class="faq-link" href="terms/en/#a4">Terms of Use Section 4</a> for details.',

      footerSupport: 'Support',
      footerTerms: 'Terms of Use',
      footerPrivacy: 'Privacy Policy',
      footerRefund: 'Refund Policy',
      footerRevision: 'Terms update notice (Effective Jan 1, 2027)',
    },
  };

  let activeLang = 'ko';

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
    activeLang = lang === 'en' ? 'en' : 'ko';
    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, activeLang);
      } catch { /* ignore */ }
    }
    const dict = COPY[activeLang];
    document.documentElement.lang = activeLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const footerTerms = document.getElementById('landing-footer-terms');
    if (footerTerms) footerTerms.setAttribute('href', activeLang === 'en' ? 'terms/en/' : 'terms/');
    const footerRev = document.getElementById('landing-footer-revision');
    if (footerRev) footerRev.setAttribute('href', activeLang === 'en' ? 'terms/en/#revision' : 'terms/#revision');

    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.setAttribute('aria-checked', btn.getAttribute('data-site-lang') === activeLang ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('branch:langchange', { detail: { lang: activeLang } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-site-lang') || 'ko', true));
    });
    applyLang(detectInitialLang(), false);
  });
})();
