'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  const student = {
    name: 'Артем',
    surname: 'Мирзаханян',
    group: 'ПИЖ-б-о-26-2',
    average: 4.6,
  };
  Object.entries(student).forEach(([key, value]) =>
    show(key, value + ' (' + typeof value + ')'),
  );
})();
