import { useId, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

/**
 * A label, a control and the texts under it. Bootstrap has no component for this: its
 * documentation stacks `form-label`, the control, `invalid-feedback` and `form-text`.
 */
export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const labelId = useId();

    // Without a control to point at, the label names the group of controls.
    const isGroup = htmlFor === undefined && label !== undefined;

    const requiredMark = required && (
        <span aria-hidden="true" className="kc-danger">
            {" "}
            *
        </span>
    );

    return (
        <div
            hidden={hidden}
            role={isGroup ? "group" : undefined}
            aria-labelledby={isGroup ? labelId : undefined}
        >
            {label !== undefined &&
                (htmlFor === undefined ? (
                    <span id={labelId} className="form-label d-block">
                        {label}
                        {requiredMark}
                    </span>
                ) : (
                    <label className="form-label" htmlFor={htmlFor}>
                        {label}
                        {requiredMark}
                    </label>
                ))}
            {helpBefore !== undefined && (
                <div id={helpBeforeId} className="form-text mt-0 mb-2" aria-live="polite">
                    {helpBefore}
                </div>
            )}
            {children}
            {error !== undefined && error !== null && error !== false && (
                // Bootstrap shows `invalid-feedback` only as the sibling of an invalid control,
                // which a control inside an input group or a group of radio buttons is not.
                <div id={errorId} className="invalid-feedback d-block" aria-live="polite">
                    {error}
                </div>
            )}
            {helpAfter !== undefined && (
                <div id={helpAfterId} className="form-text" aria-live="polite">
                    {helpAfter}
                </div>
            )}
        </div>
    );
}

/** Bootstrap styles a slider and a colour well with classes of their own. */
function inputClass(type: TextInputProps["type"]): string {
    switch (type) {
        case "range":
            return "form-range";
        case "color":
            return "form-control form-control-color";
        default:
            return "form-control";
    }
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, type, ...rest } = props;

    return (
        <input
            {...rest}
            {...data}
            type={type}
            className={cx(inputClass(type), invalid && "is-invalid")}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/** Bootstrap's input group with a button addon that shows or hides the password. */
export function PasswordInput(props: PasswordInputProps) {
    const { invalid = false, data, showLabel, hideLabel, toggleTabIndex, ...rest } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <div className="input-group">
            <input
                {...rest}
                {...data}
                type={isRevealed ? "text" : "password"}
                className={cx("form-control", invalid && "is-invalid")}
                aria-invalid={invalid ? true : undefined}
            />
            <button
                type="button"
                className="btn btn-outline-secondary d-inline-flex align-items-center"
                tabIndex={toggleTabIndex}
                aria-label={isRevealed ? hideLabel : showLabel}
                aria-controls={rest.id}
                aria-pressed={isRevealed}
                onClick={() => setIsRevealed(current => !current)}
            >
                <Icon name={isRevealed ? "eyeOff" : "eye"} />
            </button>
        </div>
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, ...rest } = props;

    return (
        <textarea
            {...rest}
            {...data}
            className={cx("form-control", invalid && "is-invalid")}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/** Bootstrap's select is the browser's own: it posts its value without any help. */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        size,
        data,
        onChange,
        onBlur
    } = props;

    const values = typeof value === "string" ? (value === "" ? [] : [value]) : value;

    return (
        <select
            {...data}
            id={id}
            name={name}
            multiple={multiple}
            size={size}
            disabled={disabled}
            className={cx("form-select", invalid && "is-invalid")}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={props["aria-describedby"]}
            value={multiple ? values : (values[0] ?? "")}
            onChange={event =>
                onChange(
                    multiple
                        ? [...event.target.selectedOptions].map(option => option.value)
                        : event.target.value
                )
            }
            onBlur={onBlur}
        >
            {allowEmpty && !multiple && (
                // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the empty choice has no text, as in Keycloak's own page
                <option value="" />
            )}
            {options.map(option => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}

/** Bootstrap's check: the input and its label are siblings, joined by the id of the input. */
function Choice(props: ChoiceInputProps & { type: "checkbox" | "radio" }) {
    const { type, id, invalid = false, onChange, onBlur, children, ...rest } = props;

    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className="form-check mb-0">
            <input
                {...rest}
                id={inputId}
                type={type}
                className={cx("form-check-input", invalid && "is-invalid")}
                aria-invalid={invalid ? true : undefined}
                onChange={event => onChange?.(event.target.checked)}
                onBlur={onBlur}
            />
            <label className="form-check-label" htmlFor={inputId}>
                {children}
            </label>
        </div>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    return <Choice {...props} type="checkbox" />;
}

/** A real radio button: the browser keeps the radios of one `name` together. */
export function Radio(props: ChoiceInputProps) {
    return <Choice {...props} type="radio" />;
}
