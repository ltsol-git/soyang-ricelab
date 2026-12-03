# 소양라이스랩 홈페이지 (SOYANG RICELAB)

춘천 쌀로 빚은 생막걸리와 그 막걸리로 3일 발효한 대왕술빵, 소양라이스랩 브랜드 사이트입니다.
결제 기능이 없는 정적 사이트로, GitHub Pages에서 무료로 호스팅합니다.

## 페이지 (카멜커피식 구조)

| 파일 | 페이지 | 내용 |
|---|---|---|
| `index.html` | HOME | 첫 화면 문구 + 가로로 흐르는 제품 줄, 아래로 사진과 짧은 멘트 |
| `about.html` | ABOUT | 우리 이야기 · 소양주조 · 소양라이스랩 · 과정 · 매장(LOCATION) · 회사 정보 · 프로젝트 · 인스타그램 |
| `menu.html` | MENU | 술빵 · 막걸리 · 세트(사진 그리드, 번호) + 그 외 메뉴(글 목록) |
| `contact.html` | CONTACT | 구매·단체·납품·협업 문의 폼 (메뉴에서 고른 술빵 이름 자동 입력) |
| `assets/style.css` | 공통 스타일 | 흑백 기본, 그린은 롤오버·활성·포커스에만 |
| `assets/site.js` | 공통 스크립트 | 모바일 메뉴, COMPANY 패널, 분류 필터, 문의 폼, 페이드인 |

## 오픈 전에 채워야 할 것

- [x] 막걸리 스토어: https://smartstore.naver.com/soyangbrewery (새 탭)
- [ ] 제품별 스마트스토어 상품 주소 (공지천 6°, 감자生막걸리, 현재 10도, 3종 세트, 선물세트) — 지금은 스토어 첫 화면으로 연결
- [x] 인스타그램: https://www.instagram.com/s.rice_lab/
- [ ] 문의 폼 받는 곳: `contact.html`의 `<form action="#">`를 Formspree 등 주소로 바꾸기 (지금은 '준비 중' 안내만 표시)
- [ ] 네이버 지도 · 카카오맵 링크 (`#naver-map`, `#kakao-map`, ABOUT 페이지)
- [ ] COMPANY 패널 사업자 정보 (모든 페이지 하단 COMPANY 버튼)
- [ ] 프로젝트 6건 사진·기간·장소 (지금 기간은 임시값)
- [ ] 푸터: 사업자등록번호, 통신판매업 신고번호, 전화, 이메일 (`[ ]` 표시)
- [ ] 매장 사진, 대표 사진, 주차 안내, 네이버 지도 링크
- [ ] ABOUT 페이지 대표 소개·연혁 문구 확인 (IR 자료 기준으로 작성)
- [ ] 대왕술빵 러스크 · 현재 선물세트 사진, 공지천 6도 정식 누끼 사진(현재 임시)
- [ ] 술빵 발효 기간 표기 확인: 메뉴판 "3일 발효" ↔ IR 자료 "240시간"

## 배포 (GitHub Pages)

1. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/ (root)` → Save
2. 몇 분 뒤 `https://<계정>.github.io/<저장소>/` 에서 확인
3. 도메인 연결: Settings → Pages → Custom domain에 구매한 도메인 입력 후,
   카페24 도메인 관리 → DNS 설정에서
   - A 레코드 (호스트 비움 또는 `@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME (`www`): `<계정>.github.io`
   - 반영 후 **Enforce HTTPS** 체크
   - IP는 GitHub 공식 문서 "Managing a custom domain for your GitHub Pages site"에서 한 번 더 확인하세요.

## 수정 방법

GitHub에서 파일을 열고 ✏️(Edit) → 수정 → Commit changes. 몇 분 안에 사이트에 반영됩니다.
가격이 바뀌면 `menu.html`의 숫자만 바꾸면 됩니다. 새 프로젝트는 `about.html`의 Projects 목록에 `<article class="proj">` 블록을 하나 복사해 맨 앞에 넣으면 됩니다.

## 디자인 규칙

- 흰색 `#FFFFFF` · 아이보리 `#F7F5F0` · 검정 `#111111`
- 브랜드 그린 `#45BC56`은 메뉴 롤오버·활성, 버튼 롤오버, 카테고리 선택, 입력칸 포커스에만
- 모서리는 모두 직각, 그림자·라운드·그라데이션 없음
- 폰트: Pretendard (국·영문 공통). 다른 폰트 비교는 `fonts.html`
- 제품 사진은 모두 흰 배경 누끼, 1000×1000 정사각형, 같은 여백

나중에 아임웹으로 옮길 때는 [`IMWEB.md`](IMWEB.md)를 보세요.
