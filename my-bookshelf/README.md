# 나의 책장

프론트엔드 프레임워크 활용 14주차 최종 프로젝트입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000

```bash
npm run build
npm start
```

## 주요 주소

| 주소 | 내용 |
| --- | --- |
| / | 책 목록, 검색, 장르 탭, 추가/삭제, 읽음 상태, 별점 |
| /about | 책장 소개 |
| /books/1 | 책 상세 |
| /api/books | 전체 도서 API |
| /api/books?genre=it | IT 도서 API |

직접 추가한 책은 localStorage에만 저장되므로 상세 링크 대신 내가 추가 배지를 표시합니다.

## GitHub 및 Vercel 배포

GitHub에서 my-bookshelf 빈 저장소를 만든 뒤 프로젝트 폴더에서 실행합니다.

```bash
git init
git add .
git commit -m "Complete my bookshelf"
git branch -M main
git remote add origin https://github.com/내아이디/my-bookshelf.git
git push -u origin main
```

Vercel에 GitHub 계정으로 로그인하여 Add New > Project에서 저장소를 Import하고 Deploy합니다.
