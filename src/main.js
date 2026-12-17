import './style.css';

document.getElementById('year').textContent = new Date().getFullYear();

/* Apple Liquid Glass — module + stylesheet are loaded with static tags in the
   HTML (reliable on GitHub Pages); here we only apply the material on load. */
function initLiquidGlass() {
  if (!window.liquidGlass || window.__lgApplied) return;
  window.__lgApplied = true;
  window.liquidGlass.init({ selectors: ['.glass-card', '.site-nav'] });
}

if (document.readyState === 'complete') initLiquidGlass();
else window.addEventListener('load', initLiquidGlass);
