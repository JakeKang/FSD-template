# 배포/운영 가이드

이 문서는 FSD 템플릿을 다양한 환경에 배포하고 운영하는 방법을 다룹니다.

## 빌드 산출물

- 명령: `pnpm build`
- 출력: `dist/` (정적 파일)

## 정적 호스팅(권장)

- Vercel/Netlify: 프로젝트 연결 후 빌드 명령 `pnpm build`, 출력 디렉터리 `dist`
- S3 + CloudFront: `dist/` 업로드 → 캐시 무효화 설정
- Nginx: `root dist; try_files $uri /index.html;` 로 SPA 라우팅 처리

## 환경변수

- Vite 규칙: `VITE_` 접두사의 변수를 사용합니다.
- 예: `.env`, `.env.production`

```
VITE_API_URL=https://api.example.com
```

- 사용: `import.meta.env.VITE_API_URL`

## 캐시 전략

- 정적 파일: 해시 기반 파일명으로 장기 캐시 가능
- HTML: 짧은 캐시 혹은 no-cache 권장

## 모니터링/로그

- 프론트: Web Vitals, Sentry 등 도입 검토
- 네트워크: status 페이지/헬스체크

## CI/CD 예시 (GitHub Actions)

```
name: build
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - run: pnpm install
      - run: pnpm build
      - uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist
```

## 라우팅 주의

- SPA는 서버가 모든 경로를 `index.html`로 포워딩해야 합니다.
- 배포 플랫폼에 따라 404/rewrites 설정 필요.
