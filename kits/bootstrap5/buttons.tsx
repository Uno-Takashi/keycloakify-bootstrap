import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

/**
 * Bootstrap has no neutral button. `btn-secondary` is the one its documentation puts beside a
 * primary button, and its white on grey is readable in both colour schemes, which the grey
 * text of `btn-outline-secondary` on a dark page is not.
 */
const variants = {
    primary: "btn-primary",
    default: "btn-secondary",
    danger: "btn-danger",
    text: "btn-link"
} as const;

/** An icon beside the text needs a flex box to sit in the middle of the line. */
const withIcon = "d-inline-flex align-items-center justify-content-center gap-2";

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block = false,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <button
            {...data}
            id={id}
            type={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={cx(
                "btn",
                variants[variant],
                block && "w-100",
                icon !== undefined && withIcon,
                className
            )}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} />}
            {children}
        </button>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block = false, iconNode, tabIndex, children } = props;

    const hasIcon = iconNode !== undefined && iconNode !== null && iconNode !== false;

    return (
        <a
            id={id}
            href={href}
            tabIndex={tabIndex}
            className={cx("btn", variants[variant], block && "w-100", hasIcon && withIcon)}
        >
            {iconNode}
            {children}
        </a>
    );
}

/** A button of the toolbar above the card: the colour of the text, no frame. */
export const toolbarButton = "btn btn-link link-body-emphasis text-decoration-none";

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <button
            id={id}
            type="button"
            tabIndex={tabIndex}
            className={cx(toolbarButton, "d-inline-flex")}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        >
            <Icon name={icon} size={20} />
        </button>
    );
}

/** One entry of Bootstrap's list group "with custom content", as a button. */
export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <div className="list-group">
            <button
                id={id}
                type={type}
                name={name}
                value={value}
                disabled={disabled}
                className={cx(
                    "list-group-item list-group-item-action d-flex align-items-center gap-3 py-3",
                    disabled === true && "opacity-50"
                )}
                onClick={onClick}
            >
                {icon !== undefined && <Icon name={icon} size={24} />}
                <span className="d-flex flex-column flex-grow-1 text-break">
                    <span className="fw-semibold text-body-emphasis">{title}</span>
                    {description !== undefined && <span className="small">{description}</span>}
                </span>
                <span className="kc-mirror-rtl">
                    <Icon name="chevronRight" />
                </span>
            </button>
        </div>
    );
}
