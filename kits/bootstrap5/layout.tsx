import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        <div className="card shadow-sm">
            <div className="card-body p-4">{children}</div>
            {footer !== undefined && footer !== null && (
                // Without the grey of a card footer: Bootstrap's link blue has just the
                // contrast it needs on the white of the card, and less on the grey.
                <div className="card-footer bg-transparent py-3 text-center">{footer}</div>
            )}
        </div>
    );
}

/** Bootstrap has a rule (`<hr>`) but none with a text in it: the text between two borders. */
export function Divider(props: DividerProps) {
    const { children } = props;

    if (children === undefined || children === null) {
        return <hr className="m-0" />;
    }

    return (
        <div className="d-flex align-items-center gap-3">
            <span className="flex-grow-1 border-top" />
            <span className="small text-body-secondary">{children}</span>
            <span className="flex-grow-1 border-top" />
        </div>
    );
}

/** Bootstrap's spacers: 0, 0.25, 0.5, 1 and 1.5 rem. */
const gaps: Record<Gap, string> = { none: "gap-0", xs: "gap-1", sm: "gap-2", md: "gap-3", lg: "gap-4" };

const alignments = {
    start: "align-items-start",
    center: "align-items-center",
    end: "align-items-end",
    stretch: "align-items-stretch",
    baseline: "align-items-baseline"
} as const;

const justifications = {
    start: "justify-content-start",
    center: "justify-content-center",
    end: "justify-content-end",
    between: "justify-content-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as: Tag = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    const isList = Tag === "ul" || Tag === "ol";

    return (
        <Tag
            id={id}
            className={cx(
                "d-flex",
                direction === "column" && "flex-column",
                gaps[gap],
                align !== undefined && alignments[align],
                justify !== undefined && justifications[justify],
                wrap && "flex-wrap",
                isList && "list-unstyled mb-0",
                className
            )}
        >
            {children}
        </Tag>
    );
}
