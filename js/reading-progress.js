/**
 * @file
 * APEX Corporate: a thin reading-progress bar on insight articles.
 *
 * Runs only on an article page (body.apex-article-page) that holds an
 * article.node--type-apex-article. Adds one decorative, aria-hidden bar and
 * scales it from the article's own box, not the page height. The width is set
 * with an inline transform: scaleX(), so no custom property is created.
 * Without JavaScript nothing is added and the page is as before.
 */
(function (Drupal, once) {
  /**
   * Returns how far the article has been read, from 0 to 1.
   *
   * Reading starts when the article's top reaches the top of the viewport and
   * ends when its bottom reaches the bottom of the viewport.
   *
   * @param {HTMLElement} article
   *   The article element.
   *
   * @return {number}
   *   The progress, clamped to 0..1.
   */
  function readProgress(article) {
    const box = article.getBoundingClientRect();
    const viewport = window.innerHeight;
    const distance = box.height - viewport;
    if (distance <= 0) {
      return box.bottom <= viewport ? 1 : 0;
    }
    return Math.min(1, Math.max(0, -box.top / distance));
  }

  /**
   * Adds the reading-progress bar to insight articles.
   *
   * @type {Drupal~behavior}
   */
  Drupal.behaviors.apexCorporateReadingProgress = {
    attach(context) {
      if (!document.body.classList.contains('apex-article-page')) {
        return;
      }
      once('apex-progress', 'article.node--type-apex-article', context)
        .slice(0, 1)
        .forEach((article) => {
          if (document.querySelector('.apex-corporate-progress')) {
            return;
          }
          const bar = document.createElement('div');
          bar.className = 'apex-corporate-progress';
          bar.setAttribute('aria-hidden', 'true');
          document.body.prepend(bar);

          let pending = false;
          const update = () => {
            pending = false;
            bar.style.transform = `scaleX(${readProgress(article)})`;
          };
          const schedule = () => {
            if (!pending) {
              pending = true;
              window.requestAnimationFrame(update);
            }
          };

          window.addEventListener('scroll', schedule, { passive: true });
          window.addEventListener('resize', schedule, { passive: true });
          update();
        });
    },
  };
})(Drupal, once);
