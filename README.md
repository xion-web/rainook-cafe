# RAINOOK (레이누크) 홈페이지

부천 상동시장 골목 안 정원 카페 **RAINOOK(레이누크)**의 반응형 공식 안내 페이지입니다.

## 구성
- `index.html`: 모바일·PC 반응형 메뉴북, 공간 갤러리, 도보·주차 약도, 실시간 날씨 효과(눈·비·맑음·흐림), 겨울 눈사람 캐릭터
- `photos/`: 실제 네이버 플레이스 메뉴판·업체 사진(후보정 완료) 및 메뉴판 원본
- `api/weather.js`: Vercel Serverless Function — 부천 상동(`37.489354, 126.763081`) 실시간 날씨 프록시 (10분 Edge 캐시)
- `vercel.json`: 이미지 장기 캐시 및 API 캐시 헤더 설정

## Vercel 배포
1. 이 저장소를 Vercel에 Import 합니다 (Framework Preset: **Other**).
2. 별도 빌드 명령이나 환경변수 없이 **Deploy** 하면 바로 배포됩니다.
3. 이후 `index.html`이나 `photos/`를 수정해 `main` 브랜치에 push하면 자동 재배포됩니다.
