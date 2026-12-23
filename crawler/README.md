# SmartThings VOC Pain Point Radar — Crawler

매일 새벽(예약 04:07 KST, 실제 시작은 GitHub 사정으로 몇 시간 늦을 수 있음)에 SmartThings 앱 관련 VOC를 수집·분석해 `reports/latest.md`에
"Victor's VoC Crawler" 리포트를 생성하는 파이프라인입니다.

## 구조

```
crawler/
  src/
    config.js          # 카테고리, 소스별 앱ID/쿼리, 분석 기간 상수
    categorize.js       # 10개 카테고리 규칙 기반 분류 + 감성/Pain 신호 판별
    dedupe.js            # 동일 유형 VOC 통합(정규화 후 중복 제거)
    sources/             # 소스별 수집기
      reddit.js
      discourseForum.js  # SmartThings Community / Home Assistant Community(기타 포럼)
      appStore.js         # Apple RSS 리뷰 피드
      playStore.js         # google-play-scraper 기반 Google Play 리뷰
      experimental.js       # Trustpilot / Samsung Community (best-effort, 기본 비활성)
    collect.js            # 전체 소스 수집 → 분류 → 통합 → data/voc-store.json 저장
    symptoms.js             # 카테고리별 주요 증상·조건 집계 (앱마켓 불만 리뷰)
    insights.js               # PM Insight / Executive Summary 생성
    analyze.js                 # 빈도·최근3개월 vs 이전9개월 트렌드 계산, 리포트 생성
    report.js                   # Markdown 리포트 렌더러
    selftest.js                  # 네트워크 없이 픽스처 데이터로 파이프라인 검증 (`npm test`)
data/voc-store.json             # 누적 VOC 데이터셋(최근 13개월 보관, 매일 갱신)
reports/latest.md               # 최신 리포트
reports/archive/YYYY-MM-DD.md   # 일자별 리포트 아카이브
```

## 실행

```bash
cd crawler
npm install
npm test        # 네트워크 없이 로직 검증
npm run collect # 전체 소스 수집 → data/voc-store.json 갱신
npm run analyze # reports/latest.md, reports/archive/*.md 생성
```

## 자동화 (GitHub Actions)

`.github/workflows/daily-voc-radar.yml`이 매일 19:07 UTC(=04:07 KST)에
`collect` → `analyze`를 실행하고 결과를 리포지토리(`main` 브랜치, 기본 브랜치)에
커밋합니다. 2026-07-26 첫 수동 실행(`workflow_dispatch`)으로 정상 동작 확인됨.

GitHub Actions가 리포지토리에 커밋을 push하려면 저장소 설정에서
**Settings → Actions → General → Workflow permissions**을
"Read and write permissions"으로 설정해야 합니다.

## 이메일로 리포트 받기

