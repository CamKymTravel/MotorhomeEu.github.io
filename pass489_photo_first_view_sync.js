/* Pass489: deferred photo fixes otherwise miss a card already rendered during
   startup/resume. Refresh only its picture, never the card or answer store. */
(function () {
  'use strict';
  function syncInitialPhoto() {
    if (typeof PASS112_ONLINE_PHOTO_PREVIEW === 'undefined' ||
        typeof pictureMarkup !== 'function' ||
        typeof DATA === 'undefined') return false;
    const card = document.getElementById('card');
    const figure = card?.querySelector('.photo-block[data-pid]');
    const image = figure?.querySelector('img');
    const id = figure?.dataset.pid;
    const photo = id && PASS112_ONLINE_PHOTO_PREVIEW[id];
    if (!image || !photo?.src) return false;
    const shown = image.getAttribute('src');
    if (shown === photo.src) return false;
    // A working alternate of the CURRENT picture must not be interrupted.
    if (typeof imageAlternates === 'function' &&
        imageAlternates(photo).some(a => a.src === shown)) return false;
    const row = DATA.find(d => d.id === id);
    if (!row) return false;
    const markup = pictureMarkup(row);
    if (!markup || !markup.includes('photo-block')) return false;
    figure.outerHTML = markup;
    // The original full-photo handler is delegated. Reinstate its keyboard
    // affordance in case a MutationObserver only watches direct card children.
    const refreshed = card.querySelector('.photo-block[data-pid] img');
    if (refreshed) {
      refreshed.tabIndex = 0;
      refreshed.setAttribute('role', 'button');
      refreshed.setAttribute('aria-label', 'Enlarge photograph: ' + (refreshed.alt || 'experience image'));
    }
    return true;
  }
  if (typeof window !== 'undefined') window.__kymPhotoFirstViewSync489 = {
    version: 489, sync: syncInitialPhoto
  };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', syncInitialPhoto, { once: true });
    else syncInitialPhoto();
  }
})();
