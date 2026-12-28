'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  // Исходные операции доступны только для чтения.
  const operations = Object.freeze(
    [
      ['Доход', 'Зарплата', 62000],
      ['Расход', 'Еда', 4000],
      ['Доход', 'Проценты', 800],
      ['Расход', 'Транспорт', 2100],
      ['Расход', 'Еда', 2500],
    ].map(([type, category, amount]) => Object.freeze({ type, category, amount })),
  );
  // Аккумулятор создаётся заново для каждого отчёта.
  function aggregate(items) {
    return items.reduce(
      (result, { type, category, amount }) => {
        result[type] += amount;
        result.categories[category] = (result.categories[category] || 0) + amount;
        return result;
      },
      { Доход: 0, Расход: 0, categories: {} },
    );
  }
  operations.forEach((x) => show(x.type + ' · ' + x.category, x.amount + ' ₽'));
  const report = aggregate(operations);
  Object.entries(report.categories).forEach(([name, total]) =>
    show('Итого · ' + name, total + ' ₽'),
  );
  show('Доходы', report.Доход);
  show('Расходы', report.Расход);
  show('Остаток', report.Доход - report.Расход + ' ₽');
})();
