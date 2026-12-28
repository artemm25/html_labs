'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) show('Чётное', i);
    else show('Нечётное', i);
  }
  let x = 3;
  while (x > 0) show('Отсчёт', x--);
})();
