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

```text
Cookii/
  web/
    src/
      app/
        main.tsx           # Vite 진입점
        App.tsx            # 앱 구성과 화면 연결
      pages/
        home/
          index.ts         # 홈 화면의 공개 진입점
          ui/              # 홈 화면과 화면 전용 스타일
      features/            # 사용자 기능별 코드
      shared/              # 여러 화면과 기능에서 사용하는 코드
  mobile/
    src/                   # 모바일 개발을 위한 자리 표시
      app/
      bridge/
```

워크스페이스는 `web/`과 `mobile/`을 대상으로 하며 루트 잠금 파일을 공유합니다. 현재 PR 검사는 `web/`을 검사합니다. `mobile/package.json`을 추가할 때 `lint`와 타입 검사를 포함한 `build` 스크립트를 정의하고 루트 잠금 파일을 갱신합니다.

## Core Rules

### Layer Responsibilities

- `app/`은 앱 초기화, 전역 스타일, 라우터와 앱 공통 Provider의 연결을 담당합니다.
- `pages/`는 URL에 대응할 화면을 구성하고 화면 전용 UI와 에셋을 소유합니다.
- `features/`는 레시피 저장처럼 사용자가 수행하는 기능의 UI, 상태, 로직을 소유합니다.
- `shared/`는 여러 화면이나 기능에서 사용하는 UI, API 클라이언트, 유틸리티를 담습니다.
- 의존 방향은 `app → pages → features → shared`입니다. 필요한 하위 레이어만 가져옵니다. 같은 레이어의 다른 슬라이스 내부에 의존해야 한다면, 공통 코드인지 먼저 확인합니다.

### Component Placement

- 화면 전체를 조립하는 컴포넌트는 `pages/{page}/ui/`에 둡니다.
- 기능에 종속된 컴포넌트는 `features/{feature}/ui/`에 둡니다.
- 여러 화면에서 쓰는 범용 UI는 `shared/ui/`에 둡니다.

### Feature Folder Convention

기능이 생기면 `features/{feature}/` 아래에 필요한 세그먼트부터 만듭니다. `ui/`는 기능 화면 요소, `model/`은 상태·훅·타입·API 연동, `lib/`는 계산·변환·검증을 담당합니다.

### Shared Folder Convention

- `shared/apis/`는 공통 HTTP 클라이언트와 앱 전역에서 사용하는 API의 위치입니다.
- `shared/ui/`, `shared/assets/`, `shared/hooks/`, `shared/types/`는 실제 공통 사용처가 생기면 만듭니다.
- 여러 기능에서 사용하는 순수 유틸리티는 `shared/lib/`에 둡니다.

### Routing

현재는 `app/App.tsx`에서 홈 화면을 렌더링합니다. 라우팅을 도입할 때는 라우터 초기화와 URL 매핑을 `app/`에 두고 화면 구성은 `pages/`에 둡니다.

### Re-export

- 다른 레이어에서는 슬라이스의 `index.ts`에 공개된 항목을 가져옵니다. 현재 예시는 `import { HomePage } from '@/pages/home'`입니다.
- 같은 슬라이스 안에서는 가까운 파일을 상대 경로로 가져옵니다.

### Data Flow

- 컴포넌트 한 곳에서 쓰는 상태는 컴포넌트에 둡니다.
- 기능 내에서 여러 컴포넌트가 쓰는 상태와 타입은 해당 기능의 `model/`에 둡니다.
- API 요청과 응답 변환은 [API Connect Rules](./api-connect.md)를 따릅니다.

### Design Tokens

전역 스타일이 필요해지면 `app/styles/global.css`를 만들어 여러 화면이 공유하는 CSS 변수를 둡니다. 화면이나 기능에만 적용되는 스타일은 해당 슬라이스 안에 둡니다.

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
