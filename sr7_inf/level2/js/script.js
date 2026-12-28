'use strict';
(() => {
  const goods = [
    { name: 'Яблоки', price: 135 },
    { name: 'Чай', price: 285 },
    { name: 'Молоко', price: 98 },
    { name: 'Сыр', price: 200 },
  ];
  function solve(limit) {
    if (!limit || !Number.isFinite(+limit) || limit < 0)
      throw Error('Укажите неотрицательный лимит.');
    const list = goods
      .filter((item) => item.price <= Number(limit))
      .map((item) => item.name + ' - ' + item.price + ' руб.');
    return (
      'Исходный список — ' +
      goods.map((x) => x.name + ' ' + x.price).join(', ') +
      '\n\n' +
      (list.join('\n') || 'Нет подходящих товаров.')
    );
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
