# 코어 듀얼

오리지널 카드 3개 테마(BS, DH, 확격보) 40장으로 OCG 마스터 룰 5 기준 대전을 하는 웹 카드 게임입니다.
개인과 친구들끼리 즐기는 비공식 팬 프로젝트이며, 코나미 및 관련 권리자와 무관합니다. 공식 카드 이미지, 로고, 게임 UI 에셋은 쓰지 않습니다.

## 대전 방법

| 방법 | 필요한 것 | 설명 |
| --- | --- | --- |
| 한 화면 2인 대전 | 브라우저만 | 로비 아래 ‘한 화면 2인 대전’. 엔진이 브라우저에서 돌아갑니다. 차례가 바뀔 때 화면을 가려 상대 패를 못 보게 할 수 있습니다. |
| 온라인 대전 | 대전 서버 | 가입·로그인 후 랭크 매치(레이팅) 또는 6자리 코드 프라이빗 룸. 판정과 숨김 정보는 모두 서버가 처리합니다. |

## 실행

Node.js 22.13 이상과 pnpm이 필요합니다 (서버가 Node 내장 SQLite를 씁니다).

```bash
pnpm install
pnpm dev        # 서버 http://localhost:3001 + 클라이언트 http://localhost:5173
```

## 서버 올리기 (항상 켜져 있는 온라인 대전)

GitHub Pages는 화면만 올릴 수 있어서, 온라인 대전용 서버는 따로 띄워야 합니다.

### 방법 1: Render (가장 쉬움, 유료 월 몇 달러)

1. https://render.com 에 GitHub 계정으로 가입하고 결제 수단을 등록합니다.
2. 이 저장소(echshard.github.io) 맨 위에 있는 `render.yaml`로 배포합니다: https://render.com/deploy?repo=https://github.com/echshard/echshard.github.io
3. 몇 분 뒤 나오는 `https://core-duel-xxxx.onrender.com` 주소를 열면 바로 게임이 나옵니다.
4. 이 주소를 `core-duel/server.json`의 `url`에 넣으면 GitHub Pages 사이트도 그 서버를 자동으로 씁니다.

무료 플랜(`plan: free`, `disk` 블록 삭제)도 되지만 15분 동안 접속이 없으면 잠들고(다시 깨는 데 약 1분), 잠들 때 계정·전적 저장 파일이 지워집니다.

### 방법 2: Oracle Cloud Always Free (무료로 계속 켜 둠, 설정이 조금 많음)

1. https://www.oracle.com/cloud/free/ 에 가입합니다(카드 인증이 필요하지만 무료 범위에서는 청구되지 않습니다). 홈 리전은 서울(South Korea Central)을 고르세요.
2. Compute → Instances → Create instance: 이미지 Ubuntu 24.04, 셰이프 `VM.Standard.E2.1.Micro`(Always Free) 또는 `VM.Standard.A1.Flex` 1 OCPU / 6GB.
3. 인스턴스의 Virtual Cloud Network → Security List에 TCP 80, 443 인바운드 규칙을 추가합니다.
4. SSH로 접속해 한 줄 실행: `curl -fsSL https://echshard.github.io/core-duel/source/deploy/vm-setup.sh | sudo bash`
5. 마지막에 나오는 `https://<IP>.sslip.io` 주소가 서버 주소입니다. 같은 명령을 다시 실행하면 최신 코드로 업데이트됩니다.

### 내 컴퓨터에서

```bash
pnpm start                      # 클라이언트를 빌드하고 서버가 같은 주소에서 함께 내려줌 (기본 포트 3001)
```

| 명령 | 하는 일 |
| --- | --- |
| `pnpm dev` | 카드 DB 생성 후 서버와 클라이언트 개발 모드 |
| `pnpm start` | 배포 모드: 빌드 후 서버 실행 |
| `pnpm test` | 카드 데이터, 덱 검증, 규칙·무효·카드 효과 시나리오 테스트 |
| `pnpm test:fuzz` | 무작위 대전 100판으로 스크립트 오류·멈춤 찾기 |
| `pnpm test:e2e` | 서버를 띄운 상태에서 두 봇이 룸→가위바위보→듀얼→재접속→항복까지 진행 |
| `pnpm typecheck` | 타입 검사 |

