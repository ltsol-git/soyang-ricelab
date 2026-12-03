# 소양라이스랩 홈페이지 (SOYANG RICELAB)

춘천 쌀로 빚은 생막걸리와 그 막걸리로 3일 발효한 대왕술빵, 소양라이스랩 브랜드 사이트입니다.
결제 기능이 없는 정적 사이트로, GitHub Pages에서 무료로 호스팅합니다.

## 페이지

| 파일 | 페이지 | 내용 |
|---|---|---|
| `index.html` | 홈 | 대표 제품 6종, 브랜드 스토리(쌀→막걸리→술빵), 소양댐점 안내 |
| `product.html` | 제품 | 술빵 4종(주문 문의) · 막걸리 3종(스토어 연결) · 세트/선물 |
| `menu.html` | 메뉴 | 매장 메뉴판 기준 전체 메뉴와 가격 |
| `contact.html` | 문의 | 술빵 단체·기관 주문, B2B 납품, 협업 문의 폼 |
| `images/` | 이미지 | 제품 누끼(1000×1000, 흰 배경), 로고 |

## 오픈 전에 채워야 할 것

- [ ] 막걸리 스토어 주소: 모든 페이지의 `href="#store"`를 실제 주소로 바꾸기
- [ ] 인스타그램 주소: `href="#instagram"`
- [ ] 문의 폼 받는 곳: `contact.html`의 `<form action="#">`를 Formspree 주소로 바꾸기
- [ ] 푸터: 사업자등록번호, 통신판매업 신고번호, 전화, 이메일 (`[ ]` 표시)
- [ ] 매장 사진, 주차 안내, 네이버 지도 링크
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
가격이 바뀌면 `menu.html`과 `product.html`의 숫자만 바꾸면 됩니다.

## 디자인 규칙

- 배경 흰색 `#FFFFFF`, 포인트 그린 `#45BC56`(로고), 글자 `#1B1818`
- 그린은 버튼·밑줄·하이라이트에만. 흰 배경 위 그린 글씨는 읽기 어려워서 쓰지 않음
- 제목: Anton(영문) / Black Han Sans(한글), 본문: Noto Sans KR
- 제품 사진은 모두 흰 배경 누끼, 1000×1000 정사각형, 같은 여백

나중에 아임웹으로 옮길 때는 [`IMWEB.md`](IMWEB.md)를 보세요.
