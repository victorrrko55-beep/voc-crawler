# Victor's VoC Crawler

- 생성 시각: 2026-12-26 08:24 KST
- 분석 기간: 2025-12-26 ~ 2026-12-26 (최근 12개월)
- 최근 구간: 2026-09-26 ~ 2026-12-26 (최근 3개월) vs 이전 9개월
- 분석 대상 부정 VOC: 2788건 (전체 수집 VOC 12576건 중)

## Notice

이 리포트의 수치를 볼 때 참고할 사항입니다.

- **판정 기준 변경(2026-12-24):** 별점과 한국어 표현을 판정에 반영하면서 부정 VOC 건수가 크게 늘었습니다(같은 12월 23일 데이터 기준 836건 → 2,757건). 불만이 급증한 것이 아니며, 이전 리포트의 건수·순위·증가율과 직접 비교할 수 없습니다.
- **게시판 글 판정:** 분석 대상 2,788건 중 597건은 게시판 글입니다. 질문·조언·불만이 섞여 있어 키워드 방식으로는 구분이 정확하지 않습니다(2026-12-24 표본 60건 검증에서 불만 판정이 맞은 비율 35%).
- **집계에서 빠진 불만:** 불만으로 판정됐지만 해당하는 카테고리가 없는 3,283건은 이 리포트의 건수와 순위에 포함되지 않았습니다. 주요 주제: 로그인·계정 278건, 광고·리뷰 요청 236건, API 유료화·구독 100건(중복 포함).
- **주요 증상·조건:** 앱마켓의 불만 리뷰에서 해당 표현이 나온 건수이며, 한 리뷰가 여러 항목에 셀 수 있습니다. 함께 언급되었다는 뜻일 뿐 원인으로 확인된 것은 아닙니다.
- **증감률:** 월평균 수집량이 이전 9개월 722건, 최근 3개월 1,986건으로 달라, 증감률은 사이트별 수집량을 보정한 값입니다. 건수 자체의 증감이 아니라 수집된 글에서 차지하는 비중의 변화이며, 우연한 변동 범위일 수 있으면 "뚜렷한 변화 아님"으로 표시합니다.

## Executive Summary

- 최근 12개월간 SmartThings 앱 관련 부정 VOC 2788건을 분석한 결과, 가장 시급한 Pain Point는 "Connectivity & Reliability"이며 최근 3개월 발생 빈도가 396건(수집량 보정 증감률 -12%)으로 나타났다.
- 2위는 "Performance"로 12개월 누적 736건, 최근 3개월 328건(수집량 보정 증감률 +3%, 뚜렷한 변화 아님)이다.
- 일부 사용자는 대체 솔루션으로의 이탈 의사를 직접 언급(14건)하여 이탈 위험 신호가 관측된다.
- 경쟁/대체 플랫폼이 언급된 부정 VOC는 47건이며, 이 중 SmartThings의 열위나 해당 플랫폼으로의 전환을 직접 표현한 VOC는 4건이다.
- 차기 릴리즈에서는 수집량을 보정해도 증가가 뚜렷한 UX/UI 항목을 우선 검토 대상으로 제안한다.

## PM Insight

### 가장 시급한 개선 과제

**Connectivity & Reliability** — 최근 3개월 396건(수집량 보정 증감률 -12%), 12개월 누적 906건으로 전체 부정 VOC의 32%를 차지, 2위(Performance, 최근 3개월 328건)보다 68건 더 많음.

