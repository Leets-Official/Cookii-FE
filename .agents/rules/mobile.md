# Cookii 모바일 개발

`mobile/`은 Expo SDK 58, React Native 0.88, TypeScript로 구성한 iOS·Android 앱입니다. 현재 실행하면 `mobile/src/App.tsx`의 Cookii 제목이 표시됩니다.

## 설치 및 실행

Node.js `22.19.0`과 pnpm `11.11.0`을 사용합니다. 저장소 루트에서 의존성을 설치하고 Expo 개발 서버를 실행합니다.

```powershell
pnpm install --frozen-lockfile
pnpm --filter mobile start
```

- **실제 휴대폰**은 개발 PC와 같은 Wi-Fi에 연결합니다. SDK 58과 호환되는 Expo Go를 설치하고, Android는 Expo Go의 스캐너로 터미널의 QR 코드를 엽니다. iPhone에서는 루트에서 `pnpm --filter mobile exec expo login`을 실행하고 Expo Go에도 같은 Expo 계정으로 로그인한 뒤 카메라로 QR 코드를 엽니다. [Expo 앱 실행](https://docs.expo.dev/get-started/start-developing/) · [Expo Go 버전 확인](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/)
- **Android 에뮬레이터**는 Android Studio에서 기기를 먼저 실행한 뒤 루트에서 `pnpm --filter mobile android`를 실행합니다.
- **iOS 시뮬레이터**는 macOS에서 Xcode와 시뮬레이터를 설정한 뒤 루트에서 `pnpm --filter mobile ios`를 실행합니다. Windows에서는 실제 iPhone의 Expo Go로 확인할 수 있습니다.

## 코드 검사 및 빌드

저장소 루트에서 실행합니다.

| 명령                             | 실행 내용                                |
| -------------------------------- | ---------------------------------------- |
| `pnpm --filter mobile lint`      | 모바일 ESLint 검사                       |
| `pnpm --filter mobile typecheck` | 모바일 TypeScript 검사                   |
| `pnpm --filter mobile build`     | 모바일 타입 검사와 Android·iOS 번들 생성 |

커밋 훅도 스테이징한 모바일 소스에 Expo ESLint 설정을 적용하고 Prettier로 포맷을 맞춥니다. ESLint 오류나 경고가 남으면 커밋이 중단됩니다.

PR과 같은 검사를 로컬에서 실행하려면 루트에서 `pnpm lint`, `pnpm format:check`, `pnpm build`를 실행합니다. 린트와 빌드는 두 앱에 적용되고, 포맷 검사는 저장소 전체에 적용됩니다.

모바일 빌드 결과는 `mobile/dist/`에 생성됩니다. 이 명령은 Android·iOS의 JavaScript 번들과 에셋을 검증합니다. 앱 스토어 제출용 APK·AAB·IPA 패키징은 별도 단계입니다. [Expo CLI 번들 내보내기](https://docs.expo.dev/more/expo-cli/#exporting)

## 모바일 아키텍처

레시피 화면, 웹 라우팅, 폼, 서버 API 연동은 `web/`에서 관리합니다. `mobile/`에는 Expo와 React Native 기본 앱이 있습니다. 이후 WebView로 Cookii 웹을 열고, 앱의 뒤로 가기나 기기의 기본 공유창처럼 모바일에서 처리할 동작을 연결할 수 있습니다.

```text
mobile/
  app.json               # Expo 앱 설정과 대상 플랫폼
  index.ts               # Expo에 앱 컴포넌트를 등록하는 진입점
  src/
    App.tsx              # Cookii 모바일 초기 화면
```

### WebView와 브릿지 연동 순서

#### 1. Expo 기본 화면 확인

위의 [설치 및 실행](#설치-및-실행) 단계에 따라 실제 기기에서 Cookii 기본 화면이 열리는지 확인합니다.

#### 2. WebView로 Cookii 화면 열기

Cookii 저장소 루트에서 WebView 패키지를 설치하고 Expo를 실행합니다.

```powershell
pnpm --filter mobile exec expo install react-native-webview --pnpm
pnpm --filter mobile start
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
