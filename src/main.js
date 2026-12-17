import './style.css';

document.getElementById('year').textContent = new Date().getFullYear();

/* Apple Liquid Glass — framework-free rim-light material applied to the
   site's existing frosted-glass surfaces. */
function initLiquidGlass() {
  if (window.__lgLoading) return;
  window.__lgLoading = true;
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/liquid-glass.css';
  document.head.appendChild(css);

  var script = document.createElement('script');
  script.src = '/liquid-glass.js';
  script.onload = function () {
    if (window.liquidGlass) {
      window.liquidGlass.init({
        selectors: ['.glass-card', '.site-nav']
      });
    }
  };
  document.body.appendChild(script);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLiquidGlass);
} else {
  initLiquidGlass();
}
