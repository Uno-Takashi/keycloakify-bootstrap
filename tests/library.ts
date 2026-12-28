/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family, except `unit/kit.test.tsx`,
 * which tests what only this kit does.
 */
export const library = {
    name: "Bootstrap",

    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "bootstrap",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18100,

    /** Packages only `src/login/ui/` may import. */
    packages: /^bootstrap(-icons)?(\/|$)/,

    /**
     * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
     * Bootstrap's do in both schemes, see docs/limits.md: the pages are checked for contrast
     * as they come, and once more with `configuredPrimaryColor`.
     */
    paletteHasEnoughContrast: { light: true, dark: true },

    /** A primary colour with enough contrast in the light scheme: Bootstrap's `indigo`. */
    configuredPrimaryColor: "#6610f2"
} as const;