| 환경 변수 | 기본값 | 설명 |
| --- | --- | --- |
| `PORT` | 3001 | 서버 포트 |
| `DB_FILE` | `data/core-duel.db` | 계정, 덱, 전적 저장 파일 |

## 설정 파일

| 파일 | 내용 |
| --- | --- |
| `config/timers.json` | 행동 제한 90초(초과 1회 경고, 2회째 패배), 응답 제한 30초(초과 시 소극적 자동 선택), 가위바위보 20초, 재접속 유예 60초 |
| `config/banlist.json` | 금지/제한 리스트 (카드 id → 허용 장수). 서버가 매칭 때 검사합니다 |

## 폴더

```text
apps/client/          로비, 덱 편집, 듀얼 화면 (React + TypeScript + Vite)
apps/server/          HTTP API + WebSocket, 계정/덱/전적(SQLite), 매칭, 서버 권위 듀얼
packages/cards/       카드 원문, 메타데이터, 생성된 cards.json, 카드별 Lua 스크립트(lua/c<id>.lua, 공통 orika.lua)
packages/engine/      ocgcore 세션 어댑터: 메시지 → 한국어 로그/선택지, 숨김 정보 필터, 응답 검증
packages/shared/      덱 검증, 덱 코드, 필터/정렬
```

## 서버가 지키는 것

- 상대 패, 덱 순서, 뒷면 카드 정보는 클라이언트로 보내지 않습니다. 각 플레이어에게 그 사람이 볼 수 있는 상태만 따로 만들어 보냅니다.
- 클라이언트는 ‘몇 번 선택지를 골랐다’만 보냅니다. 서버가 현재 선택지 번호, 개수, 합계 조건을 검사하고 엔진이 한 번 더 판정합니다. 지난 선택지에 대한 응답은 무시합니다.
- 덱은 매칭 때 서버에 저장된 덱으로 다시 검증합니다. 메시지는 16KB, 초당 20개로 제한합니다.
- 대전마다 시드와 응답 기록, 한국어 로그를 저장합니다(리플레이 재현용).

## 카드 데이터

- 카드명과 효과 텍스트는 `source/orika.txt`에서 줄 번호로 그대로 잘라 옵니다. 직접 타이핑하지 않으므로 원문과 한 글자도 다르지 않으며, `pnpm test`가 이를 검사합니다.
- 카드를 추가하려면 정리본에 텍스트를 붙이고 `manifest.mjs`에 한 줄, `packages/cards/lua/c<id>.lua`에 효과 스크립트를 추가한 뒤 `pnpm cards:build`를 실행합니다.
- 테마 코드: BS `0xb51`, 코어 `0xb52`, DH `0xd41`, 확격보 `0xc31`.

## 라이선스

듀얼 엔진으로 EDOPro ocgcore(AGPL-3.0 이상)를 쓰므로 이 프로젝트도 AGPL-3.0-or-later입니다 (`LICENSE`). 서버를 공개 운영하면 접속자에게 소스를 제공해야 하며, 이 저장소 공개로 충족됩니다.

| 구성 요소 | 라이선스 |
| --- | --- |
| EDOPro ocgcore (ocgcore-wasm에 포함된 엔진) | AGPL-3.0-or-later |
| ocgcore-wasm (WASM 래퍼) | MIT |
| ProjectIgnis CardScripts 공용 라이브러리 (`packages/engine/lua/lib`) | AGPL-3.0-or-later |
| React, React DOM, Vite, Vitest | MIT |
| ws | MIT |
| tsx | MIT |
| TypeScript | Apache-2.0 |
| Pretendard (웹폰트, CDN) | SIL OFL 1.1 |
| Nanum Myeongjo (웹폰트, Google Fonts) | SIL OFL 1.1 |
