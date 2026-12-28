'use strict';
(() => {
  const root = document.documentElement,
    system = matchMedia('(prefers-color-scheme:dark)');
  for (const key of ['theme', 'color']) {
    const field = document.getElementById(key);
    field.value = localStorage.getItem(key) || (key === 'theme' ? 'auto' : 'green');
    field.onchange = () => {
      localStorage.setItem(key, field.value);
      root.dataset[key] =
        field.value === 'auto' ? (system.matches ? 'dark' : 'light') : field.value;
    };
  }
  system.onchange = () => {
    if (document.querySelector('#theme').value === 'auto')
      root.dataset.theme = system.matches ? 'dark' : 'light';
  };
  let scale = Number(localStorage.getItem('scale') || 1);
  function resize(delta) {
    scale = Math.min(1.5, Math.max(0.8, Math.round((scale + delta) * 10) / 10));
    root.style.setProperty('--scale', scale);
    localStorage.setItem('scale', scale);
    document.querySelector('output').textContent = Math.round(scale * 100) + '%';
  }
  resize(0);
  document.querySelector('#minus').onclick = () => resize(-0.1);
  document.querySelector('#plus').onclick = () => resize(0.1);
})();