`collect` → `analyze` 이후 `reports/latest.md`를 이메일로 보내는 단계가
워크플로우에 포함되어 있습니다([dawidd6/action-send-mail](https://github.com/dawidd6/action-send-mail)
사용). 아래 3개의 **리포지토리 시크릿**이 설정되기 전까지는 이 단계가 자동으로
건너뛰어지고(파이프라인은 정상 진행), 시크릿을 등록하면 다음 실행부터 메일이 발송됩니다.

1. Google 계정에 2단계 인증이 켜져 있어야 앱 비밀번호를 만들 수 있습니다.
   https://myaccount.google.com/apppasswords 에서 앱 비밀번호(16자리) 생성
2. 저장소 **Settings → Secrets and variables → Actions → New repository secret**에서
   아래 3개를 등록 (시크릿 값은 GitHub에만 저장되며 이 대화창에는 입력하지 마세요):
   - `MAIL_USERNAME` — 발신용 Gmail 주소
   - `MAIL_PASSWORD` — 위에서 만든 앱 비밀번호 (일반 로그인 비밀번호 아님)
   - `MAIL_TO` — 리포트를 받을 이메일 주소
   - `MAIL_TO_2` — (선택) 추가 수신 주소. 여러 명이면 쉼표로 구분
3. 다음 실행(수동 `workflow_dispatch` 또는 다음 예약 실행)부터 자동 발송됩니다.

Gmail이 아닌 다른 SMTP(회사 메일 등)를 쓰려면 워크플로우의 `server_address`/`server_port`를
해당 SMTP 정보로 바꾸면 됩니다.

## 수집 소스 현황

| 소스 | 방식 | 안정성 |
|---|---|---|
| Reddit r/smartthings | 공개 JSON 리스팅 API | 안정적 (User-Agent 필수) |
| SmartThings Community | Discourse `search.json` API | 안정적 |
| Home Assistant Community ("기타 포럼") | Discourse `search.json` API | 안정적 |
| Apple App Store | 공식 RSS 리뷰 피드(JSON) | 안정적, 최근 ~500건 제한 |
| Google Play Store | `google-play-scraper` 패키지 | 비교적 안정적, 마크업 변경 시 깨질 수 있음 |
| Trustpilot | JSON-LD 스크래핑 | **실험적** — 기본 비활성 |
| Samsung Community | HTML 셀렉터 스크래핑 | **실험적** — 기본 비활성, JS 렌더링 페이지라 셀렉터 조정 필요 가능 |

Trustpilot·Samsung Community는 `ENABLE_EXPERIMENTAL_SOURCES=true` 환경변수로
활성화할 수 있습니다. 두 소스는 마크업 변경/봇 차단에 취약하므로 정기적으로
검증이 필요합니다. 실패해도 `collect.js`가 해당 소스만 건너뛰고 나머지
파이프라인은 정상 동작합니다.

## 분류 카테고리

Device Onboarding · Connectivity & Reliability · Automation & Routine · UX/UI ·
Multi-brand Integration · Notification & Alert · Performance · AI / Voice ·
Security & Privacy · Ecosystem Management · Energy Management (SmartThings
Energy 관련 VOC: 에너지 모니터링, AI Energy Mode, 기기별 전력 사용량 등)

카테고리/키워드 규칙을 바꾸면 `npm run recategorize`로 `data/voc-store.json`에
이미 쌓인 과거 VOC도 새 규칙으로 다시 분류할 수 있습니다. `collect.js`는 매일
새로 수집되는 항목만 분류하고 기존 항목의 카테고리는 그대로 유지하므로, 카테고리
체계를 바꾼 뒤에는 이 스크립트를 한 번 실행해줘야 과거 데이터에도 반영됩니다.

`주요 증상`/`함께 언급된 조건`은 앱마켓 불만 리뷰에서 `symptoms.js`의 패턴이 나온 건수를
매일 집계한 값입니다(LLM API 키 불필요). 언급 횟수일 뿐 원인 진단이 아니며, 리뷰가 10건
미만인 카테고리는 집계하지 않습니다.

## Spotlight 섹션

`config.js`의 `SPOTLIGHT_CATEGORIES`에 지정된 카테고리(현재 `Energy Management`)는
Top 10 순위에 들지 못해도 리포트에 항상 별도 섹션으로 표시됩니다. 아직 수집량이
적어 순위권 밖인 관심 주제를 놓치지 않기 위한 장치입니다. 다른 카테고리를 상시
추적하고 싶으면 이 배열에 이름을 추가하면 됩니다.

## 알려진 한계

- Reddit/Discourse/Apple RSS/Play Store는 2026-07-26 GitHub Actions 실행에서
  실제 데이터 수집(전체 3,244건, 부정 VOC 241건)이 확인되었습니다.
- 부정 판정은 앱마켓 리뷰의 경우 별점과 한국어·영어 표현을 함께 보고, 게시판 글은
  표현만으로 판정합니다. 카테고리는 키워드 규칙 기반입니다.
- 2026-12-24 표본 140건 검증(정답은 Claude가 읽고 부여): 앱마켓 80건은 정밀도 100%·
  재현율 98%, 게시판 60건은 정밀도 35%·재현율 41%. 게시판 판정은 신뢰도가 낮습니다.
- 증감률은 사이트별 수집량을 보정한 값입니다(`analyze.js`의 `compareToExpected`). 이전 9개월의
  사이트별 불만 비율로 최근 3개월의 예상 건수를 구해 실제 건수와 비교하고, 약 95% 수준의
  우연 변동 범위 안이면 "뚜렷한 변화 아님"으로 표시합니다.
- "발생 빈도"는 부정(pain) 신호로 판별된 VOC만 집계합니다.
