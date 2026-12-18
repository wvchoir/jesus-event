# 월드비전 합창단 창작 칸타타 〈JESUS〉 특별 이벤트 랜딩페이지

## 파일 구성
```
index.html   페이지 내용 (공연 정보·가격·문구는 여기서 수정)
style.css    디자인 (색상은 맨 위 :root 변수)
script.js    기능 (맨 위 CONFIG: 구글폼 주소 / 포스터 경로 / 마감 시각)
images/
  poster.jpg   공식 포스터 원본
  people/      작곡가·지휘자·제작진 사진 (제공해주신 고화질 원본에서 4:5로 잘라 720×900으로 최적화)
  gallery/     합창단 활동 사진 3장
  og-share.jpg 카카오톡 등 공유 미리보기용 이미지
```

## 자주 하는 수정
| 바꾸고 싶은 것 | 위치 |
|---|---|
| 구글폼 주소 | `script.js` 맨 위 `formUrl` (현재 실제 응모 폼 연결됨) |
| 유튜브 영상 | `script.js` 맨 위 `videoId`, `videoWatchUrl` (세로 Shorts 9:16) |
| 영상 | 이벤트 안내 바로 위에서 접속 즉시 자동 재생(음소거 상태, 팝업 없음). 영상 ID는 `videoId` |
| 응모 시작·마감 시각 | `script.js` 맨 위 `applyStart` / `applyEnd` (한국 시간 +09:00) |
| 시작 전·마감 후 안내 문구 | `script.js` 맨 위 `messageBefore` / `messageClosed` |
| 포스터 교체 | `images/poster.jpg` 를 같은 이름으로 덮어쓰기 (또는 `posterPath` 수정) |
| 출연진 사진 (김동현 배우 등) | `index.html` 의 "출연진 및 제작진" 영역 주석 참고 |
| 스태프 소개글(약력) 추가 | `index.html` 의 "작곡가 및 제작진 소개" 영역 주석 참고 |
| 스태프·활동 사진 교체 | `images/people/`, `images/gallery/` 의 파일을 같은 이름으로 덮어쓰기 |
| PROGRAM 곡명 | `index.html` 의 `id="program"` 영역 |
| 가격·날짜 문구 | `index.html` 해당 섹션 |

> 구글폼 주소는 한 번만 넣으면 페이지의 모든 "이벤트 응모하기" 버튼(4곳 + 모바일 하단 고정 버튼)에 적용됩니다.
> 할인 예매 링크는 페이지에 넣지 않습니다. 당첨자 문자로만 보내세요.

## 추가된 공연 소개 섹션 (페이지 순서)
공연 소개 → 영상 「사랑의 이야기」 → **PROGRAM** → **작곡가 및 제작진 소개** → 출연진 및 제작진 → **월드비전 합창단** → **합창단 활동 사진** → 공연 정보 → 이벤트 신청
- 공연 소개: 기존 원문은 그대로 두고, 원문에 나오는 세 개의 주제(예수의 탄생 / 고난과 부활 / 영광)를 보여 주는 띠를 아래에 추가
- PROGRAM: 상세페이지의 3개 파트, 13곡 곡명
- 작곡가 및 제작진 소개: 지혜정(작곡가), 안지선(연출), 임유정(안무가), 연주반 음악교사 3명(이은혜, 선다운, 한희숙), 강남반·강서반·여의도반 음악교사 7명
- 월드비전 합창단: 연주반·강남반·강서반·여의도반 구성, "A Voice for the Voiceless" 문구, 신입단원 모집 문의
- 합창단 활동 사진: 3장

### 확인이 필요한 부분
- 상세페이지 이미지가 가로 435px의 저해상도라, 이름·직함·곡명은 눈으로 판독했습니다. 게시 전에 **철자를 원본과 한 번 대조**해 주세요. (특히 곡명 「내게 가장 귀한것」「가상 칠언」)
- 약력 글씨는 판독이 어려워 넣지 않았습니다. 텍스트를 주시면 넣을 수 있습니다.
- 사진은 같은 이유로 해상도가 낮습니다. 원본 사진 파일로 교체하면 훨씬 선명해집니다.
- 단원 어린이의 개별 증명사진·이름은 개인정보 보호를 위해 넣지 않았습니다.

---

## GitHub Pages 배포 (처음 하는 분용)

### 1. GitHub 가입·로그인
https://github.com 에서 계정을 만듭니다. 기관용 계정을 쓰면 좋습니다. 계정 이름이 사이트 주소에 들어갑니다.

### 2. 저장소(Repository) 만들기
1. 오른쪽 위 **+** → **New repository**
2. Repository name: 영문 소문자로 예) `jesus-event` (이 이름이 주소 끝에 붙습니다)
3. **Public** 선택 (무료 GitHub Pages는 Public 저장소가 필요합니다)
4. **Create repository** 클릭

