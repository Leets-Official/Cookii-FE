# Architecture

Cookii는 Vite, React, TypeScript로 웹을 먼저 개발합니다. 웹 소스에는 간소화된 FSD 구조를 적용합니다.

## Web Development

### 첫 실행

확인한 환경은 Node.js `v22.19.0`과 pnpm `v11.11.0`입니다. 저장소 루트에서 아래 명령을 실행합니다.

```powershell
pnpm install --frozen-lockfile
pnpm --filter web dev
```

루트에서 웹 앱과 공통 검사 도구를 함께 설치하고 Git 훅을 활성화합니다. 브라우저에서 Vite가 터미널에 표시한 주소를 엽니다.

### 확인 명령

- `web/`에서 `pnpm lint`로 웹 소스와 Vite 설정을 검사합니다. 웹 명령과 커밋 훅은 루트의 ESLint 10 설정을 사용합니다.
- `web/`에서 `pnpm build`로 타입 검사와 배포용 빌드를 실행합니다.
- 루트에서 `pnpm lint`, `pnpm format:check`, `pnpm build`로 PR과 같은 검사를 실행합니다. 루트 린트와 빌드는 워크스페이스의 앱 패키지에 적용됩니다.

웹 빌드는 `web/`의 TypeScript 7을 사용합니다. 루트 ESLint 파서는 `typescript-eslint`의 지원 범위에 맞춰 TypeScript 6을 사용합니다.

## Folder Structure

아래 트리에는 현재 파일과 개발할 때 사용할 배치 예시를 함께 표시합니다. 필요한 경우 폴더를 생성합니다.

```text
Cookii/
  web/
    components.json        # shadcn 컴포넌트와 유틸리티의 생성 경로
    src/
      app/
        main.tsx           # Vite 진입점, BrowserRouter와 QueryClientProvider 연결
        App.tsx            # 앱 구성과 초기 화면
        routes.tsx         # 라우트가 늘어날 때 URL 매핑을 분리
        routes/            # URL로 진입하는 화면 구성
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
    src/                   # 현재는 자리 표시 폴더
      app/                 # Expo 진입점과 Cookii 웹을 여는 WebView
      bridge/              # 웹 요청을 받아 기기 기능 실행
```

워크스페이스는 `web/`과 `mobile/`을 대상으로 하며 루트 잠금 파일을 공유합니다. 현재 PR 검사는 `web/`을 검사합니다. `mobile/package.json`을 추가할 때 `lint`와 타입 검사를 포함한 `build` 스크립트를 정의하고 루트 잠금 파일을 갱신합니다.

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

- Cookii 웹은 React Router 7의 Declarative Mode를 사용합니다. `app/main.tsx`의 `BrowserRouter`가 앱을 감싸고, 현재 `app/App.tsx`는 초기 화면을 직접 렌더링합니다.
- URL이 생기면 `App.tsx`에 `Routes`와 `Route`를 추가합니다. 경로가 늘어나면 URL 매핑을 `app/routes.tsx`로 분리할 수 있습니다.
- 경로별 화면을 파일로 분리할 때는 `app/routes/`에서 화면을 구성하고 필요한 기능을 가져옵니다. 예를 들어 `/recipes/:recipeId`에 연결한 화면이 레시피 상세 UI와 저장 버튼을 조합할 수 있습니다.
- 화면 간 이동에는 React Router의 `Link`나 `NavLink`를 사용합니다. 배포 환경에서는 앱이 처리하는 주소를 직접 열거나 새로고침해도 Vite의 `index.html`을 제공하도록 호스팅을 구성합니다.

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
- `app/main.tsx`에서 TanStack Query의 `QueryClientProvider`를 연결합니다. Axios 클라이언트는 첫 API 연동에서 공통 설정을 정해 추가하고, Zustand 스토어는 여러 컴포넌트가 공유할 상태가 생기는 기능에 둡니다.
- API 요청과 응답 변환은 [API Connect Rules](./api-connect.md)를 따릅니다.

