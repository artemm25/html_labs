'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  const cart = {
    owner: { name: 'Анна Смирнова', city: 'Ставрополь' },
    items: [],
    add(product, qty = 1) {
      this.items.push({ ...product, qty });
      return this.items.length;
    },
    total() {
      return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    },
    applyDiscount(percent) {
      return this.total() * (1 - percent / 100);
    },
  };
  show('Покупатель', cart.owner.name);
  show('До добавления', cart.items.slice());
  cart.add({ title: 'Коврик', price: 590 }, 2);
  cart.add({ title: 'Монитор', price: 24900 });
  cart.items.forEach((x) => show(x.title, x.price + ' ₽ × ' + x.qty));
  show('Итого', cart.total() + ' ₽');
  show('Со скидкой 15%', cart.applyDiscount(15) + ' ₽');
  console.assert(cart.total() === 26080 && cart.applyDiscount(15) === 22168);
})();