### 3. 파일 올리기
1. 새로 만든 저장소 화면에서 **uploading an existing file** 링크 클릭
2. 이 폴더 안의 **index.html, style.css, script.js, images 폴더**를 끌어다 놓기
   (zip을 먼저 풀고, 폴더 안의 파일들을 올려야 합니다. 압축 파일째로 올리면 안 됩니다.)
3. 아래쪽 **Commit changes** 클릭

### 4. Pages 켜기
1. 저장소 상단 **Settings** → 왼쪽 **Pages**
2. Build and deployment → Source: **Deploy from a branch**
3. Branch: **main** / 폴더 **/ (root)** 선택 → **Save**
4. 1~2분 뒤 같은 화면 위에 주소가 나타납니다.
   `https://wvchoir.github.io/jesus-event/`

### 5. 구글폼·영상 주소 바꾸기 (필요할 때만)
구글폼과 유튜브 영상은 이미 연결되어 있습니다. 바꿀 일이 있으면:
1. 저장소에서 `script.js` 클릭 → 연필(✏️) 아이콘
2. 맨 위 `formUrl` 또는 `videoId` 수정
3. **Commit changes** → 1~2분 뒤 반영 (안 보이면 새로고침/Ctrl+Shift+R)

### 6. 공유 미리보기(카카오톡 등) 설정 — 배포 후 꼭 하세요
`index.html` 맨 위(`<head>` 안)에 **★ 공유 미리보기 설정 ★** 주석이 달린 블록이 있습니다.
거기서 아래 **3줄**의 `https://wvchoir.github.io/jesus-event/` 부분만 실제 주소로 바꾸면 됩니다.

```html
<meta property="og:url"   content="https://wvchoir.github.io/jesus-event/">
<meta property="og:image" content="https://wvchoir.github.io/jesus-event/images/og-share.jpg">
<meta name="twitter:image" content="https://wvchoir.github.io/jesus-event/images/og-share.jpg">
```
예) 주소가 `https://wvchoir.github.io/jesus-event/` 라면 → `https://wvchoir.github.io/jesus-event/images/og-share.jpg`

- 반드시 `https://` 로 시작하는 전체 주소여야 합니다. `images/…` 처럼 짧게 쓰면 카카오톡에 이미지가 나오지 않습니다.
- `images/og-share.jpg` 는 공유용 이미지(1200×630)입니다. 포스터 원본을 자르거나 바꾸지 않고, 비율 그대로 가운데 배치해서 카카오톡에서 잘리지 않게 만든 것입니다. 포스터 파일을 그대로 쓰고 싶으면 `og-share.jpg` 를 `poster.jpg` 로 바꾸세요.
- 카카오톡은 한 번 보여 준 미리보기를 기억(캐시)합니다. 주소를 고친 뒤에도 예전 모습이 나오면 카카오 개발자 사이트의 **공유 디버거**에 사이트 주소를 넣고 "초기화"를 눌러 주세요.

### 마지막 점검
- 폰과 PC에서 주소를 열어 버튼 4곳이 구글폼으로 이동하는지 확인
- 「사랑의 이야기」 영상이 접속하면 자동 재생(음소거)되고, 화면을 처음 터치·클릭하면 소리가 켜지는지 확인
- 구글폼 응답 설정이 "링크가 있는 모든 사용자 응답 가능"인지 확인

## 참고
- 응모 기간은 **한국 시간** 기준으로 자동 전환됩니다. 접속자가 어느 나라·시간대에 있든 같은 순간에 바뀝니다.
  - 접속 즉시: 모든 응모 버튼이 구글폼으로 연결(새 창), 마감까지 카운트다운 표시. (`applyStart` 를 비워 두었기 때문이며, 시작 전 잠금이 필요하면 `applyStart` 에 시각을 넣으면 "12월 21일부터 응모하실 수 있습니다" 문구가 다시 사용됩니다)
  - 2026-12-31 23:59:59 이후: 모든 응모 버튼 비활성화, "이벤트가 마감되었습니다" 표시
- 접속자 기기의 날짜·시각 설정이 틀리면 전환 시점이 어긋날 수 있습니다. 또 이 제한은 페이지 버튼에만 적용되므로, 구글폼 주소를 직접 아는 사람은 기간 밖에도 열 수 있습니다. 실제 접수 시작·마감은 구글폼의 "응답 받기" 설정으로도 맞춰 주세요.
- 글꼴(Noto Serif KR, Noto Sans KR, Cormorant Garamond)은 Google Fonts 무료 글꼴로, 연결되지 않으면 기기 기본 글꼴로 대체됩니다.
