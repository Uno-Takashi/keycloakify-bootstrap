/**
 * The administrator's primary colour and radius, written as Bootstrap's CSS variables, and as
 * rules in the few places where Bootstrap's stylesheet holds its blue as a value.
 *
 * Bootstrap derives the colours of a button, of links and of focus rings from `$primary` when
 * its Sass is compiled. The theme uses the compiled stylesheet, so the same derivation
 * (`scss/mixins/_buttons.scss`, `scss/_variables.scss`, `scss/_variables-dark.scss`) is done
 * here, at run time.
 */
import type { ThemeSettings } from "../../src/login/ui-contract";

type Rgb = readonly [red: number, green: number, blue: number];

const white: Rgb = [255, 255, 255];
const black: Rgb = [0, 0, 0];

/** `#rgb` or `#rrggbb`, the two forms `settings.ts` lets through. */
export function parseHex(hex: string): Rgb {
    const digits = hex.slice(1);
    const pairs =
        digits.length === 3 ? [...digits].map(digit => digit + digit) : (digits.match(/.{2}/g) ?? []);
    const [red = 0, green = 0, blue = 0] = pairs.map(pair => Number.parseInt(pair, 16));

    return [red, green, blue];
}

function toHex(color: Rgb): string {
    return `#${color.map(channel => channel.toString(16).padStart(2, "0")).join("")}`;
}

function toList(color: Rgb): string {
    return color.join(", ");
}

/** Sass's `mix($first, $second, $weight)`: `weight` of the first colour, the rest of the second. */
function mix(first: Rgb, second: Rgb, weight: number): Rgb {
    const blend = (index: 0 | 1 | 2) => Math.round(first[index] * weight + second[index] * (1 - weight));

    return [blend(0), blend(1), blend(2)];
}

const tint = (color: Rgb, weight: number) => mix(white, color, weight);
const shade = (color: Rgb, weight: number) => mix(black, color, weight);

