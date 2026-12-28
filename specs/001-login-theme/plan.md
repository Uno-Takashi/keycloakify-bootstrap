# Implementation Plan: Bootstrap login theme

**Branch**: `001-login-theme` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)

## Summary

A Keycloakify 11 project in which every login page is written against a small UI contract, and the contract is
implemented with Bootstrap 5: its stylesheet and documented markup as React components, without its JavaScript.
The pages, the contract and the tests are those of the Ant Design theme of the same family, unchanged. Parity
with Keycloakify's default pages is tested from Keycloakify's own stories; behaviour is tested in a real Keycloak
in three browsers.

## Technical Context

- **Language**: TypeScript 7, React 19
- **Dependencies**: Keycloakify 11.16, Bootstrap 5.3, Bootstrap Icons 1.13, Simple Icons 16
- **Build**: Vite 8, pnpm 12; the jar is packed by Keycloakify with Maven
- **Checks**: oxlint 1.99, oxfmt 0.84, Vitest 5 (jsdom), Playwright 1.66 with axe, Storybook 11
- **Target**: Keycloak 26.8 (jar for 22 to 25 is built, not tested); Chromium, Firefox, WebKit
- **Constraints**: no stylesheet of the default theme; forms posted by the browser; no ESLint, no Prettier

## Constitution Check

| Principle                         | How the plan meets it                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| I. Keycloak stays Keycloak        | `tests/unit/parity.test.tsx` over all 138 stories                                          |
| II. One door to the library       | `tests/unit/architecture.test.ts`; `uiKit: UiKit`                                          |
| III. Bootstrap first              | Bootstrap's classes and CSS variables (`ui/theme.ts`); custom CSS only in `ui/shell.css`   |
| IV. Proven, not claimed           | `tests/e2e`, `docs/compatibility.md`                                                       |
| V. Usable by everyone             | contract tests for names and keyboard; axe in the e2e tests; `docs/limits.md` for contrast |
| VI. Configured without rebuilding | `settings.ts`, `tests/unit/settings.test.ts`, `tests/e2e/settings.spec.ts`                 |

## Structure

See [docs/development.md](../../docs/development.md). Contracts: [page-porting.md](contracts/page-porting.md)
(pages) and [ui-kit.md](contracts/ui-kit.md) (the library).

## Phases

1. **Skeleton**: the Ant Design theme without its kit; the Bootstrap kit until login and register are drawn.
2. **Pages**: nothing to write: the 38 pages are shared. The rest of the kit, until the types are right.
3. **Proof**: parity test, contract tests, architecture test; jar; end-to-end tests; axe.
4. **Look**: pictures of every story, light and dark, phone width; fix what is seen.
5. **Hand-over**: documentation; what differs from the Ant Design kit, for the other themes of the family.

## Risks

- `@keycloakify/login-ui` may replace the page API of Keycloakify 11. The pages are then ported once more; the
  kit and the tests stay.
- Bootstrap's two stylesheets (left-to-right and right-to-left) travel in the JavaScript: about 62 kB (gzip) of
  the 177 kB the page loads before it is drawn. Only one of the two is used.
- Bootstrap 6 will rename classes and variables; only `src/login/ui/` would change.
