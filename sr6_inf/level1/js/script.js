'use strict';
(() => {
  function solve(...values) {
    const grades = values.map(Number);
    if (!grades.every((x) => Number.isInteger(x) && x >= 1 && x <= 5))
      throw Error('Введите три целых оценки от 1 до 5.');
    const mean = grades.reduce((sum, x) => sum + x, 0) / 3;
    let rating;
    switch (Math.round(mean)) {
      case 5:
        rating = 'отлично';
        break;
      case 4:
        rating = 'хорошо';
        break;
      case 3:
        rating = 'удовлетворительно';
        break;
      default:
        rating = 'неудовлетворительно';
    }
    return mean.toFixed(2) + ' · ' + rating;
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
