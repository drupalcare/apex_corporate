/**
 * @file
 * APEX Corporate: link-type labels in the main content (feature CO1).
 *
 * Tells readers before they click that a link leaves the site, opens a file,
 * writes an email or dials a phone. Each qualifying link inside <main> gets one
 * label after its text: a decorative SVG icon (aria-hidden) plus a translated
 * text suffix that screen readers announce. For a file the suffix is visible
 * ("PDF"), because an icon cannot tell one file type from another; for the
 * other kinds it is visually hidden and the icon's shape carries the cue, never
 * a color. The file type comes from the extension only: the size and the real
 * type are not known in the browser.
 *
 * Steps aside for the External Links module (drupal.org/project/extlink): when
 * its settings (drupalSettings.data.extlink) are on the page it marks links
 * itself, so this behavior does nothing; any link that module already marked
 * (data-extlink, its "ext" class or its icon) is skipped as well. Source read
 * 2026-12-11: https://git.drupalcode.org/project/extlink/-/raw/2.0.x/js/extlink.js
 *
 * Without JavaScript the links are plain, as before.
 */
(function (Drupal, drupalSettings, once) {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /**
   * Icon drawings on a 16 by 16 grid, stroked in the text color.
   */
  const ICONS = {
    external: ['M9 2.5h4.5V7', 'M13.5 2.5 7 9', 'M11.5 9.5v4h-9v-9h4'],
    file: ['M4 1.5h5.5l3 3v10h-8.5z', 'M9.5 1.5v3h3'],
    email: ['M1.5 3.5h13v9h-13z', 'm1.5 3.5 6.5 5.5 6.5-5.5'],
    phone: [
      'M4.5 1.5 2 2.5c0 6.5 5 11.5 11.5 11.5l1-2.5-3-1.5-1.5 1.5c-2-1-3.5-2.5-4.5-4.5L7 5.5z',
    ],
  };

  /**
   * File extensions labelled by type, upper-cased for the label.
   */
  const FILE_TYPES = [
    'pdf',
    'doc',
    'docx',
    'xls',
    'xlsx',
    'ppt',
    'pptx',
    'csv',
    'zip',
  ];

  /**
   * Returns the kind of a link, or null when it needs no label.
   *
   * @param {HTMLAnchorElement} link
   *   The link.
   *
   * @return {{kind: string, type: string}|null}
   *   The kind (external, file, email or phone) and, for a file, its type.
   */
  function classify(link) {
    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (e) {
      return null;
    }
    if (url.protocol === 'mailto:') {
      return { kind: 'email', type: '' };
    }
    if (url.protocol === 'tel:') {
      return { kind: 'phone', type: '' };
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }
    const match = url.pathname.toLowerCase().match(/\.([a-z0-9]+)$/);
    if (match && FILE_TYPES.includes(match[1])) {
      return { kind: 'file', type: match[1].toUpperCase() };
    }
    if (url.host !== window.location.host) {
      return { kind: 'external', type: '' };
    }
    return null;
  }

  /**
   * Returns the translated words for a kind.
   *
   * @param {{kind: string, type: string}} found
   *   The result of classify().
   *
   * @return {{text: string, word: string}}
   *   The suffix and the word that, already in the link text, makes it
   *   redundant.
   */
  function words(found) {
    switch (found.kind) {
      case 'file':
        return {
          text: Drupal.t('(@type file)', { '@type': found.type }),
          word: found.type,
        };
      case 'email':
        return { text: Drupal.t('(email)'), word: Drupal.t('email') };
      case 'phone':
        return { text: Drupal.t('(phone)'), word: Drupal.t('phone') };
      default:
        return {
          text: Drupal.t('(external site)'),
          word: Drupal.t('external site'),
        };
    }
  }

  /**
   * Returns whether the External Links module already marked a link.
   *
   * @param {HTMLAnchorElement} link
   *   The link.
   *
   * @return {boolean}
   *   TRUE when the link carries extlink's attribute, class or icon.
   */
  function markedByExtlink(link) {
    return (
      link.hasAttribute('data-extlink') ||
      link.classList.contains('ext') ||
      link.querySelector('.extlink, [data-extlink-placement], svg.ext') !== null
    );
  }

  /**
   * Builds the decorative icon.
   *
   * @param {string} kind
   *   The kind of link.
   *
   * @return {SVGSVGElement}
   *   The icon, hidden from assistive technology.
   */
  function icon(kind) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.classList.add('apex-link-label__icon');
    ICONS[kind].forEach((d) => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  /**
   * Adds link-type labels to links in the main content.
   *
   * @type {Drupal~behavior}
   */
  Drupal.behaviors.apexCorporateLinkLabels = {
    attach(context) {
      if (drupalSettings.data && drupalSettings.data.extlink) {
        return;
      }
      once('apex-link-label', 'main a[href]', context).forEach((link) => {
        const text = link.textContent.trim();
        // An image-only or icon-only link: nothing to append a label to.
        if (text === '' || markedByExtlink(link)) {
          return;
        }
        if (link.closest('nav, [aria-hidden="true"], .visually-hidden')) {
          return;
        }
        const found = classify(link);
        if (!found) {
          return;
        }
        const label = words(found);
        if (text.toLowerCase().includes(label.word.toLowerCase())) {
          return;
        }

        const wrap = document.createElement('span');
        wrap.className = `apex-link-label apex-link-label--${found.kind}`;
        wrap.appendChild(icon(found.kind));
        const suffix = document.createElement('span');
        suffix.className =
          found.kind === 'file'
            ? 'apex-link-label__text'
            : 'apex-link-label__text visually-hidden';
        suffix.textContent = ` ${label.text}`;
        wrap.appendChild(suffix);
        link.appendChild(wrap);
      });
    },
  };
})(Drupal, drupalSettings, once);
