# Cookii Frontend

### 🛠 Tech Stack

- **Frontend**: React `v19.3.1`
- **Build Tool**: Vite `v8.4.5`
- **Language**: TypeScript `v6.0.3`
- **Styling**: Tailwind CSS 4, shadcn/ui
- **Routing**: React Router 7 Framework Mode (SPA)
- **Server State**: TanStack Query 5
- **HTTP Client**: Axios 1
- **Client State**: Zustand 5

### 팀 개발 규칙

저장소 루트(`Cookii/`)에서 `pnpm install --frozen-lockfile`을 실행하면 Git 훅이 활성화됩니다.

- **브랜치**는 이슈 양식으로 이슈를 만들면 `develop`을 기준으로 생성됩니다. 예시는 `feat/#42-recipe-list`입니다.
- **PR**의 기본 대상은 `develop`입니다. 제목은 `[Feat] 레시피 목록 추가`처럼 작성하고 이슈 번호는 본문에 적습니다.
- **커밋**은 `feat: 레시피 목록 추가`처럼 작성하면 `[FEAT] #42 레시피 목록 추가`로 변환됩니다. 자동 변환 타입은 `feat`, `fix`, `style`, `refactor`, `test`, `docs`, `chore`입니다.
- **긴급 수정**은 이슈 번호 없이 `hotfix: 로그인 오류 수정`으로 작성하면 `[HOTFIX] 로그인 오류 수정`으로 변환됩니다.

이슈에서 브랜치를 만드는 워크플로는 GitHub 기본 브랜치에 반영된 뒤 실행됩니다.
