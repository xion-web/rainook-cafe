# RAINOOK (레이누크) 홈페이지

부천 상동시장 골목 안 정원 카페 **RAINOOK(레이누크)**의 반응형 공식 안내 페이지입니다.

## 쉬운 관리 방법
- **공지 문구 / 휴무 안내 / 겨울 눈사람 멘트** 변경: `cafe-config.js` 한 파일만 열어서 수정 후 Commit 하세요. (10~20초 내 자동 재배포)
- **메뉴·가격·영업시간** 변경: `index.html`의 해당 텍스트를 수정하세요.
- **사진 교체**: `photos/` 폴더에 같은 파일명으로 덮어쓰기하세요.

## 보안 설정 요약
- API 키·비밀번호·개인정보 없음 (정적 안내 페이지 + 공개 기상 데이터 프록시)
- `vercel.json` 보안 헤더 적용: `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`
- `/api/weather`: `GET/HEAD`만 허용, 동일 출처 전용(외부 `*` CORS 제거), 6초 타임아웃, 오류 스택 비노출
- **Private 저장소 권장**: 소스코드는 비공개로 두고, 실제 홈페이지 주소만 손님에게 공개할 수 있습니다.

## 구성
- `cafe-config.js`: 공지 배너·눈사람 설정(자주 바꾸는 항목)
- `index.html`: 모바일·PC 반응형 메뉴북, 공간 갤러리, 도보·주차 약도, 실시간 날씨 효과, 겨울 눈사람
- `photos/`: 실제 네이버 플레이스 메뉴판·업체 사진 25장(후보정 완료)
- `api/weather.js`: Vercel Serverless Function — 부천 상동(`37.489354, 126.763081`) 실시간 날씨 프록시 (10분 Edge 캐시)
- `vercel.json`: 보안 헤더 및 캐시 설정

## Vercel 배포
1. 이 저장소를 Vercel에 Import 합니다 (Framework Preset: **Other**).
2. 별도 빌드 명령이나 환경변수 없이 **Deploy** 하면 바로 배포됩니다.
3. 이후 `cafe-config.js`나 `index.html`을 수정해 `main` 브랜치에 push하면 자동 재배포됩니다.
