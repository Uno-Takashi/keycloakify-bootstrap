# keycloakify-bootstrap

A login theme for [Keycloak](https://www.keycloak.org/) in the look of [Bootstrap](https://getbootstrap.com/), built
with [Keycloakify](https://www.keycloakify.dev/).

All 38 pages a user can meet while signing in — login, registration, password reset, one-time codes, passkeys,
consent, account linking — are drawn with Bootstrap 5 markup and classes and Bootstrap Icons. No stylesheet of
Keycloak's default theme is loaded, and none of Bootstrap's JavaScript. Works in Chrome, Firefox and Safari.

| Light                                                                                       | Dark, with an error                                                                     |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| ![The login page in the light scheme, with identity providers](docs/images/login-light.png) | ![The login page in the dark scheme, with a wrong password](docs/images/login-dark.png) |

| Split layout with a picture and another primary colour                       | On a phone                                                              |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![The login form on the left, a picture on the right](docs/images/split.png) | ![The registration page at phone width](docs/images/register-phone.png) |

- **Keycloak stays Keycloak.** Every page posts the same data, with the same element ids, as the default theme;
  an automated test compares each page with it.
- **Light and dark**, following the system, a switch on the page, or the application (`&dark=true`).
- **Configured with environment variables** of the Keycloak server: colour, radius, logo, layout. No rebuild.
- **Accessible**: every control has a name, works with the keyboard, and reports errors in text.
- **In Keycloak's languages**, right-to-left included.

## Use it

1. Download the jar for your version of Keycloak from the
   [latest release](https://github.com/Uno-Takashi/keycloakify-bootstrap/releases/latest):

    | Bootstrap | Keycloak | File                                                                                                                                                                               |
    | --------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | 5         | 26       | [keycloakify-bootstrap5-for-keycloak-26.jar](https://github.com/Uno-Takashi/keycloakify-bootstrap/releases/latest/download/keycloakify-bootstrap5-for-keycloak-26.jar)             |
    | 5         | 22 to 25 | [keycloakify-bootstrap5-for-keycloak-22-to-25.jar](https://github.com/Uno-Takashi/keycloakify-bootstrap/releases/latest/download/keycloakify-bootstrap5-for-keycloak-22-to-25.jar) |

2. Copy it into `/opt/keycloak/providers/` and restart Keycloak.
3. In the admin console: _Realm settings → Themes → Login theme → `bootstrap`_.

[docs/versioning.md](docs/versioning.md) says which major versions of Bootstrap and Keycloak a release supports.

See [docs/configuration.md](docs/configuration.md) for the settings and [docs/limits.md](docs/limits.md) for
what is not covered.

## Make it yours

Needs Node.js 22 or later and pnpm; the jar also needs Java and Maven.

```bash
pnpm install
pnpm dev                  # one page from mocked data: http://localhost:5173/?page=register.ftl
pnpm storybook            # every state of every page
pnpm check                # types, lint, format, unit tests
pnpm build-keycloak-theme # the jars, in dist_keycloak/
pnpm test:e2e             # the jar in a real Keycloak (needs Docker)
```

Pages live in `src/login/pages/` and only use the components of `kits/bootstrap5/`, which is the one place that
imports Bootstrap. To change the look, change the kit; to change a page, change the page.
[docs/development.md](docs/development.md) explains the structure and the checks.

## Other component libraries

The same login theme, with the same settings, in the look of:

- [Ant Design](https://github.com/Uno-Takashi/keycloakify-antd)
- [Mantine](https://github.com/Uno-Takashi/keycloakify-mantine)
- [Chakra UI](https://github.com/Uno-Takashi/keycloakify-chakra)
- [daisyUI](https://github.com/Uno-Takashi/keycloakify-daisyui)
- [Basecoat](https://github.com/Uno-Takashi/keycloakify-basecoat)

## Licence

[MIT](LICENSE). Brand marks of identity providers come from [Simple Icons](https://simpleicons.org/) (CC0) and
belong to their owners.
