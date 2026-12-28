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
  show(
    'Каталог',
    products.map((x) => x.title),
  );
  show('Количество', products.length);
  show('Первый', products[0]);
  show('Последний', products.at(-1));
})();
