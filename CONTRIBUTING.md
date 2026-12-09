# Contributing to APEX Corporate

Patches are welcome in the drupal.org issue queue:
https://www.drupal.org/project/issues/apex_corporate. Drupal's coding
standards apply. Report a security problem as `SECURITY.md` describes, never
in the public queue.

## Where a change belongs

- This theme: the corporate look, the utility bar and the page order in
  `partials/_composition.html.twig`.
- [apex_theme](https://www.drupal.org/project/apex_theme): page structure,
  regions and shared templates. If an issue shows with APEX Theme alone,
  report it there.
- The [apex](https://www.drupal.org/project/apex) modules: settings and
  behavior.

## CSS rules

- Use the APEX tokens and scheme properties: no hardcoded colors, lengths,
  durations or opacities.
- Write defaults in a layer that loses to the site owner's settings.
- Use logical properties only, so right-to-left languages work.
- Where a rule needs them, add the `prefers-reduced-motion`,
  `prefers-contrast: more`, `forced-colors: active` and `print` queries.

## Local checks

```sh
phpcs --standard=phpcs.xml .
phpstan analyse -c phpstan.neon
```

Check the file count as well as the exit code: phpcs exits 0 when it read no
files.

## Before you open the merge request

- [ ] phpcs and phpstan pass, with a file count above zero
- [ ] the change belongs in this theme, not in `apex_theme` or an APEX module
- [ ] no new hardcoded color, length, duration or opacity
- [ ] a change to the page order has a test in `tests/`

<!-- cspell:ignore analyse -->
