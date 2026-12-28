# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast

Bootstrap's own colours reach the contrast WCAG 2 level AA asks of text (4.5:1) in both colour schemes on the
pages as this theme draws them. axe reports no violation, contrast included, in the end-to-end tests: the login
page, a wrong password and registration, light and dark, in three browsers. Part of that is by a narrow margin
and rests on choices of the theme:

- Bootstrap's blue (`#0d6efd`), as the colour of links and under the white text of the main button, has 4.50:1
  on white and less on anything darker. So the foot of the card is white, not the grey of a Bootstrap card footer
  (4.24:1), and no link stands on the grey of the page (4.27:1).
- A secondary button is `btn-secondary` (white on grey, 4.69:1). The grey text of `btn-outline-secondary` has
  3.29:1 on the dark card.
- Coloured text uses Bootstrap's `-emphasis` colours and the red of its form feedback, which follow the colour
  scheme; `text-warning` has 1.63:1 on white and `text-danger` 3.41:1 on the dark card.

What axe does not measure: the borders of Bootstrap's text fields and checkboxes are pale, 1.30:1 against the
card in the light scheme and 1.89:1 in the dark one, where WCAG 1.4.11 asks 3:1 for the outline of a control.
The theme keeps them, because they are how Bootstrap looks; a field is also told apart by its label and by the
ring it gets when it has the focus.

A colour set with `LOGIN_THEME_PRIMARY_COLOR` is taken as it is. The text on the main button is then white or
black, whichever can be read, but links on the white card are the colour itself: choose one with 4.5:1 against
white, for example Bootstrap's indigo `#6610f2` (7.19:1). With that value axe reports no violation in the light
scheme; this is tested.

## How Bootstrap is loaded

- Bootstrap ships one stylesheet for left-to-right and one for right-to-left languages, and a page must load
  exactly one. Both travel inside the theme's JavaScript (about 31 kB each, compressed) and `ThemeRoot` puts the
  right one into the page as a `<style>` element. A `Content-Security-Policy` that forbids inline styles blocks
  it; Keycloak's own policy does not.
- The whole stylesheet is loaded, not a build of the parts the pages use.
- Bootstrap's JavaScript and Popper are not loaded. The language menu opens under its button and does not move
  when the window has no room there.
- A checkbox keeps Bootstrap's own corner: `LOGIN_THEME_RADIUS` changes buttons, fields, alerts, the menu and
  the card.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey, a Keycloak behind a `Content-Security-Policy` that restricts styles.
