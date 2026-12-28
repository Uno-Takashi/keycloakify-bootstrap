import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { toolbarButton } from "./buttons";
import { cx } from "./classes";
import { Icon } from "./Icon";

function entriesOf(menu: HTMLElement | null): HTMLElement[] {
    return [...(menu?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
}

/**
 * Bootstrap's dropdown, without Bootstrap's JavaScript: the markup and the classes are the
 * documented ones (`data-bs-popper="static"` is what Bootstrap itself sets on a menu it
 * places with CSS alone), and this component opens and closes it.
 *
 * With the keyboard it is a menu button: Enter, Space and the arrow keys open the menu and
 * move into it; the arrow keys, Home, End and a letter move between the languages; Enter and
 * Space choose one; Escape closes the menu and gives the focus back to the button; Tab moves
 * on and closes it.
 */
export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    const [isOpen, setIsOpen] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLUListElement>(null);
    /** The entry that gets the focus once the menu is drawn open. */
    const entryToFocusRef = useRef<"first" | "last" | undefined>(undefined);

    const menuId = useId();

    const open = (entryToFocus?: "first" | "last") => {
        entryToFocusRef.current = entryToFocus;
        setIsOpen(true);
    };

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        // Opened with the keyboard, the focus moves into the menu; opened with the mouse,
        // it stays where it is.
        if (entryToFocusRef.current !== undefined) {
            const all = entriesOf(menuRef.current);

            (entryToFocusRef.current === "first" ? all[0] : all.at(-1))?.focus();
        }

        // A click or the focus anywhere else closes the menu: Tab leaves it that way.
        const closeWhenOutside = (event: Event) => {
            if (event.target instanceof Node && rootRef.current?.contains(event.target) !== true) {
                setIsOpen(false);
            }
        };

        // Heard on the page, because Safari does not focus a button that is clicked.
        const closeOnEscape = (event: globalThis.KeyboardEvent) => {
            if (event.key !== "Escape") {
                return;
            }

            const focused = document.activeElement;

            setIsOpen(false);

            if (
                focused === null ||
                focused === document.body ||
                rootRef.current?.contains(focused) === true
            ) {
                buttonRef.current?.focus();
            }
        };

        document.addEventListener("pointerdown", closeWhenOutside);
        document.addEventListener("focusin", closeWhenOutside);
        document.addEventListener("keydown", closeOnEscape);

        return () => {
            document.removeEventListener("pointerdown", closeWhenOutside);
            document.removeEventListener("focusin", closeWhenOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [isOpen]);

    const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();

            const entryToFocus = event.key === "ArrowDown" ? "first" : "last";

            if (isOpen) {
                const all = entriesOf(menuRef.current);

                (entryToFocus === "first" ? all[0] : all.at(-1))?.focus();
            } else {
                open(entryToFocus);
            }
        }
    };

    const onMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
        const all = entriesOf(menuRef.current);
        const index = all.findIndex(entry => entry === document.activeElement);

        const move = (next: number) => {
            event.preventDefault();
            all.at(next % all.length)?.focus();
        };

        switch (event.key) {
            case "ArrowDown":
                return move(index + 1);
            case "ArrowUp":
                return move(index - 1);
            case "Home":
                return move(0);
            case "End":
                return move(-1);
            case " ":
                // A link follows Enter by itself; an entry of a menu also follows Space.
                event.preventDefault();
                return all[index]?.click();
            default: {
                if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
                    return;
                }

                // A letter moves to the next language that starts with it.
                const letter = event.key.toLocaleLowerCase();
                const next = [...all.slice(index + 1), ...all.slice(0, index + 1)].find(entry =>
                    (entry.textContent ?? "").trim().toLocaleLowerCase().startsWith(letter)
                );

                next?.focus();
            }
        }
    };

    return (
        <div className="dropdown" ref={rootRef}>
            <button
                ref={buttonRef}
                id="kc-current-locale-link"
                type="button"
                className={cx(toolbarButton, "dropdown-toggle d-inline-flex align-items-center gap-2")}
                aria-label={`${label}: ${current.label}`}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={menuId}
                // A click that comes from the keyboard (Enter, Space) counts no mouse button.
                onClick={event => {
                    if (isOpen) {
                        setIsOpen(false);
                    } else {
                        open(event.detail === 0 ? "first" : undefined);
                    }
                }}
                onKeyDown={onButtonKeyDown}
            >
                <Icon name="globe" />
                {current.label}
            </button>
            <ul
                ref={menuRef}
                id={menuId}
                role="menu"
                aria-label={label}
                className={cx("dropdown-menu dropdown-menu-end kc-locale-menu", isOpen && "show")}
                data-bs-popper="static"
                onKeyDown={onMenuKeyDown}
            >
                {languages.map(({ languageTag, label: languageLabel, href }, index) => {
                    const isCurrent = languageTag === current.languageTag;

                    return (
                        <li key={languageTag} role="none">
                            <a
                                id={`language-${index + 1}`}
                                role="menuitem"
                                className={cx("dropdown-item", isCurrent && "active")}
                                href={href}
                                lang={languageTag}
                                tabIndex={-1}
                                aria-current={isCurrent ? "true" : undefined}
                            >
                                {languageLabel}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
