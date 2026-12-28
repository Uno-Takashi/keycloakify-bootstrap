import restart from "bootstrap-icons/icons/arrow-counterclockwise.svg?raw";
import external from "bootstrap-icons/icons/box-arrow-up-right.svg?raw";
import organization from "bootstrap-icons/icons/building.svg?raw";
import success from "bootstrap-icons/icons/check-circle-fill.svg?raw";
import check from "bootstrap-icons/icons/check-lg.svg?raw";
import chevronRight from "bootstrap-icons/icons/chevron-right.svg?raw";
import copy from "bootstrap-icons/icons/copy.svg?raw";
import download from "bootstrap-icons/icons/download.svg?raw";
import mail from "bootstrap-icons/icons/envelope.svg?raw";
import warning from "bootstrap-icons/icons/exclamation-triangle-fill.svg?raw";
import eyeOff from "bootstrap-icons/icons/eye-slash.svg?raw";
import eye from "bootstrap-icons/icons/eye.svg?raw";
import globe from "bootstrap-icons/icons/globe.svg?raw";
import info from "bootstrap-icons/icons/info-circle-fill.svg?raw";
import key from "bootstrap-icons/icons/key.svg?raw";
import device from "bootstrap-icons/icons/laptop.svg?raw";
import lock from "bootstrap-icons/icons/lock.svg?raw";
import moon from "bootstrap-icons/icons/moon.svg?raw";
import user from "bootstrap-icons/icons/person.svg?raw";
import phone from "bootstrap-icons/icons/phone.svg?raw";
import print from "bootstrap-icons/icons/printer.svg?raw";
import shield from "bootstrap-icons/icons/shield-check.svg?raw";
import sun from "bootstrap-icons/icons/sun.svg?raw";
import error from "bootstrap-icons/icons/x-circle-fill.svg?raw";
import close from "bootstrap-icons/icons/x-lg.svg?raw";
import type { IconName, IconProps, Tone } from "../../src/login/ui-contract";

type Glyph = { className: string; shapes: string };

/**
 * A file of Bootstrap Icons is one `<svg>` element: what is inside it, and the classes
 * Bootstrap Icons gave it.
 */
function read(file: string): Glyph {
    return {
        className: /class="([^"]*)"/.exec(file)?.[1] ?? "bi",
        shapes: file.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")
    };
}

const icons: Record<IconName, Glyph> = {
    check: read(check),
    chevronRight: read(chevronRight),
    close: read(close),
    copy: read(copy),
    device: read(device),
    download: read(download),
    external: read(external),
    eye: read(eye),
    eyeOff: read(eyeOff),
    globe: read(globe),
    key: read(key),
    lock: read(lock),
    mail: read(mail),
    moon: read(moon),
    organization: read(organization),
    phone: read(phone),
    print: read(print),
    restart: read(restart),
    shield: read(shield),
    sun: read(sun),
    user: read(user)
};

const toneIcons: Record<Tone, Glyph> = {
    success: read(success),
    info: read(info),
    warning: read(warning),
    error: read(error)
};

/** Bootstrap Icons' markup for an icon embedded in the page, in the colour of the text. */
function Svg(props: { glyph: Glyph; size: number | undefined }) {
    const { glyph, size = "1em" } = props;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            fill="currentColor"
            className={glyph.className}
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
            // The text of a file from the `bootstrap-icons` package, never anything from the server.
            dangerouslySetInnerHTML={{ __html: glyph.shapes }}
        />
    );
}

/** Icons are decoration: the text or the accessible name beside them carries the meaning. */
export function Icon(props: IconProps) {
    const { name, size } = props;

    return <Svg glyph={icons[name]} size={size} />;
}

/** The icon at the start of an alert. */
export function ToneIcon(props: { tone: Tone }) {
    const { tone } = props;

    return <Svg glyph={toneIcons[tone]} size={undefined} />;
}
