import type { AlertProps, SpinnerProps, Tone } from "../../src/login/ui-contract";
import { ToneIcon } from "./Icon";

const alertClasses: Record<Tone, string> = {
    success: "alert-success",
    info: "alert-info",
    warning: "alert-warning",
    error: "alert-danger"
};

/** Bootstrap's alert "with an icon": the icon and the text side by side. */
export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    return (
        <div id={id} className={`alert ${alertClasses[tone]} d-flex gap-2 mb-0`} role="alert">
            <span className="flex-shrink-0">
                <ToneIcon tone={tone} />
            </span>
            <div className="flex-grow-1 text-break">
                {title !== undefined && <div className="alert-heading fw-semibold">{title}</div>}
                {children}
            </div>
        </div>
    );
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <div className="d-flex justify-content-center">
            <output className="spinner-border text-primary">
                <span className="visually-hidden">{label}</span>
            </output>
        </div>
    );
}
