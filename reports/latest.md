# Victor's VoC Crawler

- 생성 시각: 2026-12-24T02:50:45.445Z
- 분석 기간: 2025-12-24 ~ 2026-12-24 (최근 12개월)
- 최근 구간: 2026-09-24 ~ 2026-12-24 (최근 3개월) vs 이전 9개월
- 분석 대상 부정 VOC: 2772건 (전체 수집 VOC 12470건 중)

## Notice

이 리포트의 수치를 볼 때 참고할 사항입니다.

- **판정 기준 변경(2026-12-24):** 별점과 한국어 표현을 판정에 반영하면서 부정 VOC 건수가 크게 늘었습니다(같은 12월 23일 데이터 기준 836건 → 2,757건). 불만이 급증한 것이 아니며, 이전 리포트의 건수·순위·증가율과 직접 비교할 수 없습니다.
- **게시판 글 판정:** 분석 대상 2,772건 중 597건은 게시판 글입니다. 질문·조언·불만이 섞여 있어 키워드 방식으로는 구분이 정확하지 않습니다(2026-12-24 표본 60건 검증에서 불만 판정이 맞은 비율 35%).
- **집계에서 빠진 불만:** 불만으로 판정됐지만 해당하는 카테고리가 없는 3,256건은 이 리포트의 건수와 순위에 포함되지 않았습니다. 주요 주제: 로그인·계정 275건, 광고·리뷰 요청 235건, API 유료화·구독 98건(중복 포함).
- **주요 증상·조건:** 앱마켓의 불만 리뷰에서 해당 표현이 나온 건수이며, 한 리뷰가 여러 항목에 셀 수 있습니다. 함께 언급되었다는 뜻일 뿐 원인으로 확인된 것은 아닙니다.
- **증감률:** 월평균 수집량이 이전 9개월 713건, 최근 3개월 1,977건으로 달라, 증감률은 사이트별 수집량을 보정한 값입니다. 건수 자체의 증감이 아니라 수집된 글에서 차지하는 비중의 변화이며, 우연한 변동 범위일 수 있으면 "뚜렷한 변화 아님"으로 표시합니다.

## Executive Summary

- 최근 12개월간 SmartThings 앱 관련 부정 VOC 2772건을 분석한 결과, 가장 시급한 Pain Point는 "Connectivity & Reliability"이며 최근 3개월 발생 빈도가 397건(수집량 보정 증감률 -12%, 뚜렷한 변화 아님)으로 나타났다.
- 2위는 "Performance"로 12개월 누적 733건, 최근 3개월 329건(수집량 보정 증감률 +4%, 뚜렷한 변화 아님)이다.
- 일부 사용자는 대체 솔루션으로의 이탈 의사를 직접 언급(14건)하여 이탈 위험 신호가 관측된다.
- 경쟁/대체 플랫폼이 언급된 부정 VOC는 47건이며, 이 중 SmartThings의 열위나 해당 플랫폼으로의 전환을 직접 표현한 VOC는 4건이다.
- 차기 릴리즈에서는 수집량을 보정해도 증가가 뚜렷한 UX/UI 항목을 우선 검토 대상으로 제안한다.

## PM Insight

### 가장 시급한 개선 과제

**Connectivity & Reliability** — 최근 3개월 397건(수집량 보정 증감률 -12%, 뚜렷한 변화 아님), 12개월 누적 903건으로 전체 부정 VOC의 33%를 차지, 2위(Performance, 최근 3개월 329건)보다 68건 더 많음.

