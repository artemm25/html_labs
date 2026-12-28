'use strict';
(() => {
  function solve() {
    const text = document.querySelector('textarea').value;
    if (!text.trim()) throw Error('Введите текст.');
    const words =
      text.toLocaleLowerCase('ru').match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) || [];
    const counts = Object.create(null);
    for (const word of words) counts[word] = (counts[word] || 0) + 1;
    const top = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const sentences = text
      .split(/[.!?…]+/u)
      .filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
    return (
      'Символов с пробелами — ' +
      [...text].length +
      '   ·   Слов — ' +
      words.length +
      '   ·   Предложений — ' +
      sentences +
      '\nСамое частое слово — ' +
      (top[0]?.[0] || 'нет') +
      '\n\nТоп-5\n' +
      top.map(([w, n], i) => i + 1 + '. ' + w + ' — ' + n).join('\n')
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
