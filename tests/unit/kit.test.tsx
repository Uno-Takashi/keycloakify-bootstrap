/**
 * What only the Bootstrap kit does. The tests every kit must pass are in
 * `ui-contract.test.tsx`; this file is the one test file that belongs to `src/login/ui/`.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { readThemeSettings } from "../../src/login/settings";
import { Field, Icon, LocaleMenu, Radio, Select, ThemeRoot } from "../../src/login/ui";
import { buttonVariables, contrastRatio, parseHex, themeCss } from "../../src/login/ui/theme";

const bootstrapCss = readFileSync(
    join(import.meta.dirname, "../../node_modules/bootstrap/dist/css/bootstrap.css"),
    "utf8"
);

/** The declarations of the first rule with this selector in Bootstrap's own stylesheet. */
function bootstrapRule(selector: string): Record<string, string> {
    const start = bootstrapCss.indexOf(`\n${selector} {`);
    const body = bootstrapCss.slice(bootstrapCss.indexOf("{", start) + 1, bootstrapCss.indexOf("}", start));

    return Object.fromEntries(
        body
            .split(";")
            .map(declaration => declaration.split(":").map(part => part.trim()))
            .filter((parts): parts is [string, string] => parts.length === 2)
    );
}

/** `#fff` and `#ffffff` are the same colour. */
function longHex(value: string): string {
    return /^#[0-9a-f]{3}$/.test(value)
        ? `#${value.slice(1).replaceAll(/./g, digit => digit + digit)}`
        : value;
}

function ratio(first: string, second: string): number {
    return contrastRatio(parseHex(first), parseHex(second));
}

describe("the administrator's colour as Bootstrap's variables", () => {
    test.each(["primary", "secondary", "success", "info", "warning", "danger"])(
        "a button in Bootstrap's %s gets the colours Bootstrap's stylesheet gives it",
        name => {
            const theirs = bootstrapRule(`.btn-${name}`);
            const ours = buttonVariables(longHex(theirs["--bs-btn-bg"] ?? ""));

            expect(ours).toEqual(
                Object.fromEntries(
                    Object.keys(ours).map(variable => [variable, longHex(theirs[variable] ?? "")])
                )
            );
        }
    );

    test("links, focus rings and form controls follow, with Bootstrap's values for its own blue", () => {
        const css = themeCss({ primaryColor: "#0d6efd", radius: undefined });
        const root = bootstrapRule(":root,\n[data-bs-theme=light]");
        const dark = bootstrapRule("[data-bs-theme=dark]");

        expect(css).toContain(`--bs-link-color:${root["--bs-link-color"]};`);
        expect(css).toContain(`--bs-link-hover-color:${root["--bs-link-hover-color"]};`);
        expect(css).toContain(`--bs-link-color-rgb:${root["--bs-link-color-rgb"]};`);
        expect(css).toContain(`--bs-primary-bg-subtle:${root["--bs-primary-bg-subtle"]};`);
        expect(css).toContain(
            `[data-bs-theme=dark]{--bs-primary-text-emphasis:${dark["--bs-primary-text-emphasis"]};`
        );
        expect(css).toContain(`--bs-link-color:${dark["--bs-link-color"]};`);
        expect(css).toContain(`--bs-link-hover-color:${dark["--bs-link-hover-color"]};`);
        expect(css).toContain(
            `.form-control:focus,.form-select:focus,.form-check-input:focus{border-color:${bootstrapRule(".form-control:focus")["border-color"]};`
        );
        expect(css).toContain(".form-check-input:checked{background-color:#0d6efd;border-color:#0d6efd}");
    });

    test("the text on the primary colour is the one of white and black that can be read", () => {
        const unreadable = ["#6610f2", "#0958d9", "#ffc107", "#7fff00", "#808080", "#000", "#fff"].filter(
            color => {
                const { "--bs-btn-color": text = "", "--bs-btn-bg": background = "" } =
                    buttonVariables(color);
                const other = text === "#ffffff" ? "#000000" : "#ffffff";

                // White whenever it reaches 4.5:1, as in Bootstrap; otherwise the better of the two.
                return ratio(text, background) < 4.5 && ratio(text, background) < ratio(other, background);
            }
        );

        expect(unreadable).toEqual([]);
        expect(buttonVariables("#6610f2")["--bs-btn-color"]).toBe("#ffffff");

        // A light colour: black text, a black check mark, and it gets lighter when hovered.
        const css = themeCss({ primaryColor: "#ffc107", radius: undefined });

        expect(css).toContain("--bs-btn-color:#000000;");
        expect(css).toContain("stroke='%23000000'");
        expect(css).toContain("--bs-dropdown-link-active-color:#000000;");
    });

    test("the radius moves Bootstrap's whole scale, and nothing is written when nothing is set", () => {
        expect(themeCss({ primaryColor: undefined, radius: 12 })).toBe(
            ":root{--bs-border-radius:12px;--bs-border-radius-sm:8px;--bs-border-radius-lg:16px;--bs-border-radius-xl:32px;--bs-border-radius-xxl:64px}"
        );
        expect(themeCss({ primaryColor: undefined, radius: 0 })).toContain("--bs-border-radius:0px;");
        expect(themeCss({ primaryColor: undefined, radius: undefined })).toBe("");
    });
});

