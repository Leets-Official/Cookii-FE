---
name: pr-writer
description: Reviews the current Cookii branch and drafts or updates a pull request title and body. Use when asked to write a PR description or update one after additional commits.
---

# PR Writer

Cookii 변경사항을 검토하고 PR 제목과 본문을 작성합니다. 저장소에 PR 템플릿이 있으면 해당 템플릿의 제목, 구분선, 체크박스를 유지합니다.

## Step 0. Pre-flight Checks

저장소 루트에서 PR과 동일한 검사를 실행합니다. 각 패키지의 빌드가 해당 패키지의 타입 검사를 포함합니다.

```powershell
pnpm lint
pnpm format:check
pnpm build
```

변경과 관련된 실패는 원인을 확인하고 수정 가능한 경우 재검사합니다. 기존 오류나 확인하지 못한 검사는 PR의 추가 코멘트에 짧게 남깁니다.

## Step 1. Read PR Template

`.github/pull_request_template.md` 등 저장소에 설정된 PR 템플릿을 확인합니다. 템플릿이 없는 경우 Step 6의 형식을 사용합니다.

## Step 2. Analyze Changes

사용자가 지정한 대상 브랜치나 기존 PR의 base를 우선합니다. 일반 작업 PR의 기본 대상은 `develop`입니다. 실제로 존재하는 기준 ref인지 확인한 다음 비교합니다.

```text
git status --short
git log <base>..HEAD --oneline
git diff <base>...HEAD --stat
git diff <base>...HEAD
```

PR에 이미 포함된 커밋과 작업 트리에만 있는 변경을 확인해 본문의 범위를 정합니다.

## Step 3. Extract Issue Number

`feat/#42-recipe-list`처럼 브랜치 이름의 `#번호` 또는 사용자가 알려준 이슈 번호를 사용합니다.

## Step 4. Determine PR Type

주된 변경에 맞춰 기능, 버그 수정, 리팩터링, 문서, 스타일, 설정 중 유형을 고릅니다. 템플릿을 쓰는 경우 실제 변경에 해당하는 항목을 체크합니다.

## Step 5. Generate PR Title

```text
[Feat] 레시피 목록 화면 추가
[Docs] Cookii 웹 개발 규칙 정리
```

PR 제목은 `[Type] 작업 요약` 형식으로 작성합니다. 일반 접두어는 `[Feat]`, `[Fix]`, `[Refactor]`, `[Style]`, `[Docs]`, `[Chore]`를 사용합니다. 이슈 번호는 본문의 관련 이슈 항목에 적습니다.

## Step 6. Generate PR Body

실제 변경을 2~5개 항목으로 설명합니다. 이슈가 있으면 `Closes #42`처럼 연결하고, 스크린샷이나 실행 영상은 제공된 자료를 사용합니다. 템플릿이 없는 경우 아래와 같이 작성합니다.

```markdown
## ✅ PR 유형

- [x] 새로운 기능 추가

### 📌 관련 이슈번호

- Closes #42

### ✅ Key Changes

- 레시피 목록에서 각 레시피의 제목과 준비 시간을 표시합니다.

### 📸 스크린샷 or 실행영상

<!-- 자료가 있는 경우 첨부 -->

## 🎸 기타 사항 or 추가 코멘트

- 없음
```

## Step 7. PR Update

기존 PR의 마지막으로 반영된 커밋과 현재 HEAD를 비교해 추가 변경을 확인합니다. 사용자가 작성한 내용을 보존하고 `Key Changes` 아래에 `#### 🔄 추가 변경사항 (2차)`처럼 변경분을 덧붙입니다.