### Design Tokens

전역 스타일과 shadcn의 CSS 변수는 `app/styles/global.css`에 둡니다. 화면이나 기능에만 적용되는 스타일은 해당 슬라이스 안에 둡니다.

## Mobile Architecture

레시피 화면, 웹 라우팅, 폼, 서버 API 연동은 `web/`에서 관리합니다. `mobile/`은 동일한 웹을 WebView로 열고, 앱의 뒤로 가기나 기기의 기본 공유창처럼 모바일에서 처리할 동작을 담당합니다.

### Mobile Development Sequence

#### 1. Expo 프로젝트 생성 및 기본 화면 확인

현재 `mobile/src/.gitkeep`은 폴더를 Git에 남기기 위한 파일입니다. 모바일 개발을 시작할 때 이 파일과 빈 `src/`를 정리한 뒤, Cookii 저장소 루트에서 Expo 프로젝트를 만들고 개발 서버를 실행합니다.

```powershell
npx create-expo-app@latest mobile
cd mobile
npx expo start
```

PC와 휴대폰을 같은 Wi-Fi에 연결하고 Expo Go에서 QR 코드로 기본 화면을 확인합니다. 기기에서 사용할 수 있는 Expo Go와 프로젝트의 Expo SDK 버전은 시작 시점에 확인합니다. 기본 화면이 열리면 서버를 종료하고 다음 단계로 진행합니다. [Expo 프로젝트 생성](https://docs.expo.dev/get-started/create-a-project/) · [실제 기기에서 실행](https://docs.expo.dev/get-started/start-developing/)

#### 2. WebView로 Cookii 화면 열기

`mobile/`에서 WebView 패키지를 설치합니다.

```powershell
npx expo install react-native-webview
npx expo start
```

Expo 첫 화면에 WebView를 연결하고 `source.uri`에 휴대폰에서도 접속할 수 있는 Cookii 웹의 HTTPS 미리보기 주소를 지정합니다. 먼저 그 주소를 휴대폰 브라우저에서 열어보고, 이어서 WebView에서 같은 화면이 뜨고 레시피 상세 화면으로 이동하는지 확인합니다. 휴대폰의 `localhost`는 개발 PC의 주소로 사용할 수 없습니다. [Expo WebView 문서](https://docs.expo.dev/versions/latest/sdk/webview/)

#### 3. 첫 브릿지 동작 연결

첫 예시는 레시피 공유입니다. 웹의 `features/share-recipe/`에서는 일반 브라우저라면 기존의 웹 공유나 링크 복사를 사용하고, WebView라면 `{ type: 'SHARE_RECIPE', payload: { url } }`을 JSON 문자열로 만들어 `window.ReactNativeWebView.postMessage`로 보냅니다.

앱은 WebView의 `onMessage`에서 문자열을 받아 파싱하고, 지원하는 타입과 유효한 URL인지 확인한 뒤 기기의 기본 공유창을 엽니다. 메시지 전송 코드가 여러 기능에서 쓰이기 시작하면 `web/src/shared/lib/native-bridge/`에 모읍니다. [React Native WebView 메시지 연동](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md)

#### 4. 실제 휴대폰에서 브릿지 확인

- iPhone과 Android에서 각각 Cookii를 열고 레시피 상세 화면의 공유 버튼을 누릅니다. 기본 공유창이 한 번 열리고 올바른 레시피 링크가 전달되는지 확인합니다.
- 공유창을 닫은 후 기존 레시피 화면으로 돌아오는지 확인합니다.
- 일반 모바일 브라우저에서도 같은 버튼이 웹 공유나 링크 복사로 동작하는지 확인합니다.
- 모르는 메시지 타입이나 URL이 빠진 요청으로는 기기 기능이 실행되지 않는지 확인합니다.
