/** Joins class names, leaving out the ones that do not apply. */
export function cx(...names: (string | false | undefined)[]): string | undefined {
    const joined = names.filter(Boolean).join(" ");

    return joined === "" ? undefined : joined;
}
