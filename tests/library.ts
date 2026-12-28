/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
import { kit } from "../kits/kit.ts";

/** One entry for each folder in `kits/`. */
const kits = {
    bootstrap5: {
        name: "Bootstrap",

        /** Packages only the kit may import. */
        packages: /^bootstrap(-icons)?(\/|$)/,

        /**
         * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
         * Bootstrap's do in both schemes, see docs/limits.md: the pages are checked for contrast
         * as they come, and once more with `configuredPrimaryColor`.
         */
        paletteHasEnoughContrast: { light: true, dark: true },

        /** A primary colour with enough contrast in the light scheme: Bootstrap's `indigo`. */
        configuredPrimaryColor: "#6610f2"
    }
} as const;

function factsOf(name: string): (typeof kits)[keyof typeof kits] {
    if (!(name in kits)) {
        throw new Error(`tests/library.ts does not describe the kit "${name}".`);
    }

    return kits[name as keyof typeof kits];
}

export const library = {
    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "bootstrap",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18100,

    ...factsOf(kit)
} as const;
