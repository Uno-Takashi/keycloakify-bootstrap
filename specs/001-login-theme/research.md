# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme. This theme is the Ant Design theme of the family with another `src/login/ui/`.
- **Bootstrap's stylesheet and markup, not its JavaScript, and not `react-bootstrap`.** Bootstrap's form controls
  are the browser's own, so every control, a select included, posts by itself as Keycloak expects. Only two parts
  need behaviour: the language menu (Bootstrap's dropdown markup, placed with CSS as Bootstrap does for
  `data-bs-display="static"`, so without Popper) and the password toggle (an input group with a button). Both are
  small React components with the keyboard handling of a menu button and of a toggle button.
- **The stylesheet is put into the page by `ThemeRoot`.** Bootstrap has one stylesheet for each writing direction
  and they cannot be loaded together. Both are imported as text (`?inline`) and the one for the page's language
  becomes a `<style>` element at the start of `<head>`, before the theme's own CSS. A `<link>` would need the page
  to wait for it without a flash; React's own stylesheet handling never removes a sheet it has added.
- **The administrator's colour is derived as Bootstrap's Sass derives it.** The compiled stylesheet holds the blue
  of buttons, focus rings and checked boxes as values. `ui/theme.ts` repeats `button-variant()`, `tint-color()`,
  `shade-color()` and `color-contrast()` and writes the result as Bootstrap's CSS variables, and as rules where
  Bootstrap has no variable. A test compares the outcome with Bootstrap's own stylesheet for six of its colours.
- **`btn-secondary` is the neutral button**, the foot of the card is white, and coloured text uses the
  `-emphasis` colours: each for contrast, see `docs/limits.md`.
- **Icons are the files of `bootstrap-icons`**, imported as text (`?raw`) and drawn as inline `<svg>`, in
  Bootstrap Icons' own markup. The icon font is not loaded.
- **`[hidden]`.** Bootstrap hides it with `!important`, which also overrules the script of the passkey page that
  shows a hidden form with `style.display = "block"`. One rule in `ui/shell.css` gives way to that script.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Loading the right-to-left stylesheet only when it is needed would take about 31 kB (gzip) off the JavaScript of
  every other page; it makes drawing the page wait for a second request in those languages.
- A build of Bootstrap's Sass with only the parts the pages use, and with the primary colour as a variable
  everywhere, would be smaller and would need no derivation at run time. It would no longer be the stylesheet
  Bootstrap ships.
- A page that shows the attempted user name instead of a title has no first-level heading (axe's
  `page-has-heading-one`, a best practice). This is in the shared template, not in the kit.
