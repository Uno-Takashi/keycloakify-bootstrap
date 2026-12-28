import type { PageShellProps } from "../../src/login/ui-contract";
import "./shell.css";

export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <div className="kc-shell bg-body-tertiary" data-kc-page="" data-layout={settings.layout}>
            <div className="kc-shell__main">
                <div className="kc-shell__toolbar">{toolbar}</div>
                <main className="kc-shell__content">
                    <div className="kc-shell__brand" id="kc-header-wrapper">
                        {brand}
                    </div>
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    className="kc-shell__side"
                    data-kc-side-image=""
                    aria-hidden="true"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </div>
    );
}
