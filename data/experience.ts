import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    company: 'ITJuana',
    role: 'iOS Engineer',
    period: 'Jul 2024 – Present',
    context: 'Remote · Consulting · Clinical iOS SDK (Healthcare) · V&V',
    summary:
      'Verification and validation across an entire clinical-grade iOS SDK: native UI suites, Appium automation, the CI that runs them, and the team’s AI-assisted development standard.',
    highlights: [
      'Replaced an iOS nightly that had 0 of 20 successful runs (hangs of up to 12 hours) with a distributed pipeline on GitHub Actions that shards 600+ native XCTest and XCUITest tests across 3 lab Macs with physical iPhones, balanced by the historical duration of each test class: daily pass rate from 30% to 99%, run time from ~2h10m to a 53-minute median, three runs a day.',
      'Designed and built, as sole developer, a macOS SwiftUI app with a CLI (~18.5K lines of Swift) that runs the native suites on physical iPhones and publishes results to TestRail; shipped 3 releases to the V&V team with signed auto-update. Its watchdog repairs a hung iPhone in 13 seconds, replacing blind restarts that cost about 110 minutes every 20 nightlies.',
      'Found and reported 3 SDK defects, 2 already fixed by the SDK team: a logger self-deadlock behind 76% of nightly hangs, found through spindump analysis (the team adopted my failing unit test and proposed fix), and a geo-fencing compliance bug that stored “trusted user” per device instead of per account.',
      'Root-caused a regression in BLE proxy firmware without source access: disassembled the nRF52832 image, found a wrong I/O-speed argument (60 ms per chunk instead of 4 ms), proved it with a one-instruction binary patch and proposed the fix, which the firmware team shipped the same day. The 24-hour backfill went from ~9 s to 0.8 s (about 11x faster).',
      'Led iOS 27 readiness (fixed the 50 of 57 first-run failures caused by OS UI changes while keeping iOS 26 compatible) and removed flakiness from ~90 tests by fixing mock-clock races, leaked dependency-injection singletons and async teardown leaks; a 10-minute hang now fails in 9 seconds with a clear cause.',
      'Wrote a device-health preflight that self-heals the causes behind opaque xcodebuild failures (leaked CoreDevice assertions, orphaned USB tunnels) with no reboot, and fixed a day-zero defect where Appium could not read SpringBoard during transmitter pairing, the #1 cause of iOS transmitter test failures for about two years.',
      'Automated TestRail reporting (~600 results per run, auto-creating missing cases to close a 7% traceability gap), handled SDK integration for 10+ releases, and led GitHub Copilot and Gemini CLI adoption, freeing the capacity to run two SDK release tracks in parallel for the first time.',
    ],
    metrics: [
      { value: '30→99%', label: 'daily pass rate, 600+ tests' },
      { value: '53 min', label: 'median CI run, from ~2h10m' },
      { value: '13 s', label: 'to repair a hung iPhone' },
      { value: '11x', label: 'faster 24-hour backfill' },
    ],
    logo: '/itjuana-logo.webp',
    tags: ['Swift', 'XCTest', 'Appium', 'Fastlane', 'GitHub Actions'],
  },
  {
    company: 'IBM',
    role: 'iOS Engineer',
    period: 'May 2023 – May 2024',
    context: 'Remote · US Home-Improvement Retail · 3.1M active users',
    summary:
      'End-to-end feature ownership on a top US retail iOS app: SwiftUI/UIKit hybrid surfaces, analytics integrity, crash stability, and push re-engagement.',
    highlights: [
      'Owned the Embrace SDK integration for crash reporting; the visibility it added underpinned a stability push that raised crash-free sessions from 99.71% to 99.97% on an app with 3.1M active users.',
      'Rebuilt the analytics layer, improving funnel accuracy by 20%, and shipped Airship push flows that contributed to a 15% lift in 30-day retention.',
      'Owned features end to end across hybrid SwiftUI and UIKit surfaces and resolved critical deep-link failures; my write-up became the team reference for URL schemes and Universal Links.',
      'Introduced GitHub Copilot to the iOS squad as its first adopter.',
    ],
    metrics: [
      { value: '3.1M', label: 'active users' },
      { value: '99.97%', label: 'crash-free' },
      { value: '+15%', label: '30-day retention' },
    ],
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    tags: ['SwiftUI', 'UIKit', 'Embrace', 'Airship', 'GitHub Copilot'],
  },
  {
    company: 'Freelance',
    role: 'iOS Developer',
    period: 'Jan 2022 – May 2023',
    context: 'Saltillo, MX · B2C · Restaurant Discovery',
    summary:
      'Solo-built a native restaurant discovery app from zero through App Store release: architecture, UI/UX, Firebase backend, and post-launch updates.',
    highlights: [
      'Shipped with Swift, SwiftUI, MVVM, Firebase Auth/Firestore, and Core Location maps & routing.',
      'Refactored to Clean Architecture with SPM modules; HIG-native UI designed from scratch.',
      'Owned full lifecycle: prototyping, App Store submission, and iteration on user feedback.',
    ],
    metrics: [
      { value: '0→1', label: 'App Store ship' },
      { value: 'MVVM', label: '+ Clean Arch' },
      { value: 'Firebase', label: 'full stack' },
    ],
    logo: 'https://cdn-icons-png.flaticon.com/512/3850/3850285.png',
    tags: ['SwiftUI', 'Firebase', 'MVVM', 'SPM', 'App Store'],
  },
  {
    company: 'BorgWarner',
    role: 'Software Engineer, Manufacturing Systems',
    period: 'Feb 2021 – May 2023',
    context: 'Saltillo, MX · Automotive Manufacturing',
    summary:
      'Built shop-floor tools in Swift & C# across 3 production lines: SQL systems, Power BI dashboards, and digital suggestion platform for 1,800+ employees.',
    highlights: [
      'Built scrap-recovery tooling that saved $172K USD annually by eliminating permanent write-offs.',
      'Automated reconciliation workflows that cut scan cycle time from 20s to 8s and quality rework from 4h to 1.5h.',
      'Developed shop-floor software in Swift and C# across 3 production lines, plus SQL systems, Power BI dashboards and a digital suggestion platform used by 1,800+ employees; mentored 3 trainees through their first production apps.',
    ],
    metrics: [
      { value: '$172K', label: 'annual savings' },
      { value: '1,800+', label: 'employees on BI' },
      { value: '60%', label: 'faster scans' },
    ],
    logo: '/borgwarner-logo.webp',
    tags: ['Swift', 'C#', 'SQL', 'Power BI', 'Manufacturing'],
  },
];
