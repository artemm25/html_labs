'use strict';
(() => {
  function convertTemp(value, from, to) {
    if (![from, to].every((u) => ['C', 'F', 'K'].includes(u)))
      throw Error('Допустимые единицы — C, F, K.');
    if (value === '' || !Number.isFinite(Number(value))) throw Error('Введите число.');
    const x = Number(value),
      c = from === 'F' ? (x - 32) / 1.8 : from === 'K' ? x - 273.15 : x;
    if (c < -273.15000001) throw Error('Температура ниже абсолютного нуля.');
    return to === 'F' ? c * 1.8 + 32 : to === 'K' ? c + 273.15 : c;
  }
  function solve(value, from, to) {
    return (
      convertTemp(value, from.toUpperCase(), to.toUpperCase()).toFixed(2) +
      ' ' +
      to.toUpperCase()
    );
  }
  for (let c = 0; c <= 100; c += 10) {
    const row = document.querySelector('tbody').insertRow();
    for (const unit of ['C', 'F', 'K'])
      row.insertCell().textContent = convertTemp(c, 'C', unit).toFixed(2);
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
})();
