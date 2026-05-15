### 첫 세팅 후 알게 된 것

---

## 1챕터 — `index.md` + `01-installation.md`

### Next.js가 뭔지

- React 프레임워크. React가 Java면 Next.js는 Spring Boot 같은 관계.
- 라우팅, 번들링, SSR, 캐싱을 한 묶음으로 제공.

### 두 라우터: App Router vs Pages Router

- **Pages Router**: 옛날 방식 (`pages/index.tsx` → `/`)
- **App Router**: 신버전 (`app/page.tsx` → `/`). React Server Components 쓰려고 새로 만든 것.
- 이 프로젝트는 **App Router** (`src/app/`).
- 구글 검색하면 두 방식 답이 섞여 나옴. **App Router 답인지 확인하고 보기.**

### React 버전 처리 차이

- App Router → Next.js 내부에 React canary가 박혀 있음. `package.json`의 react는 도구 호환용.
- Pages Router → `package.json`의 React 버전 그대로 사용.

### `package.json` 스크립트

- `next dev`: 개발 서버 (Turbopack이 기본 번들러)
- `next build`: 프로덕션 빌드
- `next start`: 프로덕션 서버
- `eslint`: 린팅. **Next.js 16부터 `next build`가 lint 자동 실행 안 함**, 따로 돌려야 함.

### 파일 시스템 라우팅 기본

- 폴더 이름 = URL 경로.
- `layout.tsx` = 페이지를 감싸는 껍데기. 루트 레이아웃은 **필수**이며 `<html>`/`<body>`를 여기서만 작성.
- `page.tsx` = 그 경로의 본문. `children`으로 layout 안에 끼워 넣음.

### `src/` 폴더는 선택사항

- 코드와 설정 파일 분리용. 이 프로젝트는 `src/app/` 사용.

### TypeScript import alias (`tsconfig.json`)

```json
"paths": { "@/*": ["./src/*"] }
```

- `@/components/Button` → `src/components/Button`. `../../../` 지옥 방지.

### 백엔드 개발자 시선 정리

| 보이는 것                       | 의미                              |
| ------------------------------- | --------------------------------- |
| `page.tsx`가 함수 하나만 export | 컨트롤러 메서드 한 개             |
| `<html>`을 코드에서 return      | 템플릿 엔진이 함수 안에 들어 있음 |
| `next/image`의 `Image`          | 최적화된 `<img>` 대체             |
| `metadata` export               | SEO용 `<title>`/`<meta>` 선언     |
| `children: React.ReactNode`     | 자식 페이지가 들어갈 슬롯         |

---

## 2챕터 — `02-project-structure.md`

### 핵심 한 줄

**폴더와 파일 이름이 곧 라우터다.** 라우트 등록 코드 없음. Spring의 `@GetMapping` 같은 게 없음.

### 최상위 폴더

| 폴더       | 역할                                         |
| ---------- | -------------------------------------------- |
| `src/app/` | App Router. 모든 라우팅의 출발점             |
| `public/`  | 정적 자산 (`public/x.png` → `/x.png`로 서빙) |
| `src/`     | 선택. 코드와 설정 분리용                     |

### 특수 파일 — 외워야 하는 것

| 파일            | 역할                        | 백엔드 비유         |
| --------------- | --------------------------- | ------------------- |
| `page.tsx`      | 그 경로의 본문 (URL 노출)   | 컨트롤러 메서드     |
| `layout.tsx`    | 자식 라우트를 감싸는 껍데기 | 공통 헤더 + 필터    |
| `loading.tsx`   | 로딩 중 UI                  | 스피너 자동 처리    |
| `error.tsx`     | 에러 UI                     | `@ControllerAdvice` |
| `not-found.tsx` | 404 UI                      | 404 핸들러          |
| `route.ts`      | **API 엔드포인트**          | REST 컨트롤러       |
| `template.tsx`  | layout인데 매번 재생성      | (드물게 씀)         |
| `default.tsx`   | parallel route 폴백         | (나중에)            |

**공개 조건**: `page.tsx` 또는 `route.ts`가 있어야 그 경로가 URL로 노출됨. 폴더만 있고 둘 다 없으면 접근 불가.

### 폴더 = URL 세그먼트

```
app/
  page.tsx                       → /
  blog/page.tsx                  → /blog
  blog/layout.tsx                → /blog/* 감싸는 레이아웃
  blog/authors/page.tsx          → /blog/authors
```

레이아웃은 **상속**됨. 부모 layout 안에 자식 layout이 또 들어감.

### 동적 라우트 — `[ ]` 대괄호

| 경로                        | URL 패턴             | 의미                           |
| --------------------------- | -------------------- | ------------------------------ |
| `blog/[slug]/page.tsx`      | `/blog/x`            | 단일 파라미터                  |
| `shop/[...slug]/page.tsx`   | `/shop/a/b/c`        | catch-all (다 잡음)            |
| `docs/[[...slug]]/page.tsx` | `/docs`, `/docs/x/y` | optional catch-all (없어도 됨) |

⚠️ **Next.js 15+부터 `params`는 Promise**. 옛날 예제처럼 `params.slug`로 바로 쓰면 깨짐.

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
}
```

### 정리용 컨벤션 (URL에 영향 X)

- **`(group)` 라우트 그룹** — 괄호로 감싼 폴더는 URL에서 빠짐. 같은 레벨에서 그룹별 레이아웃 분리할 때 사용.
  - `app/(marketing)/about/page.tsx` → `/about`
- **`_folder` 프라이빗 폴더** — 언더스코어로 시작하면 라우팅에서 완전 제외. 컴포넌트·헬퍼·타입 같은 보조 코드 둘 때.
  - `app/blog/_components/Post.tsx` → URL 없음
- **Colocation (인접 배치)**: `page.tsx`/`route.ts`가 아닌 파일은 어차피 라우트가 안 되므로 라우트 옆에 자유롭게 둬도 됨. 그래도 `_` 권장.

### 컴포넌트 렌더링 계층

```
layout
 └─ template
     └─ error (에러 바운더리)
         └─ loading (Suspense)
             └─ not-found
                 └─ page  ← 실제 본문
```

중첩 라우트면 부모 layout 안에 자식 layout이 또 들어감 — 마트료시카 구조.

**Partial Rendering**: 레이아웃을 안 건드리고 page만 갈아끼울 수 있음. 페이지 전환 시 layout은 그대로.

### Spring ↔ App Router 매핑 (컨닝페이퍼)

| Spring                      | Next.js                           |
| --------------------------- | --------------------------------- |
| `@Controller` 클래스        | `app/foo/page.tsx`                |
| `@GetMapping("/foo")`       | `app/foo/page.tsx` 존재           |
| `@PathVariable String slug` | `[slug]/page.tsx` + `params.slug` |
| `@RestController`           | `app/api/foo/route.ts`            |
| `@ControllerAdvice`         | `error.tsx`                       |
| 인터셉터/필터               | `layout.tsx` + `proxy.ts`         |
| 404 핸들러                  | `not-found.tsx`                   |

### 실습 메모

- `/about` 페이지: `src/app/about/page.tsx` 만들면 끝
- `/blog/[slug]`: `src/app/blog/[slug]/page.tsx`, `params`는 `Promise`로 받기
