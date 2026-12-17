# Victor's VoC Crawler

- 생성 시각: 2026-12-17T02:39:10.953Z
- 분석 기간: 2025-12-17 ~ 2026-12-17 (최근 12개월)
- 최근 구간: 2026-09-17 ~ 2026-12-17 (최근 3개월) vs 이전 9개월
- 분석 대상 부정 VOC: 810건 (전체 수집 VOC 12068건 중)

## Top 10 Pain Points

### 1. Connectivity & Reliability

- 순위: 1
- 카테고리: Connectivity & Reliability
- 발생 빈도: 327건 (최근 3개월 147건 / 이전 9개월 180건)
- 증가율: +145%
- 대표 VOC: "[EDGE] Universal Enhanced Z-Wave Lock Driver for Schlage, Yale, Kwikset, IDLock, Popp, Danalock, August Pro, Keywe, Philia, Samsung Major Update – Universal Enhanced Z-Wave Lock Edge Driver - v20261216 Featuring support …" — smartthings_community, 2026-12-16 ([원문](https://community.smartthings.com/t/edge-universal-enhanced-z-wave-lock-driver-for-schlage-yale-kwikset-idlock-popp-danalock-august-pro-keywe-philia-samsung/6241/1962))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +145% 증가하며, 'Connectivity & Reliability' 관련 부정 VOC가 총 327건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 허브-클라우드 간 세션 유지 로직 취약, 다중 홉 메시 네트워크에서의 신호 간섭, 백그라운드 재연결 로직 미흡으로 오프라인 표시가 실제 상태와 어긋남.
- 개선 아이디어: 지수 백오프 기반 자동 재연결 로직 개선, 기기별 실시간 연결 품질 지표 제공, 오프라인 발생 시 원인(허브/기기/네트워크) 구분 진단 도구 제공.

### 2. Multi-brand Integration

- 순위: 2
- 카테고리: Multi-brand Integration
- 발생 빈도: 121건 (최근 3개월 58건 / 이전 9개월 63건)
- 증가율: +176%
- 대표 VOC: "Smart Life Tap-to-Run scenes stopped working in SmartThings – December 10, 2026 Response from Tuya: "Tuya Engineer12-14 02:38:24 Hello, we are currently in contact with SmartThings to confirm this matter. We appreciate y…" — smartthings_community, 2026-12-14 ([원문](https://community.smartthings.com/t/smart-life-tap-to-run-scenes-stopped-working-in-smartthings-december-10-2026/314579/24))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +176% 증가하며, 'Multi-brand Integration' 관련 부정 VOC가 총 121건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: Matter 표준 지원이 기기/펌웨어별로 파편화되어 있고, 타 브랜드 기기와의 인증서/ 드라이버 호환성 검증이 SmartThings 릴리즈 주기와 어긋남.
- 개선 아이디어: Matter 인증 기기에 대한 호환성 매트릭스를 앱 내에서 공개하고, 주요 서드파티 브랜드와의 통합 테스트를 릴리즈 전 QA 파이프라인에 상시 포함.

### 3. Performance

- 순위: 3
- 카테고리: Performance
- 발생 빈도: 97건 (최근 3개월 43건 / 이전 9개월 54건)
- 증가율: +139%
- 대표 VOC: "The worst app Takes forever to connect. Often doesn’t work. Doesn’t have necessary features." — appstore, 2026-12-13 ([원문](https://apps.apple.com/us/app/id1222822904))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +139% 증가하며, 'Performance' 관련 부정 VOC가 총 97건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 앱 초기 로딩 시 과도한 기기 상태 동기화, 메모리 누수로 인한 장시간 사용 시 느려짐, 백그라운드 폴링으로 인한 배터리 소모.
- 개선 아이디어: 초기 로딩을 지연 로딩(lazy load) 방식으로 전환, 캐시 계층 도입으로 반복 호출 감소, 배터리/성능 프로파일링을 정기 회귀 테스트에 포함.

### 4. Automation & Routine

- 순위: 4
- 카테고리: Automation & Routine
- 발생 빈도: 83건 (최근 3개월 41건 / 이전 9개월 42건)
- 증가율: +193%
- 대표 VOC: "SmartThings Android App Version 1.8.51.30 (September 2026), 1.8.52.23 (Oct) and 1.8.54.23 (Nov) I had a chance to try local control this morning. Overnight my four 8yo eero pro mesh devices were updated and my phone has …" — smartthings_community, 2026-12-16 ([원문](https://community.smartthings.com/t/smartthings-android-app-version-1-8-51-30-september-2026-1-8-52-23-oct-and-1-8-54-23-nov/311187/188))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +193% 증가하며, 'Automation & Routine' 관련 부정 VOC가 총 83건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 루틴 실행 엔진의 조건 평가 지연, 클라우드 종속 자동화의 지연/타임아웃, 앱 업데이트 후 기존 루틴의 트리거-조건 매핑이 깨지는 회귀 버그.
- 개선 아이디어: 루틴 실행 로그/히스토리를 사용자에게 노출해 실패 시점을 즉시 확인 가능하게 하고, 로컬 실행(온디바이스) 비중을 늘려 클라우드 왕복 지연을 줄임.

### 5. Device Onboarding

- 순위: 5
- 카테고리: Device Onboarding
- 발생 빈도: 63건 (최근 3개월 30건 / 이전 9개월 33건)
- 증가율: +173%
- 대표 VOC: "nothing works just got my new fridge and downloaded this app to use it with and the app doesn't do anything cant sign in cant add device no matter how many times I press but it loads the explore option so u can read abou…" — play, 2026-12-06 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +173% 증가하며, 'Device Onboarding' 관련 부정 VOC가 총 63건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 기기 등록 과정에서 발생하는 프로토콜(Wi-Fi/Zigbee/Z-Wave/Matter) 핸드셰이크 실패, 펌웨어-앱 버전 불일치, 불명확한 오류 메시지로 사용자가 실패 원인을 파악하기 어려움.
- 개선 아이디어: 온보딩 단계별 진행률과 실패 시 구체적 원인(예: "라우터 2.4GHz 대역 확인 필요")을 보여주는 가이드형 UI 도입, 실패율이 높은 기기 유형에 대한 사전 호환성 체크 강화.

### 6. UX/UI

- 순위: 6
- 카테고리: UX/UI
- 발생 빈도: 51건 (최근 3개월 35건 / 이전 9개월 16건)
- 증가율: +556%
- 대표 VOC: "Wonky I sincerely regret buying a Samsung TV due to the horrible interface. All I want to do is see content on my streaming device without going through 1 million other apps" — appstore, 2026-12-08 ([원문](https://apps.apple.com/us/app/id1222822904))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +556% 증가하며, 'UX/UI' 관련 부정 VOC가 총 51건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 기능이 누적되며 정보 구조(IA)가 복잡해졌고, 기기 관리·자동화·모니터링 기능이 하나의 화면 계층에 혼재되어 사용자가 원하는 기능을 찾기 어려움.
- 개선 아이디어: 사용 빈도 기반 홈 화면 재구성, 핵심 태스크(기기 추가/루틴 생성/상태 확인) 중심의 단순화된 네비게이션 도입, 정기적 사용성 테스트 기반 반복 개선.

### 7. Security & Privacy

- 순위: 7
- 카테고리: Security & Privacy
- 발생 빈도: 42건 (최근 3개월 26건 / 이전 9개월 16건)
- 증가율: +388%
- 대표 VOC: "Smartthings must be destroyed Today marks the 15th of December. As foretold, the curse of the evil mage Samsung has descended upon the loyal followers of HAOS. All free folk must pay tribute to their new overlords in Sou…" — other_forum_home_assistant, 2026-12-16 ([원문](https://community.home-assistant.io/t/smartthings-must-be-destroyed/1015128/120))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +388% 증가하며, 'Security & Privacy' 관련 부정 VOC가 총 42건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 권한 요청 시점과 사유 설명이 불충분해 사용자가 과도한 권한 요구로 인식, 보안 관련 정책 변경 공지가 앱 내에서 충분히 전달되지 않음.
- 개선 아이디어: 권한별 사용 목적을 요청 시점에 명확히 안내(contextual permission), 보안/개인정보 설정을 별도 대시보드로 통합해 접근성 향상, 정기 보안 감사 결과 공개.

### 8. Energy Management

- 순위: 8
- 카테고리: Energy Management
- 발생 빈도: 10건 (최근 3개월 8건 / 이전 9개월 2건)
- 증가율: +1100%
- 대표 VOC: "Grillplats driver changed after update? ...information via Sharptools about its power consumption, so I went to the Smartthings app. There Grillplats gave this "driver changed" etc and was on Matter Switch but only showi…" — smartthings_community, 2026-12-08 ([원문](https://community.smartthings.com/t/grillplats-driver-changed-after-update/314507/1))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +1100% 증가하며, 'Energy Management' 관련 부정 VOC가 총 10건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: SmartThings Energy의 상세 에너지 데이터가 삼성 자체 기기 위주로만 제공되어 서드파티 기기(스마트 플러그 등)는 연동은 되어도 에너지 모니터링 항목이 누락되거나 Energy 화면에 기기 자체가 표시되지 않는 경우가 있음.
- 개선 아이디어: Matter/서드파티 에너지 리포팅 표준(예: Matter Electrical Energy Measurement 클러스터) 지원 기기 목록을 앱 내에 명시하고, 연동은 되지만 에너지 데이터가 없는 기기는 그 사유를 명확히 안내. AI Energy Mode 추천의 절감 효과를 실측 데이터로 검증해 신뢰도 제고.

### 9. AI / Voice

- 순위: 9
- 카테고리: AI / Voice
- 발생 빈도: 9건 (최근 3개월 6건 / 이전 9개월 3건)
- 증가율: +500%
- 대표 VOC: "I used to be able to ask Bixby for random facts or something requires the Internet. I'm not sure if I changed settings but now it says "I can't help you with that one." Edit: even more frustrated with Bixby. the same com…" — play, 2026-11-26 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 최근 3개월 발생 빈도가 이전 대비 +500% 증가하며, 'AI / Voice' 관련 부정 VOC가 총 9건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: AI/음성 기능이 특정 지역·기기에서만 제공되어 기대와 실제 지원 범위 간 괴리가 크고, Bixby 등 음성 인식 정확도가 낮아 명령 실패가 반복됨.
- 개선 아이디어: AI/음성 기능의 지원 범위를 앱 내에서 명확히 안내, 음성 명령 실패 시 대체 텍스트 명령 제공, 사용자 피드백 기반 인식률 개선 루프 구축.

### 10. Notification & Alert

- 순위: 10
- 카테고리: Notification & Alert
- 발생 빈도: 4건 (최근 3개월 1건 / 이전 9개월 3건)
- 증가율: +0%
- 대표 VOC: "didn't appreciate the push notification to "learn how to check up on mum and dad" poor form, poor advertising" — play, 2026-11-17 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 발생 빈도는 +0%로 완만한 추세를 보이나, 'Notification & Alert' 관련 부정 VOC가 총 4건 누적되어 상위 Pain Point로 식별됨.
- Root Cause 추정: 푸시 알림 파이프라인(클라우드→FCM/APNs)의 지연, 사용자별 알림 설정과 기기 이벤트 트리거 간 매핑 오류로 알림 누락/중복 발생.
- 개선 아이디어: 중요 알림(보안·누수·화재 등)에 대한 우선순위 큐 분리, 알림 전달 성공률 모니터링 대시보드 구축, 사용자가 알림 지연을 직접 진단할 수 있는 테스트 알림 기능 제공.

## Spotlight

순위와 무관하게 항상 추적하는 관심 카테고리입니다.

### Energy Management

- 발생 빈도: 10건 (최근 3개월 8건 / 이전 9개월 2건)
- 증가율: +1100%
- 대표 VOC: "Grillplats driver changed after update? ...information via Sharptools about its power consumption, so I went to the Smartthings app. There Grillplats gave this "driver changed" etc and was on Matter Switch but only showi…" — smartthings_community, 2026-12-08 ([원문](https://community.smartthings.com/t/grillplats-driver-changed-after-update/314507/1))
- Root Cause 추정: SmartThings Energy의 상세 에너지 데이터가 삼성 자체 기기 위주로만 제공되어 서드파티 기기(스마트 플러그 등)는 연동은 되어도 에너지 모니터링 항목이 누락되거나 Energy 화면에 기기 자체가 표시되지 않는 경우가 있음.
- 개선 아이디어: Matter/서드파티 에너지 리포팅 표준(예: Matter Electrical Energy Measurement 클러스터) 지원 기기 목록을 앱 내에 명시하고, 연동은 되지만 에너지 데이터가 없는 기기는 그 사유를 명확히 안내. AI Energy Mode 추천의 절감 효과를 실측 데이터로 검증해 신뢰도 제고.
- 현재 Top 10 8위에도 랭크되어 있습니다.


## 신규 증가 이슈

최근 6개월간 증가한 VOC:

- **Connectivity & Reliability**: 최근 6개월 278건 vs 이전 6개월 49건 (+145%)
- **Performance**: 최근 6개월 89건 vs 이전 6개월 8건 (+139%)
- **Multi-brand Integration**: 최근 6개월 98건 vs 이전 6개월 23건 (+176%)
- **Automation & Routine**: 최근 6개월 66건 vs 이전 6개월 17건 (+193%)
- **Device Onboarding**: 최근 6개월 53건 vs 이전 6개월 10건 (+173%)
- **UX/UI**: 최근 6개월 47건 vs 이전 6개월 4건 (+556%)
- **Security & Privacy**: 최근 6개월 38건 vs 이전 6개월 4건 (+388%)
- **Energy Management**: 최근 6개월 10건 vs 이전 6개월 0건 (+1100%)

## 감소 이슈

최근 감소한 VOC:

최근 6개월간 뚜렷한 감소 추세를 보이는 카테고리가 확인되지 않았습니다.

## PM Insight

### 가장 시급한 개선 과제

**Connectivity & Reliability** — 최근 3개월 147건(+145%), 12개월 누적 327건으로 전체 부정 VOC의 40%를 차지, 2위(Multi-brand Integration, 최근 3개월 58건)보다 89건 더 많음.

Root Cause 추정: 허브-클라우드 간 세션 유지 로직 취약, 다중 홉 메시 네트워크에서의 신호 간섭, 백그라운드 재연결 로직 미흡으로 오프라인 표시가 실제 상태와 어긋남.

### 사용자 이탈 위험 요소

대체 솔루션으로의 전환·삭제 의사를 직접 언급한 VOC 5건 확인. 건수는 많지 않지만 자발적 이탈 의사 표현은 일반 불만보다 드물게 나타나는 강한 신호이므로 주시가 필요합니다. 주로 **Automation & Routine** 관련 맥락에서 언급됨.

- "[Edge] Twinkly Smart LED (LAN) SmartThings Edge Driver Thanks for this! First time I added it for some reason my Twinkly device was found and connected but kept…" — smartthings_community, 2026-12-06 ([원문](https://community.smartthings.com/t/edge-twinkly-smart-led-lan-smartthings-edge-driver/314471/2))
- "EP SmartApp replacement for Shabbat-and-Holiday-Modes! Yes, I haven't fully looked into the details, but it looks like Samsung is shutting down all PATs, which…" — smartthings_community, 2026-11-06 ([원문](https://community.smartthings.com/t/ep-smartapp-replacement-for-shabbat-and-holiday-modes/255274/73))
- "absolutely horrendous, it is offline or unavailable more than it is. you have to keep uninstalling it and reinstalling your ring cameras, it keeps saying it's p…" — play, 2026-10-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "Trying to set up the map view for the house is the worst thing I used in a long time. Drawing the rooms is more difficult than the beta version of SketchUp. Whe…" — play, 2026-10-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "[ST Edge] Z-Wave Lock BP Beta — Schlage BE468 / BE469 I switched to this driver from the Z-Wave Lock PH driver from philh30 to try it out. This is just informat…" — smartthings_community, 2026-10-18 ([원문](https://community.smartthings.com/t/st-edge-z-wave-lock-bp-beta-schlage-be468-be469/311019/45))

### SmartThings 경쟁력 저하 요소

Home Assistant, Aqara, Google Home 등 경쟁/대체 플랫폼과 비교하며 SmartThings의 열위를 지적한 VOC 5건 확인. 주로 **Automation & Routine** 카테고리에서 함께 언급됨.

- "Changes to the SmartThings integration for Home Assistant: what’s happening and what you need to do No way to run the ST hub for Zigbee - Matter/Thread does wor…" — smartthings_community, 2026-12-13 ([원문](https://community.smartthings.com/t/changes-to-the-smartthings-integration-for-home-assistant-what-s-happening-and-what-you-need-to-do/311942/73))
- "Aqara G350 and SmartThings: Matter Cameras Have Come a Long Way Of course you can do that (with my driver)! You can set waypoints (presets) in the camera view a…" — smartthings_community, 2026-12-11 ([원문](https://community.smartthings.com/t/aqara-g350-and-smartthings-matter-cameras-have-come-a-long-way/310676/25))
- "Poor I used to control my Samsung heating system (ASHP) via Home Assistant. Samsung have since decided to block that capability without an expensive subscripti…" — appstore, 2026-12-11 ([원문](https://apps.apple.com/gb/app/id1222822904))
- "[ST Edge] Aqara FP300 (Zigbee) martinno: Do you experience similar issue? No. Works absolutely flawlessly here. But I haven't updated the firmware in months… Re…" — smartthings_community, 2026-12-11 ([원문](https://community.smartthings.com/t/st-edge-aqara-fp300-zigbee/306507/97))
- "Google Home & SmartThings integration broken 3rd Dec 2026? SmartThings devices offline in Google Home again here in UK, now. IMG_4420" — smartthings_community, 2026-12-03 ([원문](https://community.smartthings.com/t/google-home-smartthings-integration-broken-3rd-dec-2026/311262/13))

### 차기 릴리즈 우선 검토 항목

증가율 기준 상위 카테고리를 차기 릴리즈 검토 우선순위로 제안합니다:

1. **Energy Management** (+1100%) — SmartThings Energy의 상세 에너지 데이터가 삼성 자체 기기 위주로만 제공되어 서드파티 기기(스마트 플러그 등)는 연동은 되어도 에너지 모니터링 항목이 누락되거나 Energy 화면에 기기 자체가 표시되지 않는 경우가 있음.
2. **UX/UI** (+556%) — 기능이 누적되며 정보 구조(IA)가 복잡해졌고, 기기 관리·자동화·모니터링 기능이 하나의 화면 계층에 혼재되어 사용자가 원하는 기능을 찾기 어려움.
3. **AI / Voice** (+500%) — AI/음성 기능이 특정 지역·기기에서만 제공되어 기대와 실제 지원 범위 간 괴리가 크고, Bixby 등 음성 인식 정확도가 낮아 명령 실패가 반복됨.

## Executive Summary

- 최근 12개월간 SmartThings 앱 관련 부정 VOC 810건을 분석한 결과, 가장 시급한 Pain Point는 "Connectivity & Reliability"이며 최근 3개월 발생 빈도가 147건(+145%)으로 나타났다.
- "Multi-brand Integration" 역시 상위 Pain Point로, 사용자 경험 저하가 지속되고 있어 함께 우선 대응이 필요하다.
- 일부 사용자는 대체 솔루션으로의 이탈 의사를 직접 언급(5건)하여 이탈 위험 신호가 관측된다.
- Home Assistant, Aqara, Google Home 등 경쟁/대체 플랫폼 대비 열위가 언급된 VOC가 5건 확인되어 경쟁력 저하 신호로 관리가 필요하다.
- 차기 릴리즈에서는 Energy Management, UX/UI, AI / Voice 항목을 우선 검토 대상으로 제안한다.

## Sources

- Reddit r/smartthings — [https://www.reddit.com/r/smartthings/](https://www.reddit.com/r/smartthings/)
- SmartThings Community — [https://community.smartthings.com](https://community.smartthings.com)
- Home Assistant Community (기타 스마트홈 포럼) — [https://community.home-assistant.io](https://community.home-assistant.io)
- Apple App Store (SmartThings) — [https://apps.apple.com/us/app/id1222822904](https://apps.apple.com/us/app/id1222822904)
- Google Play Store (SmartThings) — [https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect)
- Trustpilot — [https://www.trustpilot.com/review/www.smartthings.com](https://www.trustpilot.com/review/www.smartthings.com) _(현재 비활성 소스)_
- Samsung Community — [https://community.samsung.com](https://community.samsung.com) _(현재 비활성 소스)_
