# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

## [0.1.0] - 2026-12-29

The first release.

### Added

- The 38 login pages of Keycloak, drawn with Bootstrap 5 and Bootstrap Icons: no stylesheet of Keycloak's
  default theme is loaded, and none of Bootstrap's JavaScript.
- Light and dark colour schemes: the system's preference, a switch on the page, `?dark=true|false` from the
  application, or a scheme fixed by the administrator.
- Settings as environment variables of the Keycloak server: primary colour, corner radius, logo, layout with a
  picture beside the form, colour scheme.
- Marks of Keycloak's built-in identity providers.
- Storybook with every state Keycloakify describes for the login pages.