function renderRoot(properties: Parameters<typeof readThemeSettings>[0], scheme: "light" | "dark") {
    return render(
        <ThemeRoot settings={readThemeSettings(properties)} scheme={scheme} direction="ltr">
            <p>page</p>
        </ThemeRoot>
    );
}

/** Which of the kit's style elements are in `<head>`, in their order. */
function sheets() {
    return [...document.head.querySelectorAll<HTMLStyleElement>("style[data-kc-bootstrap]")].map(
        sheet => sheet.dataset["kcBootstrap"]
    );
}

describe("ThemeRoot", () => {
    test("names the colour scheme on <html> and puts Bootstrap first in <head>", () => {
        const own = document.createElement("style");

        document.head.append(own);

        const { rerender, unmount } = renderRoot({ LOGIN_THEME_PRIMARY_COLOR: "#6610f2" }, "dark");

        expect(document.documentElement.dataset["bsTheme"]).toBe("dark");
        expect(sheets()).toEqual(["ltr", "settings"]);
        expect(document.head.firstElementChild?.getAttribute("data-kc-bootstrap")).toBe("ltr");
        expect(document.head.querySelector('[data-kc-bootstrap="settings"]')?.textContent).toContain(
            ".btn-primary{--bs-btn-color:#ffffff;--bs-btn-bg:#6610f2;"
        );

        rerender(
            <ThemeRoot settings={readThemeSettings({})} scheme="light" direction="rtl">
                <p>page</p>
            </ThemeRoot>
        );

        // One stylesheet of Bootstrap at a time: the right-to-left one replaces the other.
        expect(document.documentElement.dataset["bsTheme"]).toBe("light");
        expect(sheets()).toEqual(["rtl", "settings"]);
        expect(document.head.querySelector('[data-kc-bootstrap="settings"]')?.textContent).toBe("");

        unmount();

        expect(sheets()).toEqual([]);
        expect(document.documentElement.dataset["bsTheme"]).toBeUndefined();

        own.remove();
    });
});

function renderMenu() {
    render(
        <>
            <LocaleMenu
                label="Languages"
                current={{ languageTag: "en", label: "English" }}
                languages={[
                    { languageTag: "ar", label: "عربي", href: "#ar" },
                    { languageTag: "de", label: "Deutsch", href: "#de" },
                    { languageTag: "en", label: "English", href: "#en" },
                    { languageTag: "ja", label: "日本語", href: "#ja" }
                ]}
            />
            <button type="button">Next</button>
        </>
    );

    return {
        trigger: screen.getByRole("button", { name: "Languages: English" }),
        entry: (name: string) => screen.getByRole("menuitem", { name })
    };
}

