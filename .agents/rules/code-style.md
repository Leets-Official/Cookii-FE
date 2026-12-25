# Code Style

## TypeScript

### Type vs Interface

- Props와 객체 형태에는 `interface`를 우선 사용합니다.
- 유니온, 튜플, 매핑 타입에는 `type`을 사용합니다.

### Type Export

- 컴포넌트, 훅, 유틸리티는 named export를 사용합니다.
- Vite 설정과 React Router 라우트 모듈처럼 도구가 default export를 읽는 파일은 해당 도구의 형식을 따릅니다.

### React 19

- 함수 컴포넌트를 사용하고, `ref`가 필요한 컴포넌트는 prop으로 받습니다.
- `useMemo`, `useCallback`, `memo`는 성능이나 참조 안정성에 필요한 경우 사용합니다.
- 렌더링 결과에 필요한 값은 상태로 관리하고, DOM 접근이나 렌더링에 관여하지 않는 값에는 `useRef`를 사용합니다.

## Import

### Path Alias

웹의 `@/`는 `web/src/`를 가리킵니다. 레이어를 넘는 import에는 별칭과 슬라이스의 공개 진입점을, 같은 슬라이스 내부에는 가까운 상대 경로를 사용합니다.

```ts
import { SaveRecipeButton } from '@/features/save-recipe';
```

### Import Order

React와 외부 패키지, 내부 모듈, 같은 슬라이스의 파일 순으로 정리합니다. 타입만 가져올 때는 `import type`을 사용합니다.

## Naming Conventions

| 항목                     | 규칙                       | 예시                            |
| ------------------------ | -------------------------- | ------------------------------- |
| 컴포넌트와 타입          | PascalCase                 | `RecipeCard`, `RecipeCardProps` |
| 훅                       | `use`로 시작하는 camelCase | `useSavedRecipes`               |
| 함수                     | camelCase                  | `formatCookingTime`             |
| 고정 설정값              | UPPER_SNAKE_CASE           | `MAX_IMAGE_COUNT`               |
| 슬라이스 폴더와 CSS 변수 | kebab-case                 | `save-recipe`, `--text-primary` |
| SVG 파일                 | snake_case                 | `arrow_down.svg`                |

## File Naming

- 컴포넌트와 전용 CSS는 `RecipeCard.tsx`, `RecipeCard.css`처럼 맞춥니다.
- shadcn CLI로 추가하는 공통 UI는 `shared/ui/button.tsx`처럼 레지스트리의 파일명을 유지합니다.
- 훅과 유틸리티는 `useSavedRecipes.ts`, `formatCookingTime.ts`처럼 이름을 붙입니다.
- 폴더명은 `home/`처럼 소문자로 쓰고, 두 단어 이상이면 `recipe-detail/`처럼 kebab-case로 표기합니다.
- 다른 영역에서 가져다 쓰는 항목이 생기면 슬라이스의 공개 진입점으로 `index.ts`를 추가합니다.

## CSS

- 화면 전용 CSS는 해당 화면의 컴포넌트 가까이에 둡니다.
- 여러 화면에서 공유하는 색상, 타이포그래피 등의 CSS 변수는 역할을 드러내는 이름으로 정의합니다.

## Responsive

좁은 모바일 브라우저 화면부터 확인하고, 넓은 화면에서 레이아웃을 확장합니다. 가로로 넘치기 쉬운 이미지, 긴 텍스트, 입력 폼을 확인합니다.

## Component Guidelines

- 기능 UI와 공통 UI의 위치는 [Architecture](./architecture.md)를 따릅니다.
- 클릭 동작에는 `button`, 이동에는 `a` 등 적절한 HTML 요소를 사용합니다.
- 아이콘 버튼에는 접근 가능한 이름을 제공하고, 토글은 `aria-pressed` 등으로 상태를 표현합니다.

## Formatting

저장소 루트의 Prettier와 ESLint 설정을 따릅니다. 웹 소스와 Vite·React Router 설정은 `web/`에서 `pnpm lint`로 검사하고, 커밋 훅도 같은 ESLint 규칙을 사용합니다.

## Comments

코드만으로 알기 어려운 결정의 이유, 제약 또는 우회 방법을 설명할 때 주석을 사용합니다.
