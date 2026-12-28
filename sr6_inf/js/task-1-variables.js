'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  let count = 1;
  const unit = 'шт.';
  {
    let count = 3;
    show('Внутри блока', count + unit);
  }
  show('После блока', count + unit);
  const device = { active: false };
  device.active = true;
  show('Свойство const-объекта', device.active);
})();
