'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  const rectangle = function (a, b) {
    return a * b;
  };
  const circle = (r) => Math.PI * r ** 2;
  function solve(shape, x, y) {
    const a = Number(x),
      b = Number(y);
    if (
      !Number.isFinite(a) ||
      a <= 0 ||
      (shape !== 'Круг' && (!Number.isFinite(b) || b <= 0))
    )
      throw Error('Укажите положительные размеры.');
    switch (shape) {
      case 'Круг':
        return circle(a).toFixed(2);
      case 'Треугольник':
        return (rectangle(a, b) / 2).toFixed(2);
      default:
        return rectangle(a, b).toFixed(2);
    }
  }
  function update(event) {
    event?.preventDefault();
    let message;
    try {
      message = solve(
        ...Array.from(document.querySelectorAll('input,textarea,select'), (el) =>
          el.value.trim(),
        ),
      );
    } catch (error) {
      message = error.message;
    }
    document.querySelector('.result').textContent = message;
    console.log(message);
  }
  document.querySelector('form').onsubmit = update;
  update();
  for (let r = 1; r <= 10; r++) {
    const s = 'r = ' + r + ', S = ' + circle(r).toFixed(2);
    console.log(s);
    document.querySelector('pre').textContent += s + '\n';
  }
})();
