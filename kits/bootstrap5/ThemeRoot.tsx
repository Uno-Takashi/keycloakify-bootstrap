import bootstrap from "bootstrap/dist/css/bootstrap.min.css?inline";
import bootstrapRtl from "bootstrap/dist/css/bootstrap.rtl.min.css?inline";
import { useInsertionEffect, useLayoutEffect, useMemo } from "react";
import type { ThemeRootProps } from "../../src/login/ui-contract";
import { themeCss } from "./theme";

/**
 * Bootstrap is a stylesheet, not a provider: the theme is what the `<html>` element says.
 *
 * - The stylesheet. Bootstrap ships one for each writing direction and a page must load only
 *   one of them, so it is put into the page here and not imported as a file.
 * - `data-bs-theme` on `<html>` chooses Bootstrap's light or dark colours.
 * - The administrator's colour and radius follow as Bootstrap's CSS variables (`theme.ts`).
 *
 * Both style elements go to the start of `<head>`, before the theme's own `shell.css`.
 */
export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, direction, children } = props;

    const { primaryColor, radius } = settings;

    const overrides = useMemo(() => themeCss({ primaryColor, radius }), [primaryColor, radius]);

    useInsertionEffect(() => {
        const sheet = document.createElement("style");
        const settingsSheet = document.createElement("style");

        sheet.dataset["kcBootstrap"] = direction;
        sheet.textContent = direction === "rtl" ? bootstrapRtl : bootstrap;
        settingsSheet.dataset["kcBootstrap"] = "settings";
        settingsSheet.textContent = overrides;

        document.head.prepend(sheet, settingsSheet);

        return () => {
            sheet.remove();
            settingsSheet.remove();
        };
    }, [direction, overrides]);

    useLayoutEffect(() => {
        document.documentElement.dataset["bsTheme"] = scheme;

        return () => {
            delete document.documentElement.dataset["bsTheme"];
        };
    }, [scheme]);

    return <>{children}</>;
}