function luminance(color: Rgb): number {
    const [red, green, blue] = color.map(channel => {
        const value = channel / 255;

        return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast ratio of WCAG 2, from 1 to 21. */
export function contrastRatio(first: Rgb, second: Rgb): number {
    const [lighter, darker] = [luminance(first), luminance(second)].toSorted((a, b) => b - a) as [
        number,
        number
    ];

    return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Bootstrap's `color-contrast()`: white when it reaches 4.5:1 on the background, otherwise
 * black when that does, otherwise whichever of the two is easier to read.
 */
export function readableOn(background: Rgb): Rgb {
    const minimum = 4.5;
    const withWhite = contrastRatio(background, white);

    if (withWhite >= minimum) {
        return white;
    }

    const withBlack = contrastRatio(background, black);

    return withBlack >= minimum || withBlack > withWhite ? black : white;
}

function rule(selector: string, declarations: Record<string, string>): string {
    const body = Object.entries(declarations)
        .map(([property, value]) => `${property}:${value}`)
        .join(";");

    return `${selector}{${body}}`;
}

/** The mark of a checked checkbox or radio button, as in Bootstrap but in the given colour. */
function checkMark(kind: "checkbox" | "radio", color: Rgb): string {
    const paint = toHex(color).replace("#", "%23");
    const shape =
        kind === "checkbox"
            ? `viewBox='0 0 20 20'%3e%3cpath fill='none' stroke='${paint}' stroke-linecap='round' stroke-linejoin='round' stroke-width='3' d='m6 10 3 3 6-6'/%3e`
            : `viewBox='-4 -4 8 8'%3e%3ccircle r='2' fill='${paint}'/%3e`;

    return `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' ${shape}%3c/svg%3e")`;
}

/**
 * The variables of a solid button, as Bootstrap's `button-variant()` mixin writes them: a
 * colour that carries white text gets darker when hovered and pressed, one that carries
 * black text gets lighter. A disabled button keeps its colours; Bootstrap fades it.
 */
export function buttonVariables(hex: string): Record<string, string> {
    const background = parseHex(hex);
    const text = readableOn(background);
    const isTextWhite = text === white;

    const hover = isTextWhite ? shade(background, 0.15) : tint(background, 0.15);
    const hoverBorder = isTextWhite ? shade(background, 0.2) : tint(background, 0.1);
    const active = isTextWhite ? shade(background, 0.2) : tint(background, 0.2);
    const activeBorder = isTextWhite ? shade(background, 0.25) : tint(background, 0.1);

    return {
        "--bs-btn-color": toHex(text),
        "--bs-btn-bg": toHex(background),
        "--bs-btn-border-color": toHex(background),
        "--bs-btn-hover-color": toHex(readableOn(hover)),
        "--bs-btn-hover-bg": toHex(hover),
        "--bs-btn-hover-border-color": toHex(hoverBorder),
        "--bs-btn-focus-shadow-rgb": toList(mix(text, background, 0.15)),
        "--bs-btn-active-color": toHex(readableOn(active)),
        "--bs-btn-active-bg": toHex(active),
        "--bs-btn-active-border-color": toHex(activeBorder),
        "--bs-btn-disabled-color": toHex(text),
        "--bs-btn-disabled-bg": toHex(background),
        "--bs-btn-disabled-border-color": toHex(background)
    };
}

function primaryRules(hex: string): string[] {
    const primary = parseHex(hex);
    const text = readableOn(primary);
    const button = buttonVariables(hex);
    const focusRing = `0 0 0 0.25rem rgba(${toList(primary)}, 0.25)`;

    const lightLink = primary;
    const lightLinkHover = shade(primary, 0.2);
    const darkLink = tint(primary, 0.4);
    const darkLinkHover = tint(darkLink, 0.2);

    return [
        rule(":root", {
            "--bs-primary": toHex(primary),
            "--bs-primary-rgb": toList(primary),
            "--bs-primary-text-emphasis": toHex(shade(primary, 0.6)),
            "--bs-primary-bg-subtle": toHex(tint(primary, 0.8)),
            "--bs-primary-border-subtle": toHex(tint(primary, 0.6)),
            "--bs-link-color": toHex(lightLink),
            "--bs-link-color-rgb": toList(lightLink),
            "--bs-link-hover-color": toHex(lightLinkHover),
            "--bs-link-hover-color-rgb": toList(lightLinkHover),
            "--bs-focus-ring-color": `rgba(${toList(primary)}, 0.25)`
        }),
        // On a dark background Bootstrap's links are a lighter tint of the primary colour.
        rule("[data-bs-theme=dark]", {
            "--bs-primary-text-emphasis": toHex(tint(primary, 0.4)),
            "--bs-primary-bg-subtle": toHex(shade(primary, 0.8)),
            "--bs-primary-border-subtle": toHex(shade(primary, 0.4)),
            "--bs-link-color": toHex(darkLink),
            "--bs-link-color-rgb": toList(darkLink),
            "--bs-link-hover-color": toHex(darkLinkHover),
            "--bs-link-hover-color-rgb": toList(darkLinkHover)
        }),
        rule(".btn-primary", button),
        // A link button has the focus ring of a button in the colour of links.
        rule(".btn-link", { "--bs-btn-focus-shadow-rgb": toList(mix(text, primary, 0.15)) }),
        rule(".dropdown-menu", {
            "--bs-dropdown-link-active-color": toHex(text),
            "--bs-dropdown-link-active-bg": toHex(primary)
        }),
        // Bootstrap writes its blue into these rules as a value, not as a variable.
        rule(".form-control:focus,.form-select:focus,.form-check-input:focus", {
            "border-color": toHex(tint(primary, 0.5)),
            "box-shadow": focusRing
        }),
        rule(".form-check-input:checked", {
            "background-color": toHex(primary),
            "border-color": toHex(primary)
        }),
        rule(".form-check-input:checked[type=checkbox]", {
            "--bs-form-check-bg-image": checkMark("checkbox", text)
        }),
        rule(".form-check-input:checked[type=radio]", {
            "--bs-form-check-bg-image": checkMark("radio", text)
        }),
        rule(".form-range::-webkit-slider-thumb", { "background-color": toHex(primary) }),
        rule(".form-range::-moz-range-thumb", { "background-color": toHex(primary) }),
        rule(".form-range::-webkit-slider-thumb:active", { "background-color": toHex(tint(primary, 0.7)) }),
        rule(".form-range::-moz-range-thumb:active", { "background-color": toHex(tint(primary, 0.7)) }),
        rule(".form-range:focus::-webkit-slider-thumb", { "box-shadow": `0 0 0 1px #fff, ${focusRing}` }),
        rule(".form-range:focus::-moz-range-thumb", { "box-shadow": `0 0 0 1px #fff, ${focusRing}` })
    ];
}

/** Bootstrap's radii are steps of one scale: small is two thirds of the base, large four thirds. */
function radiusRules(radius: number): string[] {
    const px = (factor: number) => `${Math.round(radius * factor * 100) / 100}px`;

    return [
        rule(":root", {
            "--bs-border-radius": px(1),
            "--bs-border-radius-sm": px(2 / 3),
            "--bs-border-radius-lg": px(4 / 3),
            "--bs-border-radius-xl": px(8 / 3),
            "--bs-border-radius-xxl": px(16 / 3)
        })
    ];
}

/**
 * A stylesheet to load after Bootstrap's. Empty when nothing is configured: the page is then
 * Bootstrap as it comes.
 */
export function themeCss(settings: Pick<ThemeSettings, "primaryColor" | "radius">): string {
    return [
        ...(settings.primaryColor === undefined ? [] : primaryRules(settings.primaryColor)),
        ...(settings.radius === undefined ? [] : radiusRules(settings.radius))
    ].join("\n");
}
