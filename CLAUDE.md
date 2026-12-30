Contentstack developers: follow the team's internal workflow before starting new features.

## This repo

Progress Bar: a Marketplace custom field (UI-only) with a 0–100 slider (default 10) that saves `[{ "value": n }]`.

| Task             | Command (Node 24)                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| Install          | `npm ci`                                                                                                |
| Run locally      | `npm run dev` (http://localhost:3000; the field only renders inside Contentstack, at `/#/custom-field`) |
| Lint / typecheck | `npm run lint` · `npm run typecheck`                                                                    |
| Unit tests       | `npm test` · `npm run test:watch` · `npm run test:coverage` (fails under 90%)                           |
| Build            | `npm run build` (output `dist/`, git-ignored)                                                           |

- Tests are Vitest specs next to the code (`*.spec.ts(x)`). Expected values come from the spec, not from running the code.
- The app manifest is `update-app-info.json`.
- The Playwright suite (`e2e/`) needs a live stack and credentials; it is not part of CI.
- PRs into `main`. The pre-commit hook checks the branch name against `validate-branch-name` in `package.json`.
