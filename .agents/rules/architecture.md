# Architecture

Cookii는 Vite, React, TypeScript로 웹을 먼저 개발합니다. 웹은 React Router 7 프레임워크 모드로 구성한 SPA이며, 소스에는 간소화된 FSD 구조를 적용합니다.

## Web Development

### 첫 실행

확인한 환경은 Node.js `v22.19.0`과 pnpm `v11.11.0`입니다. 저장소 루트에서 아래 명령을 실행합니다.

```powershell
pnpm install --frozen-lockfile
pnpm --filter web dev
```

루트에서 워크스페이스 의존성을 설치하면 Git 훅도 활성화됩니다. 브라우저에서 Vite가 터미널에 표시한 주소를 엽니다.

### 확인 명령

- `web/`에서 `pnpm lint`로 웹 소스와 Vite·React Router 설정을 검사합니다. 웹 명령과 커밋 훅은 루트의 ESLint 10 설정을 사용합니다.
- `web/`에서 `pnpm typecheck`로 라우트 타입을 생성하고 TypeScript 검사를 실행합니다.
- `web/`에서 `pnpm build`로 타입 검사와 배포용 빌드를 실행합니다. 빌드 결과는 `web/dist/client/`에서 확인합니다.

웹 빌드와 루트 ESLint 파서는 React Router 7과 `typescript-eslint`의 지원 범위에 맞춰 TypeScript 6.0.3을 사용합니다.

## Folder Structure

아래 트리에는 현재 파일과 개발할 때 사용할 배치 예시를 함께 표시합니다. 필요한 경우 폴더를 생성합니다.

```text
Cookii/
  web/
    components.json        # shadcn 컴포넌트와 유틸리티의 생성 경로
    react-router.config.ts # 앱 위치, 빌드 경로, SPA 설정
    src/
      app/
        root.tsx           # HTML 문서, 공통 Provider, 라우트가 렌더링되는 자리
        routes.ts          # URL과 라우트 모듈을 연결
        routes/
          home.tsx         # 예시 · 홈 화면을 렌더링하는 인덱스 라우트
        layouts/           # 여러 화면에 적용할 공통 레이아웃
        providers/         # 앱 공통 Provider를 분리할 때 사용
        styles/
          global.css       # Tailwind CSS, shadcn 테마, 전역 디자인 토큰
      features/
        save-recipe/       # 예시 · 레시피 저장 기능
          ui/              # 저장 버튼과 인터랙션
          model/           # 저장 요청, 훅, 상태, 기능 전용 타입
          lib/             # 저장 가능 여부 등 순수 계산·변환·검증
      shared/
        apis/              # 공통 Axios 클라이언트와 API 함수
        assets/            # 공통 이미지와 아이콘
          icons/
            index.ts       # 다른 레이어에서 사용할 공통 아이콘 목록
        constants/         # 여러 기능이 공유하는 상수
        hooks/             # 여러 기능이 공유하는 React 훅
        mocks/             # 공통 목 데이터와 테스트 요청 핸들러
        stores/            # 앱 전역에서 공유하는 Zustand 스토어
        types/             # 여러 기능이 공유하는 타입
        ui/
          button.tsx       # shadcn 공통 버튼
        lib/
          utils.ts         # shadcn 컴포넌트에서 쓰는 cn 유틸리티
  mobile/
    app.json               # Expo 앱 설정과 대상 플랫폼
    index.ts               # Expo에 앱 컴포넌트를 등록하는 진입점
    src/
      App.tsx              # Cookii 모바일 초기 화면
```

`web/`과 `mobile/`은 루트의 `pnpm-lock.yaml`을 공유합니다. PR 검사는 루트 명령으로 두 앱의 린트·타입 검사·빌드를 실행합니다. [모바일 구조, 실행 및 검사 방법](./mobile.md)

## Core Rules

### Layer Responsibilities

- `app/`은 앱 초기화, 라우팅, 공통 레이아웃, 전역 스타일과 홈 화면 구성을 담당합니다.
- `features/`는 레시피 저장처럼 사용자가 수행하는 기능의 UI, 상태, 로직을 소유합니다.
- `shared/`는 여러 화면이나 기능에서 사용하는 UI, API 클라이언트, 유틸리티를 담습니다.
- 의존 방향은 `app → features → shared`입니다. 필요한 하위 레이어만 가져옵니다. 같은 레이어의 다른 슬라이스 내부에 의존해야 한다면, 공통 코드인지 먼저 확인합니다.

### Component Placement

- 홈 화면처럼 여러 기능을 조립하는 앱 화면은 `app/`에서 구성합니다. URL별 화면을 파일로 나눌 때는 `app/routes/`에, 여러 화면의 공통 틀은 `app/layouts/`에 둡니다.
- 기능에 종속된 컴포넌트는 `features/{feature}/ui/`에 둡니다.
- 여러 화면에서 쓰는 범용 UI는 `shared/ui/`에 둡니다.

### Feature Folder Convention

기능 슬라이스의 이름은 사용자가 수행하는 동작이나 기능 영역을 기준으로 정합니다. 예를 들어 레시피 저장 버튼과 저장 요청을 `features/save-recipe/`에 함께 둘 수 있습니다.

