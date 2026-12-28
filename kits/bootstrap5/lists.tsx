import { Fragment } from "react";
import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/**
 * Bootstrap's description list as it comes: the term in bold above its description.
 * Its grid version (`row` and `col-sm-*`) follows the width of the window, not of the card,
 * and squeezes the terms into a few letters per line on a wide screen.
 */
export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <dl id={id} className="mb-0">
            {items.map(({ key, term, description, descriptionId }, index) => (
                <Fragment key={key}>
                    <dt className="text-break">{term}</dt>
                    <dd id={descriptionId} className={cx("text-break", index === items.length - 1 && "mb-0")}>
                        {description}
                    </dd>
                </Fragment>
            ))}
        </dl>
    );
}

export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    const ListTag = ordered ? "ol" : "ul";

    return (
        <ListTag id={id} className={cx("d-flex flex-column gap-2 mb-0", plain && "list-unstyled", className)}>
            {items.map(({ key, id: itemId, content }) => (
                <li key={key} id={itemId}>
                    {content}
                </li>
            ))}
        </ListTag>
    );
}
