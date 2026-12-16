(() => {
  /**
   * Paddle Billing checkout configuration.
   * Fill `paddleClientToken` (`test_...` for Sandbox, `live_...` for Production)
   * and `paddlePrices` (`pri_...`) once your Paddle catalog is ready to open
   * Paddle.js Overlay Checkout right on this page (with KRW/USD, Naver Pay,
   * KakaoPay, Apple Pay, and global cards). Empty values gracefully fall back to
   * external checkout URLs or a prefilled support inquiry email.
   */
  const CHECKOUT_CONFIG = {
    paddleEnvironment: 'sandbox', // 'sandbox' | 'production'
    paddleClientToken: '',
    paddlePrices: {
      proMonthly: '',
      proEarlyBird: '',
      proAnnual: '',
      proRenew: '',
      teamMonthly: '',
      teamAnnual: '',
    },
    proMonthlyUrl: '',
    proEarlyBirdUrl: '',
    proRenewUrl: '',
    teamMonthlyUrl: '',
    teamCheckoutUrl: '',
    enterpriseUrl: '',
    supportBaseUrl: 'https://support.paldyn.com/products/branch',
    salesEmail: 'support@paldyn.com',
  };

  const LANG_STORAGE_KEY = 'branch.website.lang';
  const LEGACY_LANG_KEY = 'branch.website.pricing.lang';
  const CURRENCY_STORAGE_KEY = 'branch.website.pricing.currency';

  const PRICES = {
    KRW: {
      free: '₩0',
      proAnnual: '₩49,000',
      proEarly: '₩39,000',
      proRenew: '₩29,000',
      proMonthly: '₩4,900',
      teamAnnual: '₩89,000',
      teamMonthly: '₩8,900',
    },
    USD: {
      free: '$0',
      proAnnual: '$39',
      proEarly: '$29',
      proRenew: '$24',
      proMonthly: '$4.90',
      teamAnnual: '$69',
      teamMonthly: '$7.90',
    },
  };

  const COPY = {
    ko: {
      pageTitle: 'Branch 요금제 및 라이선스 — PALDYN',
      navOverview: '소개',
      navPricing: '요금제',
      navReleases: '릴리즈 노트',
      navDownload: '다운로드',
      footerSupport: '고객지원',
      footerTerms: '이용약관',
      footerPrivacy: '개인정보처리방침',
      footerRefund: '환불 정책',
      eyebrow: 'BRANCH PRICING · 라이선스 안내',
      heroTitle1: '일상 로컬 Git은 영구 무료.',
      heroTitle2: '고급 워크플로만 필요할 때.',
      heroDesc: 'Branch는 텔레메트리 제로·강제 로그인 없는 로컬-퍼스트 원칙을 지킵니다. 핵심 로컬 Git 기능은 개인·상업용 모두 영구 무료이며, 개인 Pro부터 팀 표준화·사내 배포까지 필요한 규모에 맞춰 선택할 수 있습니다.',
      noticeBadge: '30일 사전 공지 · 얼리버드',
      noticeText: '<strong>2027년 1월 31일</strong>까지 베타 전 기능을 무료로 체험할 수 있으며, <strong>2027년 2월 1일</strong> Branch 1.0 정식 출시와 함께 유료 플랜이 적용됩니다. 지금 얼리버드 사전 신청 시 Pro 첫 해 {proEarly} 혜택이 적용됩니다.',
      noticeLink: '이용약관 제4조 보기',
      audiencePersonal: '개인',
      audienceTeam: '팀 · 기업',
      billingMonthly: '월간 구독',
      billingAnnual: '연간 구독',
      billingAnnualBadge: '2개월 무료 · 영구 폴백',
      billingHintAnnual: '연간 구독은 월간 대비 2개월 절약되며, 만료 후에도 영구 폴백 라이선스가 제공됩니다.',
      billingHintMonthly: '월간 구독은 부담 없이 시작하고 언제든 해지할 수 있습니다. (영구 폴백은 연간 구독 전용)',

      freeName: 'Branch Free',
      freeSub: '계정 연결이나 텔레메트리 없이 쓰는 완전한 로컬 Git 작업 공간.',
      freeAmount: '{free}',
      freeUnit: '영구 무료',
      freeSubline: '개인·상업용 로컬 Git 핵심 기능 전체',
      freeF1: '커밋 그래프, 시맨틱 Diff, 파일·청크·줄 단위 스테이징',
      freeF2: '병합, 리베이스, 3-way 충돌 편집기 및 스태시',
      freeF3: 'Blame, 파일·폴더 이력, 워크트리 및 Git LFS',
      freeF4: '서브모듈, Git Bisect 및 내장 Git(macOS·Windows)',
      freeF5: '다크·라이트 기본 테마 및 텔레메트리 제로',
      freeCta: '무료 다운로드',
      freeNote: '설치 즉시 사용 · 회원가입 없음',
      freeDlLatest: '최신 버전',
      freeDlRec: '권장',
      freeDlMacArmSub: 'macOS 11+ · M 시리즈',
      freeDlMacIntelTitle: 'Intel 프로세서',
      freeDlMacIntelSub: 'macOS 11+ · Intel 칩',
      freeDlWinX64Title: '64비트 (x64)',
      freeDlWinX64Sub: 'Windows 10·11 · Intel / AMD',
      freeDlWinArmTitle: 'ARM64 (64비트)',
      freeDlWinArmSub: 'Windows 11 · Arm 기반 PC',
      freeDlSmartScreen: 'SmartScreen 창이 뜨면 <strong>추가 정보 → 실행</strong>을 누르세요.',
      freeDlAllReleases: '릴리즈 노트 보기 ↗',

      proName: 'Branch Pro',
      proBadge: '추천 · 얼리버드 20%',
      proBadgeMonthly: '추천 · 월간',
      proSub: '호스팅 연동, CI/CD, 원클릭 루틴, 코드 검색과 통계를 모두 담은 개인용 완성형 워크플로.',
      proAmount: '{proAnnual}',
      proUnit: '/ 1년',
      proSubline: '<strong>얼리버드 {proEarly}</strong> · 2년 차 갱신 {proRenew} · 영구 폴백 보장',
      proAmountMonthly: '{proMonthly}',
      proUnitMonthly: '/ 월',
      proSublineMonthly: '구독 기간 중 전체 이용 · 언제든 해지 · 영구 폴백은 연간 전용',
      proF1: 'GitHub · GitLab · Gitea PR/MR 코드 리뷰, 이슈, 릴리즈 발행',
      proF2: 'Drone CI · GitLab CI · GitHub Actions 제어 및 실시간 ANSI 로그',
      proF3: '원클릭 루틴 자동화, 인앱 퀵 터미널, 멀티 레포 일괄 작업',
      proF4: '3탭 레포 통계, 전역 코드 검색, 비파괴 WIP 스냅샷, 스마트 커밋',
      proF5: '설정+레포 백업/이전, Git Flow, 시각적 .gitignore·훅·설정 편집기',
      proCta: 'Pro 얼리버드 신청 · 구매',
      proCtaMonthly: 'Pro 월간 구독 신청',
      proNote: '개인 소유 기기 최대 3대 · 결제 즉시 이메일로 키 발급',
      proNoteMonthly: '매월 갱신 시 새 라이선스 키 자동 발송 · 언제든 해지 가능',

      teamName: 'Branch Team',
      teamBadge: '팀 표준화 · 추천',
      teamSub: '팀 전체가 같은 Git 규칙·루틴으로 일하고, 회사가 구성원 라이선스를 중앙 관리하는 팀 플랜.',
      teamAmount: '{teamAnnual}',
      teamUnit: '/ 1인 · 년',
      teamSubline: '회사 귀속(인원 변경 가능) · 통합 팀 키 · 영구 폴백 포함',
      teamAmountMonthly: '{teamMonthly}',
      teamUnitMonthly: '/ 1인 · 월',
      teamSublineMonthly: '인원별 월간 구독 · 언제든 인원 조정 · 영구 폴백은 연간 전용',
      teamF1: '모든 팀원에게 Branch Pro 전 기능 포함 (연간 시 영구 폴백)',
      teamF2: '레포 내 .branch/ 팀 공용 루틴·규칙 자동 동기화 (입사자 즉시 적용)',
      teamF3: '보호 브랜치·시크릿 유출 차단·대용량 제한 등 팀 안전 정책 표준화',
      teamF4: '팀 통계·기여도·릴리즈 리포트 원클릭 내보내기 (Markdown / CSV)',
      teamF5: '회사 귀속 라이선스 인원 변경 · 사내 PC 배포용 팀 키 및 우선 고객지원',
      teamCta: '팀 플랜 구매 · 견적 문의',
      teamCtaMonthly: '팀 월간 구독 문의',
      teamNote: '1명부터 시작 · 영업일 1일 이내 우선 응답',
      teamNoteMonthly: '월 단위 인원 탄력 운영 · 연간 전환 시 2개월 무료 + 영구 폴백',

      entName: 'Branch Enterprise',
      entBadge: '20명 이상',
      entSub: '사내 전용 업데이트 서버, MDM 대량 배포와 보안 정책 거버넌스가 필요한 조직용 플랜.',
      entAmount: '맞춤 견적',
      entUnit: '20명+',
      entSubline: '볼륨 할인 · 전담 온보딩 · 보안성 검토 · SLA',
      entF1: 'Branch Team 전체 기능 포함 (영구 폴백 보장)',
      entF2: '폐쇄망·사내망 전용 업데이트 피드 서버 URL 지정',
      entF3: 'MDM · Intune · Jamf 무인 대량 배포 패키지 지원 (PKG / MSI)',
      entF4: '관리자 보안 정책 잠금(외부 연동·업데이트·셸 제한) 및 감사 기록 내보내기',
      entF5: '보안성 검토 서류 · SBOM(소프트웨어 자재명세서) · SLA 및 전담 온보딩',
      entCta: 'Enterprise 도입 상담',
      entNote: '사내망 PoC 평가판 및 보안 검토 자료 제공',

      procurementBar: '팀·기업 플랜은 국내 전자세금계산서, 법인카드, 견적서·발주서(PO) 및 해외 인보이스 결제를 지원합니다.',

      trust1Eyebrow: 'PERPETUAL FALLBACK',
      trust1Title: '구독 인질 없는 영구 폴백',
      trust1Desc: '1년 업데이트 패스 기간 동안 출시되는 모든 버전을 받을 수 있습니다. 갱신하지 않아도 업데이트 만료 시점의 버전을 평생 계속 사용할 수 있습니다.',

      trust2Eyebrow: 'ZERO TELEMETRY · OFFLINE ED25519',
      trust2Title: '전 플랜 100% 오프라인 검증',
      trust2Desc: 'Branch 라이선스 키(BRANCH-V1.…)는 개인·팀 구분 없이 앱 내부에서 Ed25519 공개키로 오프라인 검증됩니다. 외부 라이선스 서버로 어떤 정보도 보내지 않습니다.',

      trust3Eyebrow: 'RENEW & MANAGE',
      trust3Title: '기존 라이선스 갱신 · 인원 관리',
      trust3Desc: '2년 차 Pro 업데이트 패스 갱신은 정가 대비 약 40% 할인된 {proRenew}입니다. 갱신, 팀 인원 추가, 영수증·세금계산서 재발급이 필요하면 아래에서 바로 요청하세요.',
      renewBtnPrimary: 'Pro 갱신 요청 ({proRenew})',
      renewBtnSecondary: '영수증 · 팀 플랜 문의',

      compareLabel: '기능 비교',
      compareTitle: '플랜별 제공 기능 한눈에 보기',
      compareDesc: '로컬 Git 기본기는 무료로 지키고, 개인 생산성·팀 표준화·엔터프라이즈 배포 기능을 투명하게 구분했습니다.',
      colFeature: '기능',
      grpLocal: '로컬 Git 핵심 작업',
      rLocal1: '커밋 그래프(4종 스타일), 시맨틱 Diff, 줄·청크 단위 스테이징',
      rLocal2: '병합, 인터랙티브 리베이스, 3-way 충돌 편집기, 스태시',
      rLocal3: '파일·폴더 이력, Blame, 워크트리, 서브모듈, Git LFS, Bisect',
      rLocal4: '내장 Git(macOS·Windows) 및 다크·라이트 기본 테마',
      grpAuto: '자동화 · 생산성 · 호스팅 · CI/CD',
      rAuto1: '원클릭 루틴 자동화(20종 템플릿 · 단축키 · 셸 단계)',
      rAuto2: '작업공간 멀티 레포 일괄 작업 · 인앱 퀵 터미널 · WIP 스냅샷',
      rAuto3: '3탭 레포 통계, 전역 코드 검색(git grep), Sparse-Checkout, 백업/이전',
      rHost1: 'GitHub · GitLab · Gitea PR/MR 리뷰, 이슈, 호스팅 릴리즈 발행',
      rHost2: 'GitHub Actions · GitLab CI · Drone CI 파이프라인 제어 및 실시간 로그',
      grpTeam: '팀 표준화 · 리포트 · 구성원 관리',
      rTeamSync: '레포 내 .branch/ 팀 공용 루틴·안전 점검 가드 정책 자동 동기화',
      rTeamReport: '팀 통계·기여도·릴리즈 리포트 내보내기 (Markdown / CSV)',
      rTeamSeats: '회사 귀속 라이선스(인원 변경)·통합 팀 키 및 PALDYN 우선 고객지원',
      grpEnt: '엔터프라이즈 배포 · 보안 거버넌스',
      rEntFeed: '사내 전용 업데이트 피드 URL 지정 및 MDM 무인 배포 패키지(PKG / MSI)',
      rEntPolicy: '관리자 보안 정책 잠금, 감사 기록 내보내기, SBOM 및 SLA',
      grpLic: '라이선스 정책',
      rLicOffline: '오프라인 Ed25519 라이선스 검증 (텔레메트리 제로)',
      rLicFallback: '업데이트 만료 후 영구 폴백(Perpetual Fallback)',
      notePerpetual: '영구 무료',
      noteAnnualOnly: '연간 전용',
      noteIncluded: '포함',

      startLabel: '라이선스 활성화 방법',
      startTitle: '3단계로 끝나는\n간편한 활성화.',
      startDesc: '별도 계정 로그인이나 상시 인터넷 연결 없이, 서명된 키 한 줄로 바로 활성화됩니다.',
      step1Title: '플랜 선택 및 결제 · 신청',
      step1Desc: '개인(Pro) 또는 팀·기업(Team·Enterprise) 플랜을 선택해 결제하거나 도입 문의를 신청하세요.',
      step2Title: '이메일로 라이선스 키 수령',
      step2Desc: '결제가 완료되면 BRANCH-V1.으로 시작하는 라이선스 키가 이메일로 즉시 발급됩니다.',
      step3Title: 'Branch 앱에 붙여넣기',
      step3Desc: 'Branch 앱의 설정 → 라이선스(또는 하단 상태 표시줄의 플랜 배지)에 키를 붙여넣으면 오프라인 검증 후 즉시 활성화됩니다.',

      faqLabel: '자주 묻는 질문',
      faqTitle: '결제와 라이선스가\n궁금하신가요?',
      faqSupport: '고객지원 센터',
      faq1Q: '무료 체험 기간과 유료 전환 일정은 어떻게 되나요?',
      faq1A: '이용약관 제4조 제2항의 30일 사전 공지 정책에 따라 2027년 1월 31일까지 모든 기능을 무료로 사용하실 수 있습니다. 2027년 2월 1일 Branch 1.0 정식 출시와 함께 개인(Free·Pro) 및 팀·기업(Team·Enterprise) 플랜이 적용되며, Free 범위의 로컬 Git 기능은 이후에도 영구 무료로 유지됩니다.',
      faq2Q: '월간 구독과 연간 구독의 차이는 무엇인가요?',
      faq2A: '월간 구독(Pro {proMonthly}/월 · Team {teamMonthly}/1인·월)은 부담 없이 시작하고 언제든 해지할 수 있으며 활성 구독 기간 동안 모든 Pro/Team 기능을 이용합니다. 연간 구독(Pro {proAnnual}/년 · Team {teamAnnual}/1인·년)은 월간 대비 약 2개월이 무료이고, 1년 업데이트 패스가 만료되더라도 해당 시점의 Branch 버전을 평생 계속 쓸 수 있는 영구 폴백(Perpetual Fallback)이 포함됩니다.',
      faq3Q: '개인 Pro와 Branch Team의 가장 큰 차이는 무엇인가요?',
      faq3A: '개인 Pro는 개인 개발자 본인 소유 기기(최대 3대)용 라이선스입니다. Branch Team은 회사 귀속 라이선스로 입·퇴사 시 다른 팀원으로 자유롭게 변경할 수 있으며, 레포 기반 .branch/ 팀 공용 루틴·안전 정책 자동 동기화, 팀 통계·릴리즈 리포트 내보내기 및 우선 고객지원을 제공합니다.',
      faq4Q: '폐쇄망이나 인터넷이 없는 사내망에서도 활성화할 수 있나요?',
      faq4A: '네. 모든 Branch 라이선스 키는 앱 내부에서 Ed25519 공개키로 오프라인 검증되므로 활성화나 실행 중 외부 라이선스 서버에 접속하지 않습니다. 사내 전용 업데이트 서버나 MDM 무인 배포가 필요하면 Branch Enterprise를 선택해 주세요.',
      faq5Q: '국내 법인 세금계산서 발행이나 해외 영수증(Invoice) 처리가 가능한가요?',
      faq5A: '팀·기업 플랜에서는 국내 전자세금계산서, 견적서·발주서(PO), 법인카드 결제를 지원합니다. 온라인 카드·간편결제 시에는 영수증·인보이스가 자동 발급됩니다.',
      faq6Q: '환불 정책은 어떻게 되나요?',
      faq6A: '결제 후 14일 이내에 작업 환경에 맞지 않거나 문제가 있는 경우 PALDYN 고객지원(support@paldyn.com)으로 주문 번호를 알려주시면 전액 환불해 드립니다.',
      checkoutDoneTitle: '결제가 완료되었습니다!',
      checkoutDoneBody: '입력하신 이메일로 Branch 라이선스 키가 곧 발송됩니다.',
      checkoutDoneBodyWithEmail: '{email} 주소로 Branch 라이선스 키가 곧 발송됩니다.',
      checkoutDoneStep1: '이메일의 라이선스 키 영역을 클릭해 전체 선택 후 복사하세요.',
      checkoutDoneStep2: 'Branch 앱 → 설정 → 라이선스에서 붙여넣기를 눌러 바로 활성화하세요.',
      checkoutDoneSpamHint: '메일이 보이지 않으면 스팸함을 확인하거나 support@paldyn.com으로 문의해 주세요.',
      checkoutDoneClose: '확인',
      checkoutDoneCloseAria: '닫기',
    },
    en: {
      pageTitle: 'Branch Pricing & Licensing — PALDYN',
      navOverview: 'Overview',
      navPricing: 'Pricing',
      navReleases: 'Release Notes',
      navDownload: 'Download',
      footerSupport: 'Support',
      footerTerms: 'Terms',
      footerPrivacy: 'Privacy Policy',
      footerRefund: 'Refund Policy',
      eyebrow: 'BRANCH PRICING · LICENSING',
      heroTitle1: 'Core local Git is free forever.',
      heroTitle2: 'Upgrade only when you need more.',
      heroDesc: 'Branch stays local-first with zero telemetry and no mandatory accounts. Core local Git stays free forever for personal and commercial use, while Personal Pro, Team, and Enterprise scale with your workflow.',
      noticeBadge: '30-Day Advance Notice · Early Bird',
      noticeText: 'Every feature stays free through <strong>January 31, 2027</strong>. Branch 1.0 launches alongside paid tiers on <strong>February 1, 2027</strong>. Reserve Early Bird Pro now for {proEarly} for your first year.',
      noticeLink: 'Read EULA Section 4',
      audiencePersonal: 'Personal',
      audienceTeam: 'Team & Enterprise',
      billingMonthly: 'Monthly',
      billingAnnual: 'Annual',
      billingAnnualBadge: '2 mo free · Perpetual fallback',
      billingHintAnnual: 'Annual plans save 2 months over monthly billing and include a perpetual fallback license.',
      billingHintMonthly: 'Start flexibly and cancel anytime. Perpetual fallback is included with annual plans.',

      freeName: 'Branch Free',
      freeSub: 'Complete local Git workspace with zero telemetry and no account required.',
      freeAmount: '{free}',
      freeUnit: 'Free forever',
      freeSubline: 'Personal & commercial local Git core',
      freeF1: 'Commit graph, semantic diff, file/hunk/line staging',
      freeF2: 'Merge, interactive rebase, 3-way conflict editor & stash',
      freeF3: 'Blame, file & folder history, worktrees & Git LFS',
      freeF4: 'Submodules, Git Bisect & bundled Git (macOS & Windows)',
      freeF5: 'Dark & light themes with zero telemetry',
      freeCta: 'Download Free',
      freeNote: 'Ready on install · No sign-up required',
      freeDlLatest: 'Latest release',
      freeDlRec: 'Recommended',
      freeDlMacArmSub: 'macOS 11+ · Apple M-series',
      freeDlMacIntelTitle: 'Intel Processor',
      freeDlMacIntelSub: 'macOS 11+ · Intel chip',
      freeDlWinX64Title: '64-bit (x64)',
      freeDlWinX64Sub: 'Windows 10·11 · Intel / AMD',
      freeDlWinArmTitle: 'ARM64 (64-bit)',
      freeDlWinArmSub: 'Windows 11 · Arm PC',
      freeDlSmartScreen: 'If Windows SmartScreen appears, click <strong>More info → Run anyway</strong>.',
      freeDlAllReleases: 'View release notes ↗',

      proName: 'Branch Pro',
      proBadge: 'Popular · Early Bird',
      proBadgeMonthly: 'Popular · Monthly',
      proSub: 'Full personal workflow with hosting, CI/CD pipelines, one-click routines, search & analytics.',
      proAmount: '{proAnnual}',
      proUnit: '/ year',
      proSubline: '<strong>Early bird {proEarly}</strong> · Renewal {proRenew} · Perpetual fallback',
      proAmountMonthly: '{proMonthly}',
      proUnitMonthly: '/ month',
      proSublineMonthly: 'Active subscription · Cancel anytime · Fallback is annual-only',
      proF1: 'GitHub, GitLab & Gitea PR/MR code reviews, issues & releases',
      proF2: 'Drone CI, GitLab CI & GitHub Actions controls + live ANSI logs',
      proF3: 'One-click Routines, in-app Quick Terminal & multi-repo batch ops',
      proF4: '3-tab repo statistics, global Code Search, WIP snapshots & Smart Commit',
      proF5: 'Settings+repo backup/transfer, Git Flow, visual .gitignore/hooks/config editors',
      proCta: 'Buy or Reserve Pro',
      proCtaMonthly: 'Subscribe to Pro Monthly',
      proNote: 'Up to 3 personal devices · License key delivered immediately by email',
      proNoteMonthly: 'Fresh license key emailed each billing cycle · Cancel anytime',

      teamName: 'Branch Team',
      teamBadge: 'Best for teams',
      teamSub: 'Standardized team Git workflows, safety policies, team reports, and transferable seats.',
      teamAmount: '{teamAnnual}',
      teamUnit: '/ seat · yr',
      teamSubline: 'Company-owned transferable seats · Team key · Perpetual fallback',
      teamAmountMonthly: '{teamMonthly}',
      teamUnitMonthly: '/ seat · mo',
      teamSublineMonthly: 'Monthly per seat · Adjust seats anytime · Fallback is annual-only',
      teamF1: 'Everything in Branch Pro for every seat (perpetual fallback on annual)',
      teamF2: 'Auto-sync .branch/ shared team routines & Git rules straight from your repo',
      teamF3: 'Standardized team safety policies (protected branches, secret & large-file guards)',
      teamF4: 'One-click team statistics, contributor & release report export (Markdown / CSV)',
      teamF5: 'Transferable company seats, pre-provisionable team key & priority PALDYN support',
      teamCta: 'Buy Team / Request Quote',
      teamCtaMonthly: 'Subscribe to Team Monthly',
      teamNote: 'Starts at 1 seat · 1-business-day priority response',
      teamNoteMonthly: 'Flexible monthly seats · Switch to annual for 2 months free + fallback',

      entName: 'Branch Enterprise',
      entBadge: '20+ seats',
      entSub: 'Private update feeds, silent MDM deployment, and security governance for large organizations.',
      entAmount: 'Custom',
      entUnit: '20+ seats',
      entSubline: 'Volume pricing · Dedicated onboarding · Security review · SLA',
      entF1: 'Everything in Branch Team (perpetual fallback included)',
      entF2: 'Custom private update feed URL for air-gapped & internal networks',
      entF3: 'MDM / Intune / Jamf silent deployment packages (PKG / MSI)',
      entF4: 'Admin policy locks (integrations, update channels, shell rules) & audit log export',
      entF5: 'Security review package, SBOM, commercial SLA & dedicated rollout onboarding',
      entCta: 'Contact Enterprise Sales',
      entNote: 'Internal PoC evaluation & security review documentation available',

      procurementBar: 'Team & Enterprise orders support corporate cards, commercial invoices, purchase orders (PO), and Korean electronic tax invoices.',

      trust1Eyebrow: 'PERPETUAL FALLBACK',
      trust1Title: 'Keep the version you paid for',
      trust1Desc: 'Receive every update released during your 1-year pass. If you choose not to renew, you keep using the last version covered by your pass forever.',

      trust2Eyebrow: 'ZERO TELEMETRY · OFFLINE ED25519',
      trust2Title: '100% offline verification on every tier',
      trust2Desc: 'Branch verifies your signed key (BRANCH-V1.…) locally inside the native Rust backend using Ed25519 on both Personal and Team plans. No license phone-home and zero usage tracking.',

      trust3Eyebrow: 'RENEW & MANAGE',
      trust3Title: 'Renewals & seat management',
      trust3Desc: 'Year-two Pro update renewals are {proRenew} (~40% off). Use the links below to renew an existing key, add team seats, or request an invoice/receipt.',
      renewBtnPrimary: 'Renew Pro ({proRenew})',
      renewBtnSecondary: 'Invoice & Seat Support',

      compareLabel: 'COMPARISON',
      compareTitle: 'Compare plans at a glance',
      compareDesc: 'Core local Git stays free forever. Personal productivity, team standardization, and enterprise governance scale cleanly.',
      colFeature: 'Feature',
      grpLocal: 'Core Local Git',
      rLocal1: 'Commit graph (4 styles), semantic diff, line & hunk staging',
      rLocal2: 'Merge, interactive rebase, 3-way conflict editor & stash',
      rLocal3: 'File & folder history, Blame, worktrees, submodules, LFS & Bisect',
      rLocal4: 'Bundled Git (macOS & Windows) and dark/light default themes',
      grpAuto: 'Automation, Productivity, Hosting & CI/CD',
      rAuto1: 'One-click Routines (20 templates, shortcuts & shell steps)',
      rAuto2: 'Workspace multi-repo batch ops, in-app Quick Terminal & WIP snapshots',
      rAuto3: '3-tab repo statistics, global Code Search, Sparse-Checkout & backup/transfer',
      rHost1: 'GitHub, GitLab & Gitea PR/MR reviews, issues & hosted releases',
      rHost2: 'GitHub Actions, GitLab CI & Drone CI pipeline controls & live logs',
      grpTeam: 'Team Standardization, Reports & Seats',
      rTeamSync: 'Repo-synced .branch/ team routines & preflight safety policies',
      rTeamReport: 'Team statistics, contributor & release report export (Markdown / CSV)',
      rTeamSeats: 'Transferable company seats, unified team key & priority PALDYN support',
      grpEnt: 'Enterprise Rollout & Governance',
      rEntFeed: 'Private internal update feed URL & MDM silent installers (PKG / MSI)',
      rEntPolicy: 'Admin security policy locks, audit log export, SBOM & SLA',
      grpLic: 'Licensing',
      rLicOffline: 'Offline Ed25519 verification (zero telemetry)',
      rLicFallback: 'Perpetual fallback after updates end',
      notePerpetual: 'Free forever',
      noteAnnualOnly: 'Annual only',
      noteIncluded: 'Included',

      startLabel: 'HOW ACTIVATION WORKS',
      startTitle: 'Activate your license\nin three simple steps.',
      startDesc: 'No account login and no always-on internet connection. Paste your signed key once.',
      step1Title: 'Choose your plan',
      step1Desc: 'Pick Personal (Pro) or Team & Enterprise above to complete checkout or request a quote.',
      step2Title: 'Receive your signed key',
      step2Desc: 'Your signed license key (starting with BRANCH-V1.) is sent straight to your email.',
      step3Title: 'Paste inside Branch',
      step3Desc: 'Open Settings → License (or the plan badge in the bottom status bar) and paste your key to unlock offline.',

      faqLabel: 'FAQ',
      faqTitle: 'Questions about\npricing & licenses?',
      faqSupport: 'PALDYN Support',
      faq1Q: 'When do paid plans take effect?',
      faq1A: 'Under Section 4 of our EULA (30-day advance notice), all features remain free through January 31, 2027. Branch 1.0 launches alongside Personal (Free / Pro) and Team & Enterprise licensing on February 1, 2027, and core local Git features stay free forever.',
      faq2Q: 'What is the difference between Monthly and Annual plans?',
      faq2A: 'Monthly subscriptions ({proMonthly}/mo for Pro, {teamMonthly}/seat/mo for Team) let you start with low commitment and cancel anytime while active. Annual plans ({proAnnual}/yr for Pro, {teamAnnual}/seat/yr for Team) save 2 months and include Perpetual Fallback, so you keep using the last Branch version covered by your pass forever even if you do not renew.',
      faq3Q: 'How is Branch Team different from Personal Pro?',
      faq3A: 'Personal Pro is registered to an individual for up to 3 personal devices. Branch Team seats belong to your company and can be reassigned whenever teammates join or leave, and unlock repo-synced .branch/ team routines & safety policies, Markdown/CSV team reports, and priority PALDYN support.',
      faq4Q: 'Does Branch work in air-gapped or offline environments?',
      faq4A: 'Yes. Every Branch license key is cryptographically verified offline inside Branch using Ed25519 with zero external license server calls. If your organization also needs a private internal update feed or silent MDM packages, choose Branch Enterprise.',
      faq5Q: 'Do you support invoices, POs, and Korean tax invoices?',
      faq5A: 'Yes. Team & Enterprise orders support commercial invoices, purchase orders (PO), corporate cards, and Korean electronic tax invoices. Standard online checkouts automatically issue itemized receipts.',
      faq6Q: 'What is your refund policy?',
      faq6A: 'If Branch does not fit your workflow, contact PALDYN Support (support@paldyn.com) with your order reference within 14 days of purchase for a full refund.',
      checkoutDoneTitle: 'Payment completed!',
      checkoutDoneBody: 'Your Branch license key is on its way to your email inbox.',
      checkoutDoneBodyWithEmail: 'Your Branch license key is on its way to {email}.',
      checkoutDoneStep1: 'Click the license key box in the email to select all and copy it.',
      checkoutDoneStep2: 'Open Branch → Settings → License and click Paste to activate immediately.',
      checkoutDoneSpamHint: 'Do not see the email? Check spam or reach out to support@paldyn.com.',
      checkoutDoneClose: 'Done',
      checkoutDoneCloseAria: 'Close',
    },
  };

  let activeLocale = 'ko';
  let activeCurrency = 'KRW';
  let activeBilling = 'annual';
  let activeAudience = 'personal';

  function formatPriceTokens(text) {
    if (typeof text !== 'string') return text;
    const p = PRICES[activeCurrency] || PRICES.KRW;
    return text
      .replace(/\{free\}/g, p.free)
      .replace(/\{proAnnual\}/g, p.proAnnual)
      .replace(/\{proEarly\}/g, p.proEarly)
      .replace(/\{proRenew\}/g, p.proRenew)
      .replace(/\{proMonthly\}/g, p.proMonthly)
      .replace(/\{teamAnnual\}/g, p.teamAnnual)
      .replace(/\{teamMonthly\}/g, p.teamMonthly);
  }

  function detectInitialLocale() {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('lang') || '').toLowerCase();
    if (param === 'en' || param === 'ko') return param;
    const saved = (() => {
      try {
        return window.localStorage.getItem(LANG_STORAGE_KEY)
          || window.localStorage.getItem(LEGACY_LANG_KEY);
      } catch {
        return null;
      }
    })();
    if (saved === 'en' || saved === 'ko') return saved;
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('ko') ? 'ko' : 'en';
  }

  function detectInitialCurrency(initialLang) {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('currency') || '').toUpperCase();
    if (param === 'KRW' || param === 'USD') return param;
    const saved = (() => {
      try { return window.localStorage.getItem(CURRENCY_STORAGE_KEY); } catch { return null; }
    })();
    if (saved === 'KRW' || saved === 'USD') return saved;
    return initialLang === 'en' ? 'USD' : 'KRW';
  }

  function detectInitialBilling() {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get('billing') || '').toLowerCase();
    if (param === 'monthly' || param === 'annual') return param;
    return 'annual';
  }

  function detectInitialAudience() {
    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (hash === 'team' || hash === 'enterprise') return 'team';
    if (hash === 'pro' || hash === 'free') return 'personal';
    const params = new URLSearchParams(window.location.search);
    const seg = (params.get('segment') || params.get('audience') || '').toLowerCase();
    if (seg === 'team' || seg === 'enterprise' || seg === 'business') return 'team';
    return 'personal';
  }

  function applyAudienceDisplay() {
    const isTeam = activeAudience === 'team';
    document.querySelectorAll('[data-audience-choice]').forEach(btn => {
      btn.setAttribute('aria-selected', btn.getAttribute('data-audience-choice') === activeAudience ? 'true' : 'false');
    });
    document.querySelectorAll('[data-pricing-panel]').forEach(panel => {
      const match = panel.getAttribute('data-pricing-panel') === activeAudience;
      panel.hidden = !match;
    });
    const procBar = document.getElementById('pricing-procurement-bar');
    if (procBar) procBar.hidden = !isTeam;
  }

  function applyAudience(audience) {
    activeAudience = audience === 'team' ? 'team' : 'personal';
    applyAudienceDisplay();
  }

  function applyBillingDisplay() {
    const dict = COPY[activeLocale];
    const isMonthly = activeBilling === 'monthly';
    const setText = (selector, text) => {
      const el = document.querySelector(selector);
      if (el && text !== undefined) el.textContent = formatPriceTokens(text);
    };
    const setHtml = (selector, html) => {
      const el = document.querySelector(selector);
      if (el && html !== undefined) el.innerHTML = formatPriceTokens(html);
    };

    document.querySelectorAll('[data-billing-choice]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-billing-choice') === activeBilling ? 'true' : 'false');
    });

    setText('[data-i18n="freeAmount"]', dict.freeAmount);
    setHtml('[data-i18n-html="noticeText"]', dict.noticeText);
    setText('[data-i18n="trust3Desc"]', dict.trust3Desc);
    setText('[data-i18n="renewBtnPrimary"]', dict.renewBtnPrimary);
    setText('[data-i18n="faq2A"]', dict.faq2A);

    setText('[data-i18n="billingHintAnnual"]', isMonthly ? dict.billingHintMonthly : dict.billingHintAnnual);
    setText('[data-i18n="proBadge"]', isMonthly ? dict.proBadgeMonthly : dict.proBadge);
    setText('[data-i18n="proAmount"]', isMonthly ? dict.proAmountMonthly : dict.proAmount);
    setText('[data-i18n="proUnit"]', isMonthly ? dict.proUnitMonthly : dict.proUnit);
    setHtml('[data-i18n-html="proSubline"]', isMonthly ? dict.proSublineMonthly : dict.proSubline);
    setText('[data-i18n="proCta"]', isMonthly ? dict.proCtaMonthly : dict.proCta);
    setText('[data-i18n="proNote"]', isMonthly ? dict.proNoteMonthly : dict.proNote);

    setText('[data-i18n="teamAmount"]', isMonthly ? dict.teamAmountMonthly : dict.teamAmount);
    setText('[data-i18n="teamUnit"]', isMonthly ? dict.teamUnitMonthly : dict.teamUnit);
    setText('[data-i18n="teamSubline"]', isMonthly ? dict.teamSublineMonthly : dict.teamSubline);
    setText('[data-i18n="teamCta"]', isMonthly ? dict.teamCtaMonthly : dict.teamCta);
    setText('[data-i18n="teamNote"]', isMonthly ? dict.teamNoteMonthly : dict.teamNote);

    updateCheckoutLinks();
  }

  function applyCurrency(currency, persist = false) {
    activeCurrency = currency === 'USD' ? 'USD' : 'KRW';
    if (persist) {
      try { window.localStorage.setItem(CURRENCY_STORAGE_KEY, activeCurrency); } catch { /* ignore */ }
    }
    document.querySelectorAll('[data-currency-choice]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-currency-choice') === activeCurrency ? 'true' : 'false');
    });
    applyBillingDisplay();
  }

  function applyBilling(cycle) {
    activeBilling = cycle === 'monthly' ? 'monthly' : 'annual';
    applyBillingDisplay();
  }

  function applyLocale(locale, persist = false) {
    activeLocale = locale === 'en' ? 'en' : 'ko';
    if (persist) {
      try { window.localStorage.setItem(LANG_STORAGE_KEY, activeLocale); } catch { /* ignore */ }
    }
    const dict = COPY[activeLocale];
    document.documentElement.lang = activeLocale;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) el.textContent = formatPriceTokens(dict[key]);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) el.innerHTML = formatPriceTokens(dict[key]);
    });
    document.querySelectorAll('[data-i18n-lines]').forEach(el => {
      const key = el.getAttribute('data-i18n-lines');
      if (key && dict[key] !== undefined) {
        el.innerHTML = formatPriceTokens(dict[key]).split('\n').map(line => line.replace(/</g, '&lt;')).join('<br>');
      }
    });

    const noticeLink = document.getElementById('pricing-eula-link');
    if (noticeLink) {
      noticeLink.setAttribute('href', activeLocale === 'en' ? '../terms/en/#a4' : '../terms/#a4');
    }
    const footerTermsLink = document.getElementById('pricing-footer-terms');
    if (footerTermsLink) {
      footerTermsLink.setAttribute('href', activeLocale === 'en' ? '../terms/en/' : '../terms/');
    }
    document.querySelectorAll('.compare-yes').forEach(el => {
      el.setAttribute('aria-label', dict.noteIncluded);
    });

    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.setAttribute('aria-checked', btn.getAttribute('data-site-lang') === activeLocale ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('branch:langchange', { detail: { lang: activeLocale } }));
    renderFreeDownloadMetadata();

    applyAudienceDisplay();
    applyBillingDisplay();
  }

  function buildMailto(subject, body) {
    return `mailto:${CHECKOUT_CONFIG.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  let paddleLoaderPromise = null;
  let paddleInitialized = false;
  let lastCheckoutModalCleanup = null;

  function showCheckoutCompleteModal(details = {}) {
    const dict = COPY[activeLocale] || COPY.ko;
    if (lastCheckoutModalCleanup) {
      lastCheckoutModalCleanup();
      lastCheckoutModalCleanup = null;
    }

    const email = typeof details?.email === 'string' ? details.email.trim() : '';
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const backdrop = document.createElement('div');
    backdrop.id = 'paddle-checkout-done';
    backdrop.className = 'pricing-checkout-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'paddle-checkout-done-title');

    const dialog = document.createElement('div');
    dialog.className = 'pricing-checkout-modal';

    const topCloseBtn = document.createElement('button');
    topCloseBtn.type = 'button';
    topCloseBtn.className = 'pricing-checkout-x';
    topCloseBtn.setAttribute('aria-label', dict.checkoutDoneCloseAria || dict.checkoutDoneClose);
    topCloseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'pricing-checkout-badge';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

    const title = document.createElement('h2');
    title.id = 'paddle-checkout-done-title';
    title.className = 'pricing-checkout-title';
    title.textContent = dict.checkoutDoneTitle;

    const lead = document.createElement('p');
    lead.className = 'pricing-checkout-lead';
    if (email && dict.checkoutDoneBodyWithEmail) {
      const [before, after] = dict.checkoutDoneBodyWithEmail.split('{email}');
      if (before) lead.append(document.createTextNode(before));
      const emailSpan = document.createElement('strong');
      emailSpan.className = 'pricing-checkout-email';
      emailSpan.textContent = email;
      lead.append(emailSpan);
      if (after) lead.append(document.createTextNode(after));
    } else {
      lead.textContent = dict.checkoutDoneBody;
    }

    const stepsList = document.createElement('ol');
    stepsList.className = 'pricing-checkout-steps';
    [dict.checkoutDoneStep1, dict.checkoutDoneStep2].forEach((stepText, idx) => {
      const li = document.createElement('li');
      const num = document.createElement('span');
      num.className = 'pricing-checkout-step-num';
      num.textContent = String(idx + 1);
      const copy = document.createElement('span');
      copy.textContent = stepText;
      li.append(num, copy);
      stepsList.append(li);
    });

    const hint = document.createElement('p');
    hint.className = 'pricing-checkout-hint';
    hint.textContent = dict.checkoutDoneSpamHint;

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'pricing-checkout-confirm';
    confirmBtn.textContent = dict.checkoutDoneClose;

    const closeModal = () => {
      if (lastCheckoutModalCleanup) {
        lastCheckoutModalCleanup();
        lastCheckoutModalCleanup = null;
      }
    };

    const onKeyDown = event => {
      if (event.key === 'Escape') closeModal();
    };

    lastCheckoutModalCleanup = () => {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.remove();
      document.body.style.overflow = prevOverflow;
    };

    topCloseBtn.addEventListener('click', closeModal);
    confirmBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', event => {
      if (event.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', onKeyDown);

    dialog.append(topCloseBtn, iconWrap, title, lead, stepsList, hint, confirmBtn);
    backdrop.append(dialog);
    document.body.append(backdrop);
    confirmBtn.focus();
  }

  function ensurePaddleLoaded() {
    if (!CHECKOUT_CONFIG.paddleClientToken) return Promise.resolve(null);
    if (window.Paddle && paddleInitialized) return Promise.resolve(window.Paddle);
    if (!paddleLoaderPromise) {
      paddleLoaderPromise = new Promise((resolve, reject) => {
        const initPaddle = () => {
          if (!window.Paddle) { reject(new Error('Paddle.js unavailable')); return; }
          if (!paddleInitialized) {
            if (CHECKOUT_CONFIG.paddleEnvironment === 'sandbox' && window.Paddle.Environment) {
              window.Paddle.Environment.set('sandbox');
            }
            window.Paddle.Initialize({
              token: CHECKOUT_CONFIG.paddleClientToken,
              eventCallback(event) {
                if (event?.name === 'checkout.completed') {
                  showCheckoutCompleteModal({
                    email: event?.data?.customer?.email || '',
                  });
                } else if (event?.name === 'checkout.closed') {
                  const btn = document.querySelector('#paddle-checkout-done .pricing-checkout-confirm');
                  if (btn instanceof HTMLElement) btn.focus();
                }
              },
            });
            paddleInitialized = true;
          }
          resolve(window.Paddle);
        };
        if (window.Paddle) { initPaddle(); return; }
        const script = document.createElement('script');
        script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
        script.async = true;
        script.onload = initPaddle;
        script.onerror = () => reject(new Error('Failed to load Paddle.js'));
        document.head.appendChild(script);
      });
    }
    return paddleLoaderPromise;
  }

  function paddlePriceForAction(action) {
    if (!CHECKOUT_CONFIG.paddleClientToken) return '';
    const prices = CHECKOUT_CONFIG.paddlePrices || {};
    const isMonthly = activeBilling === 'monthly';
    if (action === 'pro') {
      return isMonthly ? (prices.proMonthly || '') : (prices.proEarlyBird || prices.proAnnual || '');
    }
    if (action === 'team') {
      return isMonthly ? (prices.teamMonthly || '') : (prices.teamAnnual || '');
    }
    if (action === 'renew') {
      return prices.proRenew || '';
    }
    return '';
  }

  async function openPaddleCheckout(priceId) {
    try {
      const Paddle = await ensurePaddleLoaded();
      if (!Paddle) return false;
      Paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData: { locale: activeLocale },
        settings: {
          displayMode: 'overlay',
          theme: 'light',
          locale: activeLocale === 'ko' ? 'ko' : 'en',
        },
      });
      return true;
    } catch {
      return false;
    }
  }

  function bindPaddleButton(button, action) {
    if (!button || button.dataset.paddleBound === 'true') return;
    button.dataset.paddleBound = 'true';
    button.addEventListener('click', event => {
      const priceId = paddlePriceForAction(action);
      if (!priceId) return;
      event.preventDefault();
      void openPaddleCheckout(priceId);
    });
  }

  function updateCheckoutLinks() {
    const isEn = activeLocale === 'en';
    const isMonthly = activeBilling === 'monthly';
    const proBtn = document.querySelector('[data-checkout="pro"]');
    const teamBtn = document.querySelector('[data-checkout="team"]');
    const entBtn = document.querySelector('[data-checkout="enterprise"]');
    const renewBtn = document.querySelector('[data-checkout="renew"]');
    const invoiceBtn = document.querySelector('[data-checkout="invoice"]');

    bindPaddleButton(proBtn, 'pro');
    bindPaddleButton(teamBtn, 'team');
    bindPaddleButton(renewBtn, 'renew');

    if (proBtn) {
      const p = PRICES[activeCurrency] || PRICES.KRW;
      const configuredProUrl = isMonthly ? CHECKOUT_CONFIG.proMonthlyUrl : CHECKOUT_CONFIG.proEarlyBirdUrl;
      proBtn.setAttribute(
        'href',
        configuredProUrl || buildMailto(
          isMonthly
            ? (isEn ? `Branch Pro Monthly Subscription Request (${p.proMonthly}/mo)` : `Branch Pro 월간 구독 신청 (${p.proMonthly}/월)`)
            : (isEn ? 'Branch Pro Early Bird License Request' : 'Branch Pro 얼리버드 라이선스 신청'),
          isMonthly
            ? (isEn
              ? `Hello PALDYN team,\n\nI would like to subscribe to Branch Pro Monthly (${p.proMonthly}/mo).\n\nName / Holder:\nEmail for license key:\n`
              : `안녕하세요, Branch Pro 월간 구독(${p.proMonthly}/월)을 신청합니다.\n\n라이선스 명의자:\n키 수령 이메일:\n`)
            : (isEn
              ? `Hello PALDYN team,\n\nI would like to purchase / reserve a Branch Pro license (Early Bird ${p.proEarly}/yr).\n\nName / Holder:\nEmail for license key:\n`
              : `안녕하세요, Branch Pro 얼리버드 라이선스(${p.proEarly}/년) 구매·사전 신청합니다.\n\n라이선스 명의자:\n키 수령 이메일:\n`),
        ),
      );
      if (configuredProUrl) {
        proBtn.setAttribute('target', '_blank');
        proBtn.setAttribute('rel', 'noopener noreferrer');
      } else {
        proBtn.removeAttribute('target');
        proBtn.removeAttribute('rel');
      }
    }

    if (teamBtn) {
      const p = PRICES[activeCurrency] || PRICES.KRW;
      const configuredTeamUrl = isMonthly ? CHECKOUT_CONFIG.teamMonthlyUrl : CHECKOUT_CONFIG.teamCheckoutUrl;
      teamBtn.setAttribute(
        'href',
        configuredTeamUrl || buildMailto(
          isMonthly
            ? (isEn ? `Branch Team Monthly Subscription Inquiry (${p.teamMonthly}/seat/mo)` : `Branch Team 월간 구독 문의 (1인당 ${p.teamMonthly}/월)`)
            : (isEn ? 'Branch Team License Inquiry / Quote' : 'Branch Team 팀 라이선스 구매 · 견적 문의'),
          isMonthly
            ? (isEn
              ? `Hello PALDYN team,\n\nWe would like to inquire about Branch Team Monthly subscriptions (${p.teamMonthly}/seat/mo).\n\nOrganization:\nEstimated seats:\nBilling / Invoice email:\n`
              : `안녕하세요, Branch Team 월간 구독(1인당 ${p.teamMonthly}/월) 도입 문의드립니다.\n\n회사 / 팀명:\n예상 인원 수:\n담당자 이메일:\n`)
            : (isEn
              ? `Hello PALDYN team,\n\nWe would like to inquire about Branch Team licenses (${p.teamAnnual}/seat/yr).\n\nOrganization:\nEstimated seats:\nBilling / Invoice email:\n`
              : `안녕하세요, Branch Team 라이선스(1인당 ${p.teamAnnual}/년) 도입·견적 문의드립니다.\n\n회사 / 팀명:\n예상 인원 수:\n세금계산서 / 담당자 이메일:\n`),
        ),
      );
      if (configuredTeamUrl) {
        teamBtn.setAttribute('target', '_blank');
        teamBtn.setAttribute('rel', 'noopener noreferrer');
      } else {
        teamBtn.removeAttribute('target');
        teamBtn.removeAttribute('rel');
      }
    }

    if (entBtn) {
      entBtn.setAttribute(
        'href',
        CHECKOUT_CONFIG.enterpriseUrl || buildMailto(
          isEn ? 'Branch Enterprise Inquiry (20+ seats)' : 'Branch Enterprise 도입 상담 (20명 이상)',
          isEn
            ? 'Hello PALDYN team,\n\nWe would like to discuss Branch Enterprise for our organization.\n\nOrganization:\nEstimated seats (20+):\nDeployment needs (Private update feed / MDM / Policy locks / Security review):\nContact email:\n'
            : '안녕하세요, Branch Enterprise(20명 이상) 도입 상담을 요청합니다.\n\n회사 / 기관명:\n예상 인원 수:\n필요 항목 (사내 업데이트 서버 / MDM 대량 배포 / 보안 정책 잠금 / 보안성 검토 서류 등):\n담당자 이메일:\n',
        ),
      );
      if (CHECKOUT_CONFIG.enterpriseUrl) {
        entBtn.setAttribute('target', '_blank');
        entBtn.setAttribute('rel', 'noopener noreferrer');
      } else {
        entBtn.removeAttribute('target');
        entBtn.removeAttribute('rel');
      }
    }

    if (renewBtn) {
      const p = PRICES[activeCurrency] || PRICES.KRW;
      renewBtn.setAttribute(
        'href',
        CHECKOUT_CONFIG.proRenewUrl || buildMailto(
          isEn ? `Branch Pro Renewal Request (${p.proRenew})` : `Branch Pro 업데이트 패스 갱신 요청 (${p.proRenew})`,
          isEn
            ? 'Hello PALDYN team,\n\nI would like to renew my Branch Pro update pass.\n\nExisting License ID or Email:\n'
            : '안녕하세요, 기존 Branch Pro 라이선스의 업데이트 패스 갱신을 요청합니다.\n\n기존 라이선스 ID 또는 등록 이메일:\n',
        ),
      );
    }

    if (invoiceBtn) {
      invoiceBtn.setAttribute('href', CHECKOUT_CONFIG.supportBaseUrl);
    }
  }

  function highlightHashTarget() {
    document.querySelectorAll('.is-targeted').forEach(el => el.classList.remove('is-targeted'));
    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (!hash) return;
    if (hash === 'team' || hash === 'enterprise') {
      applyAudience('team');
    } else if (hash === 'pro' || hash === 'free') {
      applyAudience('personal');
    }
    if (hash === 'pro' || hash === 'team' || hash === 'free' || hash === 'enterprise') {
      const card = document.getElementById(hash);
      if (card) card.classList.add('is-targeted');
    } else if (hash === 'renew') {
      const renewCard = document.getElementById('renew-card');
      if (renewCard) renewCard.classList.add('is-targeted');
    }
  }

  // Inline Free card download drawer (routes downloads via Branch download counter and resolves live version/sizes).
  const FREE_RELEASE_API = 'https://api.github.com/repos/paldyn/Branch-releases/releases/latest';
  const FREE_COUNTER_ORIGIN = 'https://branch-download-counter.dev21mo-508.workers.dev';
  const freeCounterDownloadUrl = key => `${FREE_COUNTER_ORIGIN}/branch/latest/${encodeURIComponent(key)}?src=pricing`;
  const FREE_DOWNLOAD_PREFIX = 'https://github.com/paldyn/Branch-releases/releases/download/';
  const FREE_ASSETS = [
    { key: 'mac-arm64', subKey: 'freeDlMacArmSub', pick: /^Branch_.+_aarch64\.dmg$/, exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_aarch64\.dmg$/ },
    { key: 'mac-x64', subKey: 'freeDlMacIntelSub', pick: /^Branch_.+_x64\.dmg$/, exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64\.dmg$/ },
    { key: 'windows-x64', subKey: 'freeDlWinX64Sub', pick: /^Branch_.+_x64-setup\.exe$/, exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64-setup\.exe$/ },
    { key: 'windows-arm64', subKey: 'freeDlWinArmSub', pick: /^Branch_.+_arm64-setup\.exe$/, exact: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_arm64-setup\.exe$/ },
  ];
  let freeReleaseFetched = false;
  let freeReleaseVersion = '';
  const freeAssetSizes = new Map();

  function detectVisitorOsGroup() {
    const platform = String(navigator.userAgentData?.platform || navigator.platform || '');
    const ua = String(navigator.userAgent || '');
    return /^Win/i.test(platform) || (!platform && /Windows NT/i.test(ua)) ? 'windows' : 'mac';
  }

  function formatAssetMb(bytes) {
    if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function renderFreeDownloadMetadata() {
    const dict = COPY[activeLocale] || COPY.ko;
    const verEl = document.getElementById('free-dl-version');
    if (verEl) {
      verEl.textContent = freeReleaseVersion || dict.freeDlLatest;
    }
    FREE_ASSETS.forEach(item => {
      const subEl = document.querySelector(`[data-free-sub="${item.key}"]`);
      if (!subEl) return;
      const base = dict[item.subKey] || '';
      const size = freeAssetSizes.get(item.key);
      subEl.textContent = size ? `${base} · ${size}` : base;
    });
  }

  function selectFreeOsTab(osGroup) {
    const group = osGroup === 'windows' ? 'windows' : 'mac';
    document.querySelectorAll('[data-free-os]').forEach(btn => {
      btn.setAttribute('aria-selected', btn.getAttribute('data-free-os') === group ? 'true' : 'false');
    });
    document.querySelectorAll('[data-free-os-panel]').forEach(panel => {
      panel.hidden = panel.getAttribute('data-free-os-panel') !== group;
    });
  }

  async function resolveFreeReleaseAssets() {
    if (freeReleaseFetched) return;
    freeReleaseFetched = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    try {
      const response = await fetch(FREE_RELEASE_API, {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit',
        signal: controller.signal,
      });
      if (!response.ok) return;
      const release = await response.json();
      if (!release || release.draft || release.prerelease) return;
      if (typeof release.tag_name === 'string' && /^v?\d+\.\d+\.\d+/.test(release.tag_name)) {
        freeReleaseVersion = release.tag_name.startsWith('v') ? release.tag_name : `v${release.tag_name}`;
      }
      const assets = Array.isArray(release.assets) ? release.assets : [];
      FREE_ASSETS.forEach(item => {
        const asset = assets.find(candidate => candidate && typeof candidate.name === 'string' && item.pick.test(candidate.name));
        const link = document.querySelector(`[data-free-asset="${item.key}"]`);
        if (link) {
          link.setAttribute('href', freeCounterDownloadUrl(item.key));
        }
        const url = asset && asset.browser_download_url;
        const validAsset = asset && item.exact.test(asset.name) && typeof url === 'string' && url.startsWith(FREE_DOWNLOAD_PREFIX) && url.endsWith(`/${asset.name}`);
        const sizeLabel = validAsset ? formatAssetMb(asset.size) : '';
        if (sizeLabel) freeAssetSizes.set(item.key, sizeLabel);
      });
      renderFreeDownloadMetadata();
    } catch {
      // Keep safe fallback links pointing to GitHub Releases latest.
    } finally {
      window.clearTimeout(timer);
    }
  }

  function setupFreeDownloadPanel() {
    const toggle = document.getElementById('free-download-toggle');
    const panel = document.getElementById('free-download-panel');
    if (!toggle || !panel) return;
    selectFreeOsTab(detectVisitorOsGroup());
    FREE_ASSETS.forEach(item => {
      const link = document.querySelector(`[data-free-asset="${item.key}"]`);
      if (link) link.setAttribute('href', freeCounterDownloadUrl(item.key));
    });
    toggle.addEventListener('click', () => {
      const nextOpen = panel.hidden;
      panel.hidden = !nextOpen;
      toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      if (nextOpen) {
        void resolveFreeReleaseAssets();
      }
    });
    document.querySelectorAll('[data-free-os]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectFreeOsTab(btn.getAttribute('data-free-os') || 'mac');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const initialLang = detectInitialLocale();
    activeCurrency = detectInitialCurrency(initialLang);
    activeBilling = detectInitialBilling();
    activeAudience = detectInitialAudience();
    setupFreeDownloadPanel();
    document.querySelectorAll('[data-site-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLocale(btn.getAttribute('data-site-lang') || 'ko', true));
    });
    document.querySelectorAll('[data-currency-choice]').forEach(btn => {
      btn.addEventListener('click', () => applyCurrency(btn.getAttribute('data-currency-choice') || 'KRW', true));
    });
    document.querySelectorAll('[data-audience-choice]').forEach(btn => {
      btn.addEventListener('click', () => applyAudience(btn.getAttribute('data-audience-choice') || 'personal'));
    });
    document.querySelectorAll('[data-billing-choice]').forEach(btn => {
      btn.addEventListener('click', () => applyBilling(btn.getAttribute('data-billing-choice') || 'annual'));
    });
    document.querySelectorAll('[data-currency-choice]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-currency-choice') === activeCurrency ? 'true' : 'false');
    });
    applyLocale(initialLang, false);
    highlightHashTarget();
    window.addEventListener('hashchange', highlightHashTarget);
  });
})();