- `ui/`에는 화면에 보이는 컴포넌트와 사용자 입력 처리를 둡니다. 예를 들어 `SaveRecipeButton.tsx`는 클릭할 때 모델의 저장 훅을 호출하고, 로딩·실패·완료 상태를 표시합니다.
- `model/`에는 기능 상태, Zustand 스토어, 전용 타입, API 함수와 TanStack Query 훅을 둡니다. `saveRecipeApi.ts`는 요청과 응답을 처리하고, `useSaveRecipe.ts`는 이를 화면에서 쓸 동작과 상태로 제공합니다.
- `lib/`에는 React와 네트워크에 의존하지 않는 순수 계산·변환·검증을 둡니다. 예를 들어 레시피 저장 조건을 판정하는 함수나 API 응답을 화면용 값으로 변환하는 함수를 둡니다.
- 기능에서만 쓰는 타입과 상수는 해당 슬라이스에 둡니다. 여러 기능이 동일한 의미로 사용하게 되면 각각 `shared/types/`, `shared/constants/`로 옮깁니다.

### Shared Folder Convention

- `shared/apis/`는 공통 Axios 클라이언트와 여러 기능이 쓰는 API의 위치입니다. 첫 API 연동에서 공통 URL, 헤더, 응답 처리 범위를 정합니다.
- `shared/assets/`에는 여러 화면에서 쓰는 이미지와 아이콘을 둡니다. 공통 아이콘이 모이면 `shared/assets/icons/index.ts`에서 필요한 아이콘을 내보냅니다.
- `shared/constants/`에는 앱 전체에서 공통으로 참조하는 설정값이나 상수를 둡니다.
- `shared/hooks/`에는 화면 크기 감지처럼 도메인에 종속되지 않는 React 훅을 둡니다.
- `shared/mocks/`에는 여러 기능이 재사용하는 목 응답이나 테스트용 요청 핸들러를 둡니다.
- `shared/stores/`에는 공통 레이아웃과 여러 기능에서 함께 쓰는 앱 전역 상태를 둡니다. 기능 내부에서 공유하는 상태의 위치는 해당 기능의 `model/`입니다.
- `shared/types/`에는 여러 기능의 공통 계약에 해당하는 타입을 둡니다.
- `shared/ui/`에는 shadcn 버튼처럼 특정 도메인에 종속되지 않는 UI를 둡니다. shadcn CLI의 UI 생성 경로도 이 폴더로 설정돼 있습니다.
- `shared/lib/`에는 `cn()`과 여러 기능에서 재사용하는 포맷터·검증 함수 같은 공통 유틸리티를 둡니다.

### Routing

- `app/root.tsx`는 HTML 문서와 앱 공통 Provider를 구성합니다. 현재 URL에 해당하는 화면은 `Outlet`에 렌더링됩니다.
- `app/routes.ts`에서 URL과 라우트 모듈을 연결합니다. 현재 `index('routes/home.tsx')`가 `/`에 홈 화면을 연결합니다.
- `app/routes/`의 라우트 모듈은 기본 내보내기로 화면 컴포넌트를 제공하고, 필요한 UI와 로직을 `features/`에서 가져옵니다. 화면 간 이동에는 React Router의 `Link`나 `NavLink`를 사용합니다.
- `web/react-router.config.ts`의 `ssr: false`로 운영 시점의 서버 렌더링을 끕니다. 빌드할 때 만든 공통 HTML인 `web/dist/client/index.html`에서 브라우저가 앱을 시작합니다. 배포 환경에서는 앱의 URL을 직접 열거나 새로고침하면 이 파일을 제공하도록 설정합니다. [React Router SPA 가이드](https://reactrouter.com/how-to/spa)

### Re-export

- 기능 슬라이스와 공통 모듈은 다른 영역에서 사용하는 컴포넌트, 함수, 타입, 에셋을 `index.ts`에 공개합니다. 사용하는 쪽에서는 `@/` 별칭으로 그 진입점을 가져옵니다.
- 같은 슬라이스 안에서는 가까운 파일을 상대 경로로 가져옵니다.

```ts
// Good
import { ProductTonerIcon } from '@/shared/assets/icons';

// Avoid
import ProductTonerIcon from '@/shared/assets/icons/product_toner.svg?react';
```

### Data Flow

- 컴포넌트 한 곳에서 쓰는 상태는 컴포넌트에 둡니다.
- 기능 내에서 여러 컴포넌트가 쓰는 상태와 타입은 해당 기능의 `model/`에 둡니다.
- `app/root.tsx`에서 TanStack Query의 `QueryClientProvider`를 연결합니다. Axios 클라이언트는 첫 API 연동에서 공통 설정을 정해 추가하고, Zustand 스토어는 여러 컴포넌트가 공유할 상태가 생기는 기능에 둡니다.
- API 요청과 응답 변환은 [API Connect Rules](./api-connect.md)를 따릅니다.

### Design Tokens

전역 스타일과 shadcn의 CSS 변수는 `app/styles/global.css`에 둡니다. 화면이나 기능에만 적용되는 스타일은 해당 슬라이스 안에 둡니다.
