---
name: api-connect
description: Connects a Cookii web feature to a backend API using the provided Swagger or OpenAPI specification. Use when asked to connect an endpoint, define API types, or wire a request into a screen.
---

# API Connect

Cookii 웹의 API 연동 작업에는 [API 연동 규칙](../../rules/api-connect.md)을 적용합니다.

## Assumptions

- 웹 코드는 `web/src/`에 있습니다.
- 공통 요청 설정은 `shared/apis/`에, 기능 전용 요청·타입·훅은 `features/{feature}/model/`에 둡니다.
- HTTP 클라이언트, 인증 방식, 서버 상태 라이브러리는 현재 코드와 API 명세를 먼저 확인합니다.

## 1. Check The API Specification

요청 범위에 해당하는 엔드포인트의 메서드, 경로, 경로·쿼리 파라미터, 요청 본문, 응답, 인증 및 실패 상태를 확인합니다. 작업 대상 엔드포인트가 이미 지정돼 있으면 그 범위부터 진행합니다. 구현에 필요한 계약이 명세와 기존 코드만으로 결정되지 않으면 해당 항목을 확인합니다.

## 2. Decide The Integration Strategy

| 요청 시점                        | 구성                       | 위치            |
| -------------------------------- | -------------------------- | --------------- |
| 화면 표시 또는 조건 변경 시 조회 | 조회 함수와 로딩·실패 상태 | 기능의 `model/` |
| 폼 제출 또는 사용자 동작 시 변경 | 변경 함수와 제출 상태      | 기능의 `model/` |
| 여러 기능이 공유하는 요청        | 공통 API 함수              | `shared/apis/`  |

## 3. Check Existing Code

`web/package.json`, 대상 화면과 기능, 기존 HTTP 클라이언트, DTO 및 요청 훅을 확인합니다. 공통 설정과 기존 응답 흐름을 재사용할 수 있는지 먼저 살핍니다.

## 4. Write Types

명세에 맞춰 요청·응답 타입을 작성합니다. 필수 여부, `null` 허용 여부, 응답 래퍼를 반영합니다. 화면 전용 모델이 필요하면 DTO와 구분하고 변환 지점을 정합니다.

## 5. Write API Functions

공통 클라이언트가 있으면 재사용합니다. 기능 전용 함수는 `features/{feature}/model/{domain}Api.ts`, 공통 함수는 `shared/apis/{domain}.ts`에 둡니다. 경로 조합과 에러 처리는 기존 클라이언트의 계약을 따릅니다.

## 6. Handle Authentication And Session

인증이 필요한 요청은 서버 명세와 현재 인증 흐름을 따릅니다. 필요한 헤더, 쿠키, 만료 처리의 책임을 공통 클라이언트나 인증 모듈에 둡니다.

## 7. Write Request Hooks

화면에 필요한 데이터와 실행 상태를 반환합니다. 기존 서버 상태 라이브러리가 있으면 조회와 변경에 해당하는 패턴을 사용하고, 캐시 키는 같은 기능에서 일관되게 관리합니다.

## 8. Check The Application Provider

사용 중인 라이브러리에 Provider가 필요하면 기존 설정을 확인합니다. 앱 범위 Provider가 필요해지는 경우 `web/src/app/`에서 화면을 감쌉니다.

## 9. Connect UI

화면에는 기능의 공개 컴포넌트나 훅을 연결합니다. 첫 로드, 성공, 빈 결과, 실패 상태와 변경 요청의 중복 제출 여부를 확인합니다. `web/`에서 `pnpm lint`와 `pnpm build`를 실행합니다.

## 10. Review The Integration

- 요청과 응답이 실제 명세와 일치하는지 확인합니다.
- 공통 URL, 헤더, 에러 처리의 위치를 확인합니다.
- 타입과 요청 코드가 해당 기능이나 공통 레이어에 배치됐는지 확인합니다.
- 테스트할 수 있는 환경에서 사용자 흐름을 확인한 뒤, 확인하지 못한 상태가 있으면 결과에 남깁니다.
