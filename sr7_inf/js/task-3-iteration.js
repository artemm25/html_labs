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
  products.push({ title: 'USB-хаб', price: 1290 });
  products.unshift({ title: 'Мышь', price: 1500 });
  products.splice(4, 1);
  show(
    'До отбора',
    products.map((x) => x.title),
  );
  const budget = products.filter((x) => x.price < 2000);
  show(
    'После filter',
    budget.map((x) => x.price),
  );
  console.assert(budget.every((x) => x.price < 2000));
  const discounted = budget.map((x) => ({ ...x, price: Math.round(x.price * 0.9) }));
  discounted.forEach((x) => show(x.title, x.price + ' руб.'));
  show(
    'После map исходные цены',
    products.map((x) => x.price),
  );
})();
