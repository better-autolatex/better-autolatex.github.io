// Main world: Docs can't see a clientWidth override from the isolated content-script world.

window.addEventListener('__bal_resize__', () => {
  const raw = document.documentElement.getAttribute('data-bal-doc-width');
  if (raw !== null) {
    const w = parseInt(raw, 10);
    Object.defineProperty(document.documentElement, 'clientWidth', {
      get() { return w; },
      configurable: true,
    });
  } else {
    // Attribute removed: restore the native Element.prototype getter.
    delete document.documentElement.clientWidth;
  }
  window.dispatchEvent(new Event('resize'));
});
