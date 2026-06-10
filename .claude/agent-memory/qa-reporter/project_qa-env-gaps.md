---
name: qa-env-gaps
description: QA 환경 제약 — package.json에 test/typecheck/lint 스크립트 없음, Figma MCP 미연결
metadata:
  type: project
---

QA 실행 시 환경 제약 두 가지를 확인함 (2026-06-10).

1. `package.json` scripts에 `test`, `typecheck`, `lint`가 **없음**. 존재하는 것은 dev/build/preview/storybook/build-storybook/connect:\*. CLAUDE.md는 이 명령들을 언급하지만 실제로는 미정의.

   - **Why:** QA 절차의 "타입 검사/테스트 실행" 단계가 npm 스크립트로는 직접 안 돌아감.
   - **How to apply:** typecheck는 `build`(=`tsc && vite build`)에 포함되므로 build 통과로 대체 판단. 테스트는 vitest 설정 여부를 별도 확인하거나 `npx vitest` 직접 시도. lint도 `npx eslint`/prettier 직접 호출 고려.

2. Figma MCP 서버가 이 환경에 **미연결**(`figma` 툴 호출 시 "No such tool available"). `.mcp.json` 없음, `~/.claude.json` mcpServers 비어 있음.
   - **Why:** QA 6~8단계(get_design_context/get_screenshot/get_variable_defs 기반 Figma 비교)를 실행 불가.
   - **How to apply:** Figma 라이브 비교 요청이 와도 MCP 직접 호출 불가. `docs/design-tokens.md` 토큰 테이블과 `figma-code-connect.json` 매핑을 정적 기준으로 사용하고, 라이브 비교 불가를 리포트에 명시.
