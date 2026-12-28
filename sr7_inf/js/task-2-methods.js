'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  const products = [
    { title: 'Клавиатура', price: 7900 },
    { title: 'Коврик', price: 590 },
    { title: 'Монитор', price: 24900 },
    { title: 'Кабель', price: 350 },
  ];
  const items = products.map((x) => x.title);
  for (const [method, ...args] of [
    ['push', 'USB-хаб'],
    ['unshift', 'Мышь'],
    ['splice', 4, 1],
    ['pop'],
    ['shift'],
    ['concat', ['Наушники']],
  ]) {
    show(method + ' · до', items.slice());
    show('Возвращено', items[method](...args));
    show('После', items.slice());
  }
})();
