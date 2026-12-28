'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  for (const v of ['42', 42, true, null, undefined, 12n, Symbol('a'), {}])
    show(String(v), typeof v);
  show('Число из строки', Number('42') + 1);
  show('Строка плюс число', '42' + 1);
  show('Логическое значение строки 0', Boolean('0'));
})();