- 주요 증상 (VOC 집계, 앱마켓 600건 기준): 연결되지 않음 208건(35%), 연결 끊김·재연결 반복 179건(30%), 오프라인·꺼짐으로 잘못 표시 108건(18%)
- 함께 언급된 조건: TV 181건(30%), 앱 업데이트 83건(14%), Wi-Fi·공유기 62건(10%)
- "연결되지 않음" 사례: "Never connects anymore Was handy when I couldn’t find the tv remote but now it just doesn’t connect and irritates me Hasn’t connected for months now" — appstore, 2026-12-21 ([원문](https://apps.apple.com/gb/app/id1222822904))

### 사용자 이탈 위험 요소

대체 솔루션으로의 전환·삭제 의사를 직접 언급한 VOC 14건 확인 (최신 5건 표시). 건수는 많지 않지만 자발적 이탈 의사 표현은 일반 불만보다 드물게 나타나는 강한 신호이므로 주시가 필요합니다.

- "I shouldn't have to sign in to control something on my own network. Allowing unwanted notifications should never be a requirement for basic TV control. Do bette…" — play, 2026-12-20 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "Smartthings must be destroyed I will never ever buy anything Samsung again after this and my horrible experience with the icemaker in my fridge. What a horrible…" — other_forum_home_assistant, 2026-12-17 ([원문](https://community.home-assistant.io/t/smartthings-must-be-destroyed/1015128/123))
- "used to work, not anymore. all my devices quit connecting or not found now. oh well, using the devices native app now. Sad, it will not connect to any of my Sam…" — play, 2026-11-16 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "daniel sultman i bought a tv 30 days ago not happy i can download alexa in to my samsung led 43” tv try to call for help they could help me all of them tried ov…" — appstore, 2026-11-07 ([원문](https://apps.apple.com/gb/app/id1222822904))
- "EP SmartApp replacement for Shabbat-and-Holiday-Modes! Yes, I haven't fully looked into the details, but it looks like Samsung is shutting down all PATs, which…" — smartthings_community, 2026-11-06 ([원문](https://community.smartthings.com/t/ep-smartapp-replacement-for-shabbat-and-holiday-modes/255274/73))

### 경쟁 플랫폼 언급 현황

- 경쟁/대체 플랫폼 언급: 47건 (연동 문의, 사용법 등 단순 언급 포함)
- 이 중 SmartThings의 열위 또는 해당 플랫폼으로의 전환을 직접 표현: 4건

열위·전환을 표현한 VOC:

- "Smartthings must be destroyed I will never ever buy anything Samsung again after this and my horrible experience with the icemaker in my fridge. What a horrible…" — other_forum_home_assistant, 2026-12-17 ([원문](https://community.home-assistant.io/t/smartthings-must-be-destroyed/1015128/123))
- "EP SmartApp replacement for Shabbat-and-Holiday-Modes! Yes, I haven't fully looked into the details, but it looks like Samsung is shutting down all PATs, which…" — smartthings_community, 2026-11-06 ([원문](https://community.smartthings.com/t/ep-smartapp-replacement-for-shabbat-and-holiday-modes/255274/73))
- "Ultraloq Bolt Z-Wave codes only lock, won't unlock I had the same problem last summer when I migrated my Ultraloq Bolt Z-Wave lock from SmartThings to Home Assi…" — other_forum_home_assistant, 2026-10-21 ([원문](https://community.home-assistant.io/t/ultraloq-bolt-z-wave-codes-only-lock-wont-unlock/1029674/2))
- "Trying to set up the map view for the house is the worst thing I used in a long time. Drawing the rooms is more difficult than the beta version of SketchUp. Whe…" — play, 2026-10-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 차기 릴리즈 우선 검토 항목

수집량을 보정해도 증가가 뚜렷한 카테고리를 차기 릴리즈 검토 우선순위로 제안합니다:

1. **UX/UI** (+37%) — 주요 증상: 화면·디자인 언급 148건(42%), 사용이 어렵거나 복잡함 136건(39%), 찾기·이동 어려움 49건(14%)

## 신규 증가 이슈

수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 늘어난 카테고리입니다.

- **UX/UI**: +37% (최근 3개월 199건 / 이전 9개월 166건)

## 감소 이슈

수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 줄어든 카테고리입니다.

해당하는 카테고리가 없습니다.

## Top 10 Pain Points

### 1. Connectivity & Reliability

- 순위: 1
- 카테고리: Connectivity & Reliability
- 발생 빈도: 903건 (최근 3개월 397건 / 이전 9개월 506건)
- 증감률(수집량 보정): -12%, 뚜렷한 변화 아님
- 대표 VOC: "Constantly disconnects the TV lights so they don't work" — play, 2026-12-22 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Connectivity & Reliability' 관련 부정 VOC가 총 903건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 600건 기준): 연결되지 않음 208건(35%), 연결 끊김·재연결 반복 179건(30%), 오프라인·꺼짐으로 잘못 표시 108건(18%)
- 함께 언급된 조건: TV 181건(30%), 앱 업데이트 83건(14%), Wi-Fi·공유기 62건(10%)
- "연결되지 않음" 사례: "Never connects anymore Was handy when I couldn’t find the tv remote but now it just doesn’t connect and irritates me Hasn’t connected for months now" — appstore, 2026-12-21 ([원문](https://apps.apple.com/gb/app/id1222822904))

### 2. Performance

- 순위: 2
- 카테고리: Performance
- 발생 빈도: 733건 (최근 3개월 329건 / 이전 9개월 404건)
- 증감률(수집량 보정): +4%, 뚜렷한 변화 아님
- 대표 VOC: "Poor connection success This app has a lot of problems. Connections fail; TV switches off when connection made; huge lag at times; impossible to add additional phones to allow control. Poor quality software." — appstore, 2026-12-22 ([원문](https://apps.apple.com/us/app/id1222822904))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Performance' 관련 부정 VOC가 총 733건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 670건 기준): 느림 236건(35%), 로딩이 끝나지 않음 228건(34%), 버그·오작동 128건(19%)
- 함께 언급된 조건: 앱 업데이트 123건(18%), TV 75건(11%), 로그인·계정 45건(7%)
- "느림" 사례: "it's slow and they're constantly pushing updates that break the remote. just leave the damn thing alone" — play, 2026-12-20 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 3. UX/UI

- 순위: 3
- 카테고리: UX/UI
- 발생 빈도: 365건 (최근 3개월 199건 / 이전 9개월 166건)
- 증감률(수집량 보정): +37%
- 대표 VOC: "Clunky and barely useable, I've had to download it purely because Samsung removed the API access for a product I've already paid for. I won't be buying any more Samsung products if they're just going to ask to pay a subs…" — play, 2026-12-19 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정해도 최근 3개월 비중이 이전 대비 +37% 늘었으며, 'UX/UI' 관련 부정 VOC가 총 365건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 351건 기준): 화면·디자인 언급 148건(42%), 사용이 어렵거나 복잡함 136건(39%), 찾기·이동 어려움 49건(14%)
- 함께 언급된 조건: 앱 업데이트 79건(23%), TV 55건(16%), 세탁기·건조기 18건(5%)
- "화면·디자인 언급" 사례: "UI means USER INTERFACE, predictive BS is not FOR THE USER CONTROL" — play, 2026-12-18 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 4. Device Onboarding

- 순위: 4
- 카테고리: Device Onboarding
- 발생 빈도: 162건 (최근 3개월 75건 / 이전 9개월 87건)
- 증감률(수집량 보정): -4%, 뚜렷한 변화 아님
- 대표 VOC: "all of my door locks stopped working and I cant add them back." — play, 2026-12-20 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Device Onboarding' 관련 부정 VOC가 총 162건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 121건 기준): 등록·추가 과정 언급 106건(88%), 기기를 찾거나 인식하지 못함 11건(9%), 기존 기기가 사라짐 2건(2%)
- 함께 언급된 조건: TV 33건(27%), 로그인·계정 26건(21%), 앱 업데이트 12건(10%)
- "등록·추가 과정 언급" 사례: "Bad as always Nothing happens when tapping “add device” or when trying to sign in. The screen just refreshes.This is a very old issue that hasn’t been fixed yet.I think that nobody bothers with this app anymore." — appstore, 2026-12-19 ([원문](https://apps.apple.com/gb/app/id1222822904))

### 5. Notification & Alert

- 순위: 5
- 카테고리: Notification & Alert
- 발생 빈도: 158건 (최근 3개월 59건 / 이전 9개월 99건)
- 증감률(수집량 보정): -27%, 뚜렷한 변화 아님
- 대표 VOC: "Of all the smart home devices I have, 9 different companies, all their apps... this one is by far the worst. Logs you out all the time, notifications are crazy inconsistent, good luck logging in if you don't use Chrome o…" — play, 2026-12-22 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Notification & Alert' 관련 부정 VOC가 총 158건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 153건 기준): 광고·팝업·스팸성 알림 111건(73%), 알림을 끌 수 없음 11건(7%), 알림이 오지 않음 5건(3%)
- 함께 언급된 조건: TV 16건(10%), 앱 업데이트 13건(8%), 세탁기·건조기 11건(7%)
- "광고·팝업·스팸성 알림" 사례: "Not Working Well With Samsung Frame App now showing a large pop-up of dates that a personal photo is uploaded to Frame TV. It ruins the art mode experience." — appstore, 2026-12-19 ([원문](https://apps.apple.com/us/app/id1222822904))

### 6. Security & Privacy

- 순위: 6
- 카테고리: Security & Privacy
- 발생 빈도: 138건 (최근 3개월 68건 / 이전 9개월 70건)
- 증감률(수집량 보정): +6%, 뚜렷한 변화 아님
- 대표 VOC: "so f....g annoying to use. wants so many permissions Ms. constantly offers you features and things you don't need. I just want to control my tv. I don't want all the bells and whistles. logging in and out and deleting th…" — play, 2026-12-22 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Security & Privacy' 관련 부정 VOC가 총 138건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 137건 기준): 개인정보 수집 73건(53%), 과도한 권한 요구 53건(39%), 추적·감시 우려 44건(32%)
- 함께 언급된 조건: TV 24건(18%), 앱 업데이트 12건(9%), 로그인·계정 12건(9%)
- "개인정보 수집" 사례: "As Samsung have decided to charge a monthly fee for SmartThings to share MY information with Home Assistant, this will be last Samsung product I will be buying. I hope it was worth it Samsung." — play, 2026-12-17 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 7. Multi-brand Integration

- 순위: 7
- 카테고리: Multi-brand Integration
- 발생 빈도: 137건 (최근 3개월 76건 / 이전 9개월 61건)
- 증감률(수집량 보정): +23%, 뚜렷한 변화 아님
- 대표 VOC: "broke home assistant integration. guess i regret buying samsung smart devices" — play, 2026-12-22 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Multi-brand Integration' 관련 부정 VOC가 총 137건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 45건 기준): 호환되지 않음 15건(33%), Alexa 11건(24%), Google Home·Nest 7건(16%)
- 함께 언급된 조건: TV 12건(27%), 냉장고 5건(11%), 조명·플러그 5건(11%)
- "호환되지 않음" 사례: "I cannot reinstall it, keeps saying " not compatible with your phone " I have Samsung s10 plus!" — play, 2026-12-08 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 8. Automation & Routine

- 순위: 8
- 카테고리: Automation & Routine
- 발생 빈도: 134건 (최근 3개월 69건 / 이전 9개월 65건)
- 증감률(수집량 보정): +12%, 뚜렷한 변화 아님
- 대표 VOC: "Samsung just paywalled the SmartThings API, thus my local integrations and automations now fail. Not going to pay to get access to MY devices. Samsung just lost a loyal customer." — play, 2026-12-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Automation & Routine' 관련 부정 VOC가 총 134건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 65건 기준): 설정·편집 언급 17건(26%), 루틴·예약 실행 문제 12건(18%)
- 함께 언급된 조건: 에어컨 11건(17%), 앱 업데이트 8건(12%), 조명·플러그 6건(9%)
- "설정·편집 언급" 사례: "자동화 루틴 복사해서 새로 만들려고 하면 저장이 안됩니다 계속 임시저장만 되는데 오류같아요" — play, 2026-12-07 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 9. AI / Voice

- 순위: 9
- 카테고리: AI / Voice
- 발생 빈도: 20건 (최근 3개월 13건 / 이전 9개월 7건)
- 증감률(수집량 보정): +91%, 뚜렷한 변화 아님
- 대표 VOC: "I used to be able to ask Bixby for random facts or something requires the Internet. I'm not sure if I changed settings but now it says "I can't help you with that one." Edit: even more frustrated with Bixby. the same com…" — play, 2026-11-26 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'AI / Voice' 관련 부정 VOC가 총 20건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 17건 기준): Bixby 10건(59%), 음성 인식·마이크 8건(47%), Gemini 2건(12%)
- 함께 언급된 조건: TV 3건(18%), 앱 업데이트 3건(18%), 로그인·계정 2건(12%)
- "Bixby" 사례: "Trash app. Bixby sucks. Can't login. Makes me regret buying the TV. Gets one star because sometimes it does work. Just not most of the time." — play, 2026-10-14 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 10. Energy Management

- 순위: 10
- 카테고리: Energy Management
- 발생 빈도: 19건 (최근 3개월 10건 / 이전 9개월 9건)
- 증감률(수집량 보정): +45%, 뚜렷한 변화 아님
- 대표 VOC: "Since the latest update I can no longer click on a device and see details or remove it from smartthings etc if the device is no longer around. I have uninstalled the app, cleared the data and cache etc and it still fails…" — play, 2026-10-16 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Energy Management' 관련 부정 VOC가 총 19건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 15건 기준): 사용량 표시·모니터링 언급 11건(73%), 에너지 절약 모드 3건(20%)
- 함께 언급된 조건: 앱 업데이트 4건(27%), 에어컨 3건(20%), 조명·플러그 2건(13%)
- "사용량 표시·모니터링 언급" 사례: "에너지_파트너 연결 오류 한전 스마트 전력량계에 연결이 안됩니다. 한전 선택-한전 연결-한전 스타크 전력량계-한전 스마트 전력량계에 연결 버튼이 안 눌림" — appstore, 2026-10-10 ([원문](https://apps.apple.com/kr/app/id1222822904))

## Spotlight

순위와 무관하게 항상 추적하는 관심 카테고리입니다.

### Energy Management

- 발생 빈도: 19건 (최근 3개월 10건 / 이전 9개월 9건)
- 증감률(수집량 보정): +45%, 뚜렷한 변화 아님
- 대표 VOC: "Since the latest update I can no longer click on a device and see details or remove it from smartthings etc if the device is no longer around. I have uninstalled the app, cleared the data and cache etc and it still fails…" — play, 2026-10-16 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- 주요 증상 (VOC 집계, 앱마켓 15건 기준): 사용량 표시·모니터링 언급 11건(73%), 에너지 절약 모드 3건(20%)
- 함께 언급된 조건: 앱 업데이트 4건(27%), 에어컨 3건(20%), 조명·플러그 2건(13%)
- "사용량 표시·모니터링 언급" 사례: "에너지_파트너 연결 오류 한전 스마트 전력량계에 연결이 안됩니다. 한전 선택-한전 연결-한전 스타크 전력량계-한전 스마트 전력량계에 연결 버튼이 안 눌림" — appstore, 2026-10-10 ([원문](https://apps.apple.com/kr/app/id1222822904))
- 현재 Top 10 10위에도 랭크되어 있습니다.


## Sources

- Reddit r/smartthings — [https://www.reddit.com/r/smartthings/](https://www.reddit.com/r/smartthings/) (**수집 0건, 이 리포트에 반영된 데이터 없음**)
- SmartThings Community — [https://community.smartthings.com](https://community.smartthings.com) (수집 1,617건)
- Home Assistant Community (기타 스마트홈 포럼) — [https://community.home-assistant.io](https://community.home-assistant.io) (수집 292건)
- Apple App Store (SmartThings) — [https://apps.apple.com/us/app/id1222822904](https://apps.apple.com/us/app/id1222822904) (수집 3,085건)
- Google Play Store (SmartThings) — [https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect) (수집 7,476건)
- Trustpilot — [https://www.trustpilot.com/review/www.smartthings.com](https://www.trustpilot.com/review/www.smartthings.com) (현재 비활성 소스)
- Samsung Community — [https://community.samsung.com](https://community.samsung.com) (현재 비활성 소스)