- 주요 증상 (VOC 집계, 앱마켓 602건 기준): 연결되지 않음 210건(35%), 연결 끊김·재연결 반복 179건(30%), 오프라인·꺼짐으로 잘못 표시 109건(18%)
- 함께 언급된 조건: TV 182건(30%), 앱 업데이트 83건(14%), Wi-Fi·공유기 62건(10%)
- "연결되지 않음" 사례: "Only allows one user I was frustrated as I couldn’t connect both my account and that of my wife. But the helpdesk explained how it was possible. I appreciate the customer service." — appstore, 2026-12-25 ([원문](https://apps.apple.com/us/app/id1222822904))

### 사용자 이탈 위험 요소

대체 솔루션으로의 전환·삭제 의사를 직접 언급한 VOC 14건 확인 (최신 5건 표시). 건수는 많지 않지만 자발적 이탈 의사 표현은 일반 불만보다 드물게 나타나는 강한 신호이므로 주시가 필요합니다.

- "I shouldn't have to sign in to control something on my own network. Allowing unwanted notifications should never be a requirement for basic TV control. Do bette…" — play, 2026-12-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "Smartthings must be destroyed I will never ever buy anything Samsung again after this and my horrible experience with the icemaker in my fridge. What a horrible…" — other_forum_home_assistant, 2026-12-18 ([원문](https://community.home-assistant.io/t/smartthings-must-be-destroyed/1015128/123))
- "used to work, not anymore. all my devices quit connecting or not found now. oh well, using the devices native app now. Sad, it will not connect to any of my Sam…" — play, 2026-11-16 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- "daniel sultman i bought a tv 30 days ago not happy i can download alexa in to my samsung led 43” tv try to call for help they could help me all of them tried ov…" — appstore, 2026-11-08 ([원문](https://apps.apple.com/gb/app/id1222822904))
- "EP SmartApp replacement for Shabbat-and-Holiday-Modes! Yes, I haven't fully looked into the details, but it looks like Samsung is shutting down all PATs, which…" — smartthings_community, 2026-11-06 ([원문](https://community.smartthings.com/t/ep-smartapp-replacement-for-shabbat-and-holiday-modes/255274/73))

### 경쟁 플랫폼 언급 현황

- 경쟁/대체 플랫폼 언급: 47건 (연동 문의, 사용법 등 단순 언급 포함)
- 이 중 SmartThings의 열위 또는 해당 플랫폼으로의 전환을 직접 표현: 4건

열위·전환을 표현한 VOC:

- "Smartthings must be destroyed I will never ever buy anything Samsung again after this and my horrible experience with the icemaker in my fridge. What a horrible…" — other_forum_home_assistant, 2026-12-18 ([원문](https://community.home-assistant.io/t/smartthings-must-be-destroyed/1015128/123))
- "EP SmartApp replacement for Shabbat-and-Holiday-Modes! Yes, I haven't fully looked into the details, but it looks like Samsung is shutting down all PATs, which…" — smartthings_community, 2026-11-06 ([원문](https://community.smartthings.com/t/ep-smartapp-replacement-for-shabbat-and-holiday-modes/255274/73))
- "Ultraloq Bolt Z-Wave codes only lock, won't unlock I had the same problem last summer when I migrated my Ultraloq Bolt Z-Wave lock from SmartThings to Home Assi…" — other_forum_home_assistant, 2026-10-21 ([원문](https://community.home-assistant.io/t/ultraloq-bolt-z-wave-codes-only-lock-wont-unlock/1029674/2))
- "Trying to set up the map view for the house is the worst thing I used in a long time. Drawing the rooms is more difficult than the beta version of SketchUp. Whe…" — play, 2026-10-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 차기 릴리즈 우선 검토 항목

수집량을 보정해도 증가가 뚜렷한 카테고리를 차기 릴리즈 검토 우선순위로 제안합니다:

1. **UX/UI** (+42%) — 주요 증상: 화면·디자인 언급 152건(42%), 사용이 어렵거나 복잡함 139건(39%), 찾기·이동 어려움 51건(14%)

## 신규 증가 이슈

수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 늘어난 카테고리입니다.

- **UX/UI**: +42% (최근 3개월 205건 / 이전 9개월 167건)

## 감소 이슈

수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 줄어든 카테고리입니다.

- **Connectivity & Reliability**: -12% (최근 3개월 396건 / 이전 9개월 510건)

## Top 10 Pain Points

### 1. Connectivity & Reliability

- 순위: 1
- 카테고리: Connectivity & Reliability
- 발생 빈도: 906건 (최근 3개월 396건 / 이전 9개월 510건)
- 증감률(수집량 보정): -12%
- 대표 VOC: "Privacy policy Why do I have to constantly accept new privacy terms every time I use this app? TV does the same thing constantly too, and turning off the internet access to avoid it just shows constant “network offline” …" — appstore, 2026-12-24 ([원문](https://apps.apple.com/us/app/id1222822904))
- Pain Point 요약: 수집량을 보정하면 최근 3개월 비중이 이전 대비 -12% 줄었으며, 'Connectivity & Reliability' 관련 부정 VOC가 총 906건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 602건 기준): 연결되지 않음 210건(35%), 연결 끊김·재연결 반복 179건(30%), 오프라인·꺼짐으로 잘못 표시 109건(18%)
- 함께 언급된 조건: TV 182건(30%), 앱 업데이트 83건(14%), Wi-Fi·공유기 62건(10%)
- "연결되지 않음" 사례: "Only allows one user I was frustrated as I couldn’t connect both my account and that of my wife. But the helpdesk explained how it was possible. I appreciate the customer service." — appstore, 2026-12-25 ([원문](https://apps.apple.com/us/app/id1222822904))

### 2. Performance

- 순위: 2
- 카테고리: Performance
- 발생 빈도: 736건 (최근 3개월 328건 / 이전 9개월 408건)
- 증감률(수집량 보정): +3%, 뚜렷한 변화 아님
- 대표 VOC: "The inteo of AI has made it slow and complicated. KISS is better." — play, 2026-12-24 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Performance' 관련 부정 VOC가 총 736건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 673건 기준): 느림 238건(35%), 로딩이 끝나지 않음 229건(34%), 버그·오작동 128건(19%)
- 함께 언급된 조건: 앱 업데이트 123건(18%), TV 76건(11%), 로그인·계정 45건(7%)
- "느림" 사례: "Trying to control my TV is an absolute nightmare with this app. logging back in seldom works and when it does everything is delayed and laggy. Samsung has gone so far downhill it's ridiculous" — play, 2026-12-25 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 3. UX/UI

- 순위: 3
- 카테고리: UX/UI
- 발생 빈도: 372건 (최근 3개월 205건 / 이전 9개월 167건)
- 증감률(수집량 보정): +42%
- 대표 VOC: "terrible UI. very difficult to find things. I'm always using Google to find out how to find something" — play, 2026-12-24 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정해도 최근 3개월 비중이 이전 대비 +42% 늘었으며, 'UX/UI' 관련 부정 VOC가 총 372건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 358건 기준): 화면·디자인 언급 152건(42%), 사용이 어렵거나 복잡함 139건(39%), 찾기·이동 어려움 51건(14%)
- 함께 언급된 조건: 앱 업데이트 79건(22%), TV 57건(16%), 세탁기·건조기 18건(5%)
- "화면·디자인 언급" 사례: "Vastly overdone I want to control my appliance, not struggle through a terrible user interface to have Samsung take over every aspect of my life." — appstore, 2026-12-24 ([원문](https://apps.apple.com/us/app/id1222822904))

### 4. Device Onboarding

- 순위: 4
- 카테고리: Device Onboarding
- 발생 빈도: 163건 (최근 3개월 74건 / 이전 9개월 89건)
- 증감률(수집량 보정): -7%, 뚜렷한 변화 아님
- 대표 VOC: "Too personal They desperately want you to set up two-step verification, and they want to have your phone number so they can use it for security and other purposes. I don’t trust these people at all. You could use authent…" — appstore, 2026-12-25 ([원문](https://apps.apple.com/us/app/id1222822904))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Device Onboarding' 관련 부정 VOC가 총 163건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 122건 기준): 등록·추가 과정 언급 107건(88%), 기기를 찾거나 인식하지 못함 11건(9%), 기존 기기가 사라짐 2건(2%)
- 함께 언급된 조건: TV 33건(27%), 로그인·계정 26건(21%), 앱 업데이트 12건(10%)
- "등록·추가 과정 언급" 사례: "all of my door locks stopped working and I cant add them back." — play, 2026-12-21 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 5. Notification & Alert

- 순위: 5
- 카테고리: Notification & Alert
- 발생 빈도: 159건 (최근 3개월 60건 / 이전 9개월 99건)
- 증감률(수집량 보정): -25%, 뚜렷한 변화 아님
- 대표 VOC: "Notifications stopped working Since the new update, my Samsung tv no longer sends notifications and a pop up from my Tapo doorbell camera when motion happens. All notifications are still on. But no pop happens anymore, I…" — appstore, 2026-12-24 ([원문](https://apps.apple.com/gb/app/id1222822904))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Notification & Alert' 관련 부정 VOC가 총 159건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 154건 기준): 광고·팝업·스팸성 알림 112건(73%), 알림을 끌 수 없음 11건(7%), 알림이 오지 않음 5건(3%)
- 함께 언급된 조건: TV 17건(11%), 앱 업데이트 14건(9%), 세탁기·건조기 11건(7%)
- "광고·팝업·스팸성 알림" 사례: "Not Working Well With Samsung Frame App now showing a large pop-up of dates that a personal photo is uploaded to Frame TV. It ruins the art mode experience." — appstore, 2026-12-20 ([원문](https://apps.apple.com/us/app/id1222822904))

### 6. Security & Privacy

- 순위: 6
- 카테고리: Security & Privacy
- 발생 빈도: 139건 (최근 3개월 68건 / 이전 9개월 71건)
- 증감률(수집량 보정): +6%, 뚜렷한 변화 아님
- 대표 VOC: "I have to give tracking permissions I don't want to for the thing to work." — play, 2026-12-23 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Security & Privacy' 관련 부정 VOC가 총 139건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 138건 기준): 개인정보 수집 73건(53%), 과도한 권한 요구 54건(39%), 추적·감시 우려 45건(33%)
- 함께 언급된 조건: TV 24건(17%), 앱 업데이트 12건(9%), 로그인·계정 12건(9%)
- "개인정보 수집" 사례: "As Samsung have decided to charge a monthly fee for SmartThings to share MY information with Home Assistant, this will be last Samsung product I will be buying. I hope it was worth it Samsung." — play, 2026-12-17 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 7. Multi-brand Integration

- 순위: 7
- 카테고리: Multi-brand Integration
- 발생 빈도: 138건 (최근 3개월 74건 / 이전 9개월 64건)
- 증감률(수집량 보정): +14%, 뚜렷한 변화 아님
- 대표 VOC: "When it works it's fine. My TV has to be on to use the remote control function or it will time out if it's turned off making the wifi remote control useless to turn the TV back on. Sometimes the other devices work and so…" — play, 2026-12-25 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Multi-brand Integration' 관련 부정 VOC가 총 138건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 46건 기준): 호환되지 않음 15건(33%), Alexa 12건(26%), Google Home·Nest 7건(15%)
- 함께 언급된 조건: TV 13건(28%), 냉장고 5건(11%), 조명·플러그 5건(11%)
- "호환되지 않음" 사례: "I cannot reinstall it, keeps saying " not compatible with your phone " I have Samsung s10 plus!" — play, 2026-12-08 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 8. Automation & Routine

- 순위: 8
- 카테고리: Automation & Routine
- 발생 빈도: 133건 (최근 3개월 69건 / 이전 9개월 64건)
- 증감률(수집량 보정): +14%, 뚜렷한 변화 아님
- 대표 VOC: "Samsung just paywalled the SmartThings API, thus my local integrations and automations now fail. Not going to pay to get access to MY devices. Samsung just lost a loyal customer." — play, 2026-12-22 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Automation & Routine' 관련 부정 VOC가 총 133건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 65건 기준): 설정·편집 언급 17건(26%), 루틴·예약 실행 문제 12건(18%)
- 함께 언급된 조건: 에어컨 11건(17%), 앱 업데이트 8건(12%), 조명·플러그 6건(9%)
- "설정·편집 언급" 사례: "자동화 루틴 복사해서 새로 만들려고 하면 저장이 안됩니다 계속 임시저장만 되는데 오류같아요" — play, 2026-12-07 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 9. AI / Voice

- 순위: 9
- 카테고리: AI / Voice
- 발생 빈도: 20건 (최근 3개월 13건 / 이전 9개월 7건)
- 증감률(수집량 보정): +92%, 뚜렷한 변화 아님
- 대표 VOC: "I used to be able to ask Bixby for random facts or something requires the Internet. I'm not sure if I changed settings but now it says "I can't help you with that one." Edit: even more frustrated with Bixby. the same com…" — play, 2026-11-26 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'AI / Voice' 관련 부정 VOC가 총 20건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 17건 기준): Bixby 10건(59%), 음성 인식·마이크 8건(47%), Gemini 2건(12%)
- 함께 언급된 조건: TV 3건(18%), 앱 업데이트 3건(18%), 로그인·계정 2건(12%)
- "Bixby" 사례: "Trash app. Bixby sucks. Can't login. Makes me regret buying the TV. Gets one star because sometimes it does work. Just not most of the time." — play, 2026-10-14 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))

### 10. Energy Management

- 순위: 10
- 카테고리: Energy Management
- 발생 빈도: 19건 (최근 3개월 9건 / 이전 9개월 10건)
- 증감률(수집량 보정): +21%, 뚜렷한 변화 아님
- 대표 VOC: "Since the latest update I can no longer click on a device and see details or remove it from smartthings etc if the device is no longer around. I have uninstalled the app, cleared the data and cache etc and it still fails…" — play, 2026-10-17 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- Pain Point 요약: 수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며, 'Energy Management' 관련 부정 VOC가 총 19건 누적됨.
- 주요 증상 (VOC 집계, 앱마켓 15건 기준): 사용량 표시·모니터링 언급 11건(73%), 에너지 절약 모드 3건(20%)
- 함께 언급된 조건: 앱 업데이트 4건(27%), 에어컨 3건(20%), 조명·플러그 2건(13%)
- "사용량 표시·모니터링 언급" 사례: "에너지_파트너 연결 오류 한전 스마트 전력량계에 연결이 안됩니다. 한전 선택-한전 연결-한전 스타크 전력량계-한전 스마트 전력량계에 연결 버튼이 안 눌림" — appstore, 2026-10-10 ([원문](https://apps.apple.com/kr/app/id1222822904))

## Spotlight

순위와 무관하게 항상 추적하는 관심 카테고리입니다.

### Energy Management

- 발생 빈도: 19건 (최근 3개월 9건 / 이전 9개월 10건)
- 증감률(수집량 보정): +21%, 뚜렷한 변화 아님
- 대표 VOC: "Since the latest update I can no longer click on a device and see details or remove it from smartthings etc if the device is no longer around. I have uninstalled the app, cleared the data and cache etc and it still fails…" — play, 2026-10-17 ([원문](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect))
- 주요 증상 (VOC 집계, 앱마켓 15건 기준): 사용량 표시·모니터링 언급 11건(73%), 에너지 절약 모드 3건(20%)
- 함께 언급된 조건: 앱 업데이트 4건(27%), 에어컨 3건(20%), 조명·플러그 2건(13%)
- "사용량 표시·모니터링 언급" 사례: "에너지_파트너 연결 오류 한전 스마트 전력량계에 연결이 안됩니다. 한전 선택-한전 연결-한전 스타크 전력량계-한전 스마트 전력량계에 연결 버튼이 안 눌림" — appstore, 2026-10-10 ([원문](https://apps.apple.com/kr/app/id1222822904))
- 현재 Top 10 10위에도 랭크되어 있습니다.


## Sources

- Reddit r/smartthings — [https://www.reddit.com/r/smartthings/](https://www.reddit.com/r/smartthings/) (**수집 0건, 이 리포트에 반영된 데이터 없음**)
- SmartThings Community — [https://community.smartthings.com](https://community.smartthings.com) (수집 1,627건)
- Home Assistant Community (기타 스마트홈 포럼) — [https://community.home-assistant.io](https://community.home-assistant.io) (수집 296건)
- Apple App Store (SmartThings) — [https://apps.apple.com/us/app/id1222822904](https://apps.apple.com/us/app/id1222822904) (수집 3,101건)
- Google Play Store (SmartThings) — [https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect](https://play.google.com/store/apps/details?id=com.samsung.android.oneconnect) (수집 7,552건)
- Trustpilot — [https://www.trustpilot.com/review/www.smartthings.com](https://www.trustpilot.com/review/www.smartthings.com) (현재 비활성 소스)
- Samsung Community — [https://community.samsung.com](https://community.samsung.com) (현재 비활성 소스)
