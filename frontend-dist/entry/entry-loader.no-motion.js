(() => {
  const root = document.documentElement;
  const app = document.getElementById('app');
  window.__siteEntry = {
    updateConfig() {},
    preserveAnimations(callback) { return callback(); },
    finish() {
      root.classList.remove('entry-loading');
      app?.removeAttribute('inert');
      document.getElementById('entry-loader')?.remove();
      return Promise.resolve();
    }
  };
})();