describe("LocaleMenu", () => {
    test("is closed at first and marks the current language", () => {
        const { trigger, entry } = renderMenu();

        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
        expect(screen.getByRole("menu").classList.contains("show")).toBe(false);
        expect(screen.getByRole("menu").id).toBe(trigger.getAttribute("aria-controls"));
        expect(entry("English").getAttribute("aria-current")).toBe("true");
        expect(entry("Deutsch").getAttribute("aria-current")).toBeNull();
    });

    test("the arrow keys open it and move through the languages, around both ends", async () => {
        const { trigger, entry } = renderMenu();

        trigger.focus();
        await userEvent.keyboard("{ArrowDown}");

        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByRole("menu").classList.contains("show")).toBe(true);
        expect(document.activeElement).toBe(entry("عربي"));

        await userEvent.keyboard("{ArrowDown}");
        expect(document.activeElement).toBe(entry("Deutsch"));

        await userEvent.keyboard("{ArrowUp}{ArrowUp}");
        expect(document.activeElement).toBe(entry("日本語"));

        await userEvent.keyboard("{ArrowDown}");
        expect(document.activeElement).toBe(entry("عربي"));

        await userEvent.keyboard("{End}");
        expect(document.activeElement).toBe(entry("日本語"));

        await userEvent.keyboard("{Home}");
        expect(document.activeElement).toBe(entry("عربي"));

        await userEvent.keyboard("e");
        expect(document.activeElement).toBe(entry("English"));
    });

    test("Escape closes it and gives the focus back to the button", async () => {
        const { trigger, entry } = renderMenu();

        trigger.focus();
        await userEvent.keyboard("{ArrowUp}");
        expect(document.activeElement).toBe(entry("日本語"));

        await userEvent.keyboard("{Escape}");

        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(document.activeElement).toBe(trigger);
    });

    test("Enter on the button opens it at the first language, and Space follows a language", async () => {
        const { trigger, entry } = renderMenu();
        const onClick = vi.fn<(event: MouseEvent) => void>(event => event.preventDefault());

        entry("عربي").addEventListener("click", onClick);

        trigger.focus();
        await userEvent.keyboard("{Enter}");
        expect(document.activeElement).toBe(entry("عربي"));

        await userEvent.keyboard(" ");
        expect(onClick).toHaveBeenCalledOnce();
    });

    test("Tab leaves it and closes it; a click elsewhere closes it too", async () => {
        const { trigger } = renderMenu();

        trigger.focus();
        await userEvent.keyboard("{ArrowDown}");
        await userEvent.tab();

        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Next" }));
        expect(trigger.getAttribute("aria-expanded")).toBe("false");

        await userEvent.click(trigger);
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        // Opened with the mouse, the focus stays on the button.
        expect(document.activeElement).toBe(trigger);

        await userEvent.click(document.body);
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
    });
});

describe("other parts", () => {
    test("an icon is the drawing of Bootstrap Icons, inline and hidden from screen readers", () => {
        const { container } = render(<Icon name="eye" size={24} />);
        const svg = container.querySelector("svg");

        expect(svg?.getAttribute("class")).toBe("bi bi-eye");
        expect(svg?.getAttribute("aria-hidden")).toBe("true");
        expect(svg?.getAttribute("width")).toBe("24");
        expect(svg?.querySelectorAll("path").length).toBeGreaterThan(0);
        expect(container.querySelector("svg svg")).toBeNull();
    });

    test("a field without a control of its own is a group that its label names", () => {
        render(
            <Field label="Device" error="Choose one" errorId="input-error-device">
                <Radio name="device" value="1">
                    Phone
                </Radio>
            </Field>
        );

        const group = screen.getByRole("group", { name: "Device" });

        expect(group.contains(screen.getByLabelText("Phone"))).toBe(true);
        expect(group.querySelector("#input-error-device")?.textContent).toBe("Choose one");
    });

    test("a select tells the page one value, or every chosen value", async () => {
        const options = [
            { value: "cat", label: "Cat" },
            { value: "dog", label: "Dog" }
        ];
        const onOne = vi.fn<(value: string | string[]) => void>();
        const onSeveral = vi.fn<(value: string | string[]) => void>();

        render(
            <>
                <Select id="one" name="one" options={options} value="" allowEmpty onChange={onOne} />
                <Select
                    id="several"
                    name="several"
                    options={options}
                    value={["cat"]}
                    multiple
                    onChange={onSeveral}
                />
            </>
        );

        await userEvent.selectOptions(document.querySelector("#one") as HTMLElement, "dog");
        expect(onOne).toHaveBeenCalledWith("dog");

        await userEvent.selectOptions(document.querySelector("#several") as HTMLElement, "dog");
        expect(onSeveral).toHaveBeenCalledWith(["cat", "dog"]);
    });
});
