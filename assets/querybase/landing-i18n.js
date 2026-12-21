(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'querybase.website.lang';
  const EULA_KO = 'https://github.com/paldyn/QueryBase-releases/blob/main/EULA.ko.md';
  const EULA_EN = 'https://github.com/paldyn/QueryBase-releases/blob/main/EULA.en.md';

  const COPY = {
    ko: {
      pageTitle: 'QueryBase — 나의 데이터베이스 워크스페이스.',
      skipLink: '본문으로 바로가기',
      navOverview: '소개',
      navReleases: '릴리스 노트',
      navDownload: '다운로드',

      heroTitleHtml: '데이터베이스 작업을,<br><span>하나의 워크스페이스에서.</span>',
      heroDescHtml: '연결하고, SQL을 작성하고, 결과를 확인하세요.<br>매일의 데이터베이스 작업을 위한 데스크톱 앱, QueryBase.',
      downloadsHeading: '운영체제별 다운로드',
      macDownload: 'Mac 다운로드',
      macArmLabel: 'macOS 13+ · Apple Silicon',
      macIntelLabel: 'macOS 13+ · Intel',
      macMenuHead: 'macOS 설치 파일 선택 (macOS 13 이상)',
      macArmSub: 'M 시리즈',
      macIntelTitle: 'Intel 프로세서',
      macIntelSub: 'x86_64 Mac',
      macArmAria: 'Mac 다운로드, macOS 13 이상 Apple Silicon용 QueryBase',
      macIntelAria: 'Mac 다운로드, macOS 13 이상 Intel용 QueryBase',
      macToggleAria: 'Mac 다른 아키텍처 선택',

      winDownload: 'Windows 다운로드',
      winX64Label: 'Win 10·11 · 64비트 (x64)',
      winArmLabel: 'Win 10·11 · ARM64',
      winMenuHead: 'Windows 설치 파일 선택 (Windows 10·11)',
      winX64Title: '64비트 (x64)',
      winX64Sub: 'Intel / AMD 일반 PC',
      winArmTitle: 'ARM64 (64비트)',
      winArmSub: 'Snapdragon 등 ARM PC',
      winX64Aria: 'Windows 다운로드, Windows 10·11 64비트 x64용 QueryBase',
      winArmAria: 'Windows 다운로드, Windows 10·11 ARM64용 QueryBase',
      winToggleAria: 'Windows 다른 아키텍처 선택',

      linuxDownload: 'Linux 다운로드',
      linuxX64Label: 'Linux · x86_64 AppImage',
      linuxArmLabel: 'Linux · ARM64 AppImage',
      linuxCliLabel: '터미널에서 한 줄 설치',
      linuxCliHint: '앱 아이콘 · 메뉴 등록 · 자동 업데이트 포함 (sudo 불필요)',
      linuxPkgHead: '직접 다운로드',
      linuxDebSub: 'Debian 계열 배포판 패키지',
      linuxRpmSub: 'RPM 계열 배포판 패키지',
      linuxAppImageSub: '범용 Linux · 자동 업데이트 지원',
      linuxTarTitle: '포터블 압축 파일',
      linuxTarSub: '권한 없이 압축 해제 후 실행',
      copyBtn: '복사',
      copyCmdAria: '터미널 설치 명령어 복사',
      copyBrewAria: 'Homebrew 설치 명령어 복사',
      linuxX64Aria: 'Linux 다운로드, Linux x86_64 AppImage용 QueryBase',
      linuxArmAria: 'Linux 다운로드, Linux ARM64 AppImage용 QueryBase',
      linuxToggleAria: 'Linux 설치 형식 및 아키텍처 선택',

      badgeRec: '권장',
      heroArchHintHtml: '다른 칩이나 설치 형식을 찾으시나요? 각 버튼 오른쪽 <strong>▾</strong>에서 <a href="#qb-menu-mac" data-arch-open="mac">Intel Mac</a> · <a href="#qb-menu-windows" data-arch-open="windows">Windows ARM64</a> · <a href="#qb-menu-linux" data-arch-open="linux">Linux 설치 옵션</a>을 선택할 수 있어요.',
      heroWinNoteHtml: 'Windows에서 "Windows의 PC 보호" 창이 뜨면 <strong>추가 정보 → 실행</strong>을, Linux에서는 <strong>▾</strong> 메뉴의 한 줄 설치 명령이나 AppImage(<code>chmod +x</code>)를 사용하세요.',
      heroLegalHtml: `설치하거나 사용하면 <a href="${EULA_KO}" target="_blank" rel="noopener noreferrer">이용약관</a>에 동의하는 것으로 봅니다.`,
      heroStatus: 'Desktop app · macOS · Windows · Linux',

      metricDbsLabel: '지원 데이터베이스',
      metricDbsUnit: '종',
      metricDbsSub: 'Oracle 10g/11g 내장 · 드라이버 설치 불필요',
      metricHistoryLabel: '객체 변경 이력',
      metricHistoryValue: '추적 · 복원',
      metricHistorySub: '패키지·루틴·테이블 시점별 비교 및 복원',
      metricFlowLabel: '스키마 · 데이터',
      metricFlowValue: '비교 · 동기화',
      metricFlowSub: 'DB 간 구조·데이터 차이 분석 및 안전 반영',
      metricVersionLabel: '최신 공개 버전',
      metricVersionSub: 'macOS · Windows · Linux 6종 네이티브 빌드',

      wsCaption: '실제 앱 화면 · SQLite 샘플 데이터',
      wsZoom: '화면 크게 보기',
      dbStripHtml: '서로 다른 데이터베이스.<br> 익숙한 하나의 작업 공간.',

      featLabel: '연결에서 결과까지',
      featTitle: '쿼리에 집중하는 흐름.',
      featDescHtml: '데이터를 찾고, 질문을 쓰고, 답을 확인하는 일을<br class="desktop-break"> 하나의 화면에서 이어가세요.',
      feat1Title: '구조부터 관계까지 한눈에.',
      feat1Body: '스키마, 테이블, 뷰, 인덱스, 트리거, 시퀀스는 물론 Oracle(Thin·10g/11g JDBC)·MariaDB 패키지(목차·명세/본문 분할 편집·안전 컴파일)와 5종 DB 프로시저·함수·트리거 편집, 객체 소스 검색, 양방향 의존관계 추적, 사용자·역할 권한 관리, 물리 FK가 없는 테이블도 연결하는 가상 외래키(논리 관계)와 ERD까지 한 화면에서 다루세요. 외부 DDL 변경도 자동 동기화와 F5 새로고침으로 최신 상태를 유지해요.',
      feat1Tag1: '스키마 · 패키지',
      feat1Tag2: '가상 FK · 의존관계',
      feat1Tag3: 'ERD · 자동 동기화',
      feat2Title: 'SQL을 더 정확하고 빠르게.',
      feat2Body: '테이블·컬럼과 논리 관계 기반 JOIN ON 자동 완성과 모든 DB 객체 편집기 줄 주석 토글(⌘/·Ctrl+/)로 쿼리를 빠르게 작성하고, 커서가 놓인 문장이나 대용량 SQL 스크립트를 문장 수 제한 없이 실행하며 오류 시 중단·계속을 선택하세요. 각 콘솔 하단 탭의 6종 DB 실행 계획·분석(Explain/Analyze), 세션·잠금 모니터, 트랜잭션·SAVEPOINT, SQL 포맷터와 진단 트레이까지 함께 제공합니다.',
      feat2Tag1: 'JOIN 자동 완성',
      feat2Tag2: '스크립트 실행',
      feat2Tag3: '실행 계획 · 세션',
      feat3Title: '조회부터 편집·내보내기까지.',
      feat3Body: 'Shift+클릭 다중 컬럼 정렬, 컬럼별 빠른 필터(연산자·값 체크리스트), 선택 요약(고유·NULL·합계·평균), 외래키 셀 원클릭 이동(↗·⌘+클릭)으로 데이터를 빠르게 탐색하세요. 6종 DB 인라인 편집과 Excel 붙여넣기, 테스트(Mock) 데이터 자동 생성, 컬럼 틀 고정·보기 프리셋, 결과 탭 고정·비교(Diff), CSV·JSON·Excel(.xlsx) 통합 입출력까지 제공합니다.',
      feat3Tag1: '다중 정렬 · 빠른 필터',
      feat3Tag2: 'FK 이동 · Mock 데이터',
      feat3Tag3: '틀 고정 · 결과 비교',

      flowLabel: '오늘의 작업을 이어서',
      flowTitleHtml: '생각의 흐름은,<br>끊기지 않게.',
      flowDescHtml: '파일로 남기고, 기록에서 찾고,<br>내가 편한 화면으로 작업하세요.',
      sqlNoteFoot: '하나의 문장부터, 다음 작업까지.',
      flow1Title: 'SQL 프로젝트 폴더 · Git Diff · 전체 백업',
      flow1Body: '로컬 SQL 프로젝트 폴더를 마운트해 중첩 .sql 파일을 탐색·편집·저장하고, 현재 Git 브랜치·변경 상태 배지와 HEAD 대비 Diff 비교까지 바로 확인할 수 있습니다. 작업공간·연결·스니펫·설정·ERD 배치와 프리셋은 단일 .qbbackup 파일로 안전하게 백업·복원할 수 있어요.',
      flow2Title: '실행 기록 비교 · 스니펫 · SQL 문제 탐색',
      flow2Body: '우측 쿼리 기록 도크에서 실행했던 쿼리와 결과를 바로 찾고, 두 실행 기록의 소요시간·파라미터·SQL 차이를 나란히 비교하세요. 자주 쓰는 쿼리는 라이브러리 스니펫으로 저장하고 ⌘P/Ctrl+P 빠른 검색, 설정 전체 검색, 우측 하단 도움말(?) 메뉴의 인터랙티브 가이드와 5단계(Lv.1~Lv.5) 60문제 SQL 문제 탐색도 바로 열 수 있어요.',
      flow3Title: '안전하게 구분되는 연결 환경',
      flow3Body: '로컬·개발·운영 환경 표시와 읽기 전용·보호 모드, ~/.ssh/config 자동 불러오기와 다중 홉 SSH ProxyJump(Bastion) 터널링, SSL/TLS 연결을 제공합니다. 로컬 Docker DB 컨테이너를 자동 감지해 원클릭으로 연결 설정을 채우고, Oracle 10g/11g 이상을 포함한 모든 주요 드라이버가 내장되어 별도 설치 없이 바로 연결돼요.',
      flow4Title: '내게 맞는 화면과 투명한 프라이버시',
      flow4Body: '한국어·영어, 라이트·다크 테마와 기본·아일랜드·클래식(macOS·Windows) UI 스타일을 고르고 객체 팝업·ERD·고객지원 창을 독립 창으로 띄워 작업하세요. 실시간 채팅형 내 문의함과 앱·OS 답변 알림을 제공하며, SQL·데이터·연결 정보·개인정보는 수집하지 않고 익명 사용 통계는 설정에서 언제든 끌 수 있습니다.',

      relTitleHtml: '다음 쿼리를 위한 공간.<br>지금 내려받을 수 있어요.',
      relDescHtml: 'macOS · Windows · Linux 3대 OS용 데스크톱 앱을 모두 공식 지원합니다. <br>지금 바로 설치해 워크스페이스를 시작해 보세요.',
      relBadge: '최신 버전 보기',
      relSub: '새 버전은 앱이 알아서 알려 줍니다.',

      startLabel: '처음 시작하는 QueryBase',
      startTitleHtml: '첫 연결부터,<br>첫 쿼리까지.',
      startDescHtml: '설치하고 데이터베이스를 연결하면 <br>바로 쿼리를 실행할 수 있어요.',
      step1Title: '앱 설치하기',
      step1Body: 'Mac에서는 DMG를 열거나 Homebrew(brew install --cask paldyn/tap/querybase)로, Windows에서는 설치 파일을 실행해 설치하세요. Linux에서는 터미널 한 줄 명령이나 .deb·.rpm·AppImage·.tar.gz로 바로 시작할 수 있어요.',
      step2Title: '데이터베이스 연결하기',
      step2Body: 'SQLite부터 PostgreSQL · MySQL · MariaDB · Oracle(Thin·10g/11g JDBC) · SQL Server까지, 별도 드라이버 설치 없이 바로 연결하고 스키마·테이블·루틴·ERD를 탐색하세요.',
      step3Title: '첫 쿼리 실행하기',
      step3Body: '자동 완성으로 SQL을 쓰고 문장이나 스크립트를 실행하세요. 결과 그리드에서 바로 데이터를 편집하거나 CSV · JSON · SQL로 복사·내보내기할 수 있어요.',

      faqLabel: '알아두면 좋아요',
      faqTitle: '궁금한 점이 있나요?',
      faqSupport: '고객지원 센터',
      faq1Q: '웹에서도 사용할 수 있나요?',
      faq1A: 'QueryBase는 데스크톱 데이터베이스 클라이언트예요. 웹 버전은 없고, macOS · Windows · Linux에 설치해 사용합니다.',
      faq2Q: '어떤 데이터베이스를 연결할 수 있나요?',
      faq2AHtml: 'SQLite, PostgreSQL, MySQL, MariaDB, Oracle(10g/11g JDBC 포함), SQL Server를 모두 지원하며 실행 계획·세션 모니터·인라인 편집·루틴 관리까지 폭넓게 사용할 수 있어요. 엔진별 세부 지원 범위는 <a href="releases/">릴리스 노트</a>에서 확인해 주세요.',
      faq3Q: '드라이버나 별도 런타임을 따로 설치해야 하나요?',
      faq3A: '아니요. Oracle 10g/11g용 내장 JDBC 런타임을 포함해 지원하는 모든 데이터베이스 드라이버가 앱 안에 들어 있어, 설치 직후 바로 연결할 수 있어요.',
      faq4Q: '문의나 버그 신고는 어떻게 하나요?',
      faq4AHtml: '앱 우측 하단 도움말(?) 메뉴의 고객지원 창에서 로그인 없이 이메일과 화면 캡처·파일 첨부로 바로 문의를 보낼 수 있고, PALDYN 고객지원 계정을 연결하면 채팅형 내 문의함에서 4단계 진행 상태와 실시간 답변 알림(앱 내·OS 알림)까지 바로 확인할 수 있어요. 모든 1:1 문의와 첨부파일은 비공개로 보호되며, 공지사항·도움말·기능 제안은 <a href="https://support.paldyn.com/products/querybase" target="_blank" rel="noopener noreferrer">PALDYN 고객지원 포털</a>에서 로그인 없이도 열람할 수 있습니다.',
      faq5Q: '지금 다운로드할 수 있나요?',
      faq5AHtml: '네, 위의 다운로드 버튼으로 최신 버전을 받을 수 있어요. Mac은 DMG를 열어 응용 프로그램 폴더로 옮기거나 <code>brew install --cask paldyn/tap/querybase</code>로 설치할 수 있고, Windows는 설치 파일을 실행하세요(SmartScreen 경고가 나오면 추가 정보 → 실행). Linux는 <code>curl -fsSL https://paldyn.com/querybase/install.sh | sh</code> 한 줄 설치나 <code>.deb</code>·<code>.rpm</code>·<code>.AppImage</code>·<code>.tar.gz</code> 중 원하는 형식을 선택할 수 있어요. Intel Mac·Windows ARM64·Linux 옵션은 각 버튼 오른쪽 <strong>▾</strong> 또는 <a href="releases/">릴리스 페이지</a>에서 선택할 수 있어요.',

      footerSupport: '고객지원',
      footerTerms: '이용약관',
    },
    en: {
      pageTitle: 'QueryBase — Your database workspace.',
      skipLink: 'Skip to main content',
      navOverview: 'Overview',
      navReleases: 'Release notes',
      navDownload: 'Download',

      heroTitleHtml: 'All your database work,<br><span>in one clean workspace.</span>',
      heroDescHtml: 'Connect, write SQL, and inspect results.<br>A fast desktop database client built for everyday queries.',
      downloadsHeading: 'Downloads by operating system',
      macDownload: 'Download for Mac',
      macArmLabel: 'macOS 13+ · Apple Silicon',
      macIntelLabel: 'macOS 13+ · Intel',
      macMenuHead: 'Choose macOS installer (macOS 13+)',
      macArmSub: 'Apple M-series',
      macIntelTitle: 'Intel Processor',
      macIntelSub: 'x86_64 Mac',
      macArmAria: 'Download QueryBase for macOS 13+ Apple Silicon',
      macIntelAria: 'Download QueryBase for macOS 13+ Intel',
      macToggleAria: 'Choose another macOS architecture',

      winDownload: 'Download for Windows',
      winX64Label: 'Win 10·11 · 64-bit (x64)',
      winArmLabel: 'Win 10·11 · ARM64',
      winMenuHead: 'Choose Windows installer (Windows 10·11)',
      winX64Title: '64-bit (x64)',
      winX64Sub: 'Intel / AMD PC',
      winArmTitle: 'ARM64 (64-bit)',
      winArmSub: 'Snapdragon & Arm PC',
      winX64Aria: 'Download QueryBase for Windows 10/11 64-bit x64',
      winArmAria: 'Download QueryBase for Windows 10/11 ARM64',
      winToggleAria: 'Choose another Windows architecture',

      linuxDownload: 'Download for Linux',
      linuxX64Label: 'Linux · x86_64 AppImage',
      linuxArmLabel: 'Linux · ARM64 AppImage',
      linuxCliLabel: 'Quick terminal install',
      linuxCliHint: 'Adds app icon, menu entry & auto-updates (no sudo)',
      linuxPkgHead: 'Direct downloads',
      linuxDebSub: 'Debian-based package',
      linuxRpmSub: 'RPM-based package',
      linuxAppImageSub: 'Universal Linux · auto-updates',
      linuxTarTitle: 'Portable Archive',
      linuxTarSub: 'Extract & run · no root needed',
      copyBtn: 'Copy',
      copyCmdAria: 'Copy terminal install command',
      copyBrewAria: 'Copy Homebrew install command',
      linuxX64Aria: 'Download QueryBase for Linux x86_64 AppImage',
      linuxArmAria: 'Download QueryBase for Linux ARM64 AppImage',
      linuxToggleAria: 'Choose Linux package format and architecture',

      badgeRec: 'Recommended',
      heroArchHintHtml: 'Looking for another chip or format? Pick <a href="#qb-menu-mac" data-arch-open="mac">Intel Mac</a>, <a href="#qb-menu-windows" data-arch-open="windows">Windows ARM64</a>, or <a href="#qb-menu-linux" data-arch-open="linux">Linux options</a> from the <strong>▾</strong> menu.',
      heroWinNoteHtml: 'On Windows SmartScreen, click <strong>More info → Run anyway</strong>; on Linux, use the one-line installer in the <strong>▾</strong> menu or make the AppImage executable (<code>chmod +x</code>).',
      heroLegalHtml: `By installing or using QueryBase, you agree to the <a href="${EULA_EN}" target="_blank" rel="noopener noreferrer">Terms of Use</a>.`,
      heroStatus: 'Desktop app · macOS · Windows · Linux',

      metricDbsLabel: 'Supported databases',
      metricDbsUnit: 'engines',
      metricDbsSub: 'Oracle 10g/11g JDBC & drivers built in',
      metricHistoryLabel: 'Object change history',
      metricHistoryValue: 'Track & Restore',
      metricHistorySub: 'Version diff & rollback for routines and tables',
      metricFlowLabel: 'Schema & Data',
      metricFlowValue: 'Compare & Sync',
      metricFlowSub: 'Cross-DB structure & row diff with safe DDL sync',
      metricVersionLabel: 'Latest release',
      metricVersionSub: '6 native macOS · Windows · Linux builds',

      wsCaption: 'Live app · SQLite sample workspace',
      wsZoom: 'View full size',
      dbStripHtml: 'Different databases.<br> One familiar workspace.',

      featLabel: 'FROM CONNECTION TO RESULTS',
      featTitle: 'A flow built around SQL.',
      featDescHtml: 'Find your data, write queries, and verify results<br class="desktop-break"> without leaving one focused workspace.',
      feat1Title: 'Schema to relationships at a glance.',
      feat1Body: 'Browse schemas, tables, views, indexes, triggers, and sequences alongside Oracle (Thin & 10g/11g JDBC) & MariaDB packages (outline, split spec/body editing, safe compile), routine editing across 5 engines, object source search, bidirectional dependency graphs, user/role privileges, Virtual Foreign Keys (logical relations) for FK-less tables, and ERDs with auto-sync.',
      feat1Tag1: 'Schemas & Packages',
      feat1Tag2: 'Virtual FKs & Deps',
      feat1Tag3: 'ERD & Auto-Sync',
      feat2Title: 'Write and run SQL faster.',
      feat2Body: 'Draft SQL faster with table, column, and relation-aware JOIN ON autocomplete plus ⌘/ / Ctrl+/ line comment toggling across every DB object editor, then run the statement under your cursor or unlimited SQL scripts with Stop or Continue on errors. Includes per-console Explain/Analyze tabs across all 6 engines, session & lock monitor, transactions & SAVEPOINT, SQL formatter, and a unified diagnostics tray.',
      feat2Tag1: 'JOIN Autocomplete',
      feat2Tag2: 'Unlimited Scripts',
      feat2Tag3: 'Explain & Sessions',
      feat3Title: 'Inspect, edit, and export cleanly.',
      feat3Body: 'Explore results faster with Shift+Click multi-column sorting, inline column quick filters (operators & value checklists), Distinct/NULL selection summaries, and one-click FK jumps (↗ / ⌘+Click). Includes inline editing across 6 engines, Excel/TSV bulk paste, smart Mock Data Generator, column freeze & views, pinned result diff, and CSV/JSON/Excel (.xlsx) import & export.',
      feat3Tag1: 'Multi-Sort & Filters',
      feat3Tag2: 'FK Jump & Mock Data',
      feat3Tag3: 'Freeze & Result Diff',

      flowLabel: 'STAY IN FLOW',
      flowTitleHtml: 'Keep your train of thought<br>unbroken.',
      flowDescHtml: 'Save work to files, revisit query history,<br>and tailor the workspace to your style.',
      sqlNoteFoot: 'From a quick query to your next deployment.',
      flow1Title: 'SQL Project Folders · Git Diff · Full Backup',
      flow1Body: 'Mount local SQL project folders to browse, edit, and save nested .sql files with live Git branch badges, status indicators, and HEAD diffs. Back up and restore workspaces, connections, snippets, settings, ERD layouts, and presets in a single .qbbackup file.',
      flow2Title: 'History Compare · Snippets · SQL Practice',
      flow2Body: 'Reopen past queries anytime from the right Query History dock and compare duration, bind parameters, and SQL diffs side by side. Save reusable snippets in the Library and jump anywhere with ⌘P/Ctrl+P Quick Open, full Settings search, or open interactive guides and 60 SQL practice challenges (Lv.1–Lv.5) from the bottom-right Help (?) menu.',
      flow3Title: 'Clearly separated connection environments',
      flow3Body: 'Tag connections as Local, Dev, or Prod with read-only and safety guards, SSL/TLS, multi-hop SSH ProxyJump (Bastion) tunneling, and automatic ~/.ssh/config import. Auto-detect local Docker DB containers in one click — all major drivers including Oracle 10g/11g+ JDBC are bundled out of the box.',
      flow4Title: 'Custom UI styles & transparent privacy',
      flow4Body: 'Switch between Korean and English, light and dark themes, and Default, Islands, or Classic UI styles, and pop out object editors, ERDs, and Support as independent OS windows. Track inquiries in a real-time chat inbox; SQL, data, connection details, and personal information are never collected, and anonymous usage statistics can be turned off anytime in Settings.',

      relTitleHtml: 'A calmer home for SQL.<br>Ready to download today.',
      relDescHtml: 'Official native desktop builds for macOS, Windows, and Linux. <br>Download now and start querying in seconds.',
      relBadge: 'View latest release',
      relSub: 'QueryBase checks for updates automatically.',

      startLabel: 'GETTING STARTED',
      startTitleHtml: 'From first connection<br>to first query.',
      startDescHtml: 'Install the app, connect your database,<br>and run your first query in seconds.',
      step1Title: 'Install QueryBase',
      step1Body: 'On Mac, open the DMG or install with Homebrew (brew install --cask paldyn/tap/querybase); on Windows, run the installer; on Linux, use the one-line terminal installer or pick .deb, .rpm, AppImage, or .tar.gz.',
      step2Title: 'Connect your database',
      step2Body: 'Connect to SQLite, PostgreSQL, MySQL, MariaDB, Oracle (Thin & 10g/11g JDBC), or SQL Server with zero driver setup and explore schemas, tables, routines, and ERDs right away.',
      step3Title: 'Run your first query',
      step3Body: 'Write SQL with autocomplete and execute single statements or full scripts. Edit data inline in the result grid or export to CSV, JSON, Excel, and SQL.',

      faqLabel: 'GOOD TO KNOW',
      faqTitle: 'Have a question?',
      faqSupport: 'PALDYN Support',
      faq1Q: 'Is there a web version of QueryBase?',
      faq1A: 'QueryBase is a native desktop database client. There is no web version — install the macOS, Windows, or Linux app directly on your computer.',
      faq2Q: 'Which databases are supported?',
      faq2AHtml: 'QueryBase supports SQLite, PostgreSQL, MySQL, MariaDB, Oracle (including 10g/11g JDBC), and SQL Server — with execution plans, session monitoring, inline editing, and routine management across engines. See the <a href="releases/">Release notes</a> for full details.',
      faq3Q: 'Do I need to install database drivers or Java separately?',
      faq3A: 'No. All supported database drivers — including the bundled JDBC runtime for Oracle 10g/11g — are included inside QueryBase, so you can connect immediately after installing.',
      faq4Q: 'How do I ask a question or report a bug?',
      faq4AHtml: 'Open the standalone Support window from the bottom-right Help (?) menu to send a private inquiry with screenshots and attachments (no login required), or connect your PALDYN account to track 4-stage status and receive real-time in-app and OS desktop reply alerts in a chat inbox. Notices, docs, and feature requests are also available at the <a href="https://support.paldyn.com/products/querybase" target="_blank" rel="noopener noreferrer">PALDYN Support Portal</a>.',
      faq5Q: 'Can I download QueryBase right now?',
      faq5AHtml: 'Yes, grab the latest build from the download buttons above. On Mac, open the DMG and move QueryBase to Applications, or install via <code>brew install --cask paldyn/tap/querybase</code>; on Windows, run the installer (if SmartScreen appears because the Windows installer is unsigned, click More info → Run anyway); on Linux, run <code>curl -fsSL https://paldyn.com/querybase/install.sh | sh</code> or pick <code>.deb</code>, <code>.rpm</code>, <code>.AppImage</code>, or <code>.tar.gz</code>. Intel Mac, Windows ARM64, and Linux options are available in the <strong>▾</strong> menu or on the <a href="releases/">Releases page</a>.',

      footerSupport: 'Support',
      footerTerms: 'Terms of Use',
    },
  };

  let activeLang = 'ko';

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('lang') || '').toLowerCase();
    if (param === 'en' || param === 'ko') return param;
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ko') return saved;
    } catch { /* ignore */ }
    return (navigator.language || '').toLowerCase().startsWith('ko') ? 'ko' : 'en';
  }

  function syncArchPickers(dict) {
    const archMeta = {
      'mac-arm64': { label: dict.macArmLabel, aria: dict.macArmAria },
      'mac-x64': { label: dict.macIntelLabel, aria: dict.macIntelAria },
      'windows-x64': { label: dict.winX64Label, aria: dict.winX64Aria },
      'windows-arm64': { label: dict.winArmLabel, aria: dict.winArmAria },
      'linux-x64': { label: dict.linuxX64Label, aria: dict.linuxX64Aria },
      'linux-arm64': { label: dict.linuxArmLabel, aria: dict.linuxArmAria },
    };

    document.querySelectorAll('[data-arch-menu] [data-release-download]').forEach(item => {
      const key = item.getAttribute('data-release-download');
      const meta = key ? archMeta[key] : null;
      if (!meta) return;
      item.dataset.archLabel = meta.label;
      item.dataset.archAria = meta.aria;
    });

    document.querySelectorAll('.download-button[data-release-download]').forEach(main => {
      const key = main.getAttribute('data-release-download');
      const meta = key ? archMeta[key] : null;
      if (!meta) return;
      main.setAttribute('aria-label', meta.aria);
      const sub = main.querySelector('small');
      if (sub) sub.textContent = meta.label;
    });

    const macToggle = document.querySelector('[data-arch-picker="mac"] [data-arch-toggle]');
    if (macToggle) macToggle.setAttribute('aria-label', dict.macToggleAria);
    const winToggle = document.querySelector('[data-arch-picker="windows"] [data-arch-toggle]');
    if (winToggle) winToggle.setAttribute('aria-label', dict.winToggleAria);
    const linuxToggle = document.querySelector('[data-arch-picker="linux"] [data-arch-toggle]');
    if (linuxToggle) linuxToggle.setAttribute('aria-label', dict.linuxToggleAria);
    document.querySelectorAll('[data-copy-cmd], [data-hero-copy-cmd]').forEach(btn => {
      const cmd = btn.getAttribute('data-copy-cmd') || btn.getAttribute('data-hero-copy-cmd') || '';
      btn.setAttribute('aria-label', cmd.startsWith('brew ') ? dict.copyBrewAria : dict.copyCmdAria);
    });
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

    document.querySelectorAll('.hero-arch-hint [data-arch-open]').forEach(trigger => {
      trigger.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        const picker = document.querySelector(`[data-arch-picker="${trigger.dataset.archOpen}"]`);
        const toggle = picker?.querySelector('[data-arch-toggle]');
        const menu = picker?.querySelector('[data-arch-menu]');
        if (!toggle || !menu) return;
        if (menu.hidden) toggle.click();
        const firstItem = menu.querySelector('a[href]');
        if (firstItem) firstItem.focus();
      });
    });

    syncArchPickers(dict);

    const footerTerms = document.getElementById('landing-footer-terms');
    if (footerTerms) footerTerms.setAttribute('href', activeLang === 'en' ? EULA_EN : EULA_KO);

    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.setAttribute('aria-checked', btn.getAttribute('data-site-lang') === activeLang ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('querybase:langchange', { detail: { lang: activeLang } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-site-lang') || 'ko', true));
    });
    applyLang(detectInitialLang(), false);
  });
})();
