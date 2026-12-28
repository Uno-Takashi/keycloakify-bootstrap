import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** The page is a small card: its headings take the sizes of Bootstrap's fourth to sixth level. */
const headingSizes = { 1: "h4", 2: "h5", 3: "h6" } as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    const Tag = `h${level}` as const;

    return (
        <Tag id={id} className={`${headingSizes[level]} mb-0 text-break`}>
            {children}
        </Tag>
    );
}

/**
 * Bootstrap's `text-*` colours are the same in both schemes: `text-warning` is too pale on
 * white and `text-danger` too dark on the dark card. The `-emphasis` colours are made for
 * text and follow the colour scheme. An error has the red of Bootstrap's form feedback.
 */
const tones = {
    default: undefined,
    muted: "text-body-secondary",
    info: "text-info-emphasis",
    success: "text-success-emphasis",
    warning: "text-warning-emphasis",
    error: "kc-danger"
} as const;

export function Text(props: TextProps) {
    const {
        id,
        as: Tag = "span",
        tone = "default",
        size = "md",
        strong = false,
        live = false,
        className,
        children
    } = props;

    return (
        <Tag
            id={id}
            className={cx(
                tones[tone],
                size === "sm" && "small",
                strong && "fw-semibold",
                Tag === "p" && "mb-0",
                className
            )}
            aria-live={live ? "polite" : undefined}
        >
            {children}
        </Tag>
    );
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <a
            id={id}
            href={href}
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </a>
    );
}

export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <pre id={id} className="kc-code bg-body-tertiary border rounded p-3 mb-0 fs-6">
            {children}
        </pre>
    );
}
