# 정보보호개론 · 시험 준비실

정보보호개론의 핵심 개념과 계산을 익히는 학습 사이트입니다. 이해한 내용을 서술형 답안으로 써 보고, 풀이와 채점 기준으로 확인할 수 있습니다.

- 사이트: https://o3oc4t.github.io/infosec-study/ (로그인 없이 접속)
- GitHub: https://github.com/o3oC4T/infosec-study (공개 저장소)

첫 화면에서 **15단원**과 **CRT 계산 · 키 전달 순서 · 위조 유형 구분**이 보이면 최신 기말 범위입니다. 13단원이 보이면 [기말 15단원 바로가기](https://o3oc4t.github.io/infosec-study//#/home)를 열어 주세요. 기존 답안과 진도는 같은 브라우저에 유지됩니다. 사이트 데이터를 삭제하면 저장한 기록도 사라집니다.

## 학습 구성

[계산 그림 풀이](https://o3oc4t.github.io/infosec-study/final-15/#/visual)에서 예제와 최종 모의고사 숫자를 단계별로 확인합니다. [CRT](https://o3oc4t.github.io/infosec-study/final-15/#/study/crt)는 복호화와 서명을 전환할 수 있습니다. [ECC](https://o3oc4t.github.io/infosec-study/final-15/#/study/ecc)는 덧셈과 두 배를 나란히 보여 줍니다.

[기말 벼락치기](https://o3oc4t.github.io/infosec-study/cram/#/cram)에서는 최종 모고의 서술형 21문항을 쉬운 순서로 한 문제씩 연습합니다. 직접 쓴 답을 모범 답안과 채점 기준에 비춰 보고, 헷갈리는 문제는 다시 보기에 모아 둘 수 있습니다. 빠른 풀이는 가릴 수 있습니다. 요약 노트와 ‘기억했어요’ 체크를 공유하고 연습 답안은 모고 답안과 따로 보관합니다.

첫 화면에 기말 8–10장의 단원 목록과 전체 공식표, 5문제 풀기, 최종 준비실 바로가기가 있습니다. 단원 이름을 누르면 개념 설명이 열립니다. 각 단원 옆에서 공식 연습과 문제 풀이를 바로 시작할 수 있습니다. 상단의 중간·기말 버튼으로 시험 범위를 바꿉니다.

- [단원 공부](https://o3oc4t.github.io/infosec-study/#/study)에서는 CRT와 오일러 φ, 소수 판정, 공개키와 세션 키 분배, Knapsack, RSA와 OAEP, 디피–헬먼과 인증, ElGamal, ECC, 전자서명을 15개 단원으로 공부합니다.
- [공식 연습실](https://o3oc4t.github.io/infosec-study/#/lab)에서는 먼저 식을 적고 단계별로 가린 답을 확인합니다. [CRT](https://o3oc4t.github.io/infosec-study/#/lab/crt), DH, ElGamal, ECC는 중간 계산값을 바로 채점하고 [서명 사례](https://o3oc4t.github.io/infosec-study/#/lab/forgery)는 공격 방법과 위조 목적을 나누어 판별합니다. [전체 공식표](https://o3oc4t.github.io/infosec-study/#/lab/all)는 인쇄할 수 있습니다. 연습 칸의 내용은 화면을 나갈 때 지워집니다.
- [기말 모의고사](https://o3oc4t.github.io/infosec-study/#/exam)는 63문항 중 21개 유형에서 한 문항씩 뽑습니다. 8장 5문항, 9장 10문항, 10장 6문항으로 연습합니다. 단원별 연습과 빠른 점검도 지원합니다.
- [중간고사](https://o3oc4t.github.io/infosec-study/?term=mid#/home)에는 핵심 9단원과 보충 2단원, 63문항, AES·GF·DES 계산 연습이 있습니다.
- 두 범위의 진도와 답안은 별도로 보관합니다. 3시간·3일·7일 플랜, 오답 복습, 북마크와 메모, 백업·복원을 지원합니다.
- [기말 최종 준비실](https://o3oc4t.github.io/infosec-study/#/final)은 누구나 바로 열 수 있습니다. 15개 핵심 항목과 별도로 만든 고정 21문항 한 회분을 제공합니다.

모의고사는 기본 60분이며 30분·90분·시간 제한 없음도 선택할 수 있습니다. 문항 수와 배분은 자가점검용 연습 설정입니다.

## 실행

Node.js 22 이상에서 실행합니다. 사이트 런타임에는 외부 라이브러리나 빌드 과정이 없습니다.

```bash
npm run dev
```

http://127.0.0.1:4173 에 접속합니다. `PORT=8080 npm run dev`로 포트를 바꿀 수 있습니다. ES 모듈을 사용하므로 `index.html`을 파일로 더블클릭하기보다 HTTP 서버를 사용합니다.

`dist/`를 일반 정적 호스팅의 루트로 제공해도 됩니다. 모든 자산은 상대경로이고 화면 이동은 해시 라우팅이므로 하위 경로에서도 실행할 수 있습니다. `.openai/hosting.json`은 현재 Sites 프로젝트의 식별자이며 다른 사이트로 복제할 때 재사용하지 않습니다.

## GitHub Pages 배포

`main` 브랜치에 푸시하면 `.github/workflows/check.yml`이 계산·상태 테스트를 실행하고 `npm run build:pages`로 배포 파일을 만듭니다. 브라우저에서 이 빌드를 검증한 뒤 `.artifacts/pages/`를 GitHub Pages로 배포합니다.

기본 주소와 `final-15/`는 콘텐츠 해시가 포함된 같은 경로에서 스크립트, 스타일, 단원, 문제를 읽습니다. 배포용 빌드는 기존 탭에서 사용하는 파일 경로도 유지합니다. 로컬에서는 빌드 후 `SERVE_PAGES=1 npm run dev`로 확인합니다. PR에서는 테스트만 실행합니다. 저장소의 **Actions → Verify and deploy study site**에서 배포 결과를 확인하거나 수동 실행할 수 있습니다.

제출한 시험은 **모의고사 → 나의 시험 기록**에서 다시 볼 수 있습니다. **오답 노트 → 학습 기록 보관하기**에서 백업을 내려받거나 다른 기기의 기록을 가져옵니다.

## 최종 준비실

**기말**은 `#/final`에서 요약과 시험을 한 화면에 보여 줍니다. 항목을 펼치면 단계별 공식을 확인할 수 있습니다. 시간을 고르고 **최종 모의고사 시작**을 누르면 21문항을 순서대로 풉니다. 공개 자료는 `dist/final.json`에 있습니다.

새 기말 답안과 자가채점 결과는 현재 브라우저의 `infosec-semester-final-progress-v3`에 잠금 없이 저장합니다. 같은 브라우저 프로필을 사용하는 다른 사람도 볼 수 있습니다. [이전 기말 준비실](https://o3oc4t.github.io/infosec-study/?term=previous#/final)은 변경 전 21문항과 그때의 답안을 엽니다. 암호화된 기록만 남아 있으면 이전 기말 준비실에서 **이전에 암호화해 둔 답안 가져오기**를 펼쳐 이전 비밀번호로 복원할 수 있습니다. 이전 기록은 그대로 유지합니다.

**중간고사**는 [기존 최종 페이지](https://o3oc4t.github.io/infosec-study/?term=mid#/final)에서 비밀번호로 엽니다. 페이지를 나가거나 새로고침하면 다시 잠깁니다. 내용은 `dist/midterm.enc.json`에, 답안은 브라우저의 `infosec-final-progress-v1`에 암호화해 보관합니다. 중간고사 자료를 갱신할 때는 `node scripts/encrypt-final.mjs <저장소 밖 원본 경로> mid`를 실행하고 비밀번호를 표준 입력으로 전달합니다. 비밀번호와 중간고사 원본은 커밋하지 않습니다.

두 시험 모두 최종 답안은 일반 모의고사 기록과 JSON 백업에서 제외됩니다. 다시 풀기를 확정하면 해당 시험의 최종 답안과 점수가 초기화됩니다.

## 검증

```bash
npm ci
npm run check
npx playwright install --with-deps chromium
npm run test:e2e
```

- AES의 알려진 중간값, 전체 암호화의 Node/OpenSSL 대조, GF 비영 원소의 역원, DES S-box 검증
- 시험 구성 비율·중복 방지, 채점과 최근 오답, 백업 데이터 검증
- 데스크톱과 모바일 브라우저에서 탐색·검색·진도 저장·답안 복구·제출·채점·재시험·시간 종료·백업 복원·계산기 검증

## 저장과 채점

- 서버에 답안을 전송하지 않습니다. 일반 학습 데이터는 브라우저의 `localStorage`에 저장합니다. 기말은 `infosec-study-semester-v2`, 중간은 `infosec-study-v1`을 사용합니다. 이전 기말 백업은 [이전 기말 오답 노트](https://o3oc4t.github.io/infosec-study/?term=previous#/review)에서, 중간 백업은 중간 범위에서 가져옵니다.
- 제출 기록은 최근 20회 보관합니다. 브라우저·기기·호스팅 주소가 바뀌면 JSON 백업을 가져와야 합니다.
- 타이머는 절대 종료 시각으로 저장되며 다른 화면·탭으로 이동해도 멈추지 않습니다. 탭을 닫은 동안 시간이 끝났으면 다시 열 때 저장된 답안을 제출합니다.
- 제출 전에는 화면에서 해설을 숨깁니다. 정적 학습 도구이므로 감독용 시험이나 정답 은닉 시스템으로 사용하지 않습니다.
- 비어 있는 답안은 0점입니다. 작성한 답안은 기준별 자가채점 전까지 미채점입니다. 모든 문항은 동일 비중이며 문항 내 각 기준도 동일 비중입니다.
- 채점한 최근 답안이 모든 기준을 충족하면 해당 문항은 오답 목록에서 빠집니다. 북마크는 직접 해제할 때까지 유지됩니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `dist/content.js` | 단원, 학습 플랜, 모의고사 구성 |
| `dist/questions.js` | 중간 문제은행과 공통 출제·자가채점 계산 |
| `dist/term.js` | 시험 범위 선택 |
| `dist/semester.js`, `dist/semester-questions.js` | 기말 개념·계획과 문제은행 |
| `dist/formula-lab.js`, `dist/formula-text.js` | 단계별 공식 연습과 인쇄 |
| `dist/practice.js` | 단계별 자동 채점과 키 흐름 |
| `dist/previous/` | 이전 기말 기록에 대응하는 기존 단원과 문제 |
| `dist/crypto.js` | 교육용 AES·GF·S-box 변환 |
| `dist/store.js` | 학습 상태, 백업 검증, 오답 결정 |
| `dist/app.js` | 화면과 상호작용 |
| `dist/final.js` | 최종 요약·시험·결과 화면과 기록 복원 |
| `dist/final-model.js` | 최종 시험 구성·기록 검증과 채점 |
| `dist/final-vault.js` | 중간고사 자료와 답안의 암호화·복호화, 기존 기말 답안 복원 |
| `dist/final.json` | 공개된 기말 요약·문항·해설 |
| `dist/midterm.enc.json` | 암호화된 중간고사 최종 페이지 내용 |
| `dist/style.css`, `dist/layout.css`, `dist/semester.css`, `dist/final.css` | 반응형 화면과 인쇄 스타일 |
| `tests/` | 계산·상태·브라우저 검증 |

계산 코드는 학습을 위한 예제입니다. 민감한 데이터를 암호화하는 제품용 라이브러리를 대신하지 않습니다.
