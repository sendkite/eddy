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

---

## 3챕터 — `03-layouts-and-pages.md`

### Page 기본 규칙

- `default export`여야 함 (named export 안 됨).
- 함수 이름은 자유. `Page`든 `BlogPost`든 상관없음.
- `async` 함수 가능 (Server Component라 가능 — 5챕터에서 다룸).

### Layout 핵심 특성

> **"Layouts preserve state, remain interactive, and do not rerender on navigation."**

- 페이지 이동 시 **layout은 다시 안 그려짐**. input 값, 스크롤, 사이드바 상태 유지.
- 서버 렌더링 기본값("매 요청마다 전체 다시")과 다른 부분.
- App Router는 **layout + page 분리해서 page만 갈아끼움** = **Partial Rendering**.
- 루트 레이아웃은 필수, `<html>`/`<body>`는 여기서만.

### Nested Layouts — 폴더 중첩 = layout 중첩

```
app/
  layout.tsx          ← RootLayout (모든 페이지)
  page.tsx            → /
  blog/
    layout.tsx        ← BlogLayout (/blog/* 만)
    page.tsx          → /blog
    [slug]/page.tsx   → /blog/:slug
```

`/blog/hello` 렌더링 시 마트료시카:

```
RootLayout
  └─ BlogLayout
       └─ [slug]/page
```

`/blog` → `/blog/hello` 이동하면 두 레이아웃은 그대로, 본문만 바뀜.

### Dynamic Segment + `params`

```tsx
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
}
```

- `params`는 **Promise** (Next.js 15+).
- 함수도 **`async`** 여야 함.

### `searchParams` — 쿼리스트링

```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { category, page } = await searchParams;
}
```

- `searchParams`도 **Promise**.
- 쓰는 순간 그 페이지는 **dynamic rendering**으로 전환 (빌드 시 미리 못 그림).

**언제 뭘 쓸까**

| 상황                            | 도구                                              |
| ------------------------------- | ------------------------------------------------- |
| 쿼리 기반으로 **DB 데이터 로드** | `searchParams` prop (Server Component)            |
| 클라이언트에서만 **필터링**     | `useSearchParams()` hook (Client Component)       |
| 이벤트 핸들러에서 한 번 읽기    | `new URLSearchParams(window.location.search)`     |

### `<Link>` — 페이지 이동의 정석

```tsx
import Link from 'next/link';
<Link href="/blog/hello">읽기</Link>;
```

`<a>` 대신 `<Link>`를 쓰는 이유:

- **Prefetching**: 화면에 보이는 링크의 페이지를 미리 다운로드 → 클릭 즉시 표시.
- **Client-side transition**: 전체 리로드 없이 본문만 갈아끼움 → **layout 보존**.

`<a href>`를 쓰면 전체 리로드 발생, layout이 다시 그려짐.

프로그래매틱 라우팅은 `useRouter()` 훅.

### `PageProps` / `LayoutProps` — 타입 자동 생성 (Next.js 16 신기능)

```tsx
// app/blog/[slug]/page.tsx
export default async function Page(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params; // slug: string 자동 추론
}
```

```tsx
// app/dashboard/layout.tsx
export default function Layout(props: LayoutProps<'/dashboard'>) {
  return <section>{props.children}</section>;
}
```

- **글로벌 타입**, import 불필요.
- `next dev` / `next build` / `next typegen` 실행 시 생성.
- 정적 라우트는 `params`가 `{}`.

### 백엔드 비유 (3챕터 추가분)

| 개념              | Spring 비유                                       |
| ----------------- | ------------------------------------------------- |
| Layout 보존       | 세션 유지하면서 응답 일부만 바꿈 (HTMX 느낌)      |
| `params` (Promise)| `@PathVariable`인데 비동기                        |
| `searchParams`    | `@RequestParam` (비동기)                          |
| `<Link>`          | prefetch + 부분 리렌더가 되는 똑똑한 `<a>`        |
| Dynamic rendering | 매 요청마다 서버에서 만듦                         |
| Static rendering  | 빌드 시점에 HTML 캐싱                             |

### 실습 메모 (3챕터)

- `src/app/blog/layout.tsx` — `/blog/*` 공통 헤더 (마운트 한 번, 페이지 이동 시 보존)
- `src/app/blog/page.tsx` — 목록 페이지, `<Link>`로 동적 라우트 진입
- `src/app/blog/[slug]/page.tsx` — `params` Promise 패턴 적용
- 확인 포인트: `/blog` → `/blog/hello` 이동 시 "📚 블로그" 헤더가 깜빡이지 않음. 새로고침하면 전체 리렌더.
