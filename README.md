# APEX Corporate

APEX Corporate is a free Drupal sub-theme of [APEX
Theme](https://www.drupal.org/project/apex_theme) for consulting, professional
services and other B2B sites.

Project page: https://www.drupal.org/project/apex_corporate

## Requirements

From `apex_corporate.info.yml` and `composer.json`:

- Drupal core `^11.3 || ^12`, and PHP 8.3 or later.
- Base theme: [APEX Theme](https://www.drupal.org/project/apex_theme)
  (`drupal/apex_theme`).
- The [APEX](https://www.drupal.org/project/apex) module (`drupal/apex`),
  submodule `apex_subtheme_helper`. The theme has no `.theme` file, so its PHP
  lives in that module.

Drupal core will not install a theme whose module dependencies are not
installed. Enable `apex_subtheme_helper` first, then the theme.

## Install

1. Add the theme with Composer, which also fetches `drupal/apex_theme` and
   `drupal/apex`:

   ```
   composer require drupal/apex_corporate
   ```

2. Enable the `apex_subtheme_helper` module.
3. At "Appearance", install APEX Corporate and set it as the default theme.

## Contributing and security

See `CONTRIBUTING.md` and `SECURITY.md` in this folder.

## License

GPL-2.0-or-later, as stated in `composer.json`.
