import './style.css';

document.getElementById('year').textContent = new Date().getFullYear();

/* Apple Liquid Glass — module + stylesheet are loaded with static tags in the
   HTML (reliable on GitHub Pages); here we only apply the material on load. */
function initLiquidGlass() {
  if (window.__lgApplied) return;
  if (!window.liquidGlass) {
    if ((window.__lgTries = (window.__lgTries || 0) + 1) < 40) {
      setTimeout(initLiquidGlass, 100);
    }
    return;
  }
  window.__lgApplied = true;
  window.liquidGlass.init({ selectors: ['.glass-card', '.site-nav'] });
}

initLiquidGlass();
